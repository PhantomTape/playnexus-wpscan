import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start a Nuclei scan to discover vulnerabilities</p>
        </div>
      </div>
    );
  }

  const findingsBySeverity = result.findings?.reduce((acc: any, f: any) => {
    acc[f.severity] = (acc[f.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
        <h2 className="panel-title">Vulnerability Findings</h2>
        <div className="scan-info">
          <span className="info-item">
            <span className="info-label">Target:</span>
            <span className="info-value">{result.target}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Findings:</span>
            <span className="info-value">{result.findings?.length || 0}</span>
          </span>
          {result.totalTemplates && (
            <span className="info-item">
              <span className="info-label">Templates:</span>
              <span className="info-value">{result.scannedTemplates}/{result.totalTemplates}</span>
            </span>
          )}
        </div>
        {Object.keys(findingsBySeverity).length > 0 && (
          <div className="severity-summary">
            {Object.entries(findingsBySeverity).map(([sev, count]: [string, any]) => (
              <div key={sev} className={`severity-badge severity-${sev}`}>
                <span className="severity-label">{sev}</span>
                <span className="severity-count">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.findings && result.findings.length > 0 ? (
          <div className="findings-list">
            {result.findings.map((finding: any, index: number) => (
              <div key={index} className={`finding-card glass-card severity-${finding.severity}`}>
                <div className="finding-header">
                  <div className="finding-title">
                    <span className="finding-name">{finding.name}</span>
                    <span className={`severity-tag severity-${finding.severity}`}>{finding.severity}</span>
                  </div>
                </div>
                <div className="finding-url">{finding.url}</div>
                {finding.description && (
                  <div className="finding-description">{finding.description}</div>
                )}
                {finding.tags && finding.tags.length > 0 && (
                  <div className="finding-tags">
                    {finding.tags.map((tag: string, i: number) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
                {finding.reference && finding.reference.length > 0 && (
                  <div className="finding-references">
                    <strong>References:</strong>
                    <ul>
                      {finding.reference.map((ref: string, i: number) => (
                        <li key={i}><a href={ref} target="_blank" rel="noopener noreferrer">{ref}</a></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The scan completed successfully with no findings</p>
          </div>
        )}
      </div>
    </div>
  );
};

