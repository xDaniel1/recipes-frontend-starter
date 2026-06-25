import { useState, useEffect } from "react";
import "./App.css";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";

// This is your base URL for your API
const API_URL = "http://localhost:8080";

export default function App() {
  // `recipes` is just a local snapshot — a successful request below won't show up
  // on screen until you also call setRecipes. The server and this state don't auto-sync.
  // AGAIN, the frontend UI state and the server data don't auto-sync - you must do this manually!
  // WHAT DOES THAT MEAN: Just becuase you were able to modify the state/data in the server with the fetch calls, doesn't mean the UI will reflect that automatically.
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/recipes`)
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);

  function handleAddRecipe(newRecipe) {
    fetch("${API_URL}/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
      .then((data) => setRecipes([recipes, data]));
  }

  function handleDeleteRecipe(id) {
    fetch(`${API_URL}/api/recipes/${id}`, {
      method: "DELETE",
    }).then(() => {
      setRecipes(recipes.filter((r) => r.id !== id));
    });
  }
  function handleToggleVegetarian(id) {
    const recipe = recipes.find((r) => r.id === id);
    fetch(`${API_URL}/api/recipes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vegetarian: !recipe.vegetarian }),
    })
      .then((res) => res.json())
      .then((data) => {
        setRecipes(recipes.map((r) => (r.id === id ? data : r)));
      });
  }
  return (
    <div id="app">
      <h1>Recipes</h1>
      <RecipeForm onAdd={handleAddRecipe} />
      <RecipeList
        recipes={recipes}
        onDelete={handleDeleteRecipe}
        onToggleVegetarian={handleToggleVegetarian}
      />
    </div>
  );
}
