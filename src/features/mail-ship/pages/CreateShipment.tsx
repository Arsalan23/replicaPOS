import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Package, Box, Scale as ScaleIcon, MapPin, Truck, Printer, Copy, Loader2, Minus, Plus, CheckCircle2 } from 'lucide-react';

type Step = 'select-type' | 'packing-material' | 'confirm-packing' | 'weigh' | 'destination' | 'carrier' | 'label';

const packingMaterials = [
  { id: 'small-box', name: 'Small Box', price: 2.50, qty: 0 },
  { id: 'medium-box', name: 'Medium Box', price: 3.50, qty: 0 },
  { id: 'large-box', name: 'Large Box', price: 5.00, qty: 0 },
  { id: 'bubble-wrap', name: 'Bubble Wrap (roll)', price: 4.00, qty: 0 },
  { id: 'bubble-wrap-2', name: 'Bubble Wrap (roll)', price: 4.00, qty: 0 },
  { id: 'medium-box-2', name: 'Medium Box', price: 3.50, qty: 0 },
  { id: 'bubble-wrap-3', name: 'Bubble Wrap (roll)', price: 4.00, qty: 0 },
];

const shippingOptions = [
  { id: 'ups-ground', name: 'UPS Ground', delivery: 'Mon, Nov 25 by 8 PM', price: 14.90 },
  { id: 'fedex-2day', name: 'FedEx 2-Day', delivery: 'Sat, Nov 23 by 4:30 PM', price: 29.00, guaranteed: true },
  { id: 'usps-priority', name: 'USPS Priority', delivery: 'Nov 23-25 by end of day', price: 12.75 },
  { id: 'ups-nextday', name: 'UPS Next Day Air', delivery: 'Fri, Nov 22 by 10:30 AM', price: 45.00, guaranteed: true },
];

const packingChecklist = [
  'All items placed in box',
  'Box sealed with tape',
  'Fragile items wrapped with bubble wrap',
  'Labels applied if needed',
];

