import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as SecureStore from 'expo-secure-store';

import { getOfflineRecipe } from '@/services/offline-recipes';
import type { BrazilianRegion } from '@/constants/seasonality';

const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000').replace(/\/$/, '');
const AUTH_TOKEN_KEY = 'sabores-da-terra-auth-token';
const AUTH_USER_KEY = 'sabores-da-terra-auth-user';

class ApiConnectionError extends Error {}

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

type LoginResponse = {
  token: string;
  user: AuthUser;
};

export type UserRecipe = {
  id: string;
  title: string;
  description: string;
  prepTimeMinutes: number;
  servings: number;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  ingredients: RecipeIngredient[];
  tags: string[];
  steps: string[];
  media: RecipeMedia[];
  createdAt: string;
};

export type RecipeIngredient = {
  name: string;
  quantity: string;
  substituteName?: string;
  substituteQuantity?: string;
};

export type RecipeComment = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
};

export type RecipeMedia = {
  id: string;
  type: 'image' | 'audio' | 'video';
  mimeType: string;
  fileSize: number;
  url: string;
};

export type Recipe = UserRecipe & {
  author: string;
  authorId: string;
  originalRecipeId?: string | null;
  comments: RecipeComment[];
  reviews: RecipeReview[];
  userReview: { rating: number; comment: string } | null;
  averageRating: number | null;
  ratingCount: number;
  offlineCopy?: boolean;
};

export type RecipeReview = {
  userId: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type RecipeSummary = Pick<UserRecipe, 'id' | 'title' | 'description' | 'prepTimeMinutes' | 'servings' | 'difficulty'> & {
  author: string;
  imageUrl: string | null;
  tags: string[];
  averageRating: number | null;
  ratingCount: number;
};

export type SavedRecipeList = { id: string; name: string; recipeIds: string[] };
export type ShoppingListItem = { id: string; name: string; completed: boolean };
export type PersonalRecipeState = {
  savedRecipeIds: string[];
  savedLists: SavedRecipeList[];
  shoppingItems: ShoppingListItem[];
  hiddenIngredients: string[];
  preferredTags: string[];
  region: BrazilianRegion | null;
};

export type RecommendedRecipe = RecipeSummary & { reason: string };
export type IngredientSubstitution = { name: string; ratio: string; reason: string };

export type RecipeMediaUpload = {
  uri: string;
  name: string;
  type: string;
  file?: Blob | null;
};

async function request<T>(path: string, body: Record<string, string>): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Não foi possível conectar ao servidor. Confira a URL da API e tente novamente.');
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? result.message ?? 'Não foi possível concluir a solicitação.');
  return result as T;
}

async function storeToken(token: string) {
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(AUTH_TOKEN_KEY, token);
    return;
  }
  await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
}

async function storeCachedUser(user: AuthUser) {
  const serializedUser = JSON.stringify(user);
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(AUTH_USER_KEY, serializedUser);
    return;
  }
  await SecureStore.setItemAsync(AUTH_USER_KEY, serializedUser);
}

async function getCachedUser(): Promise<AuthUser | null> {
  const serializedUser = Platform.OS === 'web'
    ? typeof localStorage !== 'undefined' ? localStorage.getItem(AUTH_USER_KEY) : null
    : await SecureStore.getItemAsync(AUTH_USER_KEY);
  if (!serializedUser) return null;
  try {
    const user: unknown = JSON.parse(serializedUser);
    if (user && typeof user === 'object' && 'id' in user && 'name' in user && 'email' in user &&
      typeof user.id === 'string' && typeof user.name === 'string' && typeof user.email === 'string') {
      return { id: user.id, name: user.name, email: user.email };
    }
  } catch (error) {
    throw new Error('Não foi possível ler os dados locais da conta.', { cause: error });
  }
  throw new Error('Os dados locais da conta estão inválidos.');
}

async function getToken() {
  if (Platform.OS === 'web') {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(AUTH_TOKEN_KEY) : null;
  }
  return SecureStore.getItemAsync(AUTH_TOKEN_KEY);
}

