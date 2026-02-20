import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Calendar, ExternalLink, Trash2 } from 'lucide-react';
import type { AdSenseAccount } from '../backend';
import DeleteAccountDialog from './DeleteAccountDialog';

interface AccountCardProps {
  account: AdSenseAccount;
}

export default function AccountCard({ account }: AccountCardProps) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate({ to: '/account/$accountId', params: { accountId: account.accountId } });
  };

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl group-hover:text-primary transition-colors" onClick={handleCardClick}>
            {account.accountName}
          </CardTitle>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            account.status === 'active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
            account.status === 'inactive' ? 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400' :
            account.status === 'pending' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
            'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
          }`}>
            {account.status}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3" onClick={handleCardClick}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground font-medium">Publisher ID:</span>
            <span className="font-mono text-foreground">{account.publisherId}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="w-4 h-4" />
            <span className="truncate">{account.email}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>
              {new Date(Number(account.creationDate) / 1000000).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        <div className="flex gap-2 pt-3" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-2"
            onClick={handleCardClick}
          >
            <ExternalLink className="w-4 h-4" />
            View Details
          </Button>
          <DeleteAccountDialog 
            accountId={account.accountId} 
            accountName={account.accountName}
            trigger={
              <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
