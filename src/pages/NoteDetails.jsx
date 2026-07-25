import { useParams } from "react-router-dom";
import notes from "../data/notes.json";

function NoteDetails() {
  const { id } = useParams();

  const note = notes.find(
    (item) => item.id === Number(id)
  );

  if (!note) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold">
          Note not found ❌
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10">

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

        <div className="flex justify-between items-center mb-6">

          <span className="text-indigo-400">
            {note.category}
          </span>

          <span className="bg-zinc-800 px-4 py-1 rounded-full text-sm">
            {note.priority}
          </span>

        </div>

        <h1 className="text-4xl font-bold mb-6">
          {note.title}
        </h1>

        <p className="text-slate-300 leading-8 mb-8">
          {note.content}
        </p>

        {note.details?.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Explanation
            </h2>

            <ul className="space-y-3">

              {note.details.map((item, index) => (
                <li
                  key={index}
                  className="text-slate-300"
                >
                  • {item}
                </li>
              ))}

            </ul>

          </section>
        )}

        {note.keyPoints?.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Key Points
            </h2>

            <ul className="space-y-2">

              {note.keyPoints.map((item, index) => (
                <li key={index}>
                  ✅ {item}
                </li>
              ))}

            </ul>

          </section>
        )}

        {note.commands?.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Commands
            </h2>

            <div className="bg-black rounded-xl p-5">

              {note.commands.map((cmd, index) => (
                <p
                  key={index}
                  className="text-green-400 font-mono"
                >
                  {cmd}
                </p>
              ))}

            </div>

          </section>
        )}

        {note.example && (
          <section className="mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Example
            </h2>

            <div className="bg-black rounded-xl p-5 text-green-400 font-mono overflow-x-auto">
              {note.example}
            </div>

          </section>
        )}

        {(note.tags || []).length > 0 && (
          <div className="flex flex-wrap gap-3 mt-8">

            {(note.tags || []).map((tag, index) => (
              <span
                key={index}
                className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default NoteDetails;