export default function CreateShipment() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('select-type');
  const [isLoading, setIsLoading] = useState(false);
  const [needsPacking, setNeedsPacking] = useState<boolean | null>(null);
  const [useManualWeight, setUseManualWeight] = useState(false);
  const [labelPrinted, setLabelPrinted] = useState(false);
  const [packingConfirmed, setPackingConfirmed] = useState(false);
  const [materials, setMaterials] = useState(packingMaterials);

  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    notes: '',
    weight: '2.26',
    recipientName: '',
    recipientPhone: '',
    recipientAddress: '',
    recipientZip: '',
    recipientCountry: 'United States',
    selectedCarrier: '',
    insurance: false,
    signature: false,
  });

  const steps = needsPacking
    ? [
        { id: 'packing-material', label: 'Packing Material', num: 1 },
        { id: 'weigh', label: 'Weigh', num: 2 },
        { id: 'destination', label: 'Destination', num: 3 },
        { id: 'carrier', label: 'Select Carrier', num: 4 },
        { id: 'label', label: 'Print Label', num: 5 },
      ]
    : [
        { id: 'weigh', label: 'Weigh', num: 1 },
        { id: 'destination', label: 'Destination', num: 2 },
        { id: 'carrier', label: 'Select Carrier', num: 3 },
        { id: 'label', label: 'Print Label', num: 4 },
      ];

  const currentStepIndex = steps.findIndex(s => s.id === step || (step === 'confirm-packing' && s.id === 'packing-material'));

  const getStepStatus = (stepId: string) => {
    const stepIndex = steps.findIndex(s => s.id === stepId);
    if (stepIndex < currentStepIndex) return 'completed';
    if (stepIndex === currentStepIndex) return 'active';
    return 'pending';
  };

  const selectedOption = shippingOptions.find(o => o.id === formData.selectedCarrier);
  const packingTotal = materials.reduce((sum, m) => sum + (m.price * m.qty), 0);
  const packingService = packingTotal > 0 ? 2.50 : 0;
  const carrierPrice = selectedOption?.price || 0;
  const signaturePrice = formData.signature ? 3.00 : 0;
  const insurancePrice = formData.insurance ? 2.50 : 0;
  const total = packingTotal + packingService + carrierPrice + signaturePrice + insurancePrice;

  const updateMaterialQty = (id: string, delta: number) => {
    setMaterials(materials.map(m => 
      m.id === id ? { ...m, qty: Math.max(0, m.qty + delta) } : m
    ));
  };

  const handleNext = async () => {
    if (step === 'select-type') {
      if (needsPacking) {
        setStep('packing-material');
      } else {
        setStep('weigh');
      }
    } else if (step === 'packing-material') {
      setStep('confirm-packing');
    } else if (step === 'confirm-packing') {
      setStep('weigh');
    } else if (step === 'weigh') {
      setStep('destination');
    } else if (step === 'destination') {
      setStep('carrier');
    } else if (step === 'carrier') {
      setStep('label');
    } else if (step === 'label') {
      navigate('/cart');
    }
  };

  const handleBack = () => {
    if (step === 'select-type') navigate('/mail-ship');
    else if (step === 'packing-material') setStep('select-type');
    else if (step === 'confirm-packing') setStep('packing-material');
    else if (step === 'weigh') setStep(needsPacking ? 'confirm-packing' : 'select-type');
    else if (step === 'destination') setStep('weigh');
    else if (step === 'carrier') setStep('destination');
    else if (step === 'label') setStep('carrier');
  };

  const handlePrintLabel = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setLabelPrinted(true);
  };

  const showSteps = step !== 'select-type';

  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={handleBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Shipment</h1>
        </div>

        {/* Step Progress */}
        {showSteps && (
          <div className="mb-8">
            <div className="flex items-center">
              {steps.map((s, i) => (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className="flex items-center w-full">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                        getStepStatus(s.id) === 'completed' ? 'bg-emerald-500 text-white' :
                        getStepStatus(s.id) === 'active' ? 'bg-white border-2 border-slate-300 text-slate-600' :
                        'bg-white border-2 border-slate-200 text-slate-400'
                      }`}>
                        {getStepStatus(s.id) === 'completed' ? <Check className="w-4 h-4" /> : s.num}
                      </div>
                      {i < steps.length - 1 && (
                        <div className={`flex-1 h-0.5 mx-2 ${
                          getStepStatus(steps[i + 1].id) === 'completed' || getStepStatus(steps[i + 1].id) === 'active' 
                            ? 'bg-emerald-500' : 'bg-slate-200'
                        }`} />
                      )}
                    </div>
                    <span className={`text-xs mt-2 text-center ${
                      getStepStatus(s.id) !== 'pending' ? 'text-slate-900 font-medium' : 'text-slate-400'
                    }`}>{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step Content */}
        <div className="card p-6">
          {/* Select Type Step */}
          {step === 'select-type' && (
            <div>
              <p className="text-slate-900 mb-6">
                <span className="font-medium">Is the item already packed?</span>{' '}
                <span className="text-slate-500">Choose one to begin the shipment</span>
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <button
                  onClick={() => setNeedsPacking(false)}
                  className={`p-6 border-2 rounded-xl text-center transition-all ${
                    needsPacking === false ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Package className="w-6 h-6 text-slate-600" />
                  </div>
                  <p className="font-medium text-slate-900">Yes, it's already packed</p>
                  <p className="text-sm text-slate-500">Ready to weigh and ship</p>
                </button>

                <button
                  onClick={() => setNeedsPacking(true)}
                  className={`p-6 border-2 rounded-xl text-center transition-all ${
                    needsPacking === true ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Box className="w-6 h-6 text-slate-600" />
                  </div>
                  <p className="font-medium text-slate-900">No, I need packing materials</p>
                  <p className="text-sm text-slate-500">We'll help you pack it</p>
                </button>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-medium text-slate-900 mb-4">Additional Information</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">
                      Customer Name <span className="text-slate-400">(optional)</span>
                    </label>
                    <input type="text" placeholder="Enter customer name" className="input" value={formData.customerName} onChange={(e) => setFormData({...formData, customerName: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">
                      Phone Number <span className="text-slate-400">(optional)</span>
                    </label>
                    <input type="tel" placeholder="Enter phone number" className="input" value={formData.phoneNumber} onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Notes</label>
                  <textarea placeholder="Add any notes or special instructions" className="input min-h-[80px] resize-none" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} />
                </div>
              </div>
            </div>
          )}

          {/* Packing Material Step */}
          {step === 'packing-material' && (
            <div>
              <p className="font-medium text-slate-900 mb-6">Choose at least one Available Packing Material</p>
              <div className="space-y-3">
                {materials.map((material) => (
                  <div key={material.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="font-medium text-slate-900">{material.name}</p>
                      <p className="text-sm text-slate-500">${material.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateMaterialQty(material.id, -1)}
                          className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
                        >
                          <Minus className="w-4 h-4 text-slate-500" />
                        </button>
                        <span className="w-8 text-center font-medium">{material.qty}</span>
                        <button
                          onClick={() => updateMaterialQty(material.id, 1)}
                          className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
                        >
                          <Plus className="w-4 h-4 text-slate-500" />
                        </button>
                      </div>
                      <span className="w-16 text-right font-medium text-slate-900">
                        ${(material.price * material.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Confirm Packing Step */}
          {step === 'confirm-packing' && (
            <div>
              <div className="text-center py-6 bg-cyan-50 rounded-xl mb-6">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <Package className="w-6 h-6 text-slate-500" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">Items packed and ready to weigh?</h3>
                <p className="text-sm text-slate-500">Please ensure all items are securely packed before continuing</p>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-slate-900 mb-3">Packing Checklist</h4>
                <div className="grid grid-cols-2 gap-3">
                  {packingChecklist.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-slate-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 border border-slate-200 rounded-xl">
                <p className="text-sm text-slate-600 mb-2">Please select <span className="text-red-500">*</span></p>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300"
                    checked={packingConfirmed}
                    onChange={(e) => setPackingConfirmed(e.target.checked)}
                  />
                  <span className="text-slate-700">Everything is packed and ready to weigh</span>
                </label>
              </div>
            </div>
          )}

          {/* Weigh Step */}
          {step === 'weigh' && (
            <div>
              {!useManualWeight ? (
                <div className="text-center py-8 border border-slate-200 rounded-xl mb-6">
                  <div className="flex justify-end px-4 mb-4">
                    <span className="flex items-center gap-1.5 text-xs text-emerald-600">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                      Connected
                    </span>
                  </div>
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <ScaleIcon className="w-6 h-6 text-slate-500" />
                  </div>
                  <p className="text-sm text-slate-500 mb-2">Current Weight</p>
                  <p className="text-4xl font-bold text-slate-900 mb-1">
                    {formData.weight} <span className="text-xl font-normal text-slate-500">lb</span>
                  </p>
                  <p className="text-sm text-slate-500">Place the package on the scale • The weight updates automatically</p>
                </div>
              ) : (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-medium text-slate-900">Manual Entry</span>
                    <button onClick={() => setUseManualWeight(false)} className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                      Use Scale
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Weight (lb)</label>
                    <input type="text" className="input" value={formData.weight} onChange={(e) => setFormData({...formData, weight: e.target.value})} />
                  </div>
                </div>
              )}

              {!useManualWeight && (
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <span className="font-medium text-slate-900">Manual Entry</span>
                  <button onClick={() => setUseManualWeight(true)} className="px-4 py-2 border border-slate-200 bg-white rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    Enter Weight Manually
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Destination Step */}
          {step === 'destination' && (
            <div>
              <h3 className="font-medium text-slate-900 mb-4">Recipient Details</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Recipient Name <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="Enter recipient name" className="input" value={formData.recipientName} onChange={(e) => setFormData({...formData, recipientName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Recipient Phone Number</label>
                  <input type="tel" placeholder="(555) 000-0000" className="input" value={formData.recipientPhone} onChange={(e) => setFormData({...formData, recipientPhone: e.target.value})} />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm text-slate-600 mb-1.5">Address <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Enter full address" className="input" value={formData.recipientAddress} onChange={(e) => setFormData({...formData, recipientAddress: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Zip Code <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="Enter ZIP code" className="input" value={formData.recipientZip} onChange={(e) => setFormData({...formData, recipientZip: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Country <span className="text-red-500">*</span></label>
                  <select className="input" value={formData.recipientCountry} onChange={(e) => setFormData({...formData, recipientCountry: e.target.value})}>
                    <option>United States</option>
                    <option>Canada</option>
                    <option>Mexico</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Select Carrier Step */}
          {step === 'carrier' && (
            <div>
              <h3 className="font-medium text-slate-900 mb-4">Shipping Options for This Package ({formData.weight} lb)</h3>
              <div className="space-y-3 mb-6">
                {shippingOptions.map((option) => (
                  <label key={option.id} className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${
                    formData.selectedCarrier === option.id ? 'border-cyan-500 bg-cyan-50/50' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="carrier" className="w-4 h-4 text-cyan-600" checked={formData.selectedCarrier === option.id} onChange={() => setFormData({...formData, selectedCarrier: option.id})} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-900">{option.name}</span>
                          {option.guaranteed && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">Guaranteed</span>}
                        </div>
                        <p className="text-sm text-slate-500">Delivery: {option.delivery}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-900">${option.price.toFixed(2)}</span>
                  </label>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h4 className="font-medium text-slate-900 mb-3">Optional Add-ons</h4>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4 rounded" checked={formData.insurance} onChange={(e) => setFormData({...formData, insurance: e.target.checked})} />
                      <span className="text-slate-700">Insurance</span>
                    </div>
                    <span className="text-slate-500">+$2.50</span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4 rounded" checked={formData.signature} onChange={(e) => setFormData({...formData, signature: e.target.checked})} />
                      <span className="text-slate-700">Signature Required</span>
                    </div>
                    <span className="text-slate-500">+$3.00</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Print Label Step */}
          {step === 'label' && (
            <div>
              {!labelPrinted ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Printer className="w-6 h-6 text-slate-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Shipping Label Ready</h3>
                  <p className="text-slate-500 mb-6">Print and attach label to the box</p>

                  <div className="text-left bg-slate-50 rounded-xl p-6 mb-6">
                    <h4 className="font-medium text-slate-900 mb-4">Tracking Information</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Tracking Number</p>
                        <p className="font-medium text-slate-900 flex items-center gap-2">1Z999AA10123456784 <Copy className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" /></p>
                      </div>
                      <div>
                        <p className="text-slate-500">Carrier</p>
                        <p className="font-medium text-slate-900">{selectedOption?.name || 'FedEx 2-Day'}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Weight</p>
                        <p className="font-medium text-slate-900">{formData.weight} lb</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Delivery Date</p>
                        <p className="font-medium text-slate-900">{selectedOption?.delivery || 'Sat, Nov 23 by 4:30 PM'}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-slate-500">Recipient's Address</p>
                        <p className="font-medium text-slate-900">{formData.recipientAddress || '2147 Brookside Lane Fairfield, OR 97218 United States'}</p>
                      </div>
                    </div>
                  </div>

                  <button onClick={handlePrintLabel} disabled={isLoading} className="w-full py-3 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Printer className="w-5 h-5" />}
                    {isLoading ? 'Printing...' : 'Print Label'}
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Label Printed Successfully!</h3>
                  <p className="text-slate-500 mb-6">Attach the label to your package and click "Add to Cart" button</p>

                  <div className="text-left bg-slate-50 rounded-xl p-6 mb-6">
                    <h4 className="font-medium text-slate-900 mb-4">Tracking Information</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Tracking Number</p>
                        <p className="font-medium text-slate-900 flex items-center gap-2">1Z999AA10123456784 <Copy className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" /></p>
                      </div>
                      <div>
                        <p className="text-slate-500">Carrier</p>
                        <p className="font-medium text-slate-900">{selectedOption?.name || 'FedEx 2-Day'}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Weight</p>
                        <p className="font-medium text-slate-900">{formData.weight} lb</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Delivery Date</p>
                        <p className="font-medium text-slate-900">{selectedOption?.delivery || 'Sat, Nov 23 by 4:30 PM'}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-slate-500">Recipient's Address</p>
                        <p className="font-medium text-slate-900">{formData.recipientAddress || '2147 Brookside Lane Fairfield, OR 97218 United States'}</p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-3 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                    <Printer className="w-5 h-5" />
                    Print Label Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Footer Buttons */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between">
            <button onClick={handleBack} className="text-slate-600 hover:text-slate-900 font-medium">
              Cancel
            </button>
            <div className="flex gap-3">
              {step !== 'select-type' && (
                <button className="px-6 py-2.5 border border-slate-200 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                  Save & Exit
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={(step === 'select-type' && needsPacking === null) || (step === 'confirm-packing' && !packingConfirmed)}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {step === 'packing-material' ? 'Pack and Continue' : 
                 step === 'confirm-packing' ? 'Continue to Weighing' :
                 step === 'label' && labelPrinted ? 'Add to Cart' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Order Summary Sidebar */}
      {showSteps && (
        <div className="w-72 flex-shrink-0">
          <div className="card p-5 sticky top-6">
            <h3 className="font-semibold text-slate-900 mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              {needsPacking && packingTotal > 0 && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Packing Materials</span>
                    <span className="text-slate-900">${packingTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Packing Service</span>
                    <span className="text-slate-900">${packingService.toFixed(2)}</span>
                  </div>
                </>
              )}
              {selectedOption && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Carrier</span>
                    <span className="text-slate-900">${carrierPrice.toFixed(2)}</span>
                  </div>
                  <div className="text-slate-500 text-xs">{selectedOption.name}</div>
                  {formData.signature && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Signature Required</span>
                      <span className="text-slate-900">$3.00</span>
                    </div>
                  )}
                </>
              )}
              {!selectedOption && packingTotal === 0 && (
                <>
                  <div className="flex justify-between text-slate-400">
                    <span>---</span>
                    <span>$---</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>---</span>
                    <span>$---</span>
                  </div>
                </>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between font-semibold">
              <span className="text-slate-900">Total</span>
              <span className="text-slate-900">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
