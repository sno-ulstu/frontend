import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import HomePage from "./pages/Home/Home";
import MembersPage from "./pages/Members/Members";
import EventsPage from "./pages/Events/Events";
import AdminPage from "./pages/Admin/Admin";
import LoginPage from "./pages/Login/Login";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main-content">
        <Routes>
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

          {/* TODO: Add links to pages with projects and news */}
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