export async function clearAuthToken() {
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
    }
    return;
  }
  await Promise.all([
    SecureStore.deleteItemAsync(AUTH_TOKEN_KEY),
    SecureStore.deleteItemAsync(AUTH_USER_KEY),
  ]);
}

export async function register(name: string, email: string, password: string) {
  return request<{ message: string }>('/api/auth/register', { name, email, password });
}

export async function login(email: string, password: string) {
  const result = await request<LoginResponse>('/api/auth/login', { email, password });
  await storeToken(result.token);
  await storeCachedUser(result.user);
  return result.user;
}

export async function getCurrentUser() {
  const token = await getToken();
  if (!token) return null;

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    const cachedUser = await getCachedUser();
    if (cachedUser) return cachedUser;
    throw new Error('Não foi possível conectar ao servidor para validar sua sessão.');
  }

  if (response.status === 401) {
    await clearAuthToken();
    return null;
  }

  const result = await response.json().catch(() => ({}));
  if (response.status >= 500) {
    const cachedUser = await getCachedUser();
    if (cachedUser) return cachedUser;
  }
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível validar sua sessão.');
  const user = result.user as AuthUser;
  await storeCachedUser(user);
  if (typeof result.token === 'string') await storeToken(result.token);
  return user;
}

export async function changePassword(currentPassword: string, newPassword: string) {
  const token = await getToken();
  if (!token) throw new Error('Sua sessão expirou. Entre novamente.');

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/auth/change-password`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  } catch {
    throw new Error('Não foi possível conectar ao servidor. Confira a URL da API e tente novamente.');
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível alterar a senha.');
  return result as { message: string };
}

async function authenticatedFetch(path: string, init: RequestInit = {}) {
  const token = await getToken();
  if (!token) throw new Error('Sua sessão expirou. Entre novamente.');

  try {
    return await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { ...init.headers, Authorization: `Bearer ${token}` },
    });
  } catch {
    throw new Error('Não foi possível conectar ao servidor. Confira a URL da API e tente novamente.');
  }
}

export async function listMyRecipes() {
  const response = await authenticatedFetch('/api/recipes/mine');
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar suas receitas.');
  return result.recipes as UserRecipe[];
}

export type RecipeInput = {
  title: string;
  description: string;
  prepTimeMinutes: number;
  servings: number;
  difficulty: UserRecipe['difficulty'];
  ingredients: RecipeIngredient[];
  tags: string[];
  steps: string[];
};

export async function createRecipe(input: RecipeInput) {
  const response = await authenticatedFetch('/api/recipes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar a receita.');
  return result as { id: string };
}

export async function updateRecipe(recipeId: string, input: RecipeInput) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(recipeId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível atualizar a receita.');
}

export async function deleteRecipe(recipeId: string) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(recipeId)}`, { method: 'DELETE' });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível excluir a receita.');
}

