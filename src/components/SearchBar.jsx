import { FiSearch } from "react-icons/fi";

function SearchBar({ search, setSearch }) {
  return (
    <div className="my-10">
      <div className="flex items-center bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus-within:border-indigo-400 transition">
        <FiSearch className="text-slate-400 text-xl" />

        <input
          type="text"
          placeholder="Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent w-full ml-3 outline-none text-white placeholder:text-slate-400"
        />
      </div>
    </div>
  );
}

export default SearchBar;