import { FaRegFileAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

function NoteCard({ id, title, category, description }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-indigo-500 hover:-translate-y-1 transition duration-300">

      <FaRegFileAlt className="text-indigo-300 text-3xl mb-4" />

      <span className="inline-block text-sm bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-full">
        {category}
      </span>

      <h3 className="text-2xl font-semibold mt-4 text-white">
        {title}
      </h3>

      <p className="text-slate-300 mt-3 leading-7">
        {description}
      </p>

      <Link
        to={`/notes/${id}`}
        className="inline-block mt-6 text-indigo-300 hover:text-indigo-200 transition"
      >
        Read More →
      </Link>

    </div>
  );
}

export default NoteCard;