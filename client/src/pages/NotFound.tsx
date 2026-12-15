import { Link } from "wouter";
import { Home, Search, ArrowLeft } from "lucide-react";
import { StudioFooter, StudioHeader } from "../components/public/StudioChrome";
import { SEO } from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO page="notFound" />
      <div className="site-shell not-found-page">
        <StudioHeader />
      <main id="main" className="not-found-main">
        <div className="not-found-content">
          <div className="not-found-code">
            <span>4</span>
            <span className="search-icon"><Search size={48} /></span>
            <span>4</span>
          </div>
          <h1>Page not found</h1>
          <p>We couldn't find the page you're looking for. It might have been moved, or the link you followed may be outdated.</p>
          <div className="not-found-actions">
            <Link to="/" className="button button-primary">
              <Home size={17} /> Back to homepage
            </Link>
            <button className="button button-secondary" onClick={() => window.history.back()}>
              <ArrowLeft size={17} /> Go back
            </button>
          </div>
          <p className="not-found-hint">Or try searching for what you need:</p>
          <form className="not-found-search" action="/search" method="get" role="search">
            <label htmlFor="site-search" className="sr-only">Search DevStudio</label>
            <input
              id="site-search"
              type="search"
              name="q"
              placeholder="Search websites, pricing, services..."
              autoFocus
            />
            <button type="submit" className="search-submit" aria-label="Search">
              <Search size={18} />
            </button>
          </form>
        </div>
      </main>
      <StudioFooter />
    </div>
    </>
  );
}