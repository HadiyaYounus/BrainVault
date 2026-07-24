import { useParams, Link } from "react-router-dom";
import notes from "../data/notes";

function NoteDetails() {
  const { id } = useParams();

  const note = notes.find((item) => item.id === Number(id));

  if (!note) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl text-white">Note Not Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link
        to="/"
        className="text-indigo-300 hover:text-indigo-200"
      >
        ← Back to Home
      </Link>

      <div className="mt-8">
        <span className="bg-indigo-500/10 text-indigo-300 px-4 py-2 rounded-full">
          {note.category}
        </span>

        <h1 className="text-5xl font-bold text-white mt-6">
          {note.title}
        </h1>

        <p className="text-slate-300 text-lg leading-8 mt-8">
          {note.description}
        </p>
      </div>
    </div>
  );
}

export default NoteDetails;