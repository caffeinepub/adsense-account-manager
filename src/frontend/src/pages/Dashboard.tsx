import { useGetAllAccounts } from '../hooks/useQueries';
import AccountCard from '../components/AccountCard';
import { Loader2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function Dashboard() {
  const { data: accounts, isLoading } = useGetAllAccounts();
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <img 
          src="/assets/generated/hero-banner.dim_1200x400.png" 
          alt="AdSense Manager Hero" 
          className="w-full h-auto rounded-2xl shadow-lg object-cover max-h-[300px]"
        />
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Your AdSense Accounts</h2>
            <p className="text-muted-foreground">Manage and organize all your AdSense accounts in one place</p>
          </div>
          <Button onClick={() => navigate({ to: '/add-account' })} size="lg" className="gap-2">
            <Plus className="w-5 h-5" />
            Add Account
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : accounts && accounts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map((account) => (
            <AccountCard key={account.accountId} account={account} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No accounts yet</h3>
            <p className="text-muted-foreground mb-6">
              Get started by adding your first AdSense account to begin managing your advertising revenue.
            </p>
            <Button onClick={() => navigate({ to: '/add-account' })} size="lg" className="gap-2">
              <Plus className="w-5 h-5" />
              Add Your First Account
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
