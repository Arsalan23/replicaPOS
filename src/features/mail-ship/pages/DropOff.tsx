import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ROUTES } from '@/utils/constants';
import { MailShipService } from '../mail-ship.service';
import { ArrowLeft, PackageCheck, Check } from 'lucide-react';

export default function DropOff() {
  const navigate = useNavigate();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [receiptId, setReceiptId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const isValid = await MailShipService.validateTrackingNumber(trackingNumber);
      if (!isValid) {
        setError('Invalid tracking number');
        setIsLoading(false);
        return;
      }

      const result = await MailShipService.processDropOff({
        trackingNumber,
        senderName,
        senderPhone,
        senderEmail,
      });

      setReceiptId(result.receiptId);
    } catch (err) {
      setError('Failed to process drop-off');
    } finally {
      setIsLoading(false);
    }
  };

  if (receiptId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-green-100 rounded-full">
                <Check className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-center text-2xl">Drop-Off Complete!</CardTitle>
            <CardDescription className="text-center">
              Your package has been accepted
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-primary/10 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Receipt ID</p>
              <p className="text-xl font-bold text-primary">{receiptId}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
              <p className="text-lg font-semibold">{trackingNumber}</p>
            </div>
            <Button className="w-full" onClick={() => navigate(ROUTES.MAIL_SHIP)}>
              Done
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(ROUTES.MAIL_SHIP)} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <PackageCheck className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold">Drop-Off Package</h1>
            </div>
            <p className="text-gray-600">Enter package details to complete drop-off</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Package Information</CardTitle>
              <CardDescription>
                Please provide the tracking number and your contact information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="trackingNumber">Tracking Number</Label>
                  <Input
                    id="trackingNumber"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="TRK1234567890"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="senderName">Your Name</Label>
                  <Input
                    id="senderName"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="senderPhone">Phone Number</Label>
                  <Input
                    id="senderPhone"
                    type="tel"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="senderEmail">Email</Label>
                  <Input
                    id="senderEmail"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                  />
                </div>

                {error && (
                  <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Processing...' : 'Complete Drop-Off'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

