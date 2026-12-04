import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Spinner } from "@/components/ui/spinner";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Pricing from "./pages/Pricing";
import { pageVariants, pageTransition } from "./lib/motion";

// Admin pulls in recharts, so keep it out of the public bundle.
const Admin = lazy(() => import("./pages/Admin"));

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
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
            <Route path="/pricing" component={Pricing} />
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
