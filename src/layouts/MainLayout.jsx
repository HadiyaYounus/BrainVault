import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="px-8 py-8">
        {children}
      </main>
    </div>
  );
}

export default MainLayout; 