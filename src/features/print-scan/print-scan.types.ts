export interface PrintScanJob {
  id?: string;
  type: 'print' | 'scan';
  pages: number;
  copies: number;
  paperSize: 'A4' | 'Letter' | 'Legal';
  resolution: 'standard' | 'high' | 'premium';
  format: 'pdf' | 'jpg' | 'png';
  colorMode: 'bw' | 'color';
  doubleSided: boolean;
  addOns: string[];
  price?: number;
}

export interface PricingConfig {
  basePrice: number;
  colorMultiplier: number;
  doubleSidedDiscount: number;
  resolutionPricing: {
    standard: number;
    high: number;
    premium: number;
  };
}