export async function cloneRecipe(recipeId: string) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(recipeId)}/clone`, { method: 'POST' });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível clonar a receita.');
  return result as { id: string; originalRecipeId: string };
}

export type RecipeActivity = {
  id: string;
  recipeId: string;
  title: string;
  action: 'view' | 'edit' | 'clone';
  occurredAt: string;
};

export async function getRecipeHistory() {
  const response = await authenticatedFetch('/api/me/history');
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar o histórico.');
  return result.history as RecipeActivity[];
}

export type RecipeExport = {
  exportedAt: string;
  recipes: {
    id: string;
    originalRecipeId: string | null;
    title: string;
    description: string;
    prepTimeMinutes: number;
    servings: number;
    difficulty: string;
    ingredients: { name: string; quantity: string; substituteName: string | null; substituteQuantity: string | null; position: number }[];
    tags: string[];
    steps: { instruction: string; position: number }[];
    createdAt: string;
  }[];
};

export async function exportMyRecipes() {
  const response = await authenticatedFetch('/api/me/recipes/export');
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível exportar suas receitas.');
  return result as RecipeExport;
}

export async function importMyRecipes(recipes: RecipeInput[]) {
  const response = await authenticatedFetch('/api/me/recipes/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recipes }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível importar as receitas.');
  return result as { importedCount: number };
}

export async function uploadRecipeMedia(recipeId: string, media: { image?: RecipeMediaUpload; audio?: RecipeMediaUpload; video?: RecipeMediaUpload }) {
  for (const field of ['image', 'audio', 'video'] as const) {
    const asset = media[field];
    if (!asset) continue;
    if (Platform.OS === 'web') {
      const form = new FormData();
      if (asset.file) {
        form.append(field, asset.file, asset.name);
      } else {
        const fileResponse = await fetch(asset.uri);
        if (!fileResponse.ok) throw new Error(`Não foi possível ler o arquivo de ${field}.`);
        const file = await fileResponse.blob();
        form.append(field, file, asset.name);
      }
      const response = await authenticatedFetch(`/api/recipes/${recipeId}/media`, { method: 'POST', body: form });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error ?? `Não foi possível enviar o arquivo de ${field}.`);
      continue;
    }

    const token = await getToken();
    if (!token) throw new Error('Sua sessão expirou. Entre novamente.');
    let uploadResponse: FileSystem.FileSystemUploadResult;
    try {
      uploadResponse = await FileSystem.uploadAsync(`${API_URL}/api/recipes/${recipeId}/media`, asset.uri, {
        httpMethod: 'POST',
        uploadType: FileSystem.FileSystemUploadType.MULTIPART,
        fieldName: field,
        mimeType: asset.type,
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (uploadError) {
      const reason = uploadError instanceof Error ? uploadError.message : String(uploadError);
      throw new Error(`Não foi possível enviar o arquivo de ${field} para ${API_URL}: ${reason}`);
    }
    const result = JSON.parse(uploadResponse.body || '{}');
    if (uploadResponse.status < 200 || uploadResponse.status >= 300) {
      throw new Error(result.error ?? `Não foi possível enviar o arquivo de ${field}.`);
    }
  }
  return { message: 'Mídia anexada à receita.' };
}

export async function resendVerification(email: string) {
  return request<{ message: string }>('/api/auth/resend-verification', { email });
}

export async function listRecipes() {
  return searchRecipes({});
}

export async function searchRecipes(filters: {
  query?: string;
  maxTime?: number;
  difficulty?: string;
  diet?: string;
  tags?: string[];
  tagQuery?: string;
  excludeHidden?: boolean;
  includePreferredTags?: string[];
}) {
  const params = new URLSearchParams();
  if (filters.query?.trim()) params.set('q', filters.query.trim());
  if (filters.maxTime) params.set('maxTime', String(filters.maxTime));
  if (filters.difficulty && filters.difficulty !== 'Qualquer') params.set('difficulty', filters.difficulty);
  if (filters.diet) params.set('diet', filters.diet);
  filters.tags?.forEach((tag) => params.append('tag', tag));
  filters.includePreferredTags?.forEach((tag) => params.append('preferredTag', tag));
  if (filters.tagQuery?.trim()) params.set('tagQuery', filters.tagQuery.trim());
  if (filters.excludeHidden) params.set('excludeHidden', 'true');
  const query = params.toString();
  let response: Response;
  try {
    const token = await getToken();
    response = await fetch(`${API_URL}/api/recipes${query ? `?${query}` : ''}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
  } catch {
    throw new Error('Não foi possível conectar ao servidor para carregar receitas.');
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar as receitas.');
  return result.recipes as RecipeSummary[];
}

