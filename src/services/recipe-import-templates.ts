export const recipeImportJsonTemplate = `{
  "recipes": [
    {
      "title": "Salada de tomate e grão-de-bico",
      "description": "Uma salada simples para servir fria.",
      "prepTimeMinutes": 15,
      "servings": 2,
      "difficulty": "Fácil",
      "ingredients": [
        {
          "name": "Tomate, com semente, cru",
          "quantity": "200 g"
        },
        {
          "name": "Cebola, crua",
          "quantity": "50 g"
        }
      ],
      "tags": [
        "Vegano"
      ],
      "steps": [
        "Lave e corte os ingredientes.",
        "Misture tudo e sirva."
      ]
    }
  ]
}`;

export const recipeImportCsvTemplate = `\uFEFFtitle,description,prepTimeMinutes,servings,difficulty,ingredients,tags,steps
"Salada de tomate e grão-de-bico","Uma salada simples para servir fria.",15,2,"Fácil","[{""name"":""Tomate, com semente, cru"",""quantity"":""200 g""},{""name"":""Cebola, crua"",""quantity"":""50 g""}]","[""Vegano""]","[""Lave e corte os ingredientes."",""Misture tudo e sirva.""]"
`;
