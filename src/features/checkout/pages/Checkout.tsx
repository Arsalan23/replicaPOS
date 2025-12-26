import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Banknote, CreditCard, FileText, Package, Check, Loader2, Pencil, Trash2, Printer } from 'lucide-react';

const cartItems = [
  {
    id: 1,
    type: 'Mail/Ship',
    carrier: 'FedEx 2-Day',
    weight: '3.55 lb',
    to: 'John Doe',
    destination: '2147 Brookside Lane Fairfield, OR 97218 United States',
    price: 37.00,
  },
  {
    id: 2,
    type: 'Mail/Ship',
    carrier: 'UPS Ground',
    weight: '0.63 lb',
    to: 'Williamson',
    destination: '2118 Thornridge Cir. Syracuse, Connecticut 35624',
    price: 22.40,
  },
];

export default function Checkout() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'check'>('cash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [cashAmount, setCashAmount] = useState('');
  const [checkData, setCheckData] = useState({
    checkNumber: '',
    payerName: '',
    bankName: '',
    verifiedId: false,
    nameMatches: false,
    dateValid: false,
    collectedPhone: false,
    driversLicense: false,
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  const changeDue = cashAmount ? parseFloat(cashAmount) - total : 0;

  const handlePayment = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setShowSuccess(true);
  };

  // Payment Success Screen
  if (showSuccess) {
    return (
      <div className="flex gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h1 className="text-xl font-semibold text-slate-900">Shipment</h1>
          </div>

          <div className="card p-8 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 mb-1">Payment Successful!</h2>
            <p className="text-slate-500 mb-6">Transaction completed - Cash</p>

            <div className="space-y-3 mb-6">
              <button className="w-full py-3 bg-cyan-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-cyan-600 transition-colors">
                <Printer className="w-5 h-5" />
                Print Customer Receipt
              </button>
              <button className="w-full py-3 border border-slate-200 rounded-lg font-medium text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                <Printer className="w-5 h-5" />
                Print Label Copy
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full py-3 border border-slate-200 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Complete & Return to Dashboard
              </button>
            </div>

            <div className="text-left p-4 bg-slate-50 rounded-xl">
              <h4 className="font-medium text-slate-900 mb-2">Next steps:</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Print customer receipt</li>
                <li>• Print label copies for customer records</li>
                <li>• Give customer their receipt and label copies</li>
                <li>• Labels are already on the boxes</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Transaction Summary Sidebar */}
        <div className="w-72 flex-shrink-0">
          <div className="card p-5 sticky top-6">
            <h3 className="font-semibold text-slate-900 mb-4">Transaction Summary</h3>
            <div className="space-y-3 text-sm">
              {cartItems.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between">
                    <span className="text-slate-900">{item.carrier}</span>
                    <span className="text-slate-900">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-slate-500">{item.type}</p>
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
              <span className="text-slate-900">Total Paid</span>
              <span className="text-slate-900">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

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

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Checkout</h2>

          {/* Customer Information */}
          <div className="mb-6">
            <h3 className="font-medium text-slate-900 mb-4">Customer Information</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-slate-600 mb-1.5">Customer Name</label>
                <input type="text" defaultValue="Usman" className="input" />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-1.5">Phone Number</label>
                <input type="tel" defaultValue="12345678" className="input" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1.5">Notes</label>
              <textarea placeholder="Add any notes or special instructions" className="input min-h-[60px] resize-none" />
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-6">
            <h3 className="font-medium text-slate-900 mb-4">Payment Method</h3>
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`p-4 border-2 rounded-xl text-center transition-all ${
                  paymentMethod === 'cash' ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 ${
                  paymentMethod === 'cash' ? 'bg-cyan-100' : 'bg-slate-100'
                }`}>
                  <Banknote className={`w-5 h-5 ${paymentMethod === 'cash' ? 'text-cyan-600' : 'text-slate-500'}`} />
                </div>
                <p className="font-medium text-slate-900 text-sm">Cash</p>
                <p className="text-xs text-slate-500">Pay with physical currency</p>
              </button>

              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 border-2 rounded-xl text-center transition-all ${
                  paymentMethod === 'card' ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 ${
                  paymentMethod === 'card' ? 'bg-cyan-100' : 'bg-slate-100'
                }`}>
                  <CreditCard className={`w-5 h-5 ${paymentMethod === 'card' ? 'text-cyan-600' : 'text-slate-500'}`} />
                </div>
                <p className="font-medium text-slate-900 text-sm">Card</p>
                <p className="text-xs text-slate-500">Pay with card reader</p>
              </button>

              <button
                onClick={() => setPaymentMethod('check')}
                className={`p-4 border-2 rounded-xl text-center transition-all ${
                  paymentMethod === 'check' ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2 ${
                  paymentMethod === 'check' ? 'bg-cyan-100' : 'bg-slate-100'
                }`}>
                  <FileText className={`w-5 h-5 ${paymentMethod === 'check' ? 'text-cyan-600' : 'text-slate-500'}`} />
                </div>
                <p className="font-medium text-slate-900 text-sm">Check</p>
                <p className="text-xs text-slate-500">Pay with check</p>
              </button>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-medium text-slate-900 mb-4">Order Items ({cartItems.length})</h3>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-start justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-cyan-100 rounded-lg flex items-center justify-center">
                      <Package className="w-4 h-4 text-cyan-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">{item.type}</p>
                      <h4 className="font-semibold text-slate-900 text-sm">{item.carrier}</h4>
                      <div className="text-xs text-slate-500 space-y-0.5 mt-1">
                        <p><span className="text-slate-600">Weight:</span> {item.weight}</p>
                        <p><span className="text-slate-600">To:</span> {item.to}</p>
                        <p><span className="text-slate-600">Destination:</span> {item.destination}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="font-semibold text-slate-900">${item.price.toFixed(2)}</span>
                    <div className="flex items-center gap-1">
                      <button className="p-1 hover:bg-slate-200 rounded transition-colors">
                        <Pencil className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                      <button className="p-1 hover:bg-slate-200 rounded transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 flex-shrink-0 space-y-6">
        {/* Order Summary */}
        <div className="card p-5">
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
            onClick={handlePayment}
            disabled={isProcessing} 
            className="w-full mt-6 py-3 bg-cyan-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-cyan-600 transition-colors disabled:opacity-50"
          >
            {isProcessing && <Loader2 className="w-5 h-5 animate-spin" />}
            Confirm Payment
          </button>
        </div>

        {/* Payment Details Card */}
        <div className="card p-5">
          {paymentMethod === 'cash' && (
            <div>
              <div className="flex items-center gap-3 mb-4 p-3 bg-cyan-50 border border-cyan-100 rounded-lg">
                <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <Banknote className="w-4 h-4 text-cyan-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Cash</p>
                  <p className="text-xs text-slate-500">Pay with physical currency</p>
                </div>
              </div>

              <h4 className="font-medium text-slate-900 mb-3 text-sm">Cash Payment Details</h4>
              <div className="mb-4">
                <label className="block text-sm text-slate-600 mb-1.5">Amount Given</label>
                <input
                  type="text"
                  placeholder="$"
                  className="input"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value.replace(/[^0-9.]/g, ''))}
                />
              </div>

              <div className="mb-4">
                <p className="text-sm text-slate-600 mb-2">Quick Amounts</p>
                <div className="flex flex-wrap gap-2">
                  {['5', '10', '20', '50', '100'].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setCashAmount(amount)}
                      className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${
                        cashAmount === amount ? 'border-cyan-500 bg-cyan-50 text-cyan-700' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                  <button
                    onClick={() => setCashAmount(total.toFixed(2))}
                    className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium hover:border-slate-300"
                  >
                    Exact Amount
                  </button>
                </div>
              </div>

              <div className="text-sm space-y-1 mb-4">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total:</span>
                  <span className="text-slate-900">${total.toFixed(2)}</span>
                </div>
                {cashAmount && changeDue >= 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Change Due:</span>
                    <span className="text-cyan-600 font-semibold">${changeDue.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <button onClick={handlePayment} disabled={isProcessing} className="w-full py-3 bg-cyan-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-cyan-600 transition-colors disabled:opacity-50">
                {isProcessing && <Loader2 className="w-5 h-5 animate-spin" />}
                Confirm Cash Payment
              </button>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div>
              <h4 className="font-medium text-slate-900 mb-4">Card Payment</h4>
              <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-xl mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="w-6 h-6 text-slate-400" />
                </div>
                <p className="text-slate-600 text-sm mb-1">Ask customer to tap, insert, or swipe card</p>
                <p className="text-xs text-slate-400">Card terminal ready</p>
              </div>

              <button onClick={handlePayment} disabled={isProcessing} className="w-full py-3 bg-cyan-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-cyan-600 transition-colors disabled:opacity-50">
                {isProcessing && <Loader2 className="w-5 h-5 animate-spin" />}
                Process Card Payment (${total.toFixed(2)})
              </button>

              <button className="w-full mt-3 text-sm text-slate-500 hover:text-slate-700 text-center">
                Enter card details manually
              </button>
            </div>
          )}

          {paymentMethod === 'check' && (
            <div>
              <h4 className="font-medium text-slate-900 mb-4">Check Payment Details</h4>
              <div className="space-y-4 mb-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Check Number <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="Enter check number" className="input" value={checkData.checkNumber} onChange={(e) => setCheckData({...checkData, checkNumber: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Payer Name <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="Name on check" className="input" value={checkData.payerName} onChange={(e) => setCheckData({...checkData, payerName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Bank Name <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="Bank name" className="input" value={checkData.bankName} onChange={(e) => setCheckData({...checkData, bankName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Amount</label>
                  <input type="text" value={`$${total.toFixed(2)}`} className="input bg-slate-50" disabled />
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-slate-700 mb-2">Security Checklist <span className="text-red-500">*</span></p>
                <div className="space-y-2">
                  {[
                    { key: 'verifiedId', label: 'Verified Customer ID' },
                    { key: 'nameMatches', label: 'Name matches ID' },
                    { key: 'dateValid', label: 'Check date valid (not postdated, not older than 6 months)' },
                    { key: 'collectedPhone', label: 'Collected phone number' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-start gap-2 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded mt-0.5"
                        checked={checkData[item.key as keyof typeof checkData] as boolean}
                        onChange={(e) => setCheckData({...checkData, [item.key]: e.target.checked})}
                      />
                      <span className="text-slate-600">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-slate-400 mb-2">Optional:</p>
                <label className="flex items-start gap-2 cursor-pointer text-sm">
                  <input type="checkbox" className="w-4 h-4 rounded mt-0.5" checked={checkData.driversLicense} onChange={(e) => setCheckData({...checkData, driversLicense: e.target.checked})} />
                  <span className="text-slate-600">Wrote driver's license number on physical check</span>
                </label>
              </div>

              <button onClick={handlePayment} disabled={isProcessing} className="w-full py-3 bg-slate-900 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors disabled:opacity-50">
                {isProcessing && <Loader2 className="w-5 h-5 animate-spin" />}
                Confirm Check Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
