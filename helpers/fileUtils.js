const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/recipes.json");

/**
 * Read recipes from JSON file
 */
function readRecipes() {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([])); // initialize file
    }
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading recipes file:", error.message);
    throw new Error("Could not read recipes data");
  }
}

/**
 * Write recipes to JSON file
 */
function writeRecipes(recipes) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(recipes, null, 2));
  } catch (error) {
    console.error("Error writing recipes file:", error.message);
    throw new Error("Could not save recipes data");
  }
}

module.exports = {
  readRecipes,
  writeRecipes,
};
