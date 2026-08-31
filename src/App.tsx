import { Route, Routes } from 'react-router-dom';
import { useLanguage } from './i18n/LanguageProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Contact } from './pages/Contact';
import { Service } from './pages/Service';

export default function App() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-teal-700 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
      >
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/:slug" element={<Service />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
