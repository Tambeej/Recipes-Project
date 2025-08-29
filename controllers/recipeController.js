const { text } = require("express");
const recipeModel = require("../models/recipeModel.js");

async function getRecipes(req, res) {
  const recipes = await recipeModel.getRecipes();
  res.status(200).json(recipes);
}

async function getRecipeById(req, res) {
  const recipe = await recipeModel.getRecipeById(req.params.id);
  recipe
    ? res.status(200).json(recipe)
    : res.status(404).json({ error: "Unknown recipe id" });
}

async function getRecipeByDifficulty(req, res) {
  const recipe = await recipeModel.getRecipeById(req.params.difficulty);
  recipe
    ? res.status(200).json(recipe)
    : res.status(404).json({ error: "no recipe in that difficulty" });
}

async function getRecipeByMaxCookingTime(req, res) {
  const recipe = await recipeModel.getRecipeByMaxCookingTime(
    req.params.maxCookingTime
  );
  recipe
    ? res.status(200).json(recipe)
    : res
        .status(404)
        .json({ error: "no recipe with shorter cooking time MaxCookingTime" });
}

async function getRecipeBySearch(req, res) {
  const recipe = await recipeModel.getRecipeBySearch(req.params.search);
  recipe
    ? res.status(200).json(recipe)
    : res.status(404).json({ error: "No recipe with that search word" });
}

async function addRecipe(req, res) {
  const newRecipe = await recipeModel.addRecipe(req.body);
  newRecipe?
  res.status(201).json(newRecipe)
  : res.status(404).json({ error: "couldmt add recipe" });
}

async function deleteRecipe(req, res) {
  const recipe = await recipeModel.deleteRecipe(req.params.id);
  recipe
    ? res.status(204).json({ text: "successful deletion" })
    : res.status(404).json({ error: "Unknown recipe id" });
}

async function getstatistics(req, res) {
  const statistics = await recipeModel.getstatistics();
  statistics
    ? res.status(204).json({ text: "successful statistics" })
    : res.status(404).json({ error: "failed getting statistics" });
}

module.exports = {
  getRecipes,
  getRecipeById,
  addRecipe,
  getRecipeBySearch,
  getRecipeByMaxCookingTime,
  getRecipeByDifficulty,
  deleteRecipe,
  getstatistics,
};
