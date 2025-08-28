const express = require("express");
const { getRecipes, addRecipe, getRecipeById } = require("../controllers/recipesController");
const { recipeValidation } = require("../middlewares/recipeValidation");

const router = express.Router();

router.get("/", getRecipes);
router.post("/", recipeValidation, addRecipe);
router.get("/:id", getRecipeById);

module.exports = router;