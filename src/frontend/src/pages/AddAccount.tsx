import AddAccountForm from '../components/AddAccountForm';

export default function AddAccount() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Add New AdSense Account</h2>
          <p className="text-muted-foreground">
            Enter your AdSense account details to start tracking and managing your advertising revenue.
          </p>
        </div>
        
        <AddAccountForm />
      </div>
    </div>
  );
}
