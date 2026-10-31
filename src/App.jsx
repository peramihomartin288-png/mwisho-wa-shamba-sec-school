import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import useWindowSize from './hooks/useWindowSize';
import './App.css';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Teachers from './pages/Teachers/Teachers';
import TeacherProfile from './pages/Teachers/TeacherProfile';
import Library from './pages/Library/Library';
import Contact from './pages/Contact/Contact';
import Results from './pages/Results/Results';
import ViewResults from './pages/Results/ViewResults'; 
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isStudentResultView = /^\\/matokeo\\/(necta|shule)\\/view\\//.test(location.pathname);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} showMenu={!isStudentResultView} />
      {!isStudentResultView && <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />}
      <div className={`page-wrapper ${isStudentResultView ? 'results-view-mode' : ''}`}>
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kuhusu" element={<About />} />
            <Route path="/walimu" element={<Teachers />} />
            <Route path="/walimu/:id" element={<TeacherProfile />} />
            <Route path="/maktaba" element={<Library />} />
            <Route path="/mawasiliano" element={<Contact />} />
            <Route path="/matokeo" element={<Results />} />
            <Route path="/matokeo/necta/view/:examInfo" element={<ViewResults />} />
            <Route path="/matokeo/shule/view/:examInfo" element={<ViewResults />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="intro-screen">
        <img src="/logo.png" alt="Logo" className="logo-loading" />
        <div className="loading-bar-container">
          <div className="loading-bar"></div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
