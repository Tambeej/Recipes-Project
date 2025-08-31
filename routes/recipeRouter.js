const express = require("express");
const {
  getRecipes,
  addRecipe,
  getRecipeById,
  getRecipeByDifficulty,
  getRecipeByMaxCookingTime,
  getRecipeBySearch,
  deleteRecipe,
  getstatistics,
  updateRecipe,
} = require("../controllers/recipeController");
const { recipeValidation } = require("../middlewares/recipeValidation");
const { updateRecipe } = require("../models/recipeModel");

const router = express.Router();

router.get("/", getRecipes);
router.post("/recipes", recipeValidation, addRecipe);
router.get("/recipes/id/:id", getRecipeById);
router.get("/recipes/difficulty/:difficulty", getRecipeByDifficulty);
router.get("/recipes/time/:maxCookingTime", getRecipeByMaxCookingTime);
router.get("/recipes/search/:query", getRecipeBySearch);
router.put("/recipes/update/:id", recipeValidation, updateRecipe);

router.delete("/recipes/:id", deleteRecipe);

router.get("/recipes/stats", getstatistics);
module.exports = router;
