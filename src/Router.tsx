import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./App";
import AnimeDetials from "./components/AnimeDetails";

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/:id" element={<AnimeDetials />} />
      </Routes>
    </Router>
  );
}
