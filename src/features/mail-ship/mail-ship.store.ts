import { create } from 'zustand';
import type { ShipmentFormData } from './mail-ship.types';

interface MailShipState {
  currentStep: number;
  shipmentData: Partial<ShipmentFormData>;
  setCurrentStep: (step: number) => void;
  updateShipmentData: (data: Partial<ShipmentFormData>) => void;
  resetShipment: () => void;
}

export const useMailShipStore = create<MailShipState>((set) => ({
  currentStep: 1,
  shipmentData: {},

  setCurrentStep: (step) => set({ currentStep: step }),

  updateShipmentData: (data) =>
    set((state) => ({
      shipmentData: { ...state.shipmentData, ...data },
    })),

  resetShipment: () =>
    set({
      currentStep: 1,
      shipmentData: {},
    }),
}));

