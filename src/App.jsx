import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import EventDetails from "./pages/EventDetails";
import AuthPage from "./pages/AuthPage";
import CreateEvent from "./pages/CreateEvent";
import MyEvents from "./pages/MyEvents";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/create" element={<CreateEvent />} />
        <Route path="/my-events" element={<MyEvents />} />
      </Routes>
      <Footer />
    </>
  );
}
