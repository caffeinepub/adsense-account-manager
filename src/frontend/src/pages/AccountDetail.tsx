import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetAccount, useUpdateAccount } from '../hooks/useQueries';
import { useState } from 'react';
import { Loader2, Edit, Save, X, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import DeleteAccountDialog from '../components/DeleteAccountDialog';
import type { AdSenseAccount } from '../backend';

export default function AccountDetail() {
  const { accountId } = useParams({ from: '/account/$accountId' });
  const navigate = useNavigate();
  const { data: account, isLoading } = useGetAccount(accountId);
  const updateAccount = useUpdateAccount();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<AdSenseAccount>>({});

  const handleEdit = () => {
    if (account) {
      setFormData(account);
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({});
  };

  const handleSave = async () => {
    if (!account || !formData.accountName || !formData.publisherId || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await updateAccount.mutateAsync({
        ...account,
        ...formData,
      });
      toast.success('Account updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update account');
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!account) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-20">
          <h3 className="text-xl font-semibold text-foreground mb-2">Account not found</h3>
          <p className="text-muted-foreground mb-6">The account you're looking for doesn't exist.</p>
          <Button onClick={() => navigate({ to: '/' })}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const displayData = isEditing ? formData : account;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate({ to: '/' })} className="gap-2 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Account Details</CardTitle>
              <div className="flex gap-2">
                {!isEditing ? (
                  <>
                    <Button onClick={handleEdit} variant="outline" className="gap-2">
                      <Edit className="w-4 h-4" />
                      Edit
                    </Button>
                    <DeleteAccountDialog 
                      accountId={account.accountId} 
                      accountName={account.accountName}
                      onDeleteSuccess={() => navigate({ to: '/' })}
                    />
                  </>
                ) : (
                  <>
                    <Button onClick={handleCancel} variant="outline" className="gap-2">
                      <X className="w-4 h-4" />
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSave} 
                      className="gap-2"
                      disabled={updateAccount.isPending}
                    >
                      {updateAccount.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      Save
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="accountName">Account Name *</Label>
                {isEditing ? (
                  <Input
                    id="accountName"
                    value={displayData.accountName || ''}
                    onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                    placeholder="My AdSense Account"
                  />
                ) : (
                  <p className="text-foreground font-medium">{displayData.accountName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="publisherId">Publisher ID *</Label>
                {isEditing ? (
                  <Input
                    id="publisherId"
                    value={displayData.publisherId || ''}
                    onChange={(e) => setFormData({ ...formData, publisherId: e.target.value })}
                    placeholder="pub-1234567890123456"
                  />
                ) : (
                  <p className="text-foreground font-medium font-mono text-sm">{displayData.publisherId}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={displayData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                  />
                ) : (
                  <p className="text-foreground font-medium">{displayData.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                {isEditing ? (
                  <Select
                    value={displayData.status || 'active'}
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
                ) : (
                  <div>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      displayData.status === 'active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      displayData.status === 'inactive' ? 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400' :
                      displayData.status === 'pending' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {displayData.status}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Account ID</Label>
                <p className="text-muted-foreground font-mono text-sm">{account.accountId}</p>
              </div>

              <div className="space-y-2">
                <Label>Created</Label>
                <p className="text-muted-foreground">
                  {new Date(Number(account.creationDate) / 1000000).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
