import { useRouteError, isRouteErrorResponse } from "react-router-dom";
import { Link } from "react-router-dom";

export default function ErrorBoundary() {
  const error = useRouteError();

  let errorMessage = "An unexpected error occurred";
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorStatus = error.status;
    if (error.status === 404) {
      errorMessage = "Page not found";
    } else if (error.status === 401) {
      errorMessage = "You are not authorized to access this page";
    } else if (error.status === 403) {
      errorMessage = "Access forbidden";
    } else if (error.statusText) {
      errorMessage = error.statusText;
    }
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-6xl font-bold text-indigo-600 mb-4">{errorStatus}</h1>
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">Oops!</h2>
        <p className="text-gray-600 mb-8">{errorMessage}</p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
