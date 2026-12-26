
import { useState } from 'react';

import Navbar from './components/Navbar';
import UrlInput from './components/UrlInput';
import SummaryCards from './components/SummaryCards';
import ResultsTable from './components/ResultsTable';

import { checkLinks } from './services/linkService';
import type { LinkCheckResponse } from './services/linkService';

function App() {
  const [urls, setUrls] = useState('');
  const [fileName, setFileName] = useState('');
  const [scanData, setScanData] = useState<LinkCheckResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleNavigation = (section: string) => {
    setActiveSection(section);

    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleScan = async () => {
    const urlList = urls
      .split(/\r?\n/)
      .map((url) => url.trim())
      .filter((url) => url.length > 0);

    if (urlList.length === 0) {
      setError('Please enter at least one URL.');
      return;
    }

    setLoading(true);
    setError('');
    setScanData(null);

    try {
      const response = await checkLinks(urlList);
      setScanData(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while checking URLs.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigation}
      />

      <main className="main-content">
        <section id="dashboard" className="welcome-section">
          <div>
            <div className="eyebrow">WEBSITE HEALTH MONITORING</div>
            <h1>Protect your web presence.</h1>
            <p>
              Scan multiple URLs, identify broken links and
              monitor website availability from one place.
            </p>
          </div>

          <div className="hero-icon">
            <i className="bi bi-shield-check"></i>
          </div>
        </section>

        <section id="scanner">
          <UrlInput
            urls={urls}
            setUrls={setUrls}
            fileName={fileName}
            setFileName={setFileName}
            loading={loading}
            error={error}
            onScan={handleScan}
            setError={setError}
          />
        </section>

        <SummaryCards summary={scanData?.summary ?? null} />

        <div id="results">
          <ResultsTable results={scanData?.results ?? null} />
        </div>

        <footer className="footer">
          LinkChecker © 2026 · Website Health Monitoring Tool
        </footer>
      </main>
    </div>
  );
}

export default App;
