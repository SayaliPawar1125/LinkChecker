
import { useRef } from 'react';

type UrlInputProps = {
  urls: string;
  setUrls: (value: string) => void;
  fileName: string;
  setFileName: (value: string) => void;
  loading: boolean;
  error: string;
  onScan: () => void;
  setError: (value: string) => void;
};

function UrlInput({
  urls,
  setUrls,
  fileName,
  setFileName,
  loading,
  error,
  onScan,
  setError,
}: UrlInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.txt')) {
      setError('Please upload a .txt file.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setUrls(String(reader.result || ''));
      setFileName(file.name);
      setError('');
    };

    reader.onerror = () => {
      setError('Unable to read the selected file.');
    };

    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <section className="panel scanner-panel">
      <div className="panel-heading">
        <div className="d-flex align-items-center gap-3">
          <div className="panel-icon">
            <i className="bi bi-radar"></i>
          </div>

          <div>
            <h5 className="mb-1">URL Health Scanner</h5>
            <p className="panel-subtitle mb-0">
              Enter website URLs to begin a health check.
            </p>
          </div>
        </div>

        <span className="tag">HTTP / HTTPS</span>
      </div>

      <div className="mt-4">
        <label className="field-label">WEBSITE URLS</label>

        <textarea
          className="form-control scanner-input"
          rows={6}
          value={urls}
          onChange={(event) => setUrls(event.target.value)}
          placeholder={'https://example.com\nhttps://google.com\nhttps://github.com'}
        />

        <div className="d-flex justify-content-between flex-wrap gap-2 mt-2">
          <span className="helper-text">
            <i className="bi bi-info-circle me-1"></i>
            Enter one URL per line.
          </span>

          <span className="helper-text">
            Multiple URLs supported
          </span>
        </div>
      </div>

      <div className="upload-box mt-4">
        <i className="bi bi-cloud-arrow-up"></i>

        <div className="upload-title">Import URL list</div>

        <div className="helper-text">
          Upload a text file containing website URLs.
        </div>

        <button
          type="button"
          className="upload-button mt-3"
          onClick={() => fileInputRef.current?.click()}
        >
          <i className="bi bi-folder2-open me-2"></i>
          Choose .TXT File
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,text/plain"
          hidden
          onChange={handleFileUpload}
        />

        {fileName && (
          <div className="helper-text mt-2">
            <i className="bi bi-file-earmark-text me-1"></i>
            {fileName}
          </div>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mt-3 mb-0" role="alert">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      <button
        className="btn scan-button w-100 mt-4"
        type="button"
        onClick={onScan}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2"></span>
            Scanning URLs...
          </>
        ) : (
          <>
            <i className="bi bi-search me-2"></i>
            Start Security Scan
          </>
        )}
      </button>

      <div className="scan-note text-center mt-3">
        <i className="bi bi-lock-fill me-1"></i>
        URL checks are processed through the LinkChecker backend.
      </div>
    </section>
  );
}

export default UrlInput;
