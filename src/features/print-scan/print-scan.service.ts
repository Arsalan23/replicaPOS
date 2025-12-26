import type { PrintScanJob } from './print-scan.types';
import { pricingConfig } from './print-scan.mock';

export class PrintScanService {
  static async createJob(job: PrintScanJob): Promise<{ jobId: string; price: number }> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const price = this.calculatePrice(job);

    return {
      jobId: 'JOB' + Date.now(),
      price,
    };
  }

  static calculatePrice(job: PrintScanJob): number {
    let price = pricingConfig.basePrice * job.pages * job.copies;

    // Resolution multiplier
    price *= pricingConfig.resolutionPricing[job.resolution];

    // Color multiplier
    if (job.colorMode === 'color') {
      price *= pricingConfig.colorMultiplier;
    }

    // Double-sided discount
    if (job.doubleSided) {
      price *= pricingConfig.doubleSidedDiscount;
    }

    return parseFloat(price.toFixed(2));
  }
}

