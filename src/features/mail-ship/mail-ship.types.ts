export interface ShipmentStep {
  id: number;
  name: string;
  completed: boolean;
}

export interface ShipmentFormData {
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  destination: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    recipientName: string;
    recipientPhone: string;
  };
  carrier: string;
  serviceType: string;
}

export interface DropOffData {
  trackingNumber: string;
  senderName: string;
  senderPhone: string;
  senderEmail: string;
}

