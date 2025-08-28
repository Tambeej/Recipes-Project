const recipeSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    title: { type: "string", maxLength: 30 },
    description: { type: "string", maxLength: 500 },
    ingredients: { 
      type: "array",
      items: { type: "string" } 
    },
    instructions: { 
      type: "array",
      items: { type: "string" } 
    },
    cookingTime: { type: "integer", minimum: 1 },
    servings: { type: "integer", minimum: 1 },
    difficulty: { 
      type: "string", 
      enum: ["easy", "medium", "hard"] 
    },
    rating: { type: "number", minimum: 0, maximum: 5 },
    createdAt: { type: "string", format: "date-time" },
  },
  required: ["title", "description", "ingredients", "instructions", "cookingTime", "servings", "difficulty"]
};
