import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Aurora from "./components/Aurora/Aurora";
import HomePage from "./pages/Home/Home";
import MembersPage from "./pages/Members/Members";
import EventsPage from "./pages/Events/Events";
import AdminPage from "./pages/Admin/Admin";
import LoginPage from "./pages/Login/Login";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventsPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Aurora
        colorStops={["#00FFFF", "#4082FF", "#0032D0"]}
        blend={0.3}
        amplitude={1.0}
        speed={0.5}
      >
        <Header />
        <main className="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
      </Aurora>
    </BrowserRouter>
  );
}

export default App;
