import { describe, expect, it } from 'vitest';

import { parseRecipeImport } from './recipe-import';
import { recipeImportCsvTemplate, recipeImportJsonTemplate } from './recipe-import-templates';

describe('recipe import parsing', () => {
  it('accepts the app JSON export shape and ignores original recipe identifiers', () => {
    const recipes = parseRecipeImport(JSON.stringify({
      exportedAt: '2026-01-01T00:00:00.000Z',
      recipes: [{
        id: 'old-id',
        title: 'Sopa, simples',
        description: 'Receita "da casa"',
        prepTimeMinutes: 25,
        servings: 2,
        difficulty: 'Fácil',
        ingredients: [{ name: 'tomate', quantity: '2 un', substitute_name: null }],
        tags: ['Vegano'],
        steps: [{ instruction: 'Misture tudo.', position: 0 }],
      }],
    }), 'backup.json');

    expect(recipes).toEqual([{
      title: 'Sopa, simples',
      description: 'Receita "da casa"',
      prepTimeMinutes: 25,
      servings: 2,
      difficulty: 'Fácil',
      ingredients: [{ name: 'tomate', quantity: '2 un', substituteName: '', substituteQuantity: '' }],
      tags: ['Vegano'],
      steps: ['Misture tudo.'],
    }]);
  });

  it('parses quoted CSV fields and JSON arrays embedded in cells', () => {
    const csv = [
      'title,description,prepTimeMinutes,servings,difficulty,ingredients,tags,steps',
      '"Bolo, simples","Misture, sem pressa",35,6,Médio,"[{""name"":""farinha"",""quantity"":""200 g""}]","[""Vegetariano""]","[""Misture tudo.""]"',
    ].join('\r\n');

    expect(parseRecipeImport(csv, 'receitas.CSV')[0]).toMatchObject({
      title: 'Bolo, simples',
      description: 'Misture, sem pressa',
      ingredients: [{ name: 'farinha', quantity: '200 g' }],
      tags: ['Vegetariano'],
      steps: ['Misture tudo.'],
    });
  });

  it('accepts UTF-8 BOM and semicolon-delimited CSV exports', () => {
    const csv = [
      '\uFEFFtitle;description;prepTimeMinutes;servings;difficulty;ingredients;tags;steps',
      '"Bolo caseiro";"Receita simples";35;6;Médio;"[{""name"":""farinha"",""quantity"":""200 g""}]";"[""Vegetariano""]";"[""Misture tudo.""]"',
    ].join('\r\n');

    expect(parseRecipeImport(csv, 'receitas.csv')[0]).toMatchObject({
      title: 'Bolo caseiro',
      prepTimeMinutes: 35,
      ingredients: [{ name: 'farinha', quantity: '200 g' }],
      steps: ['Misture tudo.'],
    });
  });

  it('rejects invalid recipe rows instead of silently skipping them', () => {
    expect(() => parseRecipeImport(JSON.stringify({ recipes: [{ title: 'Sem passos' }] }), 'backup.json'))
      .toThrow('título e descrição válidos');
  });

  it('provides ready-to-import JSON and CSV templates', () => {
    expect(parseRecipeImport(recipeImportJsonTemplate, 'template.json')).toHaveLength(1);
    expect(parseRecipeImport(recipeImportCsvTemplate, 'template.csv')).toHaveLength(1);
  });
});
