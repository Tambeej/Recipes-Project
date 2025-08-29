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
  const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
  await saveRecipes(updatedRecipes);
  return updatedRecipes;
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
  const filteredRecipesTitle = recipes.filter((recipe) =>
    recipe.title.includes(searchText)
  );
  const filteredRecipesTdesc = recipes.filter((recipe) =>
    recipe.description.includes(searchText)
  );
  filteredRecipesTitle.push(...filteredRecipesTdesc);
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

module.exports = {
  getRecipes,
  getRecipeById,
  addRecipe,
  getRecipeByDifficulty,
  getRecipeByMaxCookingTime,
  getRecipeBySearch,
  deleteRecipe,
  getstatistics,
};