export async function getRecipeOnline(recipeId: string) {
  let response: Response;
  try {
    const token = await getToken();
    response = await fetch(`${API_URL}/api/recipes/${encodeURIComponent(recipeId)}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
  } catch {
    throw new ApiConnectionError('Não foi possível conectar ao servidor para carregar a receita.');
  }
  const result = await response.json().catch(() => ({}));
  if (response.status >= 500) throw new ApiConnectionError(result.error ?? 'Não foi possível carregar a receita.');
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar a receita.');
  return result.recipe as Recipe;
}

export async function getRecipe(recipeId: string, offlineOwnerId?: string) {
  try {
    return await getRecipeOnline(recipeId);
  } catch (error) {
    if (!(error instanceof ApiConnectionError)) throw error;
    const cachedRecipe = offlineOwnerId ? await getOfflineRecipe(recipeId, offlineOwnerId) : null;
    if (cachedRecipe) return { ...cachedRecipe, offlineCopy: true };
    throw error;
  }
}

export async function addRecipeComment(recipeId: string, text: string) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(recipeId)}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível enviar o comentário.');
  return result.comment as RecipeComment;
}

export async function saveRecipeRating(recipeId: string, rating: number, comment: string) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(recipeId)}/rating`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating, comment }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar a avaliação.');
  return result as Pick<Recipe, 'averageRating' | 'ratingCount' | 'reviews' | 'userReview'>;
}

export async function deleteRecipeRating(recipeId: string) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(recipeId)}/rating`, { method: 'DELETE' });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível excluir sua avaliação.');
  return result as Pick<Recipe, 'averageRating' | 'ratingCount' | 'reviews' | 'userReview'>;
}

export async function getPersonalRecipeState() {
  const response = await authenticatedFetch('/api/me/state');
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar seus dados.');
  return result as PersonalRecipeState;
}

export async function setPreferredTags(tags: string[]) {
  const response = await authenticatedFetch('/api/me/preferred-tags', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tags }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar suas preferências.');
  return result.tags as string[];
}

export async function getRecommendations() {
  const response = await authenticatedFetch('/api/recipes/recommendations');
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar as recomendações.');
  return result.recipes as RecommendedRecipe[];
}

export async function getIngredientSubstitutions(recipeId: string, ingredient: string) {
  const params = new URLSearchParams({ ingredient });
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/recipes/${encodeURIComponent(recipeId)}/substitutions?${params}`);
  } catch {
    throw new Error('Não foi possível conectar ao servidor para buscar substituições.');
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível buscar substituições.');
  return result as { ingredient: string; alternatives: IngredientSubstitution[]; message?: string };
}

export async function setRecipeSaved(recipeId: string, saved: boolean) {
  const response = await authenticatedFetch(`/api/me/saved-recipes/${encodeURIComponent(recipeId)}`, { method: saved ? 'POST' : 'DELETE' });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? 'Não foi possível atualizar os favoritos.');
  }
}

export async function createRecipeList(name: string) {
  const response = await authenticatedFetch('/api/me/lists', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível criar a lista.');
  return result as SavedRecipeList;
}

export async function addRecipeToList(listId: string, recipeId: string) {
  const response = await authenticatedFetch(`/api/me/lists/${encodeURIComponent(listId)}/recipes/${encodeURIComponent(recipeId)}`, { method: 'POST' });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? 'Não foi possível salvar a receita na lista.');
  }
}

export async function removeRecipeFromList(listId: string, recipeId: string) {
  const response = await authenticatedFetch(`/api/me/lists/${encodeURIComponent(listId)}/recipes/${encodeURIComponent(recipeId)}`, { method: 'DELETE' });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? 'Não foi possível remover a receita da lista.');
  }
}

export async function addShoppingItem(name: string) {
  const response = await authenticatedFetch('/api/me/shopping-items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível adicionar o item.');
  return result.item as ShoppingListItem;
}

export async function addShoppingItems(names: string[]) {
  const response = await authenticatedFetch('/api/me/shopping-items/bulk', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ names }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível adicionar os ingredientes.');
  return result.items as ShoppingListItem[];
}

export async function setHiddenIngredients(ingredients: string[]) {
  const response = await authenticatedFetch('/api/me/hidden-ingredients', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ingredients }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar suas restrições.');
  return result.ingredients as string[];
}

export async function updateShoppingItem(id: string, completed: boolean) {
  const response = await authenticatedFetch(`/api/me/shopping-items/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? 'Não foi possível atualizar o item.');
  }
}

export async function deleteShoppingItem(id: string) {
  const response = await authenticatedFetch(`/api/me/shopping-items/${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? 'Não foi possível remover o item.');
  }
}

