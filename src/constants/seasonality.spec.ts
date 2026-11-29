import { describe, expect, it } from 'vitest';

import { getSeasonalStatus } from './seasonality';

describe('regional seasonality indicators', () => {
  it('reports the Embrapa harvest months for covered Amazon fruits in the North', () => {
    expect(getSeasonalStatus('açaí', 'Norte', 8)).toBe('in-season');
    expect(getSeasonalStatus('castanha-do-brasil', 'Norte', 2)).toBe('in-season');
    expect(getSeasonalStatus('taperebá', 'Norte', 5)).toBe('off-season');
  });

  it('does not apply the Amazon calendar to other regions or unlisted ingredients', () => {
    expect(getSeasonalStatus('açaí', 'Nordeste', 8)).toBe('unknown');
    expect(getSeasonalStatus('morango', 'Norte', 6)).toBe('unknown');
  });

  it('derives clearly marked vegetable harvest windows from regional planting and crop-cycle data', () => {
    expect(getSeasonalStatus('tomate', 'Sul', 7)).toBe('estimated-in-season');
    expect(getSeasonalStatus('batata', 'Sul', 2)).toBe('estimated-in-season');
    expect(getSeasonalStatus('batata', 'Sul', 9)).toBe('estimated-off-season');
    expect(getSeasonalStatus('açaí', 'Norte', 8)).toBe('in-season');
  });

  it('recognizes plural ingredient names and preparation descriptions in every region', () => {
    for (const region of ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'] as const) {
      expect(getSeasonalStatus('Tomates maduros', region, 11)).toBe('estimated-in-season');
    }
    expect(getSeasonalStatus('batatas inglesas cozidas', 'Sul', 2)).toBe('estimated-in-season');
    expect(getSeasonalStatus('Molho feito com tomates', 'Sul', 11)).toBe('estimated-in-season');
  });

  it('returns unknown without a region or for invalid months', () => {
    expect(getSeasonalStatus('tomate', null, 4)).toBe('unknown');
    expect(getSeasonalStatus('tomate', 'Sul', 13)).toBe('unknown');
  });
});
