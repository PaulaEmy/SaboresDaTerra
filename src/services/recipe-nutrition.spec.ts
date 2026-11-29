import { describe, expect, it } from 'vitest';

import { estimateRecipeNutrition, isTacoFoodName, searchTacoFoods } from './recipe-nutrition';

describe('recipe nutrition estimates', () => {
  it('calculates per-serving values for recognized gram quantities', () => {
    const result = estimateRecipeNutrition([{ name: 'arroz, tipo 1, cozido', quantity: '200 g' }], 2);

    expect(result).toMatchObject({ kcal: 128, protein: 2.5, carbs: 28.1, fat: 0.2, matchedIngredients: 1, totalIngredients: 1 });
  });

  it('reports partial coverage and never invents values for unrecognized ingredients', () => {
    const result = estimateRecipeNutrition([
      { name: 'tomate, com semente, cru', quantity: '100 g' },
      { name: 'tempero secreto', quantity: '1 colher' },
    ], 1);

    expect(result).toMatchObject({ kcal: 15, matchedIngredients: 1, totalIngredients: 2 });
  });

  it('returns no estimate when quantities cannot be converted to grams', () => {
    expect(estimateRecipeNutrition([{ name: 'arroz', quantity: '1 xícara' }], 2)).toMatchObject({
      matchedIngredients: 0,
      unmatchedIngredients: [{ name: 'arroz', reason: 'quantity-not-supported' }],
    });
  });

  it('recognizes common ingredient names using explicit default TACO forms', () => {
    const result = estimateRecipeNutrition([
      { name: 'tomate', quantity: '100 gramas' },
      { name: 'arroz branco', quantity: '0,1 kg' },
    ], 1);

    expect(result).toMatchObject({ kcal: 373, protein: 8.3, carbs: 81.9, fat: 0.5, matchedIngredients: 2, unmatchedIngredients: [] });
  });

  it('does not choose arbitrarily when an ingredient has no safe default', () => {
    expect(estimateRecipeNutrition([{ name: 'frango', quantity: '100 g' }], 1)).toMatchObject({
      matchedIngredients: 0,
      unmatchedIngredients: [{ name: 'frango', reason: 'not-in-taco' }],
    });
  });

  it('calculates from raw TACO ingredients when the preparation is specified', () => {
    const result = estimateRecipeNutrition([{ name: 'arroz, tipo 1, cru', quantity: '100 g' }], 1);

    expect(result).toMatchObject({ kcal: 358, protein: 7.2, carbs: 78.8, fat: 0.3 });
  });

  it('lets recipe authors find and choose exact TACO descriptors', () => {
    expect(searchTacoFoods('tomate').some((food) => food.name === 'Tomate, com semente, cru')).toBe(true);
    expect(isTacoFoodName('Tomate, com semente, cru')).toBe(true);
    expect(isTacoFoodName('tomate')).toBe(false);
  });
});
