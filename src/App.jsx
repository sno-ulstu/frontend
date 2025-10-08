import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import HomePage from "./pages/Home/Home"
import ProjectsPage from "./pages/Projects/Projects"
import MembersPage from "./pages/Members/Members"
import NewsPage from "./pages/News/News"
import EventsPage from "./pages/Events/Events"

function App() {
    return (
        <BrowserRouter>
            <Header />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage/>} />
                    <Route path="/news" element={<NewsPage/>} />
                    <Route path="/projects" element={<ProjectsPage/>} />
                    <Route path="/members" element={<MembersPage/>} />
                    <Route path="/events" element={<EventsPage/>}/>
                    <Route path="/events/:id" element={<EventsPage/>}/>
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    )
}

export default App
