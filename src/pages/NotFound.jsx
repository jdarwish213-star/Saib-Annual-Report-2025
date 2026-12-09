
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__content" role="alert">
        <div className="not-found__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>

        <h1 className="not-found__code">404</h1>
        <h2>Page not found</h2>
        <p>
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

       <Link to="/" className="not-found__btn">
                   Back to home
       </Link>
      </div>
    </main>
  );
}
