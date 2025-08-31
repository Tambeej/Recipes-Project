const fs = require("fs");
const { nanoid } = require("nanoid");

async function getRecipes() {
  const data = await fs.promises.readFile("./data/recipes.json");
  return JSON.parse(data);
}

async function getRecipeById(id) {
  const recipes = await getRecipes();
  const recipe = recipes.find((recipe) => recipe.id === id);
  return recipe;
}

async function getstatistics() {
  const recipes = await getRecipes();
  const totalRecipes = recipes.length;
  const averageCookingTime =
    totalRecipes > 0
      ? recipes.reduce((sum, r) => sum + (r.cookingTime || 0), 0) / totalRecipes
      : 0;

  const recipesByDifficulty = recipes.reduce((acc, r) => {
    const diff = r.difficulty || "unknown";
    acc[diff] = (acc[diff] || 0) + 1;
    return acc;
  }, {});

  return {
    totalRecipes,
    averageCookingTime: Math.round(averageCookingTime),
    recipesByDifficulty,
  };
}

async function deleteRecipe(id) {
  const recipes = await getRecipes();
  const exists = recipes.some((recipe) => recipe.id === id);
  if (!exists) {
    return null;
  }

  const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
  await fs.promises.writeFile(
    "./data/recipes.json",
    JSON.stringify(updatedRecipes, null, 2)
  );

  return true;
}
async function getRecipeByDifficulty(difficulty) {
  const recipes = await getRecipes();
  const filteredRecipes = recipes.filter(
    (recipe) => recipe.difficulty === difficulty
  );
  return filteredRecipes;
}

async function getRecipeByMaxCookingTime(maxCookingTime) {
  const recipes = await getRecipes();
  const filteredRecipes = recipes.filter(
    (recipe) => recipe.cookingTime <= maxCookingTime
  );
  return filteredRecipes;
}

async function getRecipeBySearch(searchText) {
  const recipes = await getRecipes();
  console.log(searchText);
  const filteredRecipesTitle = recipes.filter((recipe) =>
    recipe.title.includes(searchText)
  );
  console.log(filteredRecipesTitle);
  const filteredRecipesDesc = recipes.filter((recipe) =>
    recipe.description.includes(searchText)
  );
  filteredRecipesTitle.push(...filteredRecipesDesc);
  return filteredRecipesTitle;
}

async function addRecipe(newRecipe) {
  const recipes = await getRecipes();
  newRecipe.id = nanoid(7);
  newRecipe.date = new Date();
  recipes.push(newRecipe);
  await fs.promises.writeFile("./data/recipes.json", JSON.stringify(recipes));
  return newRecipe;
}

async function updateRecipe(id, updatedData) {
  const recipes = await getRecipes();
  const index = recipes.findIndex((recipe) => recipe.id === id);

  if (index === -1) {
    return null;
  }

  recipes[index] = {
    ...recipes[index],
    ...updatedData,
    id: recipes[index].id,
    date: recipes[index].date,
    updatedAt: new Date(),
  };

  await fs.promises.writeFile(
    "./data/recipes.json",
    JSON.stringify(recipes, null, 2)
  );

  return recipes[index];
}

module.exports = {
  getRecipes,
  getRecipeById,
  addRecipe,
  getRecipeByDifficulty,
  getRecipeByMaxCookingTime,
  getRecipeBySearch,
  deleteRecipe,
  getstatistics,
  updateRecipe,
};
