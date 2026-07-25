import { useState } from "react";

import Hero from "../components/Hero";
import Stats from "../components/Stats";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import NoteCard from "../components/NoteCard";

import notes from "../data/notes.json";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredNotes = notes.filter((note) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText) ||
      note.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      note.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6">

      <Hero />

      <Stats />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <section className="py-10">

        <div className="flex items-center justify-between mb-8">

          <h2 className="text-3xl font-bold text-white">
            Featured Notes
          </h2>

          <p className="text-slate-400">
            {filteredNotes.length} Notes
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredNotes.map((note) => (

            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              category={note.category}
              description={note.content}
            />

          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;