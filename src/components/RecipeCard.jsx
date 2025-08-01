const RecipeCard = ({ recipe }) => {
  const { label, image, url, calories } = recipe;

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <img src={image} alt={label} className="w-full h-48 object-cover rounded" />
      <h2 className="mt-2 text-lg font-bold">{label}</h2>
      <p className="text-sm text-gray-600">Calories: {calories.toFixed(0)}</p>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-2 text-blue-600 underline"
      >
        View Recipe
      </a>
    </div>
  );
};

export default RecipeCard;
