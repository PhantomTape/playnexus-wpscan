import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [severity, setSeverity] = useState<string[]>([]);
  const [tags, setTags] = useState('');
  const [rate, setRate] = useState(150);
  const [timeout, setTimeout] = useState(10);
  const [retries, setRetries] = useState(1);
  const [followRedirects, setFollowRedirects] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        severity: severity.length > 0 ? severity : undefined,
        tags: tags ? tags.split(',').map(t => t.trim()) : undefined,
        rate,
        timeout,
        retries,
        followRedirects,
        json: true
      });
    }
  };

  const toggleSeverity = (sev: string) => {
    setSeverity(prev => 
      prev.includes(sev) 
        ? prev.filter(s => s !== sev)
        : [...prev, sev]
    );
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">WPScan Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL(s)</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Severity</label>
          <div className="severity-buttons">
            {['critical', 'high', 'medium', 'low', 'info'].map(sev => (
              <button
                key={sev}
                type="button"
                className={`severity-btn ${severity.includes(sev) ? 'active' : ''} severity-${sev}`}
                onClick={() => toggleSeverity(sev)}
                disabled={isScanning}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Tags (comma-separated)</label>
          <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="xss,sqli,rce" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Rate: {rate} requests/sec</label>
          <input type="range" min="10" max="1000" step="10" value={rate} onChange={(e) => setRate(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="1" max="60" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Retries: {retries}</label>
          <input type="range" min="0" max="5" value={retries} onChange={(e) => setRetries(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={followRedirects} onChange={(e) => setFollowRedirects(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Follow Redirects</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start WPScan'}
        </button>
      </form>
    </div>
  );
};

