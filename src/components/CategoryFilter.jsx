const categories = [
  "All",
  "Frontend",
  "Programming",
  "Backend",
  "CSS",
  "Python",
  "Tools",
];

function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  return (
    <section className="py-6">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full transition ${
              selectedCategory === category
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryFilter;