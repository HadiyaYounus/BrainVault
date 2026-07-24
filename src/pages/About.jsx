function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-white">
      <div className="text-center">
        <span className="bg-indigo-500/10 text-indigo-300 px-4 py-2 rounded-full">
          About BrainVault
        </span>

        <h1 className="text-5xl font-bold mt-6">
          Your Personal Knowledge Hub
        </h1>

        <p className="text-slate-300 mt-6 max-w-3xl mx-auto leading-8 text-lg">
          BrainVault is a modern note management application built with React.
          It helps users organize notes, search information quickly, and keep
          everything in one secure workspace with a clean and distraction-free
          interface.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-16">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-300">
            Our Mission
          </h2>

          <p className="text-slate-300 leading-7">
            To make note organization simple, clean and productive for students
            and professionals.
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-300">
            Features
          </h2>

          <ul className="space-y-3 text-slate-300">
            <li>• Smart Search</li>
            <li>• Category Filter</li>
            <li>• Modern UI</li>
            <li>• Responsive Design</li>
          </ul>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-300">
            Technology
          </h2>

          <ul className="space-y-3 text-slate-300">
            <li>• React</li>
            <li>• React Router</li>
            <li>• Tailwind CSS</li>
            <li>• JavaScript (ES6)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;