import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Funky B&T</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5 pt-40 pb-20">
        <p className="eyebrow mb-3">404</p>
        <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
          This plate isn't on the menu.
        </h1>
        <p className="text-body mb-8 max-w-md">
          The page you're looking for doesn't exist. Let's get you back to something delicious.
        </p>
        <Link to="/" className="btn-cta px-7 py-4">
          Back to Home
        </Link>
      </main>
    </>
  );
}
