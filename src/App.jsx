import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import EventDetails from "./pages/EventDetails";
import AuthPage from "./pages/AuthPage";
import CreateEvent from "./pages/CreateEvent";
import MyEvents from "./pages/MyEvents";

import HelpPage from "./pages/HelpPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import CareersPage from "./pages/CareersPage.jsx";
import OrganizerResourcesPage from "./pages/OrganizerResourcesPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute";



function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/help" element={<HelpPage />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/careers" element={<CareersPage />} />

        <Route
          path="/organizer-resources"
          element={<OrganizerResourcesPage />}
        />

        <Route
          path="/pricing"
          element={<PricingPage />}
        />

       <Route
  path="/create"
  element={
    <ProtectedRoute>
      <CreateEvent />
    </ProtectedRoute>
  }
/>
        <Route path="/my-events" element={<MyEvents />} />
      </Routes>

      <Footer />
    </>
  );
}