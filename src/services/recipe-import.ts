import type { RecipeInput } from '@/services/auth-api';

const difficulties = ['Fácil', 'Médio', 'Difícil'];

export function parseRecipeImport(content: string, fileName: string): RecipeInput[] {
  const extension = fileName.split('.').pop()?.toLocaleLowerCase();
  const records = extension === 'csv' ? parseCsvRecipes(content) : parseJsonRecipes(content);
  if (!records.length) throw new Error('O arquivo não contém receitas para importar.');
  if (records.length > 25) throw new Error('Importe no máximo 25 receitas por arquivo.');
  return records.map((record, index) => normalizeRecipe(record, index + 1));
}

function parseJsonRecipes(content: string): unknown[] {
  let value: unknown;
  try {
    value = JSON.parse(content);
  } catch (error) {
    throw new Error(`O arquivo JSON não é válido: ${error instanceof Error ? error.message : 'erro de leitura.'}`);
  }
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object' && 'recipes' in value && Array.isArray(value.recipes)) {
    return value.recipes;
  }
  throw new Error('O JSON precisa conter uma lista de receitas ou um campo "recipes".');
}

function parseCsvRecipes(content: string): unknown[] {
  const cleanContent = content.replace(/^\uFEFF/, '');
  const rows = parseCsv(cleanContent, detectCsvDelimiter(cleanContent));
  const [headerRow, ...dataRows] = rows;
  if (!headerRow?.length) throw new Error('O CSV está vazio.');
  const headers = headerRow.map((header) => header.trim().toLocaleLowerCase());
  const required = ['title', 'description', 'preptimeminutes', 'servings', 'difficulty', 'ingredients', 'tags', 'steps'];
  const missing = required.filter((header) => !headers.includes(header));
  if (missing.length) throw new Error(`Colunas ausentes no CSV: ${missing.join(', ')}.`);
  return dataRows.filter((row) => row.some((cell) => cell.trim())).map((row, index) => {
    const cells = Object.fromEntries(headers.map((header, cellIndex) => [header, row[cellIndex] ?? '']));
    try {
      return {
        ...cells,
        prepTimeMinutes: Number(cells.preptimeminutes),
        servings: Number(cells.servings),
        ingredients: JSON.parse(cells.ingredients),
        tags: JSON.parse(cells.tags),
        steps: JSON.parse(cells.steps),
      };
    } catch (error) {
      throw new Error(`Não foi possível ler os campos JSON de ingredientes, tags ou passos na linha ${index + 2}: ${error instanceof Error ? error.message : 'formato inválido.'}`);
    }
  });
}

function detectCsvDelimiter(content: string): ',' | ';' {
  let commas = 0;
  let semicolons = 0;
  let quoted = false;
  for (let index = 0; index < content.length; index += 1) {
    const character = content[index];
    if (quoted && character === '"' && content[index + 1] === '"') {
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (!quoted && (character === '\n' || character === '\r')) {
      break;
    } else if (!quoted && character === ',') {
      commas += 1;
    } else if (!quoted && character === ';') {
      semicolons += 1;
    }
  }
  return semicolons > commas ? ';' : ',';
}

function parseCsv(content: string, delimiter: ',' | ';'): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let index = 0; index < content.length; index += 1) {
    const character = content[index];
    if (quoted) {
      if (character === '"' && content[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        cell += character;
      }
    } else if (character === '"' && cell.length === 0) {
      quoted = true;
    } else if (character === delimiter) {
      row.push(cell);
      cell = '';
    } else if (character === '\n' || character === '\r') {
      if (character === '\r' && content[index + 1] === '\n') index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += character;
    }
  }
  if (quoted) throw new Error('O CSV contém uma célula com aspas sem fechamento.');
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function normalizeRecipe(value: unknown, rowNumber: number): RecipeInput {
  if (!value || typeof value !== 'object') throw new Error(`A receita ${rowNumber} está em formato inválido.`);
  const record = value as Record<string, unknown>;
  const title = stringValue(record.title);
  const description = stringValue(record.description);
  const prepTimeMinutes = Number(record.prepTimeMinutes ?? record.prep_time_minutes);
  const servings = Number(record.servings);
  const difficulty = stringValue(record.difficulty);
  const rawIngredients = record.ingredients;
  const rawTags = record.tags ?? [];
  const rawSteps = record.steps;

  if (!title || title.length > 140 || !description || description.length > 5000) {
    throw new Error(`A receita ${rowNumber} precisa de título e descrição válidos.`);
  }
  if (!Number.isInteger(prepTimeMinutes) || prepTimeMinutes < 1 || prepTimeMinutes > 1440 ||
    !Number.isInteger(servings) || servings < 1 || servings > 99 ||
    !difficulties.includes(difficulty)) {
    throw new Error(`A receita ${rowNumber} tem tempo, porções ou dificuldade inválidos.`);
  }
  if (!Array.isArray(rawIngredients) || rawIngredients.length < 1 || rawIngredients.length > 50) {
    throw new Error(`A receita ${rowNumber} precisa ter de 1 a 50 ingredientes.`);
  }
  if (!Array.isArray(rawTags) || rawTags.length > 20 || rawTags.some((tag) => typeof tag !== 'string')) {
    throw new Error(`As tags da receita ${rowNumber} são inválidas.`);
  }
  if (!Array.isArray(rawSteps) || rawSteps.length < 1 || rawSteps.length > 50) {
    throw new Error(`A receita ${rowNumber} precisa ter de 1 a 50 passos.`);
  }

  const ingredients = rawIngredients.map((ingredient) => {
    if (!ingredient || typeof ingredient !== 'object') return null;
    const item = ingredient as Record<string, unknown>;
    const name = stringValue(item.name);
    const quantity = stringValue(item.quantity);
    const substituteName = stringValue(item.substituteName ?? item.substitute_name);
    const substituteQuantity = stringValue(item.substituteQuantity ?? item.substitute_quantity);
    return name && name.length <= 160 && quantity && quantity.length <= 80
      ? { name, quantity, substituteName, substituteQuantity }
      : null;
  });
  const steps = rawSteps.map((step) => typeof step === 'string'
    ? step.trim()
    : step && typeof step === 'object' ? stringValue((step as Record<string, unknown>).instruction) : '');
  const tags = rawTags.map((tag) => stringValue(tag));
  if (ingredients.some((item) => !item) || steps.some((step) => !step || step.length > 3000) ||
    tags.some((tag) => !tag || tag.length > 40)) {
    throw new Error(`A receita ${rowNumber} contém ingredientes, passos ou tags inválidos.`);
  }

  return {
    title,
    description,
    prepTimeMinutes,
    servings,
    difficulty: difficulty as RecipeInput['difficulty'],
    ingredients: ingredients as NonNullable<(typeof ingredients)[number]>[],
    tags,
    steps,
  };
}

function stringValue(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}
