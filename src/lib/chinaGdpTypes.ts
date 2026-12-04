// free signals: https://194-242-56-10.sslip.io/m/gh
export type ChinaGdpYear = { year: number; value: number; growth: number; sourceUrl: string };
export type ChinaGdpSnapshot = {
  status: 'current' | 'unavailable';
  years: ChinaGdpYear[];
  checkedAt: string;
  validUntil: string;
  nextCheckAt: string;
};
