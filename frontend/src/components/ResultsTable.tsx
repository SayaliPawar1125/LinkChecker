
import type { LinkResult } from '../services/linkService';

type ResultsTableProps = {
  results: LinkResult[] | null;
};

function ResultsTable({ results }: ResultsTableProps) {
  return (
    <section className="panel results-panel mt-4">
      <div className="section-heading">
        <div>
          <h5 className="fw-bold mb-1">Scan Results</h5>
          <p className="panel-subtitle mb-0">
            Detailed health reports for each URL.
          </p>
        </div>

        <i className="bi bi-list-check results-heading-icon"></i>
      </div>

      {results ? (
        <div className="table-responsive mt-4">
          <table className="table results-table align-middle">
            <thead>
              <tr>
                <th>URL</th>
                <th>STATUS</th>
                <th>HTTP CODE</th>
                <th>RESPONSE TIME</th>
                <th>MESSAGE</th>
              </tr>
            </thead>

            <tbody>
              {results.map((result, index) => (
                <tr key={`${result.url}-${index}`}>
                  <td className="url-cell">{result.url}</td>

                  <td>
                    <span className={`result-status status-${result.status}`}>
                      {result.status}
                    </span>
                  </td>

                  <td>{result.status_code ?? '—'}</td>

                  <td>
                    {result.response_time_ms !== null
                      ? `${result.response_time_ms} ms`
                      : '—'}
                  </td>

                  <td className="message-cell">{result.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <i className="bi bi-search"></i>
          </div>

          <h6>No scan results yet</h6>

          <p>
            Enter URLs above and start a scan to see detailed results.
          </p>
        </div>
      )}
    </section>
  );
}

export default ResultsTable;
