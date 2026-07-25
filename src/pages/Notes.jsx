import { useState } from "react";
import { Link } from "react-router-dom";

import notes from "../data/notes.json";
import SearchBar from "../components/SearchBar";

function Notes() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(notes.map((note) => note.category)),
  ];

  const filteredNotes = notes.filter((note) => {
    const searchText = search.toLowerCase();

    const searchMatch =
      note.title?.toLowerCase().includes(searchText) ||
      note.category?.toLowerCase().includes(searchText) ||
      note.content?.toLowerCase().includes(searchText) ||
      (note.tags || []).some((tag) =>
        tag.toLowerCase().includes(searchText)
      );

    const categoryMatch =
      category === "All" ||
      note.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-8">
        My Knowledge Vault 🧠
      </h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="mb-8">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            bg-zinc-900
            border
            border-zinc-700
            rounded-xl
            px-4
            py-3
            text-white
            outline-none
            focus:border-indigo-500
          "
        >
          {categories.map((cat) => (
            <option
              key={cat}
              value={cat}
            >
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredNotes.length > 0 ? (

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredNotes.map((note) => (

            <div
              key={note.id}
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
                hover:border-indigo-500
                transition
                duration-300
              "
            >

              <h2 className="text-2xl font-semibold">
                {note.title}
              </h2>

              <p className="text-slate-400 mt-4 line-clamp-4">
                {note.content}
              </p>

              <div className="mt-5">
                <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm">
                  {note.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                {(note.tags || []).map((tag, index) => (
                  <span
                    key={index}
                    className="
                      bg-slate-800
                      text-slate-300
                      px-3
                      py-1
                      rounded-full
                      text-xs
                    "
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <Link
                to={`/notes/${note.id}`}
                className="
                  inline-block
                  mt-6
                  text-indigo-400
                  hover:text-indigo-300
                "
              >
                Read More →
              </Link>

            </div>

          ))}

        </div>

      ) : (

        <div className="text-center py-20">

          <h2 className="text-3xl font-bold">
            No Notes Found 😔
          </h2>

          <p className="text-slate-400 mt-3">
            Try another keyword or category.
          </p>

        </div>

      )}

    </div>
  );
}

export default Notes;