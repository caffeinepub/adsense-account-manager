import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAddAccount } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { AdSenseAccount } from '../backend';

export default function AddAccountForm() {
  const navigate = useNavigate();
  const addAccount = useAddAccount();
  const [formData, setFormData] = useState({
    accountName: '',
    publisherId: '',
    email: '',
    status: 'active',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.accountName || !formData.publisherId || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    const account: AdSenseAccount = {
      accountId: `acc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      accountName: formData.accountName,
      publisherId: formData.publisherId,
      email: formData.email,
      status: formData.status,
      creationDate: BigInt(Date.now() * 1000000),
    };

    try {
      await addAccount.mutateAsync(account);
      toast.success('Account added successfully!');
      setFormData({
        accountName: '',
        publisherId: '',
        email: '',
        status: 'active',
      });
      navigate({ to: '/' });
    } catch (error) {
      toast.error('Failed to add account. Please try again.');
      console.error(error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="accountName">Account Name *</Label>
            <Input
              id="accountName"
              value={formData.accountName}
              onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
              placeholder="My AdSense Account"
              required
            />
            <p className="text-sm text-muted-foreground">A friendly name to identify this account</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="publisherId">Publisher ID *</Label>
            <Input
              id="publisherId"
              value={formData.publisherId}
              onChange={(e) => setFormData({ ...formData, publisherId: e.target.value })}
              placeholder="pub-1234567890123456"
              required
            />
            <p className="text-sm text-muted-foreground">Your unique AdSense publisher ID</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="email@example.com"
              required
            />
            <p className="text-sm text-muted-foreground">Email associated with this AdSense account</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Account Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData({ ...formData, status: value })}
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Current status of the account</p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={addAccount.isPending}
              className="flex-1"
            >
              {addAccount.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding Account...
                </>
              ) : (
                'Add Account'
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: '/' })}
              disabled={addAccount.isPending}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
