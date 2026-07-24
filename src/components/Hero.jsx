import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"></div>

      <div className="relative text-center">

        <span className="inline-block px-5 py-2 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-sm">
          🧠 Smart Note Management
        </span>

        <h1 className="mt-8 text-5xl md:text-6xl font-bold leading-tight text-white">
          Capture Ideas.
          <br />
          <span className="text-indigo-300">
            Organize Knowledge.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-slate-300 text-lg leading-8">
          BrainVault helps you save, organize and find your notes
          instantly with a clean, modern and distraction-free workspace.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          <button className="bg-indigo-600 hover:bg-indigo-700 transition px-7 py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
            Get Started
            <FaArrowRight />
          </button>

          <button className="border border-slate-600 hover:border-indigo-400 transition px-7 py-3 rounded-xl">
            Browse Notes
          </button>

        </div>

      </div>
    </section>
  );
}

export default Hero;