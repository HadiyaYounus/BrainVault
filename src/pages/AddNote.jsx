function AddNote() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-white">
      <div className="text-center mb-12">
        <span className="bg-indigo-500/10 text-indigo-300 px-4 py-2 rounded-full">
          Create Note
        </span>

        <h1 className="text-5xl font-bold mt-6">
          Add New Note
        </h1>

        <p className="text-slate-300 mt-5">
          Create and organize your notes in one secure place.
        </p>
      </div>

      <form className="bg-slate-800 border border-slate-700 rounded-2xl p-8 space-y-6">

        <div>
          <label className="block mb-2 text-slate-300">
            Note Title
          </label>

          <input
            type="text"
            placeholder="Enter note title..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-indigo-400"
          />
        </div>

        <div>
          <label className="block mb-2 text-slate-300">
            Category
          </label>

          <select className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-indigo-400">
            <option>Frontend</option>
            <option>Programming</option>
            <option>Backend</option>
            <option>Python</option>
            <option>CSS</option>
            <option>Tools</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 text-slate-300">
            Description
          </label>

          <textarea
            rows="6"
            placeholder="Write your note..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-indigo-400"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 transition px-8 py-3 rounded-xl font-semibold"
        >
          Save Note
        </button>

      </form>
    </div>
  );
}

export default AddNote;