import { useState } from "react";
import RecipeCard from "./components/RecipeCard";

const APP_ID = "f4d61979";
const APP_KEY = "3c1792a6b74634c56e64f5ee8b73bba6";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.edamam.com/search?q=${query}&app_id=${APP_ID}&app_key=${APP_KEY}&to=9`
      );
      const data = await response.json();
      setRecipes(data.hits.map((hit) => hit.recipe));
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">Recipe Finder</h1>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter ingredient (e.g. chicken)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={searchRecipes}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Search
          </button>
        </div>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {loading ? (
          <p className="text-center col-span-full">Loading...</p>
        ) : (
          recipes.map((recipe, index) => <RecipeCard key={index} recipe={recipe} />)
        )}
      </div>
    </div>
  );
}

export default App;
