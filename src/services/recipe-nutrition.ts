import type { RecipeIngredient } from '@/services/auth-api';

import { tacoFoods } from './taco-database';
import type { TacoFood } from './taco-database';

const commonIngredientAliases: Record<string, string> = {
  arroz: 'arroz tipo 1 cru',
  'arroz branco': 'arroz tipo 1 cru',
  'arroz branco cozido': 'arroz tipo 1 cozido',
  'arroz integral': 'arroz integral cru',
  'arroz integral cozido': 'arroz integral cozido',
  'arroz cozido': 'arroz tipo 1 cozido',
  'feijao carioca': 'feijao carioca cru',
  'feijao carioquinha': 'feijao carioca cru',
  'feijao preto': 'feijao preto cru',
  tomate: 'tomate com semente cru',
  'tomate fresco': 'tomate com semente cru',
  cebola: 'cebola crua',
  cenoura: 'cenoura crua',
  batata: 'batata inglesa crua',
  'batata inglesa': 'batata inglesa crua',
  'batata doce': 'batata doce crua',
  mandioca: 'mandioca crua',
  aipim: 'mandioca crua',
  macaxeira: 'mandioca crua',
  alho: 'alho cru',
  'milho verde': 'milho verde cru',
  fuba: 'milho fuba cru',
  ovo: 'ovo de galinha inteiro cru',
  ovos: 'ovo de galinha inteiro cru',
  'ovo cozido': 'ovo de galinha inteiro cozido 10minutos',
  'ovo de galinha': 'ovo de galinha inteiro cru',
  'peito de frango': 'frango peito sem pele cru',
  'frango peito': 'frango peito sem pele cru',
  'banana prata': 'banana prata crua',
  'acucar refinado': 'acucar refinado',
};

export type RecipeNutrition = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  matchedIngredients: number;
  totalIngredients: number;
  unmatchedIngredients: {
    name: string;
    reason: 'not-in-taco' | 'quantity-not-supported';
  }[];
};

export function searchTacoFoods(query: string, limit = 6): TacoFood[] {
  const normalizedQuery = normalize(query);
  if (normalizedQuery.length < 2 || !Number.isInteger(limit) || limit < 1) return [];
  const terms = normalizedQuery.split(' ');

  return tacoFoods
    .filter((food) => {
      const normalizedName = normalize(food.name);
      return terms.every((term) => normalizedName.includes(term));
    })
    .sort((left, right) => {
      const leftName = normalize(left.name);
      const rightName = normalize(right.name);
      const leftStartsWithQuery = leftName.startsWith(normalizedQuery);
      const rightStartsWithQuery = rightName.startsWith(normalizedQuery);
      if (leftStartsWithQuery !== rightStartsWithQuery) return leftStartsWithQuery ? -1 : 1;
      return left.name.localeCompare(right.name, 'pt-BR');
    })
    .slice(0, limit);
}

export function isTacoFoodName(name: string): boolean {
  const normalizedName = normalize(name);
  return tacoFoods.some((food) => normalize(food.name) === normalizedName);
}

export function estimateRecipeNutrition(ingredients: RecipeIngredient[], servings: number): RecipeNutrition | null {
  if (!Number.isInteger(servings) || servings < 1 || ingredients.length === 0) return null;
  const total = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  let matchedIngredients = 0;
  const unmatchedIngredients: RecipeNutrition['unmatchedIngredients'] = [];

  for (const ingredient of ingredients) {
    const normalizedName = normalize(ingredient.name);
    if (!normalizedName) {
      unmatchedIngredients.push({ name: ingredient.name || '(sem nome)', reason: 'not-in-taco' });
      continue;
    }
    const searchName = commonIngredientAliases[normalizedName] ?? normalizedName;

    const matches = tacoFoods.filter((food) => {
      const foodName = normalize(food.name);
      return searchName === foodName ||
        searchName.startsWith(`${foodName} `) ||
        foodName.startsWith(`${searchName} `);
    });
    if (matches.length !== 1) {
      unmatchedIngredients.push({ name: ingredient.name, reason: 'not-in-taco' });
      continue;
    }

    const food = matches[0];
    if (!food) {
      unmatchedIngredients.push({ name: ingredient.name, reason: 'not-in-taco' });
      continue;
    }
    const grams = quantityToGrams(ingredient.quantity);
    if (grams === null) {
      unmatchedIngredients.push({ name: ingredient.name, reason: 'quantity-not-supported' });
      continue;
    }

    const factor = grams / 100;
    total.kcal += food.kcal * factor;
    total.protein += food.protein * factor;
    total.carbs += food.carbs * factor;
    total.fat += food.fat * factor;
    matchedIngredients += 1;
  }

  return {
    kcal: round(total.kcal / servings),
    protein: round(total.protein / servings),
    carbs: round(total.carbs / servings),
    fat: round(total.fat / servings),
    matchedIngredients,
    totalIngredients: ingredients.length,
    unmatchedIngredients,
  };
}

function quantityToGrams(quantity: string): number | null {
  const match = quantity.trim().toLocaleLowerCase().replace(',', '.')
    .match(/^(\d+(?:\.\d+)?)\s*(quilogramas?|kg|gramas?|g)?(?:\b|$)/);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const unit = match[2];
  if (!unit) return null;
  return unit === 'kg' || unit.startsWith('quilo') ? amount * 1000 : amount;
}

function normalize(value: string): string {
  return value.toLocaleLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
