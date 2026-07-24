import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-white">
      <div className="text-center">
        <span className="bg-indigo-500/10 text-indigo-300 px-4 py-2 rounded-full">
          Contact Us
        </span>

        <h1 className="text-5xl font-bold mt-6">
          We'd Love to Hear From You
        </h1>

        <p className="text-slate-300 mt-6 max-w-2xl mx-auto">
          Have questions or feedback? Feel free to contact us anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mt-16">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <FiMail className="text-2xl text-indigo-300" />
            <span>brainvault@gmail.com</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <FiPhone className="text-2xl text-[#F6D365]" />
            <span>+92 300 1234567</span>
          </div>

          <div className="flex items-center gap-4">
            <FiMapPin className="text-2xl text-emerald-300" />
            <span>Karachi, Pakistan</span>
          </div>
        </div>

        <form className="bg-slate-800 border border-slate-700 rounded-2xl p-8 space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-slate-900 rounded-xl p-3 outline-none border border-slate-700 focus:border-indigo-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-slate-900 rounded-xl p-3 outline-none border border-slate-700 focus:border-indigo-400"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full bg-slate-900 rounded-xl p-3 outline-none border border-slate-700 focus:border-indigo-400"
          />

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition rounded-xl py-3 font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;