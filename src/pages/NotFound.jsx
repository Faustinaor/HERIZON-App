import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-6">
      <div className="text-center max-w-lg">
        <h1 className="text-8xl font-bold text-purple-500">404</h1>

        <h2 className="mt-4 text-3xl font-bold">Page Not Found</h2>

        <p className="mt-4 text-slate-400">
          Looks like you've wandered off the HERIZON business map. The page
          you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/"
            className="rounded-lg bg-purple-600 px-6 py-3 font-medium hover:bg-purple-700 transition"
          >
            Back to Dashboard
          </Link>

          <button
            onClick={() => window.history.back()}
            className="rounded-lg border border-slate-700 px-6 py-3 hover:bg-slate-800 transition"
          >
            Go Back
          </button>
        </div>

        <div className="mt-10 rounded-xl bg-slate-900 p-5 text-left">
          <h3 className="font-semibold text-purple-400">HERO AI Suggestion</h3>

          <p className="mt-2 text-slate-300 text-sm">
            The requested resource could not be located. Try navigating through
            the sidebar or return to your dashboard to continue managing your
            business.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
