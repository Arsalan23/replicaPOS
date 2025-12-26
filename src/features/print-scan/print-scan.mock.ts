export const pricingConfig = {
  basePrice: 0.10,
  colorMultiplier: 3,
  doubleSidedDiscount: 0.75,
  resolutionPricing: {
    standard: 1,
    high: 1.5,
    premium: 2,
  },
};

export const addOnOptions = [
  { id: 'binding', name: 'Binding', price: 5 },
  { id: 'lamination', name: 'Lamination', price: 3 },
  { id: 'stapling', name: 'Stapling', price: 1 },
  { id: 'hole-punch', name: 'Hole Punch', price: 0.5 },
];

