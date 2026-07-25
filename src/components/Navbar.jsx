import { NavLink } from "react-router-dom";

function Navbar() {

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-indigo-300"
      : "text-slate-300 hover:text-white transition";


  return (

    <header className="border-b border-slate-800">

      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">


        <NavLink
          to="/"
          className="text-2xl font-bold text-indigo-300"
        >
          🧠 BrainVault
        </NavLink>



        <div className="flex items-center gap-6">


          <NavLink
            to="/"
            className={linkStyle}
          >
            Home
          </NavLink>


          <NavLink
            to="/notes"
            className={linkStyle}
          >
            Notes
          </NavLink>


          <NavLink
            to="/add"
            className={linkStyle}
          >
            Add Note
          </NavLink>


          <NavLink
            to="/about"
            className={linkStyle}
          >
            About
          </NavLink>


          <NavLink
            to="/contact"
            className={linkStyle}
          >
            Contact
          </NavLink>


        </div>


      </nav>


    </header>

  );
}


export default Navbar;