import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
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

const SITE_URL = 'https://www.mwiseco.us.ci';
const DEFAULT_TITLE = 'Mwisho wa Shamba Secondary School | Shule ya Sekondari Mombo';
const DEFAULT_DESCRIPTION = 'Tovuti rasmi ya Mwisho wa Shamba Secondary School, iliyopo Mombo, Wilaya ya Korogwe, Mkoa wa Tanga, Tanzania. NECTA Centre Number S3375.';

const PAGE_SEO = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    robots: 'index, follow, max-image-preview:large',
  },
  '/kuhusu': {
    title: 'Kuhusu Shule | Mwisho wa Shamba Secondary School',
    description: 'Fahamu historia, uongozi, dira na taarifa muhimu kuhusu Mwisho wa Shamba Secondary School, Mombo, Korogwe, Tanga.',
  },
  '/walimu': {
    title: 'Majina na Wasifu wa Walimu | Mwisho wa Shamba Secondary School',
    description: 'Tafuta majina ya walimu wa Mwisho wa Shamba Secondary School, Mombo, Korogwe. Soma wasifu, nafasi na masomo wanayofundisha.',
  },
  '/maktaba': {
    title: 'Maktaba ya Masomo na Mitihani | Mwisho wa Shamba Secondary School',
    description: 'Pata notes, past papers, video na nyenzo za kujifunzia kutoka maktaba ya Mwisho wa Shamba Secondary School.',
  },
  '/mawasiliano': {
    title: 'Mawasiliano | Mwisho wa Shamba Secondary School',
    description: 'Wasiliana na Mwisho wa Shamba Secondary School, Mombo, Korogwe, Tanga kwa maulizo na taarifa za shule.',
  },
  '/matokeo': {
    title: 'Matokeo ya Kidato cha Pili na Nne | NECTA na Shule - Mwisho wa Shamba',
    description: 'Tafuta matokeo ya Kidato cha Pili (FTNA), Kidato cha Nne (CSEE), na mitihani ya ndani ya Mwisho wa Shamba Secondary School, Mombo, Korogwe.',
  },
};

function setMetaTag(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isStudentResultView = /^\/matokeo\/(necta|shule)\/view\//.test(location.pathname);

  useEffect(() => {
    const path = location.pathname.replace(/\/$/, '') || '/';
    const page = PAGE_SEO[path] || (
      /^\/walimu\/[^/]+$/.test(path)
        ? {
            title: 'Wasifu wa Mwalimu | Mwisho wa Shamba Secondary School',
            description: 'Taarifa za mwalimu wa Mwisho wa Shamba Secondary School, Mombo, Korogwe, Tanga.',
          }
        : null
    );

    // Matokeo ya mwanafunzi ni taarifa binafsi; yasiorodheshwe kwenye injini za utafutaji.
    const title = isStudentResultView
      ? 'Matokeo ya Mwanafunzi | Mwisho wa Shamba Secondary School'
      : (page?.title || DEFAULT_TITLE);
    const description = isStudentResultView
      ? 'Taarifa za matokeo zinafunguliwa kupitia ukurasa wa matokeo wa shule.'
      : (page?.description || DEFAULT_DESCRIPTION);
    const robots = isStudentResultView
      ? 'noindex, nofollow'
      : (page?.robots || 'index, follow, max-image-preview:large');
    const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', robots);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', 'Mwisho wa Shamba Secondary School');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonical);
    setMetaTag('property', 'og:locale', 'sw_TZ');
    setMetaTag('property', 'og:image', `${SITE_URL}/logo.png`);
    setMetaTag('name', 'twitter:card', 'summary');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', `${SITE_URL}/logo.png`);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    let structuredData = document.head.querySelector('script[data-page-seo="true"]');
    if (isStudentResultView) {
      structuredData?.remove();
    } else {
      if (!structuredData) {
        structuredData = document.createElement('script');
        structuredData.type = 'application/ld+json';
        structuredData.setAttribute('data-page-seo', 'true');
        document.head.appendChild(structuredData);
      }
      structuredData.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: canonical,
        inLanguage: 'sw',
        isPartOf: { '@type': 'WebSite', name: 'Mwisho wa Shamba Secondary School', url: `${SITE_URL}/` },
      });
    }
  }, [location.pathname, isStudentResultView]);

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
