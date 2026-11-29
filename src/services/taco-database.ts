// Nutrients are per 100 g of edible portion. Source: TACO, 4th revised and expanded edition, Table 1 (NEPA/Unicamp, 2011).
// Reproduction is permitted when the source is cited. TACO traces (Tr) are represented as 0; rows with NA macros are omitted.
export type TacoFood = {
  id: number;
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

export const tacoFoods: TacoFood[] = [
  {
    "id": 1,
    "name": "Arroz, integral, cozido",
    "kcal": 124.0,
    "protein": 2.6,
    "carbs": 25.8,
    "fat": 1.0
  },
  {
    "id": 2,
    "name": "Arroz, integral, cru",
    "kcal": 360.0,
    "protein": 7.3,
    "carbs": 77.5,
    "fat": 1.9
  },
  {
    "id": 3,
    "name": "Arroz, tipo 1, cozido",
    "kcal": 128.0,
    "protein": 2.5,
    "carbs": 28.1,
    "fat": 0.2
  },
  {
    "id": 4,
    "name": "Arroz, tipo 1, cru",
    "kcal": 358.0,
    "protein": 7.2,
    "carbs": 78.8,
    "fat": 0.3
  },
  {
    "id": 5,
    "name": "Arroz, tipo 2, cozido",
    "kcal": 130.0,
    "protein": 2.6,
    "carbs": 28.2,
    "fat": 0.4
  },
  {
    "id": 6,
    "name": "Arroz, tipo 2, cru",
    "kcal": 358.0,
    "protein": 7.2,
    "carbs": 78.9,
    "fat": 0.3
  },
  {
    "id": 7,
    "name": "Aveia, flocos, crua",
    "kcal": 394.0,
    "protein": 13.9,
    "carbs": 66.6,
    "fat": 8.5
  },
  {
    "id": 8,
    "name": "Biscoito, doce, maisena",
    "kcal": 443.0,
    "protein": 8.1,
    "carbs": 75.2,
    "fat": 12.0
  },
  {
    "id": 9,
    "name": "Biscoito, doce, recheado com chocolate",
    "kcal": 472.0,
    "protein": 6.4,
    "carbs": 70.5,
    "fat": 19.6
  },
  {
    "id": 10,
    "name": "Biscoito, doce, recheado com morango",
    "kcal": 471.0,
    "protein": 5.7,
    "carbs": 71.0,
    "fat": 19.6
  },
  {
    "id": 11,
    "name": "Biscoito, doce, wafer, recheado de chocolate",
    "kcal": 502.0,
    "protein": 5.6,
    "carbs": 67.5,
    "fat": 24.7
  },
  {
    "id": 12,
    "name": "Biscoito, doce, wafer, recheado de morango",
    "kcal": 513.0,
    "protein": 4.5,
    "carbs": 67.4,
    "fat": 26.4
  },
  {
    "id": 13,
    "name": "Biscoito, salgado, cream cracker",
    "kcal": 432.0,
    "protein": 10.1,
    "carbs": 68.7,
    "fat": 14.4
  },
  {
    "id": 14,
    "name": "Bolo, mistura para",
    "kcal": 419.0,
    "protein": 6.2,
    "carbs": 84.7,
    "fat": 6.1
  },
  {
    "id": 15,
    "name": "Bolo, pronto, aipim",
    "kcal": 324.0,
    "protein": 4.4,
    "carbs": 47.9,
    "fat": 12.7
  },
  {
    "id": 16,
    "name": "Bolo, pronto, chocolate",
    "kcal": 410.0,
    "protein": 6.2,
    "carbs": 54.7,
    "fat": 18.5
  },
  {
    "id": 17,
    "name": "Bolo, pronto, coco",
    "kcal": 333.0,
    "protein": 5.7,
    "carbs": 52.3,
    "fat": 11.3
  },
  {
    "id": 18,
    "name": "Bolo, pronto, milho",
    "kcal": 311.0,
    "protein": 4.8,
    "carbs": 45.1,
    "fat": 12.4
  },
  {
    "id": 19,
    "name": "Canjica, branca, crua",
    "kcal": 358.0,
    "protein": 7.2,
    "carbs": 78.1,
    "fat": 1.0
  },
  {
    "id": 20,
    "name": "Canjica, com leite integral",
    "kcal": 112.0,
    "protein": 2.4,
    "carbs": 23.6,
    "fat": 1.2
  },
  {
    "id": 21,
    "name": "Cereais, milho, flocos, com sal",
    "kcal": 370.0,
    "protein": 7.3,
    "carbs": 80.8,
    "fat": 1.6
  },
  {
    "id": 22,
    "name": "Cereais, milho, flocos, sem sal",
    "kcal": 363.0,
    "protein": 6.9,
    "carbs": 80.4,
    "fat": 1.2
  },
  {
    "id": 23,
    "name": "Cereais, mingau, milho, infantil",
    "kcal": 394.0,
    "protein": 6.4,
    "carbs": 87.3,
    "fat": 1.1
  },
  {
    "id": 24,
    "name": "Cereais, mistura para vitamina, trigo, cevada e aveia",
    "kcal": 381.0,
    "protein": 8.9,
    "carbs": 81.6,
    "fat": 2.1
  },
  {
    "id": 25,
    "name": "Cereal matinal, milho",
    "kcal": 365.0,
    "protein": 7.2,
    "carbs": 83.8,
    "fat": 1.0
  },
  {
    "id": 26,
    "name": "Cereal matinal, milho, açúcar",
    "kcal": 377.0,
    "protein": 4.7,
    "carbs": 88.8,
    "fat": 0.7
  },
  {
    "id": 27,
    "name": "Creme de arroz, pó",
    "kcal": 386.0,
    "protein": 7.0,
    "carbs": 83.9,
    "fat": 1.2
  },
  {
    "id": 28,
    "name": "Creme de milho, pó",
    "kcal": 333.0,
    "protein": 4.8,
    "carbs": 86.1,
    "fat": 1.6
  },
  {
    "id": 29,
    "name": "Curau, milho verde",
    "kcal": 78.0,
    "protein": 2.4,
    "carbs": 13.9,
    "fat": 1.6
  },
  {
    "id": 30,
    "name": "Curau, milho verde, mistura para",
    "kcal": 402.0,
    "protein": 2.2,
    "carbs": 79.8,
    "fat": 13.4
  },
  {
    "id": 31,
    "name": "Farinha, de arroz, enriquecida",
    "kcal": 363.0,
    "protein": 1.3,
    "carbs": 85.5,
    "fat": 0.3
  },
  {
    "id": 32,
    "name": "Farinha, de centeio, integral",
    "kcal": 336.0,
    "protein": 12.5,
    "carbs": 73.3,
    "fat": 1.8
  },
  {
    "id": 33,
    "name": "Farinha, de milho, amarela",
    "kcal": 351.0,
    "protein": 7.2,
    "carbs": 79.1,
    "fat": 1.5
  },
  {
    "id": 34,
    "name": "Farinha, de rosca",
    "kcal": 371.0,
    "protein": 11.4,
    "carbs": 75.8,
    "fat": 1.5
  },
  {
    "id": 35,
    "name": "Farinha, de trigo",
    "kcal": 360.0,
    "protein": 9.8,
    "carbs": 75.1,
    "fat": 1.4
  },
  {
    "id": 36,
    "name": "Farinha, láctea, de cereais",
    "kcal": 415.0,
    "protein": 11.9,
    "carbs": 77.8,
    "fat": 5.8
  },
  {
    "id": 37,
    "name": "Lasanha, massa fresca, cozida",
    "kcal": 164.0,
    "protein": 5.8,
    "carbs": 32.5,
    "fat": 1.2
  },
  {
    "id": 38,
    "name": "Lasanha, massa fresca, crua",
    "kcal": 220.0,
    "protein": 7.0,
    "carbs": 45.1,
    "fat": 1.3
  },
  {
    "id": 39,
    "name": "Macarrão, instantâneo",
    "kcal": 436.0,
    "protein": 8.8,
    "carbs": 62.4,
    "fat": 17.2
  },
  {
    "id": 40,
    "name": "Macarrão, trigo, cru",
    "kcal": 371.0,
    "protein": 10.0,
    "carbs": 77.9,
    "fat": 1.3
  },
  {
    "id": 41,
    "name": "Macarrão, trigo, cru, com ovos",
    "kcal": 371.0,
    "protein": 10.3,
    "carbs": 76.6,
    "fat": 2.0
  },
  {
    "id": 42,
    "name": "Milho, amido, cru",
    "kcal": 361.0,
    "protein": 0.6,
    "carbs": 87.1,
    "fat": 0.0
  },
  {
    "id": 43,
    "name": "Milho, fubá, cru",
    "kcal": 353.0,
    "protein": 7.2,
    "carbs": 78.9,
    "fat": 1.9
  },
  {
    "id": 44,
    "name": "Milho, verde, cru",
    "kcal": 138.0,
    "protein": 6.6,
    "carbs": 28.6,
    "fat": 0.6
  },
  {
    "id": 45,
    "name": "Milho, verde, enlatado, drenado",
    "kcal": 98.0,
    "protein": 3.2,
    "carbs": 17.1,
    "fat": 2.4
  },
  {
    "id": 46,
    "name": "Mingau tradicional, pó",
    "kcal": 373.0,
    "protein": 0.6,
    "carbs": 89.3,
    "fat": 0.4
  },
  {
    "id": 47,
    "name": "Pamonha, barra para cozimento, pré-cozida",
    "kcal": 171.0,
    "protein": 2.6,
    "carbs": 30.7,
    "fat": 4.8
  },
  {
    "id": 48,
    "name": "Pão, aveia, forma",
    "kcal": 343.0,
    "protein": 12.4,
    "carbs": 59.6,
    "fat": 5.7
  },
  {
    "id": 49,
    "name": "Pão, de soja",
    "kcal": 309.0,
    "protein": 11.3,
    "carbs": 56.5,
    "fat": 3.6
  },
  {
    "id": 50,
    "name": "Pão, glúten, forma",
    "kcal": 253.0,
    "protein": 12.0,
    "carbs": 44.1,
    "fat": 2.7
  },
  {
    "id": 51,
    "name": "Pão, milho, forma",
    "kcal": 292.0,
    "protein": 8.3,
    "carbs": 56.4,
    "fat": 3.1
  },
  {
    "id": 52,
    "name": "Pão, trigo, forma, integral",
    "kcal": 253.0,
    "protein": 9.4,
    "carbs": 49.9,
    "fat": 3.7
  },
  {
    "id": 53,
    "name": "Pão, trigo, francês",
    "kcal": 300.0,
    "protein": 8.0,
    "carbs": 58.6,
    "fat": 3.1
  },
  {
    "id": 54,
    "name": "Pão, trigo, sovado",
    "kcal": 311.0,
    "protein": 8.4,
    "carbs": 61.5,
    "fat": 2.8
  },
  {
    "id": 55,
    "name": "Pastel, de carne, cru",
    "kcal": 289.0,
    "protein": 10.7,
    "carbs": 42.0,
    "fat": 8.8
  },
  {
    "id": 56,
    "name": "Pastel, de carne, frito",
    "kcal": 388.0,
    "protein": 10.1,
    "carbs": 43.8,
    "fat": 20.1
  },
  {
    "id": 57,
    "name": "Pastel, de queijo, cru",
    "kcal": 308.0,
    "protein": 9.9,
    "carbs": 45.9,
    "fat": 9.6
  },
  {
    "id": 58,
    "name": "Pastel, de queijo, frito",
    "kcal": 422.0,
    "protein": 8.7,
    "carbs": 48.1,
    "fat": 22.7
  },
  {
    "id": 59,
    "name": "Pastel, massa, crua",
    "kcal": 310.0,
    "protein": 6.9,
    "carbs": 57.4,
    "fat": 5.5
  },
  {
    "id": 60,
    "name": "Pastel, massa, frita",
    "kcal": 570.0,
    "protein": 6.0,
    "carbs": 49.3,
    "fat": 40.9
  },
  {
    "id": 61,
    "name": "Pipoca, com óleo de soja, sem sal",
    "kcal": 448.0,
    "protein": 9.9,
    "carbs": 70.3,
    "fat": 15.9
  },
  {
    "id": 62,
    "name": "Polenta, pré-cozida",
    "kcal": 103.0,
    "protein": 2.3,
    "carbs": 23.3,
    "fat": 0.3
  },
  {
    "id": 63,
    "name": "Torrada, pão francês",
    "kcal": 377.0,
    "protein": 10.5,
    "carbs": 74.6,
    "fat": 3.3
  },
  {
    "id": 64,
    "name": "Abóbora, cabotian, cozida",
    "kcal": 48.0,
    "protein": 1.4,
    "carbs": 10.8,
    "fat": 0.7
  },
  {
    "id": 65,
    "name": "Abóbora, cabotian, crua",
    "kcal": 39.0,
    "protein": 1.7,
    "carbs": 8.4,
    "fat": 0.5
  },
  {
    "id": 66,
    "name": "Abóbora, menina brasileira, crua",
    "kcal": 14.0,
    "protein": 0.6,
    "carbs": 3.3,
    "fat": 0.0
  },
  {
    "id": 67,
    "name": "Abóbora, moranga, crua",
    "kcal": 12.0,
    "protein": 1.0,
    "carbs": 2.7,
    "fat": 0.1
  },
  {
    "id": 68,
    "name": "Abóbora, moranga, refogada",
    "kcal": 29.0,
    "protein": 0.4,
    "carbs": 6.0,
    "fat": 0.8
  },
  {
    "id": 69,
    "name": "Abobora, pescoço, crua",
    "kcal": 24.0,
    "protein": 0.7,
    "carbs": 6.1,
    "fat": 0.1
  },
  {
    "id": 70,
    "name": "Abobrinha, italiana, cozida",
    "kcal": 15.0,
    "protein": 1.1,
    "carbs": 3.0,
    "fat": 0.2
  },
  {
    "id": 71,
    "name": "Abobrinha, italiana, crua",
    "kcal": 19.0,
    "protein": 1.1,
    "carbs": 4.3,
    "fat": 0.1
  },
  {
    "id": 72,
    "name": "Abobrinha, italiana, refogada",
    "kcal": 24.0,
    "protein": 1.1,
    "carbs": 4.2,
    "fat": 0.8
  },
  {
    "id": 73,
    "name": "Abobrinha, paulista, crua",
    "kcal": 31.0,
    "protein": 0.6,
    "carbs": 7.9,
    "fat": 0.1
  },
  {
    "id": 74,
    "name": "Acelga, crua",
    "kcal": 21.0,
    "protein": 1.4,
    "carbs": 4.6,
    "fat": 0.1
  },
  {
    "id": 75,
    "name": "Agrião, cru",
    "kcal": 17.0,
    "protein": 2.7,
    "carbs": 2.3,
    "fat": 0.2
  },
  {
    "id": 76,
    "name": "Aipo, cru",
    "kcal": 19.0,
    "protein": 0.8,
    "carbs": 4.3,
    "fat": 0.1
  },
  {
    "id": 77,
    "name": "Alface, americana, crua",
    "kcal": 9.0,
    "protein": 0.6,
    "carbs": 1.7,
    "fat": 0.1
  },
  {
    "id": 78,
    "name": "Alface, crespa, crua",
    "kcal": 11.0,
    "protein": 1.3,
    "carbs": 1.7,
    "fat": 0.2
  },
  {
    "id": 79,
    "name": "Alface, lisa, crua",
    "kcal": 14.0,
    "protein": 1.7,
    "carbs": 2.4,
    "fat": 0.1
  },
  {
    "id": 80,
    "name": "Alface, roxa, crua",
    "kcal": 13.0,
    "protein": 0.9,
    "carbs": 2.5,
    "fat": 0.2
  },
  {
    "id": 81,
    "name": "Alfavaca, crua",
    "kcal": 29.0,
    "protein": 2.7,
    "carbs": 5.2,
    "fat": 0.5
  },
  {
    "id": 82,
    "name": "Alho, cru",
    "kcal": 113.0,
    "protein": 7.0,
    "carbs": 23.9,
    "fat": 0.2
  },
  {
    "id": 83,
    "name": "Alho-poró, cru",
    "kcal": 32.0,
    "protein": 1.4,
    "carbs": 6.9,
    "fat": 0.1
  },
  {
    "id": 84,
    "name": "Almeirão, cru",
    "kcal": 18.0,
    "protein": 1.8,
    "carbs": 3.3,
    "fat": 0.2
  },
  {
    "id": 85,
    "name": "Almeirão, refogado",
    "kcal": 65.0,
    "protein": 1.7,
    "carbs": 5.7,
    "fat": 4.8
  },
  {
    "id": 86,
    "name": "Batata, baroa, cozida",
    "kcal": 80.0,
    "protein": 0.9,
    "carbs": 18.9,
    "fat": 0.2
  },
  {
    "id": 87,
    "name": "Batata, baroa, crua",
    "kcal": 101.0,
    "protein": 1.0,
    "carbs": 24.0,
    "fat": 0.2
  },
  {
    "id": 88,
    "name": "Batata, doce, cozida",
    "kcal": 77.0,
    "protein": 0.6,
    "carbs": 18.4,
    "fat": 0.1
  },
  {
    "id": 89,
    "name": "Batata, doce, crua",
    "kcal": 118.0,
    "protein": 1.3,
    "carbs": 28.2,
    "fat": 0.1
  },
  {
    "id": 90,
    "name": "Batata, frita, tipo chips, industrializada",
    "kcal": 543.0,
    "protein": 5.6,
    "carbs": 51.2,
    "fat": 36.6
  },
  {
    "id": 91,
    "name": "Batata, inglesa, cozida",
    "kcal": 52.0,
    "protein": 1.2,
    "carbs": 11.9,
    "fat": 0.0
  },
  {
    "id": 92,
    "name": "Batata, inglesa, crua",
    "kcal": 64.0,
    "protein": 1.8,
    "carbs": 14.7,
    "fat": 0.0
  },
  {
    "id": 93,
    "name": "Batata, inglesa, frita",
    "kcal": 267.0,
    "protein": 5.0,
    "carbs": 35.6,
    "fat": 13.1
  },
  {
    "id": 94,
    "name": "Batata, inglesa, sauté",
    "kcal": 68.0,
    "protein": 1.3,
    "carbs": 14.1,
    "fat": 0.9
  },
  {
    "id": 95,
    "name": "Berinjela, cozida",
    "kcal": 19.0,
    "protein": 0.7,
    "carbs": 4.5,
    "fat": 0.1
  },
  {
    "id": 96,
    "name": "Berinjela, crua",
    "kcal": 20.0,
    "protein": 1.2,
    "carbs": 4.4,
    "fat": 0.1
  },
  {
    "id": 97,
    "name": "Beterraba, cozida",
    "kcal": 32.0,
    "protein": 1.3,
    "carbs": 7.2,
    "fat": 0.1
  },
  {
    "id": 98,
    "name": "Beterraba, crua",
    "kcal": 49.0,
    "protein": 1.9,
    "carbs": 11.1,
    "fat": 0.1
  },
  {
    "id": 99,
    "name": "Biscoito, polvilho doce",
    "kcal": 438.0,
    "protein": 1.3,
    "carbs": 80.5,
    "fat": 12.2
  },
  {
    "id": 100,
    "name": "Brócolis, cozido",
    "kcal": 25.0,
    "protein": 2.1,
    "carbs": 4.4,
    "fat": 0.5
  },
  {
    "id": 101,
    "name": "Brócolis, cru",
    "kcal": 25.0,
    "protein": 3.6,
    "carbs": 4.0,
    "fat": 0.3
  },
  {
    "id": 102,
    "name": "Cará, cozido",
    "kcal": 78.0,
    "protein": 1.5,
    "carbs": 18.9,
    "fat": 0.1
  },
  {
    "id": 103,
    "name": "Cará, cru",
    "kcal": 96.0,
    "protein": 2.3,
    "carbs": 23.0,
    "fat": 0.1
  },
  {
    "id": 104,
    "name": "Caruru, cru",
    "kcal": 34.0,
    "protein": 3.2,
    "carbs": 6.0,
    "fat": 0.6
  },
  {
    "id": 105,
    "name": "Catalonha, crua",
    "kcal": 24.0,
    "protein": 1.9,
    "carbs": 4.8,
    "fat": 0.3
  },
  {
    "id": 106,
    "name": "Catalonha, refogada",
    "kcal": 63.0,
    "protein": 2.0,
    "carbs": 4.8,
    "fat": 4.8
  },
  {
    "id": 107,
    "name": "Cebola, crua",
    "kcal": 39.0,
    "protein": 1.7,
    "carbs": 8.9,
    "fat": 0.1
  },
  {
    "id": 108,
    "name": "Cebolinha, crua",
    "kcal": 20.0,
    "protein": 1.9,
    "carbs": 3.4,
    "fat": 0.4
  },
  {
    "id": 109,
    "name": "Cenoura, cozida",
    "kcal": 30.0,
    "protein": 0.8,
    "carbs": 6.7,
    "fat": 0.2
  },
  {
    "id": 110,
    "name": "Cenoura, crua",
    "kcal": 34.0,
    "protein": 1.3,
    "carbs": 7.7,
    "fat": 0.2
  },
  {
    "id": 111,
    "name": "Chicória, crua",
    "kcal": 14.0,
    "protein": 1.1,
    "carbs": 2.9,
    "fat": 0.1
  },
  {
    "id": 112,
    "name": "Chuchu, cozido",
    "kcal": 19.0,
    "protein": 0.4,
    "carbs": 4.8,
    "fat": 0.0
  },
  {
    "id": 113,
    "name": "Chuchu, cru",
    "kcal": 17.0,
    "protein": 0.7,
    "carbs": 4.1,
    "fat": 0.1
  },
  {
    "id": 114,
    "name": "Coentro, folhas desidratadas",
    "kcal": 309.0,
    "protein": 20.9,
    "carbs": 48.0,
    "fat": 10.4
  },
  {
    "id": 115,
    "name": "Couve, manteiga, crua",
    "kcal": 27.0,
    "protein": 2.9,
    "carbs": 4.3,
    "fat": 0.5
  },
  {
    "id": 116,
    "name": "Couve, manteiga, refogada",
    "kcal": 90.0,
    "protein": 1.7,
    "carbs": 8.7,
    "fat": 6.6
  },
  {
    "id": 117,
    "name": "Couve-flor, crua",
    "kcal": 23.0,
    "protein": 1.9,
    "carbs": 4.5,
    "fat": 0.2
  },
  {
    "id": 118,
    "name": "Couve-flor, cozida",
    "kcal": 19.0,
    "protein": 1.2,
    "carbs": 3.9,
    "fat": 0.3
  },
  {
    "id": 119,
    "name": "Espinafre, Nova Zelândia, cru",
    "kcal": 16.0,
    "protein": 2.0,
    "carbs": 2.6,
    "fat": 0.2
  },
  {
    "id": 120,
    "name": "Espinafre, Nova Zelândia, refogado",
    "kcal": 67.0,
    "protein": 2.7,
    "carbs": 4.2,
    "fat": 5.4
  },
  {
    "id": 121,
    "name": "Farinha, de mandioca, crua",
    "kcal": 361.0,
    "protein": 1.6,
    "carbs": 87.9,
    "fat": 0.3
  },
  {
    "id": 122,
    "name": "Farinha, de mandioca, torrada",
    "kcal": 365.0,
    "protein": 1.2,
    "carbs": 89.2,
    "fat": 0.3
  },
  {
    "id": 123,
    "name": "Farinha, de puba",
    "kcal": 360.0,
    "protein": 1.6,
    "carbs": 87.3,
    "fat": 0.5
  },
  {
    "id": 124,
    "name": "Fécula, de mandioca",
    "kcal": 331.0,
    "protein": 0.5,
    "carbs": 81.1,
    "fat": 0.3
  },
  {
    "id": 125,
    "name": "Feijão, broto, cru",
    "kcal": 39.0,
    "protein": 4.2,
    "carbs": 7.8,
    "fat": 0.1
  },
  {
    "id": 126,
    "name": "Inhame, cru",
    "kcal": 97.0,
    "protein": 2.1,
    "carbs": 23.2,
    "fat": 0.2
  },
  {
    "id": 127,
    "name": "Jiló, cru",
    "kcal": 27.0,
    "protein": 1.4,
    "carbs": 6.2,
    "fat": 0.2
  },
  {
    "id": 128,
    "name": "Jurubeba, crua",
    "kcal": 126.0,
    "protein": 4.4,
    "carbs": 23.1,
    "fat": 3.9
  },
  {
    "id": 129,
    "name": "Mandioca, cozida",
    "kcal": 125.0,
    "protein": 0.6,
    "carbs": 30.1,
    "fat": 0.3
  },
  {
    "id": 130,
    "name": "Mandioca, crua",
    "kcal": 151.0,
    "protein": 1.1,
    "carbs": 36.2,
    "fat": 0.3
  },
  {
    "id": 131,
    "name": "Mandioca, farofa, temperada",
    "kcal": 406.0,
    "protein": 2.1,
    "carbs": 80.3,
    "fat": 9.1
  },
  {
    "id": 132,
    "name": "Mandioca, frita",
    "kcal": 300.0,
    "protein": 1.4,
    "carbs": 50.3,
    "fat": 11.2
  },
  {
    "id": 133,
    "name": "Manjericão, cru",
    "kcal": 21.0,
    "protein": 2.0,
    "carbs": 3.6,
    "fat": 0.4
  },
  {
    "id": 134,
    "name": "Maxixe, cru",
    "kcal": 14.0,
    "protein": 1.4,
    "carbs": 2.7,
    "fat": 0.1
  },
  {
    "id": 135,
    "name": "Mostarda, folha, crua",
    "kcal": 18.0,
    "protein": 2.1,
    "carbs": 3.2,
    "fat": 0.2
  },
  {
    "id": 136,
    "name": "Nhoque, batata, cozido",
    "kcal": 181.0,
    "protein": 5.9,
    "carbs": 36.8,
    "fat": 1.9
  },
  {
    "id": 137,
    "name": "Nabo, cru",
    "kcal": 18.0,
    "protein": 1.2,
    "carbs": 4.1,
    "fat": 0.1
  },
  {
    "id": 138,
    "name": "Palmito, juçara, em conserva",
    "kcal": 23.0,
    "protein": 1.8,
    "carbs": 4.3,
    "fat": 0.4
  },
  {
    "id": 139,
    "name": "Palmito, pupunha, em conserva",
    "kcal": 29.0,
    "protein": 2.5,
    "carbs": 5.5,
    "fat": 0.5
  },
  {
    "id": 140,
    "name": "Pão, de queijo, assado",
    "kcal": 363.0,
    "protein": 5.1,
    "carbs": 34.2,
    "fat": 24.6
  },
  {
    "id": 141,
    "name": "Pão, de queijo, cru",
    "kcal": 295.0,
    "protein": 3.6,
    "carbs": 38.5,
    "fat": 14.0
  },
  {
    "id": 142,
    "name": "Pepino, cru",
    "kcal": 10.0,
    "protein": 0.9,
    "carbs": 2.0,
    "fat": 0.0
  },
  {
    "id": 143,
    "name": "Pimentão, amarelo, cru",
    "kcal": 28.0,
    "protein": 1.2,
    "carbs": 6.0,
    "fat": 0.4
  },
  {
    "id": 144,
    "name": "Pimentão, verde, cru",
    "kcal": 21.0,
    "protein": 1.1,
    "carbs": 4.9,
    "fat": 0.2
  },
  {
    "id": 145,
    "name": "Pimentão, vermelho, cru",
    "kcal": 23.0,
    "protein": 1.0,
    "carbs": 5.5,
    "fat": 0.1
  },
  {
    "id": 146,
    "name": "Polvilho, doce",
    "kcal": 351.0,
    "protein": 0.4,
    "carbs": 86.8,
    "fat": 0.0
  },
  {
    "id": 147,
    "name": "Quiabo, cru",
    "kcal": 30.0,
    "protein": 1.9,
    "carbs": 6.4,
    "fat": 0.3
  },
  {
    "id": 148,
    "name": "Rabanete, cru",
    "kcal": 14.0,
    "protein": 1.4,
    "carbs": 2.7,
    "fat": 0.1
  },
  {
    "id": 149,
    "name": "Repolho, branco, cru",
    "kcal": 17.0,
    "protein": 0.9,
    "carbs": 3.9,
    "fat": 0.1
  },
  {
    "id": 150,
    "name": "Repolho, roxo, cru",
    "kcal": 31.0,
    "protein": 1.9,
    "carbs": 7.2,
    "fat": 0.1
  },
  {
    "id": 151,
    "name": "Repolho, roxo, refogado",
    "kcal": 42.0,
    "protein": 1.8,
    "carbs": 7.6,
    "fat": 1.2
  },
  {
    "id": 152,
    "name": "Rúcula, crua",
    "kcal": 13.0,
    "protein": 1.8,
    "carbs": 2.2,
    "fat": 0.1
  },
  {
    "id": 153,
    "name": "Salsa, crua",
    "kcal": 33.0,
    "protein": 3.3,
    "carbs": 5.7,
    "fat": 0.6
  },
  {
    "id": 154,
    "name": "Seleta de legumes, enlatada",
    "kcal": 57.0,
    "protein": 3.4,
    "carbs": 12.7,
    "fat": 0.4
  },
  {
    "id": 155,
    "name": "Serralha, crua",
    "kcal": 30.0,
    "protein": 2.7,
    "carbs": 4.9,
    "fat": 0.7
  },
  {
    "id": 156,
    "name": "Taioba, crua",
    "kcal": 34.0,
    "protein": 2.9,
    "carbs": 5.4,
    "fat": 0.9
  },
  {
    "id": 157,
    "name": "Tomate, com semente, cru",
    "kcal": 15.0,
    "protein": 1.1,
    "carbs": 3.1,
    "fat": 0.2
  },
  {
    "id": 158,
    "name": "Tomate, extrato",
    "kcal": 61.0,
    "protein": 2.4,
    "carbs": 15.0,
    "fat": 0.2
  },
  {
    "id": 159,
    "name": "Tomate, molho industrializado",
    "kcal": 38.0,
    "protein": 1.4,
    "carbs": 7.7,
    "fat": 0.9
  },
  {
    "id": 160,
    "name": "Tomate, purê",
    "kcal": 28.0,
    "protein": 1.4,
    "carbs": 6.9,
    "fat": 0.0
  },
  {
    "id": 161,
    "name": "Tomate, salada",
    "kcal": 21.0,
    "protein": 0.8,
    "carbs": 5.1,
    "fat": 0.0
  },
  {
    "id": 162,
    "name": "Vagem, crua",
    "kcal": 25.0,
    "protein": 1.8,
    "carbs": 5.3,
    "fat": 0.2
  },
  {
    "id": 163,
    "name": "Abacate, cru",
    "kcal": 96.0,
    "protein": 1.2,
    "carbs": 6.0,
    "fat": 8.4
  },
  {
    "id": 164,
    "name": "Abacaxi, cru",
    "kcal": 48.0,
    "protein": 0.9,
    "carbs": 12.3,
    "fat": 0.1
  },
  {
    "id": 165,
    "name": "Abacaxi, polpa, congelada",
    "kcal": 31.0,
    "protein": 0.5,
    "carbs": 7.8,
    "fat": 0.1
  },
  {
    "id": 166,
    "name": "Abiu, cru",
    "kcal": 62.0,
    "protein": 0.8,
    "carbs": 14.9,
    "fat": 0.7
  },
  {
    "id": 167,
    "name": "Açaí, polpa, com xarope de guaraná e glucose",
    "kcal": 110.0,
    "protein": 0.7,
    "carbs": 21.5,
    "fat": 3.7
  },
  {
    "id": 168,
    "name": "Açaí, polpa, congelada",
    "kcal": 58.0,
    "protein": 0.8,
    "carbs": 6.2,
    "fat": 3.9
  },
  {
    "id": 169,
    "name": "Acerola, crua",
    "kcal": 33.0,
    "protein": 0.9,
    "carbs": 8.0,
    "fat": 0.2
  },
  {
    "id": 170,
    "name": "Acerola, polpa, congelada",
    "kcal": 22.0,
    "protein": 0.6,
    "carbs": 5.5,
    "fat": 0.0
  },
  {
    "id": 171,
    "name": "Ameixa, calda, enlatada",
    "kcal": 183.0,
    "protein": 0.4,
    "carbs": 46.9,
    "fat": 0.0
  },
  {
    "id": 172,
    "name": "Ameixa, crua",
    "kcal": 53.0,
    "protein": 0.8,
    "carbs": 13.9,
    "fat": 0.0
  },
  {
    "id": 173,
    "name": "Ameixa, em calda, enlatada, drenada",
    "kcal": 177.0,
    "protein": 1.0,
    "carbs": 47.7,
    "fat": 0.3
  },
  {
    "id": 174,
    "name": "Atemóia, crua",
    "kcal": 97.0,
    "protein": 1.0,
    "carbs": 25.3,
    "fat": 0.3
  },
  {
    "id": 175,
    "name": "Banana, da terra, crua",
    "kcal": 128.0,
    "protein": 1.4,
    "carbs": 33.7,
    "fat": 0.2
  },
  {
    "id": 176,
    "name": "Banana, doce em barra",
    "kcal": 280.0,
    "protein": 2.2,
    "carbs": 75.7,
    "fat": 0.1
  },
  {
    "id": 177,
    "name": "Banana, figo, crua",
    "kcal": 105.0,
    "protein": 1.1,
    "carbs": 27.8,
    "fat": 0.1
  },
  {
    "id": 178,
    "name": "Banana, maçã, crua",
    "kcal": 87.0,
    "protein": 1.8,
    "carbs": 22.3,
    "fat": 0.1
  },
  {
    "id": 179,
    "name": "Banana, nanica, crua",
    "kcal": 92.0,
    "protein": 1.4,
    "carbs": 23.8,
    "fat": 0.1
  },
  {
    "id": 180,
    "name": "Banana, ouro, crua",
    "kcal": 112.0,
    "protein": 1.5,
    "carbs": 29.3,
    "fat": 0.2
  },
  {
    "id": 181,
    "name": "Banana, pacova, crua",
    "kcal": 78.0,
    "protein": 1.2,
    "carbs": 20.3,
    "fat": 0.1
  },
  {
    "id": 182,
    "name": "Banana, prata, crua",
    "kcal": 98.0,
    "protein": 1.3,
    "carbs": 26.0,
    "fat": 0.1
  },
  {
    "id": 183,
    "name": "Cacau, cru",
    "kcal": 74.0,
    "protein": 1.0,
    "carbs": 19.4,
    "fat": 0.1
  },
  {
    "id": 184,
    "name": "Cajá-Manga, cru",
    "kcal": 46.0,
    "protein": 1.3,
    "carbs": 11.4,
    "fat": 0.0
  },
  {
    "id": 185,
    "name": "Cajá, polpa, congelada",
    "kcal": 26.0,
    "protein": 0.6,
    "carbs": 6.4,
    "fat": 0.2
  },
  {
    "id": 186,
    "name": "Caju, cru",
    "kcal": 43.0,
    "protein": 1.0,
    "carbs": 10.3,
    "fat": 0.3
  },
  {
    "id": 187,
    "name": "Caju, polpa, congelada",
    "kcal": 37.0,
    "protein": 0.5,
    "carbs": 9.4,
    "fat": 0.2
  },
  {
    "id": 188,
    "name": "Caju, suco concentrado, envasado",
    "kcal": 45.0,
    "protein": 0.4,
    "carbs": 10.7,
    "fat": 0.2
  },
  {
    "id": 189,
    "name": "Caqui, chocolate, cru",
    "kcal": 71.0,
    "protein": 0.4,
    "carbs": 19.3,
    "fat": 0.1
  },
  {
    "id": 190,
    "name": "Carambola, crua",
    "kcal": 46.0,
    "protein": 0.9,
    "carbs": 11.5,
    "fat": 0.2
  },
  {
    "id": 191,
    "name": "Ciriguela, crua",
    "kcal": 76.0,
    "protein": 1.4,
    "carbs": 18.9,
    "fat": 0.4
  },
  {
    "id": 192,
    "name": "Cupuaçu, cru",
    "kcal": 49.0,
    "protein": 1.2,
    "carbs": 10.4,
    "fat": 1.0
  },
  {
    "id": 193,
    "name": "Cupuaçu, polpa, congelada",
    "kcal": 49.0,
    "protein": 0.8,
    "carbs": 11.4,
    "fat": 0.6
  },
  {
    "id": 194,
    "name": "Figo, cru",
    "kcal": 41.0,
    "protein": 1.0,
    "carbs": 10.2,
    "fat": 0.2
  },
  {
    "id": 195,
    "name": "Figo, enlatado, em calda",
    "kcal": 184.0,
    "protein": 0.6,
    "carbs": 50.3,
    "fat": 0.2
  },
  {
    "id": 196,
    "name": "Fruta-pão, crua",
    "kcal": 67.0,
    "protein": 1.1,
    "carbs": 17.2,
    "fat": 0.2
  },
  {
    "id": 197,
    "name": "Goiaba, branca, com casca, crua",
    "kcal": 52.0,
    "protein": 0.9,
    "carbs": 12.4,
    "fat": 0.5
  },
  {
    "id": 198,
    "name": "Goiaba, doce em pasta",
    "kcal": 269.0,
    "protein": 0.6,
    "carbs": 74.1,
    "fat": 0.0
  },
  {
    "id": 199,
    "name": "Goiaba, doce, cascão",
    "kcal": 286.0,
    "protein": 0.4,
    "carbs": 78.7,
    "fat": 0.1
  },
  {
    "id": 200,
    "name": "Goiaba, vermelha, com casca, crua",
    "kcal": 54.0,
    "protein": 1.1,
    "carbs": 13.0,
    "fat": 0.4
  },
  {
    "id": 201,
    "name": "Graviola, crua",
    "kcal": 62.0,
    "protein": 0.8,
    "carbs": 15.8,
    "fat": 0.2
  },
  {
    "id": 202,
    "name": "Graviola, polpa, congelada",
    "kcal": 38.0,
    "protein": 0.6,
    "carbs": 9.8,
    "fat": 0.1
  },
  {
    "id": 203,
    "name": "Jabuticaba, crua",
    "kcal": 58.0,
    "protein": 0.6,
    "carbs": 15.3,
    "fat": 0.1
  },
  {
    "id": 204,
    "name": "Jaca, crua",
    "kcal": 88.0,
    "protein": 1.4,
    "carbs": 22.5,
    "fat": 0.3
  },
  {
    "id": 205,
    "name": "Jambo, cru",
    "kcal": 27.0,
    "protein": 0.9,
    "carbs": 6.5,
    "fat": 0.1
  },
  {
    "id": 206,
    "name": "Jamelão, cru",
    "kcal": 41.0,
    "protein": 0.5,
    "carbs": 10.6,
    "fat": 0.1
  },
  {
    "id": 207,
    "name": "Kiwi, cru",
    "kcal": 51.0,
    "protein": 1.3,
    "carbs": 11.5,
    "fat": 0.6
  },
  {
    "id": 208,
    "name": "Laranja, baía, crua",
    "kcal": 45.0,
    "protein": 1.0,
    "carbs": 11.5,
    "fat": 0.1
  },
  {
    "id": 209,
    "name": "Laranja, baía, suco",
    "kcal": 37.0,
    "protein": 0.7,
    "carbs": 8.7,
    "fat": 0.0
  },
  {
    "id": 210,
    "name": "Laranja, da terra, crua",
    "kcal": 51.0,
    "protein": 1.1,
    "carbs": 12.9,
    "fat": 0.2
  },
  {
    "id": 211,
    "name": "Laranja, da terra, suco",
    "kcal": 41.0,
    "protein": 0.7,
    "carbs": 9.6,
    "fat": 0.1
  },
  {
    "id": 212,
    "name": "Laranja, lima, crua",
    "kcal": 46.0,
    "protein": 1.1,
    "carbs": 11.5,
    "fat": 0.1
  },
  {
    "id": 213,
    "name": "Laranja, lima, suco",
    "kcal": 39.0,
    "protein": 0.7,
    "carbs": 9.2,
    "fat": 0.1
  },
  {
    "id": 214,
    "name": "Laranja, pêra, crua",
    "kcal": 37.0,
    "protein": 1.0,
    "carbs": 8.9,
    "fat": 0.1
  },
  {
    "id": 215,
    "name": "Laranja, pêra, suco",
    "kcal": 33.0,
    "protein": 0.7,
    "carbs": 7.6,
    "fat": 0.1
  },
  {
    "id": 216,
    "name": "Laranja, valência, crua",
    "kcal": 46.0,
    "protein": 0.8,
    "carbs": 11.7,
    "fat": 0.2
  },
  {
    "id": 217,
    "name": "Laranja, valência, suco",
    "kcal": 36.0,
    "protein": 0.5,
    "carbs": 8.6,
    "fat": 0.1
  },
  {
    "id": 218,
    "name": "Limão, cravo, suco",
    "kcal": 14.0,
    "protein": 0.3,
    "carbs": 5.2,
    "fat": 0.0
  },
  {
    "id": 219,
    "name": "Limão, galego, suco",
    "kcal": 22.0,
    "protein": 0.6,
    "carbs": 7.3,
    "fat": 0.1
  },
  {
    "id": 220,
    "name": "Limão, tahiti, cru",
    "kcal": 32.0,
    "protein": 0.9,
    "carbs": 11.1,
    "fat": 0.1
  },
  {
    "id": 221,
    "name": "Maçã, Argentina, com casca, crua",
    "kcal": 63.0,
    "protein": 0.2,
    "carbs": 16.6,
    "fat": 0.2
  },
  {
    "id": 222,
    "name": "Maçã, Fuji, com casca, crua",
    "kcal": 56.0,
    "protein": 0.3,
    "carbs": 15.2,
    "fat": 0.0
  },
  {
    "id": 223,
    "name": "Macaúba, crua",
    "kcal": 404.0,
    "protein": 2.1,
    "carbs": 13.9,
    "fat": 40.7
  },
  {
    "id": 224,
    "name": "Mamão, doce em calda, drenado",
    "kcal": 196.0,
    "protein": 0.2,
    "carbs": 54.0,
    "fat": 0.1
  },
  {
    "id": 225,
    "name": "Mamão, Formosa, cru",
    "kcal": 45.0,
    "protein": 0.8,
    "carbs": 11.6,
    "fat": 0.1
  },
  {
    "id": 226,
    "name": "Mamão, Papaia, cru",
    "kcal": 40.0,
    "protein": 0.5,
    "carbs": 10.4,
    "fat": 0.1
  },
  {
    "id": 227,
    "name": "Mamão verde, doce em calda, drenado",
    "kcal": 209.0,
    "protein": 0.3,
    "carbs": 57.6,
    "fat": 0.1
  },
  {
    "id": 228,
    "name": "Manga, Haden, crua",
    "kcal": 64.0,
    "protein": 0.4,
    "carbs": 16.7,
    "fat": 0.3
  },
  {
    "id": 229,
    "name": "Manga, Palmer, crua",
    "kcal": 72.0,
    "protein": 0.4,
    "carbs": 19.4,
    "fat": 0.2
  },
  {
    "id": 230,
    "name": "Manga, polpa, congelada",
    "kcal": 48.0,
    "protein": 0.4,
    "carbs": 12.5,
    "fat": 0.2
  },
  {
    "id": 231,
    "name": "Manga, Tommy Atkins, crua",
    "kcal": 51.0,
    "protein": 0.9,
    "carbs": 12.8,
    "fat": 0.2
  },
  {
    "id": 232,
    "name": "Maracujá, cru",
    "kcal": 68.0,
    "protein": 2.0,
    "carbs": 12.3,
    "fat": 2.1
  },
  {
    "id": 233,
    "name": "Maracujá, polpa, congelada",
    "kcal": 39.0,
    "protein": 0.8,
    "carbs": 9.6,
    "fat": 0.2
  },
  {
    "id": 234,
    "name": "Maracujá, suco concentrado, envasado",
    "kcal": 42.0,
    "protein": 0.8,
    "carbs": 9.6,
    "fat": 0.2
  },
  {
    "id": 235,
    "name": "Melancia, crua",
    "kcal": 33.0,
    "protein": 0.9,
    "carbs": 8.1,
    "fat": 0.0
  },
  {
    "id": 236,
    "name": "Melão, cru",
    "kcal": 29.0,
    "protein": 0.7,
    "carbs": 7.5,
    "fat": 0.0
  },
  {
    "id": 237,
    "name": "Mexerica, Murcote, crua",
    "kcal": 58.0,
    "protein": 0.9,
    "carbs": 14.9,
    "fat": 0.1
  },
  {
    "id": 238,
    "name": "Mexerica, Rio, crua",
    "kcal": 37.0,
    "protein": 0.7,
    "carbs": 9.3,
    "fat": 0.1
  },
  {
    "id": 239,
    "name": "Morango, cru",
    "kcal": 30.0,
    "protein": 0.9,
    "carbs": 6.8,
    "fat": 0.3
  },
  {
    "id": 240,
    "name": "Nêspera, crua",
    "kcal": 43.0,
    "protein": 0.3,
    "carbs": 11.5,
    "fat": 0.0
  },
  {
    "id": 241,
    "name": "Pequi, cru",
    "kcal": 205.0,
    "protein": 2.3,
    "carbs": 13.0,
    "fat": 18.0
  },
  {
    "id": 242,
    "name": "Pêra, Park, crua",
    "kcal": 61.0,
    "protein": 0.2,
    "carbs": 16.1,
    "fat": 0.2
  },
  {
    "id": 243,
    "name": "Pêra, Williams, crua",
    "kcal": 53.0,
    "protein": 0.6,
    "carbs": 14.0,
    "fat": 0.1
  },
  {
    "id": 244,
    "name": "Pêssego, Aurora, cru",
    "kcal": 36.0,
    "protein": 0.8,
    "carbs": 9.3,
    "fat": 0.0
  },
  {
    "id": 245,
    "name": "Pêssego, enlatado, em calda",
    "kcal": 63.0,
    "protein": 0.7,
    "carbs": 16.9,
    "fat": 0.0
  },
  {
    "id": 246,
    "name": "Pinha, crua",
    "kcal": 88.0,
    "protein": 1.5,
    "carbs": 22.4,
    "fat": 0.3
  },
  {
    "id": 247,
    "name": "Pitanga, crua",
    "kcal": 41.0,
    "protein": 0.9,
    "carbs": 10.2,
    "fat": 0.2
  },
  {
    "id": 248,
    "name": "Pitanga, polpa, congelada",
    "kcal": 19.0,
    "protein": 0.3,
    "carbs": 4.8,
    "fat": 0.1
  },
  {
    "id": 249,
    "name": "Romã, crua",
    "kcal": 56.0,
    "protein": 0.4,
    "carbs": 15.1,
    "fat": 0.0
  },
  {
    "id": 250,
    "name": "Tamarindo, cru",
    "kcal": 276.0,
    "protein": 3.2,
    "carbs": 72.5,
    "fat": 0.5
  },
  {
    "id": 251,
    "name": "Tangerina, Poncã, crua",
    "kcal": 38.0,
    "protein": 0.8,
    "carbs": 9.6,
    "fat": 0.1
  },
  {
    "id": 252,
    "name": "Tangerina, Poncã, suco",
    "kcal": 36.0,
    "protein": 0.5,
    "carbs": 8.8,
    "fat": 0.0
  },
  {
    "id": 253,
    "name": "Tucumã, cru",
    "kcal": 262.0,
    "protein": 2.1,
    "carbs": 26.5,
    "fat": 19.1
  },
  {
    "id": 254,
    "name": "Umbu, cru",
    "kcal": 37.0,
    "protein": 0.8,
    "carbs": 9.4,
    "fat": 0.0
  },
  {
    "id": 255,
    "name": "Umbu, polpa, congelada",
    "kcal": 34.0,
    "protein": 0.5,
    "carbs": 8.8,
    "fat": 0.1
  },
  {
    "id": 256,
    "name": "Uva, Itália, crua",
    "kcal": 53.0,
    "protein": 0.7,
    "carbs": 13.6,
    "fat": 0.2
  },
  {
    "id": 257,
    "name": "Uva, Rubi, crua",
    "kcal": 49.0,
    "protein": 0.6,
    "carbs": 12.7,
    "fat": 0.2
  },
  {
    "id": 258,
    "name": "Uva, suco concentrado, envasado",
    "kcal": 58.0,
    "protein": 0.0,
    "carbs": 14.7,
    "fat": 0.0
  },
  {
    "id": 261,
    "name": "Manteiga, com sal",
    "kcal": 726.0,
    "protein": 0.4,
    "carbs": 0.1,
    "fat": 82.4
  },
  {
    "id": 262,
    "name": "Manteiga, sem sal",
    "kcal": 758.0,
    "protein": 0.4,
    "carbs": 0.0,
    "fat": 86.0
  },
  {
    "id": 263,
    "name": "Margarina, com óleo hidrogenado, com sal (65% de lipídeos)",
    "kcal": 596.0,
    "protein": 0.0,
    "carbs": 0.0,
    "fat": 67.4
  },
  {
    "id": 264,
    "name": "Margarina, com óleo hidrogenado, sem sal (80% de lipídeos)",
    "kcal": 723.0,
    "protein": 0.0,
    "carbs": 0.0,
    "fat": 81.7
  },
  {
    "id": 265,
    "name": "Margarina, com óleo interesterificado, com sal (65%de lipídeos)",
    "kcal": 594.0,
    "protein": 0.0,
    "carbs": 0.0,
    "fat": 67.2
  },
  {
    "id": 266,
    "name": "Margarina, com óleo interesterificado, sem sal (65% de lipídeos)",
    "kcal": 593.0,
    "protein": 0.0,
    "carbs": 0.0,
    "fat": 67.1
  },
  {
    "id": 273,
    "name": "Abadejo, filé, congelado, assado",
    "kcal": 112.0,
    "protein": 23.5,
    "carbs": 0.0,
    "fat": 1.2
  },
  {
    "id": 274,
    "name": "Abadejo, filé, congelado,cozido",
    "kcal": 91.0,
    "protein": 19.3,
    "carbs": 0.0,
    "fat": 0.9
  },
  {
    "id": 275,
    "name": "Abadejo, filé, congelado, cru",
    "kcal": 59.0,
    "protein": 13.1,
    "carbs": 0.0,
    "fat": 0.4
  },
  {
    "id": 276,
    "name": "Abadejo, filé, congelado, grelhado",
    "kcal": 130.0,
    "protein": 27.6,
    "carbs": 0.0,
    "fat": 1.3
  },
  {
    "id": 277,
    "name": "Atum, conserva em óleo",
    "kcal": 166.0,
    "protein": 26.2,
    "carbs": 0.0,
    "fat": 6.0
  },
  {
    "id": 278,
    "name": "Atum, fresco, cru",
    "kcal": 118.0,
    "protein": 25.7,
    "carbs": 0.0,
    "fat": 0.9
  },
  {
    "id": 279,
    "name": "Bacalhau, salgado, cru",
    "kcal": 136.0,
    "protein": 29.0,
    "carbs": 0.0,
    "fat": 1.3
  },
  {
    "id": 280,
    "name": "Bacalhau, salgado, refogado",
    "kcal": 140.0,
    "protein": 24.0,
    "carbs": 1.2,
    "fat": 3.6
  },
  {
    "id": 281,
    "name": "Cação, posta, com farinha de trigo, frita",
    "kcal": 208.0,
    "protein": 25.0,
    "carbs": 3.1,
    "fat": 10.0
  },
  {
    "id": 282,
    "name": "Cação, posta, cozida",
    "kcal": 116.0,
    "protein": 25.6,
    "carbs": 0.0,
    "fat": 0.7
  },
  {
    "id": 283,
    "name": "Cação, posta, crua",
    "kcal": 83.0,
    "protein": 17.9,
    "carbs": 0.0,
    "fat": 0.8
  },
  {
    "id": 284,
    "name": "Camarão, Rio Grande, grande, cozido",
    "kcal": 90.0,
    "protein": 19.0,
    "carbs": 0.0,
    "fat": 1.0
  },
  {
    "id": 285,
    "name": "Camarão, Rio Grande, grande, cru",
    "kcal": 47.0,
    "protein": 10.0,
    "carbs": 0.0,
    "fat": 0.5
  },
  {
    "id": 286,
    "name": "Camarão, Sete Barbas, sem cabeça, com casca, frito",
    "kcal": 231.0,
    "protein": 18.4,
    "carbs": 2.9,
    "fat": 15.6
  },
  {
    "id": 287,
    "name": "Caranguejo, cozido",
    "kcal": 83.0,
    "protein": 18.5,
    "carbs": 0.0,
    "fat": 0.4
  },
  {
    "id": 288,
    "name": "Corimba, cru",
    "kcal": 128.0,
    "protein": 17.4,
    "carbs": 0.0,
    "fat": 6.0
  },
  {
    "id": 289,
    "name": "Corimbatá, assado",
    "kcal": 261.0,
    "protein": 19.9,
    "carbs": 0.0,
    "fat": 19.6
  },
  {
    "id": 290,
    "name": "Corimbatá, cozido",
    "kcal": 239.0,
    "protein": 20.1,
    "carbs": 0.0,
    "fat": 16.9
  },
  {
    "id": 291,
    "name": "Corvina de água doce, crua",
    "kcal": 101.0,
    "protein": 18.9,
    "carbs": 0.0,
    "fat": 2.2
  },
  {
    "id": 292,
    "name": "Corvina do mar, crua",
    "kcal": 94.0,
    "protein": 18.6,
    "carbs": 0.0,
    "fat": 1.6
  },
  {
    "id": 293,
    "name": "Corvina grande, assada",
    "kcal": 147.0,
    "protein": 26.8,
    "carbs": 0.0,
    "fat": 3.6
  },
  {
    "id": 294,
    "name": "Corvina grande, cozida",
    "kcal": 100.0,
    "protein": 23.4,
    "carbs": 0.0,
    "fat": 2.6
  },
  {
    "id": 295,
    "name": "Dourada de água doce, fresca",
    "kcal": 131.0,
    "protein": 18.8,
    "carbs": 0.0,
    "fat": 5.6
  },
  {
    "id": 296,
    "name": "Lambari, congelado, cru",
    "kcal": 131.0,
    "protein": 16.8,
    "carbs": 0.0,
    "fat": 6.5
  },
  {
    "id": 297,
    "name": "Lambari, congelado, frito",
    "kcal": 327.0,
    "protein": 28.4,
    "carbs": 0.0,
    "fat": 22.8
  },
  {
    "id": 298,
    "name": "Lambari, fresco, cru",
    "kcal": 152.0,
    "protein": 15.7,
    "carbs": 0.0,
    "fat": 9.4
  },
  {
    "id": 299,
    "name": "Manjuba, com farinha de trigo, frita",
    "kcal": 344.0,
    "protein": 23.5,
    "carbs": 10.2,
    "fat": 22.6
  },
  {
    "id": 300,
    "name": "Manjuba, frita",
    "kcal": 349.0,
    "protein": 30.1,
    "carbs": 0.0,
    "fat": 24.5
  },
  {
    "id": 301,
    "name": "Merluza, filé, assado",
    "kcal": 122.0,
    "protein": 26.6,
    "carbs": 0.0,
    "fat": 0.9
  },
  {
    "id": 302,
    "name": "Merluza, filé, cru",
    "kcal": 89.0,
    "protein": 16.6,
    "carbs": 0.0,
    "fat": 2.0
  },
  {
    "id": 303,
    "name": "Merluza, filé, frito",
    "kcal": 192.0,
    "protein": 26.9,
    "carbs": 0.0,
    "fat": 8.5
  },
  {
    "id": 304,
    "name": "Pescada, branca, crua",
    "kcal": 111.0,
    "protein": 16.3,
    "carbs": 0.0,
    "fat": 4.6
  },
  {
    "id": 305,
    "name": "Pescada, branca, frita",
    "kcal": 223.0,
    "protein": 27.4,
    "carbs": 0.0,
    "fat": 11.8
  },
  {
    "id": 306,
    "name": "Pescada, filé, com farinha de trigo, frito",
    "kcal": 283.0,
    "protein": 21.4,
    "carbs": 5.0,
    "fat": 19.1
  },
  {
    "id": 307,
    "name": "Pescada, filé, cru",
    "kcal": 107.0,
    "protein": 16.7,
    "carbs": 0.0,
    "fat": 4.0
  },
  {
    "id": 308,
    "name": "Pescada, filé, frito",
    "kcal": 154.0,
    "protein": 28.6,
    "carbs": 0.0,
    "fat": 3.6
  },
  {
    "id": 309,
    "name": "Pescada, filé, molho escabeche",
    "kcal": 142.0,
    "protein": 11.8,
    "carbs": 5.0,
    "fat": 8.0
  },
  {
    "id": 310,
    "name": "Pescadinha, crua",
    "kcal": 76.0,
    "protein": 15.5,
    "carbs": 0.0,
    "fat": 1.1
  },
  {
    "id": 311,
    "name": "Pintado, assado",
    "kcal": 192.0,
    "protein": 36.5,
    "carbs": 0.0,
    "fat": 4.0
  },
  {
    "id": 312,
    "name": "Pintado, cru",
    "kcal": 91.0,
    "protein": 18.6,
    "carbs": 0.0,
    "fat": 1.3
  },
  {
    "id": 313,
    "name": "Pintado, grelhado",
    "kcal": 152.0,
    "protein": 30.8,
    "carbs": 0.0,
    "fat": 2.3
  },
  {
    "id": 314,
    "name": "Porquinho, cru",
    "kcal": 93.0,
    "protein": 20.5,
    "carbs": 0.0,
    "fat": 0.6
  },
  {
    "id": 315,
    "name": "Salmão, filé, com pele, fresco, grelhado",
    "kcal": 229.0,
    "protein": 23.9,
    "carbs": 0.0,
    "fat": 14.0
  },
  {
    "id": 316,
    "name": "Salmão, sem pele, fresco, cru",
    "kcal": 170.0,
    "protein": 19.3,
    "carbs": 0.0,
    "fat": 9.7
  },
  {
    "id": 317,
    "name": "Salmão, sem pele, fresco, grelhado",
    "kcal": 243.0,
    "protein": 26.1,
    "carbs": 0.0,
    "fat": 14.5
  },
  {
    "id": 318,
    "name": "Sardinha, assada",
    "kcal": 164.0,
    "protein": 32.2,
    "carbs": 0.0,
    "fat": 3.0
  },
  {
    "id": 319,
    "name": "Sardinha, conserva em óleo",
    "kcal": 285.0,
    "protein": 15.9,
    "carbs": 0.0,
    "fat": 24.0
  },
  {
    "id": 320,
    "name": "Sardinha, frita",
    "kcal": 257.0,
    "protein": 33.4,
    "carbs": 0.0,
    "fat": 12.7
  },
  {
    "id": 321,
    "name": "Sardinha, inteira, crua",
    "kcal": 114.0,
    "protein": 21.1,
    "carbs": 0.0,
    "fat": 2.7
  },
  {
    "id": 322,
    "name": "Tucunaré, filé, congelado, cru",
    "kcal": 88.0,
    "protein": 18.0,
    "carbs": 0.0,
    "fat": 1.2
  },
  {
    "id": 323,
    "name": "Apresuntado",
    "kcal": 129.0,
    "protein": 13.5,
    "carbs": 2.9,
    "fat": 6.7
  },
  {
    "id": 324,
    "name": "Caldo de carne, tablete",
    "kcal": 241.0,
    "protein": 7.8,
    "carbs": 15.1,
    "fat": 16.6
  },
  {
    "id": 325,
    "name": "Caldo de galinha, tablete",
    "kcal": 251.0,
    "protein": 6.3,
    "carbs": 10.6,
    "fat": 20.4
  },
  {
    "id": 326,
    "name": "Carne, bovina, acém, moído, cozido",
    "kcal": 212.0,
    "protein": 26.7,
    "carbs": 0.0,
    "fat": 10.9
  },
  {
    "id": 327,
    "name": "Carne, bovina, acém, moído, cru",
    "kcal": 137.0,
    "protein": 19.4,
    "carbs": 0.0,
    "fat": 5.9
  },
  {
    "id": 328,
    "name": "Carne, bovina, acém, sem gordura, cozido",
    "kcal": 215.0,
    "protein": 27.3,
    "carbs": 0.0,
    "fat": 10.9
  },
  {
    "id": 329,
    "name": "Carne, bovina, acém, sem gordura, cru",
    "kcal": 144.0,
    "protein": 20.8,
    "carbs": 0.0,
    "fat": 6.1
  },
  {
    "id": 330,
    "name": "Carne, bovina, almôndegas, cruas",
    "kcal": 189.0,
    "protein": 12.3,
    "carbs": 9.8,
    "fat": 11.2
  },
  {
    "id": 331,
    "name": "Carne, bovina, almôndegas, fritas",
    "kcal": 272.0,
    "protein": 18.2,
    "carbs": 14.3,
    "fat": 15.8
  },
  {
    "id": 332,
    "name": "Carne, bovina, bucho, cozido",
    "kcal": 133.0,
    "protein": 21.6,
    "carbs": 0.0,
    "fat": 4.5
  },
  {
    "id": 333,
    "name": "Carne, bovina, bucho, cru",
    "kcal": 137.0,
    "protein": 20.5,
    "carbs": 0.0,
    "fat": 5.5
  },
  {
    "id": 334,
    "name": "Carne, bovina, capa de contra-filé, com gordura, crua",
    "kcal": 217.0,
    "protein": 19.2,
    "carbs": 0.0,
    "fat": 15.0
  },
  {
    "id": 335,
    "name": "Carne, bovina, capa de contra-filé, com gordura, grelhada",
    "kcal": 312.0,
    "protein": 30.7,
    "carbs": 0.0,
    "fat": 20.0
  },
  {
    "id": 336,
    "name": "Carne, bovina, capa de contra-filé, sem gordura, crua",
    "kcal": 131.0,
    "protein": 21.5,
    "carbs": 0.0,
    "fat": 4.3
  },
  {
    "id": 337,
    "name": "Carne, bovina, capa de contra-filé, sem gordura, grelhada",
    "kcal": 239.0,
    "protein": 35.1,
    "carbs": 0.0,
    "fat": 10.0
  },
  {
    "id": 338,
    "name": "Carne, bovina, charque, cozido",
    "kcal": 263.0,
    "protein": 36.4,
    "carbs": 0.0,
    "fat": 11.9
  },
  {
    "id": 339,
    "name": "Carne, bovina, charque, cru",
    "kcal": 249.0,
    "protein": 22.7,
    "carbs": 0.0,
    "fat": 16.8
  },
  {
    "id": 340,
    "name": "Carne, bovina, contra-filé, à milanesa",
    "kcal": 352.0,
    "protein": 20.6,
    "carbs": 12.2,
    "fat": 24.0
  },
  {
    "id": 341,
    "name": "Carne, bovina, contra-filé de costela, cru",
    "kcal": 202.0,
    "protein": 19.8,
    "carbs": 0.0,
    "fat": 13.1
  },
  {
    "id": 342,
    "name": "Carne, bovina, contra-filé de costela, grelhado",
    "kcal": 275.0,
    "protein": 29.9,
    "carbs": 0.0,
    "fat": 16.3
  },
  {
    "id": 343,
    "name": "Carne, bovina, contra-filé, com gordura, cru",
    "kcal": 206.0,
    "protein": 21.2,
    "carbs": 0.0,
    "fat": 12.8
  },
  {
    "id": 344,
    "name": "Carne, bovina, contra-filé, com gordura, grelhado",
    "kcal": 278.0,
    "protein": 32.4,
    "carbs": 0.0,
    "fat": 15.5
  },
  {
    "id": 345,
    "name": "Carne, bovina, contra-filé, sem gordura, cru",
    "kcal": 157.0,
    "protein": 24.0,
    "carbs": 0.0,
    "fat": 6.0
  },
  {
    "id": 346,
    "name": "Carne, bovina, contra-filé, sem gordura, grelhado",
    "kcal": 194.0,
    "protein": 35.9,
    "carbs": 0.0,
    "fat": 4.5
  },
  {
    "id": 347,
    "name": "Carne, bovina, costela, assada",
    "kcal": 373.0,
    "protein": 28.8,
    "carbs": 0.0,
    "fat": 27.7
  },
  {
    "id": 348,
    "name": "Carne, bovina, costela, crua",
    "kcal": 358.0,
    "protein": 16.7,
    "carbs": 0.0,
    "fat": 31.8
  },
  {
    "id": 349,
    "name": "Carne, bovina, coxão duro, sem gordura, cozido",
    "kcal": 217.0,
    "protein": 31.9,
    "carbs": 0.0,
    "fat": 8.9
  },
  {
    "id": 350,
    "name": "Carne, bovina, coxão duro, sem gordura, cru",
    "kcal": 148.0,
    "protein": 21.5,
    "carbs": 0.0,
    "fat": 6.2
  },
  {
    "id": 351,
    "name": "Carne, bovina, coxão mole, sem gordura, cozido",
    "kcal": 219.0,
    "protein": 32.4,
    "carbs": 0.0,
    "fat": 8.9
  },
  {
    "id": 352,
    "name": "Carne, bovina, coxão mole, sem gordura, cru",
    "kcal": 169.0,
    "protein": 21.2,
    "carbs": 0.0,
    "fat": 8.7
  },
  {
    "id": 353,
    "name": "Carne, bovina, cupim, assado",
    "kcal": 330.0,
    "protein": 28.6,
    "carbs": 0.0,
    "fat": 23.0
  },
  {
    "id": 354,
    "name": "Carne, bovina, cupim, cru",
    "kcal": 221.0,
    "protein": 19.5,
    "carbs": 0.0,
    "fat": 15.3
  },
  {
    "id": 355,
    "name": "Carne, bovina, fígado, cru",
    "kcal": 141.0,
    "protein": 20.7,
    "carbs": 1.1,
    "fat": 5.4
  },
  {
    "id": 356,
    "name": "Carne, bovina, fígado, grelhado",
    "kcal": 225.0,
    "protein": 29.9,
    "carbs": 4.2,
    "fat": 9.0
  },
  {
    "id": 357,
    "name": "Carne, bovina, filé mingnon, sem gordura, cru",
    "kcal": 143.0,
    "protein": 21.6,
    "carbs": 0.0,
    "fat": 5.6
  },
  {
    "id": 358,
    "name": "Carne, bovina, filé mingnon, sem gordura, grelhado",
    "kcal": 220.0,
    "protein": 32.8,
    "carbs": 0.0,
    "fat": 8.8
  },
  {
    "id": 359,
    "name": "Carne, bovina, flanco, sem gordura, cozido",
    "kcal": 196.0,
    "protein": 29.4,
    "carbs": 0.0,
    "fat": 7.8
  },
  {
    "id": 360,
    "name": "Carne, bovina, flanco, sem gordura, cru",
    "kcal": 141.0,
    "protein": 20.0,
    "carbs": 0.0,
    "fat": 6.2
  },
  {
    "id": 361,
    "name": "Carne, bovina, fraldinha, com gordura, cozida",
    "kcal": 338.0,
    "protein": 24.2,
    "carbs": 0.0,
    "fat": 26.0
  },
  {
    "id": 362,
    "name": "Carne, bovina, fraldinha, com gordura, crua",
    "kcal": 221.0,
    "protein": 17.6,
    "carbs": 0.0,
    "fat": 16.1
  },
  {
    "id": 363,
    "name": "Carne, bovina, lagarto, cozido",
    "kcal": 222.0,
    "protein": 32.9,
    "carbs": 0.0,
    "fat": 9.1
  },
  {
    "id": 364,
    "name": "Carne, bovina, lagarto, cru",
    "kcal": 135.0,
    "protein": 20.5,
    "carbs": 0.0,
    "fat": 5.2
  },
  {
    "id": 365,
    "name": "Carne, bovina, língua, cozida",
    "kcal": 315.0,
    "protein": 21.4,
    "carbs": 0.0,
    "fat": 24.8
  },
  {
    "id": 366,
    "name": "Carne, bovina, língua, crua",
    "kcal": 215.0,
    "protein": 17.1,
    "carbs": 0.0,
    "fat": 15.8
  },
  {
    "id": 367,
    "name": "Carne, bovina, maminha, crua",
    "kcal": 153.0,
    "protein": 20.9,
    "carbs": 0.0,
    "fat": 7.0
  },
  {
    "id": 368,
    "name": "Carne, bovina, maminha, grelhada",
    "kcal": 153.0,
    "protein": 30.7,
    "carbs": 0.0,
    "fat": 2.4
  },
  {
    "id": 369,
    "name": "Carne, bovina, miolo de alcatra, sem gordura, cru",
    "kcal": 163.0,
    "protein": 21.6,
    "carbs": 0.0,
    "fat": 7.8
  },
  {
    "id": 370,
    "name": "Carne, bovina, miolo de alcatra, sem gordura, grelhado",
    "kcal": 241.0,
    "protein": 31.9,
    "carbs": 0.0,
    "fat": 11.6
  },
  {
    "id": 371,
    "name": "Carne, bovina, músculo, sem gordura, cozido",
    "kcal": 194.0,
    "protein": 31.2,
    "carbs": 0.0,
    "fat": 6.7
  },
  {
    "id": 372,
    "name": "Carne, bovina, músculo, sem gordura, cru",
    "kcal": 142.0,
    "protein": 21.6,
    "carbs": 0.0,
    "fat": 5.5
  },
  {
    "id": 373,
    "name": "Carne, bovina, paleta, com gordura, crua",
    "kcal": 159.0,
    "protein": 21.4,
    "carbs": 0.0,
    "fat": 7.5
  },
  {
    "id": 374,
    "name": "Carne, bovina, paleta, sem gordura, cozida",
    "kcal": 194.0,
    "protein": 29.7,
    "carbs": 0.0,
    "fat": 7.4
  },
  {
    "id": 375,
    "name": "Carne, bovina, paleta, sem gordura, crua",
    "kcal": 141.0,
    "protein": 21.0,
    "carbs": 0.0,
    "fat": 5.7
  },
  {
    "id": 376,
    "name": "Carne, bovina, patinho, sem gordura, cru",
    "kcal": 133.0,
    "protein": 21.7,
    "carbs": 0.0,
    "fat": 4.5
  },
  {
    "id": 377,
    "name": "Carne, bovina, patinho, sem gordura, grelhado",
    "kcal": 219.0,
    "protein": 35.9,
    "carbs": 0.0,
    "fat": 7.3
  },
  {
    "id": 378,
    "name": "Carne, bovina, peito, sem gordura, cozido",
    "kcal": 338.0,
    "protein": 22.2,
    "carbs": 0.0,
    "fat": 27.0
  },
  {
    "id": 379,
    "name": "Carne, bovina, peito, sem gordura, cru",
    "kcal": 259.0,
    "protein": 17.6,
    "carbs": 0.0,
    "fat": 20.4
  },
  {
    "id": 380,
    "name": "Carne, bovina, picanha, com gordura, crua",
    "kcal": 213.0,
    "protein": 18.8,
    "carbs": 0.0,
    "fat": 14.7
  },
  {
    "id": 381,
    "name": "Carne, bovina, picanha, com gordura, grelhada",
    "kcal": 289.0,
    "protein": 26.4,
    "carbs": 0.0,
    "fat": 19.5
  },
  {
    "id": 382,
    "name": "Carne, bovina, picanha, sem gordura, crua",
    "kcal": 134.0,
    "protein": 21.3,
    "carbs": 0.0,
    "fat": 4.7
  },
  {
    "id": 383,
    "name": "Carne, bovina, picanha, sem gordura, grelhada",
    "kcal": 238.0,
    "protein": 31.9,
    "carbs": 0.0,
    "fat": 11.3
  },
  {
    "id": 384,
    "name": "Carne, bovina, seca, cozida",
    "kcal": 313.0,
    "protein": 26.9,
    "carbs": 0.0,
    "fat": 21.9
  },
  {
    "id": 385,
    "name": "Carne, bovina, seca, crua",
    "kcal": 313.0,
    "protein": 19.7,
    "carbs": 0.0,
    "fat": 25.4
  },
  {
    "id": 386,
    "name": "Coxinha de frango, frita",
    "kcal": 283.0,
    "protein": 9.6,
    "carbs": 34.5,
    "fat": 11.8
  },
  {
    "id": 387,
    "name": "Croquete, de carne, cru",
    "kcal": 246.0,
    "protein": 12.0,
    "carbs": 13.9,
    "fat": 15.6
  },
  {
    "id": 388,
    "name": "Croquete, de carne, frito",
    "kcal": 347.0,
    "protein": 16.9,
    "carbs": 18.1,
    "fat": 22.7
  },
  {
    "id": 389,
    "name": "Empada de frango, pré-cozida, assada",
    "kcal": 358.0,
    "protein": 6.9,
    "carbs": 47.5,
    "fat": 15.6
  },
  {
    "id": 390,
    "name": "Empada, de frango, pré-cozida",
    "kcal": 377.0,
    "protein": 7.3,
    "carbs": 35.5,
    "fat": 22.9
  },
  {
    "id": 391,
    "name": "Frango, asa, com pele, crua",
    "kcal": 213.0,
    "protein": 18.1,
    "carbs": 0.0,
    "fat": 15.1
  },
  {
    "id": 392,
    "name": "Frango, caipira, inteiro, com pele, cozido",
    "kcal": 243.0,
    "protein": 23.9,
    "carbs": 0.0,
    "fat": 15.6
  },
  {
    "id": 393,
    "name": "Frango, caipira, inteiro, sem pele, cozido",
    "kcal": 196.0,
    "protein": 29.6,
    "carbs": 0.0,
    "fat": 7.7
  },
  {
    "id": 394,
    "name": "Frango, coração, cru",
    "kcal": 222.0,
    "protein": 12.6,
    "carbs": 0.0,
    "fat": 18.6
  },
  {
    "id": 395,
    "name": "Frango, coração, grelhado",
    "kcal": 207.0,
    "protein": 22.4,
    "carbs": 0.6,
    "fat": 12.1
  },
  {
    "id": 396,
    "name": "Frango, coxa, com pele, assada",
    "kcal": 215.0,
    "protein": 28.5,
    "carbs": 0.1,
    "fat": 10.4
  },
  {
    "id": 397,
    "name": "Frango, coxa, com pele, crua",
    "kcal": 161.0,
    "protein": 17.1,
    "carbs": 0.0,
    "fat": 9.8
  },
  {
    "id": 398,
    "name": "Frango, coxa, sem pele, cozida",
    "kcal": 167.0,
    "protein": 26.9,
    "carbs": 0.0,
    "fat": 5.8
  },
  {
    "id": 399,
    "name": "Frango, coxa, sem pele, crua",
    "kcal": 120.0,
    "protein": 17.8,
    "carbs": 0.0,
    "fat": 4.9
  },
  {
    "id": 400,
    "name": "Frango, fígado, cru",
    "kcal": 106.0,
    "protein": 17.6,
    "carbs": 0.0,
    "fat": 3.5
  },
  {
    "id": 401,
    "name": "Frango, filé, à milanesa",
    "kcal": 221.0,
    "protein": 28.5,
    "carbs": 7.5,
    "fat": 7.8
  },
  {
    "id": 402,
    "name": "Frango, inteiro, com pele, cru",
    "kcal": 226.0,
    "protein": 16.4,
    "carbs": 0.0,
    "fat": 17.3
  },
  {
    "id": 403,
    "name": "Frango, inteiro, sem pele, assado",
    "kcal": 187.0,
    "protein": 28.0,
    "carbs": 0.0,
    "fat": 7.5
  },
  {
    "id": 404,
    "name": "Frango, inteiro, sem pele, cozido",
    "kcal": 170.0,
    "protein": 25.0,
    "carbs": 0.0,
    "fat": 7.1
  },
  {
    "id": 405,
    "name": "Frango, inteiro, sem pele, cru",
    "kcal": 129.0,
    "protein": 20.6,
    "carbs": 0.0,
    "fat": 4.6
  },
  {
    "id": 406,
    "name": "Frango, peito, com pele, assado",
    "kcal": 212.0,
    "protein": 33.4,
    "carbs": 0.0,
    "fat": 7.6
  },
  {
    "id": 407,
    "name": "Frango, peito, com pele, cru",
    "kcal": 149.0,
    "protein": 20.8,
    "carbs": 0.0,
    "fat": 6.7
  },
  {
    "id": 408,
    "name": "Frango, peito, sem pele, cozido",
    "kcal": 163.0,
    "protein": 31.5,
    "carbs": 0.0,
    "fat": 3.2
  },
  {
    "id": 409,
    "name": "Frango, peito, sem pele, cru",
    "kcal": 119.0,
    "protein": 21.5,
    "carbs": 0.0,
    "fat": 3.0
  },
  {
    "id": 410,
    "name": "Frango, peito, sem pele, grelhado",
    "kcal": 159.0,
    "protein": 32.0,
    "carbs": 0.0,
    "fat": 2.5
  },
  {
    "id": 411,
    "name": "Frango, sobrecoxa, com pele, assada",
    "kcal": 260.0,
    "protein": 28.7,
    "carbs": 0.0,
    "fat": 15.2
  },
  {
    "id": 412,
    "name": "Frango, sobrecoxa, com pele, crua",
    "kcal": 255.0,
    "protein": 15.5,
    "carbs": 0.0,
    "fat": 20.9
  },
  {
    "id": 413,
    "name": "Frango, sobrecoxa, sem pele, assada",
    "kcal": 233.0,
    "protein": 29.2,
    "carbs": 0.0,
    "fat": 12.0
  },
  {
    "id": 414,
    "name": "Frango, sobrecoxa, sem pele, crua",
    "kcal": 162.0,
    "protein": 17.6,
    "carbs": 0.0,
    "fat": 9.6
  },
  {
    "id": 415,
    "name": "Hambúrguer, bovino, cru",
    "kcal": 215.0,
    "protein": 13.2,
    "carbs": 4.2,
    "fat": 16.2
  },
  {
    "id": 416,
    "name": "Hambúrguer, bovino, frito",
    "kcal": 258.0,
    "protein": 20.0,
    "carbs": 6.3,
    "fat": 17.0
  },
  {
    "id": 417,
    "name": "Hambúrguer, bovino, grelhado",
    "kcal": 210.0,
    "protein": 13.2,
    "carbs": 11.3,
    "fat": 12.4
  },
  {
    "id": 418,
    "name": "Lingüiça, frango, crua",
    "kcal": 218.0,
    "protein": 14.2,
    "carbs": 0.0,
    "fat": 17.4
  },
  {
    "id": 419,
    "name": "Lingüiça, frango, frita",
    "kcal": 245.0,
    "protein": 18.3,
    "carbs": 0.0,
    "fat": 18.5
  },
  {
    "id": 420,
    "name": "Lingüiça, frango, grelhada",
    "kcal": 244.0,
    "protein": 18.2,
    "carbs": 0.0,
    "fat": 18.4
  },
  {
    "id": 421,
    "name": "Lingüiça, porco, crua",
    "kcal": 227.0,
    "protein": 16.1,
    "carbs": 0.0,
    "fat": 17.6
  },
  {
    "id": 422,
    "name": "Lingüiça, porco, frita",
    "kcal": 280.0,
    "protein": 20.5,
    "carbs": 0.0,
    "fat": 21.3
  },
  {
    "id": 423,
    "name": "Lingüiça, porco, grelhada",
    "kcal": 296.0,
    "protein": 23.2,
    "carbs": 0.0,
    "fat": 21.9
  },
  {
    "id": 424,
    "name": "Mortadela",
    "kcal": 269.0,
    "protein": 12.0,
    "carbs": 5.8,
    "fat": 21.6
  },
  {
    "id": 425,
    "name": "Peru, congelado, assado",
    "kcal": 163.0,
    "protein": 26.2,
    "carbs": 0.0,
    "fat": 5.7
  },
  {
    "id": 426,
    "name": "Peru, congelado, cru",
    "kcal": 94.0,
    "protein": 18.1,
    "carbs": 0.0,
    "fat": 1.8
  },
  {
    "id": 427,
    "name": "Porco, bisteca, crua",
    "kcal": 164.0,
    "protein": 21.5,
    "carbs": 0.0,
    "fat": 8.0
  },
  {
    "id": 428,
    "name": "Porco, bisteca, frita",
    "kcal": 311.0,
    "protein": 33.7,
    "carbs": 0.0,
    "fat": 18.5
  },
  {
    "id": 429,
    "name": "Porco, bisteca, grelhada",
    "kcal": 280.0,
    "protein": 28.9,
    "carbs": 0.0,
    "fat": 17.4
  },
  {
    "id": 430,
    "name": "Porco, costela, assada",
    "kcal": 402.0,
    "protein": 30.2,
    "carbs": 0.0,
    "fat": 30.3
  },
  {
    "id": 431,
    "name": "Porco, costela, crua",
    "kcal": 256.0,
    "protein": 18.0,
    "carbs": 0.0,
    "fat": 19.8
  },
  {
    "id": 432,
    "name": "Porco, lombo, assado",
    "kcal": 210.0,
    "protein": 35.7,
    "carbs": 0.0,
    "fat": 6.4
  },
  {
    "id": 433,
    "name": "Porco, lombo, cru",
    "kcal": 176.0,
    "protein": 22.6,
    "carbs": 0.0,
    "fat": 8.8
  },
  {
    "id": 434,
    "name": "Porco, orelha, salgada, crua",
    "kcal": 258.0,
    "protein": 18.5,
    "carbs": 0.0,
    "fat": 19.9
  },
  {
    "id": 435,
    "name": "Porco, pernil, assado",
    "kcal": 262.0,
    "protein": 32.1,
    "carbs": 0.0,
    "fat": 13.9
  },
  {
    "id": 436,
    "name": "Porco, pernil, cru",
    "kcal": 186.0,
    "protein": 20.1,
    "carbs": 0.0,
    "fat": 11.1
  },
  {
    "id": 437,
    "name": "Porco, rabo, salgado, cru",
    "kcal": 377.0,
    "protein": 15.6,
    "carbs": 0.0,
    "fat": 34.5
  },
  {
    "id": 438,
    "name": "Presunto, com capa de gordura",
    "kcal": 128.0,
    "protein": 14.4,
    "carbs": 1.4,
    "fat": 6.8
  },
  {
    "id": 439,
    "name": "Presunto, sem capa de gordura",
    "kcal": 94.0,
    "protein": 14.3,
    "carbs": 2.1,
    "fat": 2.7
  },
  {
    "id": 440,
    "name": "Quibe, assado",
    "kcal": 136.0,
    "protein": 14.6,
    "carbs": 12.9,
    "fat": 2.7
  },
  {
    "id": 441,
    "name": "Quibe, cru",
    "kcal": 109.0,
    "protein": 12.4,
    "carbs": 10.8,
    "fat": 1.7
  },
  {
    "id": 442,
    "name": "Quibe, frito",
    "kcal": 254.0,
    "protein": 14.9,
    "carbs": 12.3,
    "fat": 15.8
  },
  {
    "id": 443,
    "name": "Salame",
    "kcal": 398.0,
    "protein": 25.8,
    "carbs": 2.9,
    "fat": 30.6
  },
  {
    "id": 444,
    "name": "Toucinho, cru",
    "kcal": 593.0,
    "protein": 11.5,
    "carbs": 0.0,
    "fat": 60.3
  },
  {
    "id": 445,
    "name": "Toucinho, frito",
    "kcal": 697.0,
    "protein": 27.3,
    "carbs": 0.0,
    "fat": 64.3
  },
  {
    "id": 446,
    "name": "Bebida láctea, pêssego",
    "kcal": 55.0,
    "protein": 2.1,
    "carbs": 7.6,
    "fat": 1.9
  },
  {
    "id": 447,
    "name": "Creme de Leite",
    "kcal": 221.0,
    "protein": 1.5,
    "carbs": 4.5,
    "fat": 22.5
  },
  {
    "id": 448,
    "name": "Iogurte, natural",
    "kcal": 51.0,
    "protein": 4.1,
    "carbs": 1.9,
    "fat": 3.0
  },
  {
    "id": 449,
    "name": "Iogurte, natural, desnatado",
    "kcal": 41.0,
    "protein": 3.8,
    "carbs": 5.8,
    "fat": 0.3
  },
  {
    "id": 451,
    "name": "Iogurte, sabor morango",
    "kcal": 70.0,
    "protein": 2.7,
    "carbs": 9.7,
    "fat": 2.3
  },
  {
    "id": 452,
    "name": "Iogurte, sabor pêssego",
    "kcal": 68.0,
    "protein": 2.5,
    "carbs": 9.4,
    "fat": 2.3
  },
  {
    "id": 453,
    "name": "Leite, condensado",
    "kcal": 313.0,
    "protein": 7.7,
    "carbs": 57.0,
    "fat": 6.7
  },
  {
    "id": 454,
    "name": "Leite, de cabra",
    "kcal": 66.0,
    "protein": 3.1,
    "carbs": 5.2,
    "fat": 3.8
  },
  {
    "id": 455,
    "name": "Leite, de vaca, achocolatado",
    "kcal": 83.0,
    "protein": 2.1,
    "carbs": 14.2,
    "fat": 2.2
  },
  {
    "id": 456,
    "name": "Leite, de vaca, desnatado, pó",
    "kcal": 362.0,
    "protein": 34.7,
    "carbs": 53.0,
    "fat": 0.9
  },
  {
    "id": 459,
    "name": "Leite, de vaca, integral, pó",
    "kcal": 497.0,
    "protein": 25.4,
    "carbs": 39.2,
    "fat": 26.9
  },
  {
    "id": 460,
    "name": "Leite, fermentado",
    "kcal": 70.0,
    "protein": 1.9,
    "carbs": 15.7,
    "fat": 0.1
  },
  {
    "id": 461,
    "name": "Queijo, minas, frescal",
    "kcal": 264.0,
    "protein": 17.4,
    "carbs": 3.2,
    "fat": 20.2
  },
  {
    "id": 462,
    "name": "Queijo, minas, meia cura",
    "kcal": 321.0,
    "protein": 21.2,
    "carbs": 3.6,
    "fat": 24.6
  },
  {
    "id": 463,
    "name": "Queijo, mozarela",
    "kcal": 330.0,
    "protein": 22.6,
    "carbs": 3.0,
    "fat": 25.2
  },
  {
    "id": 464,
    "name": "Queijo, parmesão",
    "kcal": 453.0,
    "protein": 35.6,
    "carbs": 1.7,
    "fat": 33.5
  },
  {
    "id": 465,
    "name": "Queijo, pasteurizado",
    "kcal": 303.0,
    "protein": 9.4,
    "carbs": 5.7,
    "fat": 27.4
  },
  {
    "id": 466,
    "name": "Queijo, petit suisse, morango",
    "kcal": 121.0,
    "protein": 5.8,
    "carbs": 18.5,
    "fat": 2.8
  },
  {
    "id": 467,
    "name": "Queijo, prato",
    "kcal": 360.0,
    "protein": 22.7,
    "carbs": 1.9,
    "fat": 29.1
  },
  {
    "id": 468,
    "name": "Queijo, requeijão, cremoso",
    "kcal": 257.0,
    "protein": 9.6,
    "carbs": 2.4,
    "fat": 23.4
  },
  {
    "id": 469,
    "name": "Queijo, ricota",
    "kcal": 140.0,
    "protein": 12.6,
    "carbs": 3.8,
    "fat": 8.1
  },
  {
    "id": 470,
    "name": "Bebida isotônica, sabores variados",
    "kcal": 26.0,
    "protein": 0.0,
    "carbs": 6.4,
    "fat": 0.0
  },
  {
    "id": 471,
    "name": "Café, infusão 10%",
    "kcal": 9.0,
    "protein": 0.7,
    "carbs": 1.5,
    "fat": 0.1
  },
  {
    "id": 473,
    "name": "Cana, caldo de",
    "kcal": 65.0,
    "protein": 0.0,
    "carbs": 18.2,
    "fat": 0.0
  },
  {
    "id": 474,
    "name": "Cerveja, pilsen 2",
    "kcal": 41.0,
    "protein": 0.6,
    "carbs": 3.3,
    "fat": 0.0
  },
  {
    "id": 475,
    "name": "Chá, erva-doce, infusão 5%",
    "kcal": 1.0,
    "protein": 0.0,
    "carbs": 0.4,
    "fat": 0.0
  },
  {
    "id": 476,
    "name": "Chá, mate, infusão 5%",
    "kcal": 3.0,
    "protein": 0.0,
    "carbs": 0.6,
    "fat": 0.1
  },
  {
    "id": 477,
    "name": "Chá, preto, infusão 5%",
    "kcal": 2.0,
    "protein": 0.0,
    "carbs": 0.6,
    "fat": 0.0
  },
  {
    "id": 478,
    "name": "Coco, água de",
    "kcal": 22.0,
    "protein": 0.0,
    "carbs": 5.3,
    "fat": 0.0
  },
  {
    "id": 479,
    "name": "Refrigerante, tipo água tônica",
    "kcal": 31.0,
    "protein": 0.0,
    "carbs": 8.0,
    "fat": 0.0
  },
  {
    "id": 480,
    "name": "Refrigerante, tipo cola",
    "kcal": 34.0,
    "protein": 0.0,
    "carbs": 8.7,
    "fat": 0.0
  },
  {
    "id": 481,
    "name": "Refrigerante, tipo guaraná",
    "kcal": 39.0,
    "protein": 0.0,
    "carbs": 10.0,
    "fat": 0.0
  },
  {
    "id": 482,
    "name": "Refrigerante, tipo laranja",
    "kcal": 46.0,
    "protein": 0.0,
    "carbs": 11.8,
    "fat": 0.0
  },
  {
    "id": 483,
    "name": "Refrigerante, tipo limão",
    "kcal": 40.0,
    "protein": 0.0,
    "carbs": 10.3,
    "fat": 0.0
  },
  {
    "id": 484,
    "name": "Omelete, de queijo",
    "kcal": 268.0,
    "protein": 15.6,
    "carbs": 0.4,
    "fat": 22.0
  },
  {
    "id": 485,
    "name": "Ovo, de codorna, inteiro, cru",
    "kcal": 177.0,
    "protein": 13.7,
    "carbs": 0.8,
    "fat": 12.7
  },
  {
    "id": 486,
    "name": "Ovo, de galinha, clara, cozida/10minutos",
    "kcal": 59.0,
    "protein": 13.4,
    "carbs": 0.0,
    "fat": 0.1
  },
  {
    "id": 487,
    "name": "Ovo, de galinha, gema, cozida/10minutos",
    "kcal": 353.0,
    "protein": 15.9,
    "carbs": 1.6,
    "fat": 30.8
  },
  {
    "id": 488,
    "name": "Ovo, de galinha, inteiro, cozido/10minutos",
    "kcal": 146.0,
    "protein": 13.3,
    "carbs": 0.6,
    "fat": 9.5
  },
  {
    "id": 489,
    "name": "Ovo, de galinha, inteiro, cru",
    "kcal": 143.0,
    "protein": 13.0,
    "carbs": 1.6,
    "fat": 8.9
  },
  {
    "id": 490,
    "name": "Ovo, de galinha, inteiro, frito",
    "kcal": 240.0,
    "protein": 15.6,
    "carbs": 1.2,
    "fat": 18.6
  },
  {
    "id": 491,
    "name": "Achocolatado, pó",
    "kcal": 401.0,
    "protein": 4.2,
    "carbs": 91.2,
    "fat": 2.2
  },
  {
    "id": 492,
    "name": "Açúcar, cristal",
    "kcal": 387.0,
    "protein": 0.3,
    "carbs": 99.6,
    "fat": 0.0
  },
  {
    "id": 493,
    "name": "Açúcar, mascavo",
    "kcal": 369.0,
    "protein": 0.8,
    "carbs": 94.5,
    "fat": 0.1
  },
  {
    "id": 494,
    "name": "Açúcar, refinado",
    "kcal": 387.0,
    "protein": 0.3,
    "carbs": 99.5,
    "fat": 0.0
  },
  {
    "id": 495,
    "name": "Chocolate, ao leite",
    "kcal": 540.0,
    "protein": 7.2,
    "carbs": 59.6,
    "fat": 30.3
  },
  {
    "id": 496,
    "name": "Chocolate, ao leite, com castanha do Pará",
    "kcal": 559.0,
    "protein": 7.4,
    "carbs": 55.4,
    "fat": 34.2
  },
  {
    "id": 497,
    "name": "Chocolate, ao leite, dietético",
    "kcal": 557.0,
    "protein": 6.9,
    "carbs": 56.3,
    "fat": 33.8
  },
  {
    "id": 498,
    "name": "Chocolate, meio amargo",
    "kcal": 475.0,
    "protein": 4.9,
    "carbs": 62.4,
    "fat": 29.9
  },
  {
    "id": 499,
    "name": "Cocada branca",
    "kcal": 449.0,
    "protein": 1.1,
    "carbs": 81.4,
    "fat": 13.6
  },
  {
    "id": 500,
    "name": "Doce, de abóbora, cremoso",
    "kcal": 199.0,
    "protein": 0.9,
    "carbs": 54.6,
    "fat": 0.2
  },
  {
    "id": 501,
    "name": "Doce, de leite, cremoso",
    "kcal": 306.0,
    "protein": 5.5,
    "carbs": 59.5,
    "fat": 6.0
  },
  {
    "id": 502,
    "name": "Geléia, mocotó, natural",
    "kcal": 106.0,
    "protein": 2.1,
    "carbs": 24.2,
    "fat": 0.1
  },
  {
    "id": 503,
    "name": "Glicose de milho",
    "kcal": 292.0,
    "protein": 0.0,
    "carbs": 79.4,
    "fat": 0.0
  },
  {
    "id": 504,
    "name": "Maria mole",
    "kcal": 301.0,
    "protein": 3.8,
    "carbs": 73.6,
    "fat": 0.2
  },
  {
    "id": 505,
    "name": "Maria mole, coco queimado",
    "kcal": 307.0,
    "protein": 3.9,
    "carbs": 75.1,
    "fat": 0.1
  },
  {
    "id": 506,
    "name": "Marmelada",
    "kcal": 257.0,
    "protein": 0.4,
    "carbs": 70.8,
    "fat": 0.1
  },
  {
    "id": 507,
    "name": "Mel, de abelha",
    "kcal": 309.0,
    "protein": 0.0,
    "carbs": 84.0,
    "fat": 0.0
  },
  {
    "id": 508,
    "name": "Melado",
    "kcal": 297.0,
    "protein": 0.0,
    "carbs": 76.6,
    "fat": 0.0
  },
  {
    "id": 509,
    "name": "Quindim",
    "kcal": 411.0,
    "protein": 4.7,
    "carbs": 46.3,
    "fat": 24.4
  },
  {
    "id": 510,
    "name": "Rapadura",
    "kcal": 352.0,
    "protein": 1.0,
    "carbs": 90.8,
    "fat": 0.1
  },
  {
    "id": 511,
    "name": "Café, pó, torrado",
    "kcal": 419.0,
    "protein": 14.7,
    "carbs": 65.8,
    "fat": 11.9
  },
  {
    "id": 512,
    "name": "Capuccino, pó",
    "kcal": 417.0,
    "protein": 11.3,
    "carbs": 73.6,
    "fat": 8.6
  },
  {
    "id": 513,
    "name": "Fermento em pó, químico",
    "kcal": 90.0,
    "protein": 0.5,
    "carbs": 43.9,
    "fat": 0.1
  },
  {
    "id": 514,
    "name": "Fermento, biológico, levedura, tablete",
    "kcal": 90.0,
    "protein": 17.0,
    "carbs": 7.7,
    "fat": 1.5
  },
  {
    "id": 515,
    "name": "Gelatina, sabores variados, pó",
    "kcal": 380.0,
    "protein": 8.9,
    "carbs": 89.2,
    "fat": 0.0
  },
  {
    "id": 518,
    "name": "Shoyu",
    "kcal": 61.0,
    "protein": 3.3,
    "carbs": 11.6,
    "fat": 0.3
  },
  {
    "id": 520,
    "name": "Azeitona, preta, conserva",
    "kcal": 194.0,
    "protein": 1.2,
    "carbs": 5.5,
    "fat": 20.3
  },
  {
    "id": 521,
    "name": "Azeitona, verde, conserva",
    "kcal": 137.0,
    "protein": 0.9,
    "carbs": 4.1,
    "fat": 14.2
  },
  {
    "id": 522,
    "name": "Chantilly, spray, com gordura vegetal",
    "kcal": 315.0,
    "protein": 0.5,
    "carbs": 16.9,
    "fat": 27.3
  },
  {
    "id": 523,
    "name": "Leite, de coco",
    "kcal": 166.0,
    "protein": 1.0,
    "carbs": 2.2,
    "fat": 18.4
  },
  {
    "id": 524,
    "name": "Maionese, tradicional com ovos",
    "kcal": 302.0,
    "protein": 0.6,
    "carbs": 7.9,
    "fat": 30.5
  },
  {
    "id": 525,
    "name": "Acarajé",
    "kcal": 289.0,
    "protein": 8.3,
    "carbs": 19.1,
    "fat": 19.9
  },
  {
    "id": 526,
    "name": "Arroz carreteiro",
    "kcal": 154.0,
    "protein": 10.8,
    "carbs": 11.6,
    "fat": 7.1
  },
  {
    "id": 527,
    "name": "Baião de dois, arroz e feijão-de-corda",
    "kcal": 136.0,
    "protein": 6.2,
    "carbs": 20.4,
    "fat": 3.2
  },
  {
    "id": 528,
    "name": "Barreado",
    "kcal": 165.0,
    "protein": 18.3,
    "carbs": 0.2,
    "fat": 9.5
  },
  {
    "id": 529,
    "name": "Bife à cavalo, com contra filé",
    "kcal": 291.0,
    "protein": 23.7,
    "carbs": 0.0,
    "fat": 21.1
  },
  {
    "id": 530,
    "name": "Bolinho de arroz",
    "kcal": 274.0,
    "protein": 8.0,
    "carbs": 41.7,
    "fat": 8.3
  },
  {
    "id": 531,
    "name": "Camarão à baiana",
    "kcal": 101.0,
    "protein": 7.9,
    "carbs": 3.2,
    "fat": 6.0
  },
  {
    "id": 532,
    "name": "Charuto, de repolho",
    "kcal": 78.0,
    "protein": 6.8,
    "carbs": 10.1,
    "fat": 1.1
  },
  {
    "id": 533,
    "name": "Cuscuz, de milho, cozido com sal",
    "kcal": 113.0,
    "protein": 2.2,
    "carbs": 25.3,
    "fat": 0.7
  },
  {
    "id": 534,
    "name": "Cuscuz, paulista",
    "kcal": 142.0,
    "protein": 2.6,
    "carbs": 22.5,
    "fat": 4.6
  },
  {
    "id": 535,
    "name": "Cuxá, molho",
    "kcal": 80.0,
    "protein": 5.6,
    "carbs": 5.7,
    "fat": 3.6
  },
  {
    "id": 536,
    "name": "Dobradinha",
    "kcal": 125.0,
    "protein": 19.8,
    "carbs": 0.0,
    "fat": 4.4
  },
  {
    "id": 537,
    "name": "Estrogonofe de carne",
    "kcal": 173.0,
    "protein": 15.0,
    "carbs": 3.0,
    "fat": 10.8
  },
  {
    "id": 538,
    "name": "Estrogonofe de frango",
    "kcal": 157.0,
    "protein": 17.6,
    "carbs": 2.6,
    "fat": 8.0
  },
  {
    "id": 539,
    "name": "Feijão tropeiro mineiro",
    "kcal": 152.0,
    "protein": 10.2,
    "carbs": 19.6,
    "fat": 6.8
  },
  {
    "id": 540,
    "name": "Feijoada",
    "kcal": 117.0,
    "protein": 8.7,
    "carbs": 11.6,
    "fat": 6.5
  },
  {
    "id": 541,
    "name": "Frango, com açafrão",
    "kcal": 113.0,
    "protein": 9.7,
    "carbs": 4.1,
    "fat": 6.2
  },
  {
    "id": 542,
    "name": "Macarrão, molho bolognesa",
    "kcal": 120.0,
    "protein": 4.9,
    "carbs": 22.5,
    "fat": 0.9
  },
  {
    "id": 543,
    "name": "Maniçoba",
    "kcal": 134.0,
    "protein": 10.0,
    "carbs": 3.4,
    "fat": 8.7
  },
  {
    "id": 544,
    "name": "Quibebe",
    "kcal": 86.0,
    "protein": 8.6,
    "carbs": 6.6,
    "fat": 2.7
  },
  {
    "id": 545,
    "name": "Salada, de legumes, com maionese",
    "kcal": 96.0,
    "protein": 1.1,
    "carbs": 8.9,
    "fat": 7.0
  },
  {
    "id": 546,
    "name": "Salada, de legumes, cozida no vapor",
    "kcal": 35.0,
    "protein": 2.0,
    "carbs": 7.1,
    "fat": 0.3
  },
  {
    "id": 547,
    "name": "Salpicão, de frango",
    "kcal": 148.0,
    "protein": 13.9,
    "carbs": 4.6,
    "fat": 7.8
  },
  {
    "id": 548,
    "name": "Sarapatel",
    "kcal": 123.0,
    "protein": 18.5,
    "carbs": 1.1,
    "fat": 4.4
  },
  {
    "id": 549,
    "name": "Tabule",
    "kcal": 57.0,
    "protein": 2.0,
    "carbs": 10.6,
    "fat": 1.2
  },
  {
    "id": 550,
    "name": "Tacacá",
    "kcal": 47.0,
    "protein": 7.0,
    "carbs": 3.4,
    "fat": 0.4
  },
  {
    "id": 551,
    "name": "Tapioca, com manteiga",
    "kcal": 348.0,
    "protein": 0.1,
    "carbs": 63.6,
    "fat": 10.9
  },
  {
    "id": 552,
    "name": "Tucupi, com pimenta-de-cheiro",
    "kcal": 27.0,
    "protein": 2.1,
    "carbs": 4.7,
    "fat": 0.3
  },
  {
    "id": 553,
    "name": "Vaca atolada",
    "kcal": 145.0,
    "protein": 5.1,
    "carbs": 10.1,
    "fat": 9.3
  },
  {
    "id": 554,
    "name": "Vatapá",
    "kcal": 255.0,
    "protein": 6.0,
    "carbs": 9.7,
    "fat": 23.2
  },
  {
    "id": 555,
    "name": "Virado à paulista",
    "kcal": 307.0,
    "protein": 10.2,
    "carbs": 14.1,
    "fat": 25.6
  },
  {
    "id": 556,
    "name": "Yakisoba",
    "kcal": 113.0,
    "protein": 7.5,
    "carbs": 18.3,
    "fat": 2.6
  },
  {
    "id": 557,
    "name": "Amendoim, grão, cru",
    "kcal": 544.0,
    "protein": 27.2,
    "carbs": 20.3,
    "fat": 43.9
  },
  {
    "id": 558,
    "name": "Amendoim, torrado, salgado",
    "kcal": 606.0,
    "protein": 22.5,
    "carbs": 18.7,
    "fat": 54.0
  },
  {
    "id": 559,
    "name": "Ervilha, em vagem",
    "kcal": 88.0,
    "protein": 7.5,
    "carbs": 14.2,
    "fat": 0.5
  },
  {
    "id": 560,
    "name": "Ervilha, enlatada, drenada",
    "kcal": 74.0,
    "protein": 4.6,
    "carbs": 13.4,
    "fat": 0.4
  },
  {
    "id": 561,
    "name": "Feijão, carioca, cozido",
    "kcal": 76.0,
    "protein": 4.8,
    "carbs": 13.6,
    "fat": 0.5
  },
  {
    "id": 562,
    "name": "Feijão, carioca, cru",
    "kcal": 329.0,
    "protein": 20.0,
    "carbs": 61.2,
    "fat": 1.3
  },
  {
    "id": 563,
    "name": "Feijão, fradinho, cozido",
    "kcal": 78.0,
    "protein": 5.1,
    "carbs": 13.5,
    "fat": 0.6
  },
  {
    "id": 564,
    "name": "Feijão, fradinho, cru",
    "kcal": 339.0,
    "protein": 20.2,
    "carbs": 61.2,
    "fat": 2.4
  },
  {
    "id": 565,
    "name": "Feijão, jalo, cozido",
    "kcal": 93.0,
    "protein": 6.1,
    "carbs": 16.5,
    "fat": 0.5
  },
  {
    "id": 566,
    "name": "Feijão, jalo, cru",
    "kcal": 328.0,
    "protein": 20.1,
    "carbs": 61.5,
    "fat": 0.9
  },
  {
    "id": 567,
    "name": "Feijão, preto, cozido",
    "kcal": 77.0,
    "protein": 4.5,
    "carbs": 14.0,
    "fat": 0.5
  },
  {
    "id": 568,
    "name": "Feijão, preto, cru",
    "kcal": 324.0,
    "protein": 21.3,
    "carbs": 58.8,
    "fat": 1.2
  },
  {
    "id": 569,
    "name": "Feijão, rajado, cozido",
    "kcal": 85.0,
    "protein": 5.5,
    "carbs": 15.3,
    "fat": 0.4
  },
  {
    "id": 570,
    "name": "Feijão, rajado, cru",
    "kcal": 326.0,
    "protein": 17.3,
    "carbs": 62.9,
    "fat": 1.2
  },
  {
    "id": 571,
    "name": "Feijão, rosinha, cozido",
    "kcal": 68.0,
    "protein": 4.5,
    "carbs": 11.8,
    "fat": 0.5
  },
  {
    "id": 572,
    "name": "Feijão, rosinha, cru",
    "kcal": 337.0,
    "protein": 20.9,
    "carbs": 62.2,
    "fat": 1.3
  },
  {
    "id": 573,
    "name": "Feijão, roxo, cozido",
    "kcal": 77.0,
    "protein": 5.7,
    "carbs": 12.9,
    "fat": 0.5
  },
  {
    "id": 574,
    "name": "Feijão, roxo, cru",
    "kcal": 331.0,
    "protein": 22.2,
    "carbs": 60.0,
    "fat": 1.2
  },
  {
    "id": 575,
    "name": "Grão-de-bico, cru",
    "kcal": 355.0,
    "protein": 21.2,
    "carbs": 57.9,
    "fat": 5.4
  },
  {
    "id": 576,
    "name": "Guandu, cru",
    "kcal": 344.0,
    "protein": 19.0,
    "carbs": 64.0,
    "fat": 2.1
  },
  {
    "id": 577,
    "name": "Lentilha, cozida",
    "kcal": 93.0,
    "protein": 6.3,
    "carbs": 16.3,
    "fat": 0.5
  },
  {
    "id": 578,
    "name": "Lentilha, crua",
    "kcal": 339.0,
    "protein": 23.2,
    "carbs": 62.0,
    "fat": 0.8
  },
  {
    "id": 579,
    "name": "Paçoca, amendoim",
    "kcal": 487.0,
    "protein": 16.0,
    "carbs": 52.4,
    "fat": 26.1
  },
  {
    "id": 580,
    "name": "Pé-de-moleque, amendoim",
    "kcal": 503.0,
    "protein": 13.2,
    "carbs": 54.7,
    "fat": 28.0
  },
  {
    "id": 581,
    "name": "Soja, farinha",
    "kcal": 404.0,
    "protein": 36.0,
    "carbs": 38.4,
    "fat": 14.6
  },
  {
    "id": 582,
    "name": "Soja, extrato solúvel, natural, fluido",
    "kcal": 39.0,
    "protein": 2.4,
    "carbs": 4.3,
    "fat": 1.6
  },
  {
    "id": 583,
    "name": "Soja, extrato solúvel, pó",
    "kcal": 459.0,
    "protein": 35.7,
    "carbs": 28.5,
    "fat": 26.2
  },
  {
    "id": 584,
    "name": "Soja, queijo (tofu)",
    "kcal": 64.0,
    "protein": 6.6,
    "carbs": 2.1,
    "fat": 4.0
  },
  {
    "id": 585,
    "name": "Tremoço, cru",
    "kcal": 381.0,
    "protein": 33.6,
    "carbs": 43.8,
    "fat": 10.3
  },
  {
    "id": 586,
    "name": "Tremoço, em conserva",
    "kcal": 121.0,
    "protein": 11.1,
    "carbs": 12.4,
    "fat": 3.8
  },
  {
    "id": 587,
    "name": "Amêndoa, torrada, salgada",
    "kcal": 581.0,
    "protein": 18.6,
    "carbs": 29.5,
    "fat": 47.3
  },
  {
    "id": 588,
    "name": "Castanha-de-caju, torrada, salgada",
    "kcal": 570.0,
    "protein": 18.5,
    "carbs": 29.1,
    "fat": 46.3
  },
  {
    "id": 589,
    "name": "Castanha-do-Brasil, crua",
    "kcal": 643.0,
    "protein": 14.5,
    "carbs": 15.1,
    "fat": 63.5
  },
  {
    "id": 590,
    "name": "Coco, cru",
    "kcal": 406.0,
    "protein": 3.7,
    "carbs": 10.4,
    "fat": 42.0
  },
  {
    "id": 592,
    "name": "Farinha, de mesocarpo de babaçu, crua",
    "kcal": 329.0,
    "protein": 1.4,
    "carbs": 79.2,
    "fat": 0.2
  },
  {
    "id": 593,
    "name": "Gergelim, semente",
    "kcal": 584.0,
    "protein": 21.2,
    "carbs": 21.6,
    "fat": 50.4
  },
  {
    "id": 594,
    "name": "Linhaça, semente",
    "kcal": 495.0,
    "protein": 14.1,
    "carbs": 43.3,
    "fat": 32.3
  },
  {
    "id": 595,
    "name": "Pinhão, cozido",
    "kcal": 174.0,
    "protein": 3.0,
    "carbs": 43.9,
    "fat": 0.7
  },
  {
    "id": 596,
    "name": "Pupunha, cozida",
    "kcal": 219.0,
    "protein": 2.5,
    "carbs": 29.6,
    "fat": 12.8
  },
  {
    "id": 597,
    "name": "Noz, crua",
    "kcal": 620.0,
    "protein": 14.0,
    "carbs": 18.4,
    "fat": 59.4
  }
];
