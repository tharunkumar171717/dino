import { CheckCircle2 } from "lucide-react";

interface ConfirmationScreenProps {
  total: number;
  onNewOrder: () => void;
}

const ConfirmationScreen = ({ total, onNewOrder }: ConfirmationScreenProps) => {
  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="max-w-md mx-auto text-center py-10">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-10 h-10 text-primary" />
      </div>
      <h2 className="font-display text-3xl font-bold text-foreground mb-2">
        Order Confirmed!
      </h2>
      <p className="text-muted-foreground mb-1">
        Your meal plan has been booked successfully.
      </p>
      <p className="text-lg font-semibold text-primary mb-8">
        Amount: {fmt(total)}
      </p>
      <p className="text-sm text-muted-foreground mb-6">
        You will receive your delivery details on WhatsApp shortly.
      </p>
      <button
        onClick={onNewOrder}
        className="px-8 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
      >
        Place New Order
      </button>
    </div>
  );
};

export default ConfirmationScreen;
