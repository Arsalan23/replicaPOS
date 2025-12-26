import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Package, Printer, Globe, Pencil, Trash2 } from 'lucide-react';

const cartItems = [
  {
    id: 1,
    type: 'Mail/Ship',
    carrier: 'FedEx 2-Day',
    weight: '3.55 lb',
    to: 'John Doe',
    destination: '2147 Brookside Lane Fairfield, OR 97218 United States',
    addons: 'Signature Required',
    price: 32.00,
  },
  {
    id: 2,
    type: 'Mail/Ship',
    carrier: 'UPS Ground',
    weight: '0.63 lb',
    to: 'Williamson',
    destination: '2118 Thornridge Cir. Syracuse, Connecticut 35624',
    addons: '',
    price: 22.40,
  },
];

export default function Cart() {
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Shipment</h1>
        </div>

        {/* Add More Items */}
        <div className="mb-6">
          <p className="text-sm text-slate-500 mb-3">Add more items to this order</p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/mail-ship/create')}
              className="btn-secondary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Shipment
            </button>
            <button
              onClick={() => navigate('/print-scan')}
              className="btn-secondary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Print/Scan
            </button>
            <button
              onClick={() => navigate('/remote-services')}
              className="btn-secondary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Remote Service
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-5 h-5 text-slate-500" />
            <h3 className="font-semibold text-slate-900">My Cart ({cartItems.length} items)</h3>
          </div>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-start justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-slate-500">{item.type}</span>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-1">{item.carrier}</h4>
                    <div className="text-sm text-slate-500 space-y-0.5">
                      <p><span className="text-slate-600">Weight:</span> {item.weight}</p>
                      <p><span className="text-slate-600">To:</span> {item.to}</p>
                      <p><span className="text-slate-600">Destination:</span> {item.destination}</p>
                      {item.addons && <p><span className="text-slate-600">Add-ons:</span> {item.addons}</p>}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold text-slate-900">${item.price.toFixed(2)}</span>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors">
                      <Pencil className="w-4 h-4 text-slate-500" />
                    </button>
                    <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Summary Sidebar */}
      <div className="w-72 flex-shrink-0">
        <div className="card p-5 sticky top-6">
          <h3 className="font-semibold text-slate-900 mb-4">Order Summary</h3>
          <div className="space-y-3 text-sm">
            {cartItems.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between">
                  <span className="text-slate-900">{item.carrier}</span>
                  <span className="text-slate-900">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-xs text-slate-500">Weight: {item.weight}</p>
              </div>
            ))}
          </div>
          <div className="my-4 pt-4 border-t border-slate-100 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span className="text-slate-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tax (8%)</span>
              <span className="text-slate-900">${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 flex justify-between font-semibold">
            <span className="text-slate-900">Total</span>
            <span className="text-slate-900">${total.toFixed(2)}</span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="btn-accent w-full mt-6"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

