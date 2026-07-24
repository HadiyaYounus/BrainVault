import { FaRegStickyNote, FaFolderOpen, FaSearch } from "react-icons/fa";

const stats = [
  {
    icon: <FaRegStickyNote />,
    number: "150+",
    title: "Notes Saved",
  },
  {
    icon: <FaFolderOpen />,
    number: "12",
    title: "Categories",
  },
  {
    icon: <FaSearch />,
    number: "Instant",
    title: "Smart Search",
  },
];

function Stats() {
  return (
    <section className="py-10">
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center hover:border-indigo-400 transition duration-300"
          >
            <div className="text-3xl text-[#F6D365] flex justify-center mb-4">
              {item.icon}
            </div>

            <h3 className="text-3xl font-bold text-white">
              {item.number}
            </h3>

            <p className="text-slate-300 mt-2">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;