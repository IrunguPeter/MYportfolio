import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Spinner } from "@/components/ui/spinner";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { pageVariants, pageTransition } from "./lib/motion";

const SITE_URL = "https://www.devstudio.co.ke";

function RouteSeo({ location }: { location: string }) {
  useEffect(() => {
    const isHome = location === "/";
    const title = "DevStudio — Websites that get you discovered, trusted & paid.";
    const description = "DevStudio designs and builds mobile-first websites and online stores for Kenyan freelancers and small businesses. Clear strategy, thoughtful design, and a fast path from brief to launch.";
    const canonicalPath = isHome ? "/" : location;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = title;

    const setMeta = (selector: string, attribute: "name" | "property", content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, selector.match(/\[([^=]+)=/)?.[1] ?? attribute);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    setMeta('meta[name="description"]', "name", description);
    setMeta('meta[name="robots"]', "name", isHome ? "index, follow, max-image-preview:large" : "noindex, nofollow");
    setMeta('meta[property="og:title"]', "property", title);
    setMeta('meta[property="og:description"]', "property", description);
    setMeta('meta[property="og:url"]', "property", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "name", title);
    setMeta('meta[name="twitter:description"]', "name", description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location]);

  return null;
}

// Admin pulls in recharts, so keep it out of the public bundle.
const Admin = lazy(() => import("./pages/Admin"));

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <>
      <RouteSeo location={location} />
      <AnimatePresence mode="wait">
        <motion.div
          key={location}
          initial={false}
          variants={pageVariants}
          transition={pageTransition}
          className="min-h-screen"
        >
          <ErrorBoundary>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/admin">
                <Suspense
                  fallback={
                    <div className="flex min-h-screen items-center justify-center">
                      <Spinner />
                    </div>
                  }
                >
                  <Admin />
                </Suspense>
              </Route>
              <Route component={NotFound} />
            </Switch>
          </ErrorBoundary>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Toaster position="top-right" />
        <AnimatedRoutes />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
