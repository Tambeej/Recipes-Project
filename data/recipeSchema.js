const recipeSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    title: { type: "string", maxLength: 100, minLength: 3 },
    description: { type: "string", maxLength: 100, minLength: 10 },
    ingredients: {
      type: "array",
      items: { type: "string" },
      minItems: 1,
    },
    instructions: {
      type: "array",
      items: { type: "string" },
      minItems: 1,
    },
    cookingTime: { type: "integer", minimum: 1 },
    servings: { type: "integer", minimum: 1 },
    difficulty: {
      type: "string",
      enum: ["easy", "medium", "hard"],
    },
    rating: { type: "number", minimum: 0, maximum: 5 },
    createdAt: { type: "string", format: "date-time" },
  },
  required: [
    "title",
    "description",
    "ingredients",
    "instructions",
    "cookingTime",
    "servings",
    "difficulty",
  ],
};

module.exports = {
  recipeSchema,
};
