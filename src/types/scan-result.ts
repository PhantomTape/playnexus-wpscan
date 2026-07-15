export interface WPScanResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  version?: string;
  vulnerabilities: WPScanVulnerability[];
  plugins: WPScanPlugin[];
  themes: WPScanTheme[];
  users: WPScanUser[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface WPScanVulnerability {
  id: string;
  title: string;
  fixedIn?: string;
  introducedIn?: string;
  type: 'core' | 'plugin' | 'theme';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  references?: string[];
}

export interface WPScanPlugin {
  name: string;
  version?: string;
  location: string;
  vulnerabilities?: WPScanVulnerability[];
}

export interface WPScanTheme {
  name: string;
  version?: string;
  location: string;
  vulnerabilities?: WPScanVulnerability[];
}

export interface WPScanUser {
  id: number;
  login: string;
  name?: string;
  email?: string;
}

export interface WPScanOptions {
  target: string;
  apiToken?: string;
  enumerate?: string[];
  plugins?: boolean;
  themes?: boolean;
  timthumbs?: boolean;
  users?: boolean;
  media?: boolean;
  bruteForce?: boolean;
  wordlist?: string;
  threads?: number;
  timeout?: number;
  randomUserAgent?: boolean;
  verbose?: boolean;
}

