const express = require("express");
const {
  getRecipes,
  addRecipe,
  getRecipeById,
  getRecipeByDifficulty,
  getRecipeByMaxCookingTime,
  getRecipeBySearch,
  deleteRecipe,
  getstatistics
} = require("../controllers/recipesController");
const { recipeValidation } = require("../middlewares/recipeValidation");

const router = express.Router();

router.get("/", getRecipes);
router.post("/recipes", recipeValidation, addRecipe);
router.get("/recipes/:id", getRecipeById);
router.get("/recipes/:difficulty", getRecipeByDifficulty);
router.get("/recipes/:maxCookingTime", getRecipeByMaxCookingTime);
router.get("/recipes/:search", getRecipeBySearch);
router.delete("/recipes/:id", deleteRecipe);
router.get("/api/recipes/stats",getstatistics);
module.exports = router;
