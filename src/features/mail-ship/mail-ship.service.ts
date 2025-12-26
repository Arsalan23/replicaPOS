import type { ShipmentFormData, DropOffData } from './mail-ship.types';
import { generateTrackingNumber } from '@/utils/helpers';

export class MailShipService {
  static async createShipment(_data: ShipmentFormData): Promise<{ trackingNumber: string; labelUrl: string }> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const trackingNumber = generateTrackingNumber();

    return {
      trackingNumber,
      labelUrl: `/labels/${trackingNumber}.pdf`,
    };
  }

  static async validateTrackingNumber(trackingNumber: string): Promise<boolean> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock validation: tracking number must start with "TRK"
    return trackingNumber.startsWith('TRK');
  }

  static async processDropOff(_data: DropOffData): Promise<{ receiptId: string }> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      receiptId: 'RCP' + Date.now(),
    };
  }

  static async calculateShippingCost(weight: number, _dimensions: { length: number; width: number; height: number }, carrier: string): Promise<number> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock calculation based on weight and carrier
    const basePrice = weight * 0.5;
    const carrierMultiplier = carrier === 'fedex' || carrier === 'dhl' ? 2 : 1;

    return parseFloat((basePrice * carrierMultiplier + 5).toFixed(2));
  }
}

