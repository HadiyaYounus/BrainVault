import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-8xl font-bold text-indigo-300">404</h1>

      <h2 className="text-3xl font-bold text-white mt-4">
        Page Not Found
      </h2>

      <p className="text-slate-300 mt-4 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="mt-8 bg-indigo-600 hover:bg-indigo-700 transition px-6 py-3 rounded-xl font-semibold"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;