export async function reportRecipe(input: {
  recipeId: string;
  targetType: 'recipe' | 'comment';
  commentId?: string;
  reason: string;
  details: string;
}) {
  const response = await authenticatedFetch(`/api/recipes/${encodeURIComponent(input.recipeId)}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      targetType: input.targetType,
      commentId: input.commentId,
      reason: input.reason,
      details: input.details,
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível enviar a denúncia.');
  return result as { message: string };
}

export function getRecipeMediaUrl(path: string) {
  return `${API_URL}${path}`;
}

export type TestedRecipe = { recipeId: string; testedAt: string; satisfied: boolean; photoUrl?: string | null };
export type KitchenState = {
  testedRecipes: TestedRecipe[];
  wishlistRecipeIds: string[];
  privateNotes: { recipeId: string; note: string }[];
};

export async function getKitchenState() {
  const response = await authenticatedFetch('/api/me/kitchen');
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível carregar sua cozinha pessoal.');
  return result as KitchenState;
}

export async function saveTestedRecipe(recipeId: string, testedAt: string, satisfied: boolean) {
  const response = await authenticatedFetch(`/api/me/recipes/${encodeURIComponent(recipeId)}/tested`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ testedAt, satisfied }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível registrar o teste.');
  return result as TestedRecipe;
}

export async function uploadTestPhoto(recipeId: string, asset: RecipeMediaUpload) {
  if (Platform.OS === 'web') {
    const form = new FormData();
    if (asset.file) form.append('photo', asset.file, asset.name);
    else {
      const fileResponse = await fetch(asset.uri);
      if (!fileResponse.ok) throw new Error('Não foi possível ler a foto selecionada.');
      form.append('photo', await fileResponse.blob(), asset.name);
    }
    const response = await authenticatedFetch(`/api/me/recipes/${encodeURIComponent(recipeId)}/test-photo`, { method: 'POST', body: form });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar a foto do teste.');
    return result as { photoUrl: string };
  }

  const token = await getToken();
  if (!token) throw new Error('Sua sessão expirou. Entre novamente.');
  let uploadResponse: FileSystem.FileSystemUploadResult;
  try {
    uploadResponse = await FileSystem.uploadAsync(`${API_URL}/api/me/recipes/${encodeURIComponent(recipeId)}/test-photo`, asset.uri, {
      httpMethod: 'POST',
      uploadType: FileSystem.FileSystemUploadType.MULTIPART,
      fieldName: 'photo',
      mimeType: asset.type,
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    throw new Error(`Não foi possível enviar a foto do teste: ${error instanceof Error ? error.message : String(error)}`);
  }
  const result = JSON.parse(uploadResponse.body || '{}');
  if (uploadResponse.status < 200 || uploadResponse.status >= 300) {
    throw new Error(result.error ?? 'Não foi possível salvar a foto do teste.');
  }
  return result as { photoUrl: string };
}

export async function removeTestPhoto(recipeId: string) {
  const response = await authenticatedFetch(`/api/me/recipes/${encodeURIComponent(recipeId)}/test-photo`, { method: 'DELETE' });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível remover a foto do teste.');
}

export async function getAuthenticatedMediaSource(path: string) {
  const token = await getToken();
  if (!token) throw new Error('Sua sessão expirou. Entre novamente.');
  return { uri: `${API_URL}${path}`, headers: { Authorization: `Bearer ${token}` } };
}

export async function removeTestedRecipe(recipeId: string) {
  const response = await authenticatedFetch(`/api/me/recipes/${encodeURIComponent(recipeId)}/tested`, { method: 'DELETE' });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? 'Não foi possível remover o registro.');
  }
}

export async function setRecipeWishlist(recipeId: string, wished: boolean) {
  const response = await authenticatedFetch(`/api/me/recipes/${encodeURIComponent(recipeId)}/wishlist`, { method: wished ? 'PUT' : 'DELETE' });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível atualizar a lista de desejos.');
  return result as { recipeId: string; wished: boolean };
}

export async function savePrivateRecipeNote(recipeId: string, note: string) {
  const response = await authenticatedFetch(`/api/me/recipes/${encodeURIComponent(recipeId)}/private-note`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ note }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar a nota privada.');
  return result as { recipeId: string; note: string };
}

export async function setPreferredRegion(region: BrazilianRegion | null) {
  const response = await authenticatedFetch('/api/me/region', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ region }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível salvar sua região.');
  return result as { region: BrazilianRegion | null };
}