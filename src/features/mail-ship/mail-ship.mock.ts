export const mockCarriers = [
  {
    id: 'ups',
    name: 'UPS Ground',
    logo: '📦',
    estimatedDelivery: '2-3 business days',
    price: 12.99,
  },
  {
    id: 'fedex',
    name: 'FedEx Express',
    logo: '🚚',
    estimatedDelivery: '1-2 business days',
    price: 24.99,
  },
  {
    id: 'usps',
    name: 'USPS Priority',
    logo: '✉️',
    estimatedDelivery: '3-5 business days',
    price: 8.99,
  },
  {
    id: 'dhl',
    name: 'DHL Express',
    logo: '🚛',
    estimatedDelivery: '1-2 business days',
    price: 29.99,
  },
];

export const mockShipmentSteps = [
  { id: 1, name: 'Packing', completed: false },
  { id: 2, name: 'Weighing', completed: false },
  { id: 3, name: 'Destination', completed: false },
  { id: 4, name: 'Carrier Selection', completed: false },
  { id: 5, name: 'Review & Print', completed: false },
];

