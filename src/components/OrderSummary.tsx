import { OrderBreakdown, Category, PlanType, Duration, MealSelection, PackagingType, CATEGORY_LABELS, PLAN_LABELS, MEAL_LABELS } from "@/lib/pricing";

interface OrderSummaryProps {
  category: Category;
  plan: PlanType;
  duration: Duration;
  meal: MealSelection;
  packaging: PackagingType;
  breakdown: OrderBreakdown;
  onConfirm: () => void;
  onBack: () => void;
}

const Row = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
  <div className={`flex justify-between py-2 ${bold ? "font-bold text-foreground" : "text-muted-foreground"}`}>
    <span>{label}</span>
    <span className={bold ? "text-primary text-lg" : ""}>{value}</span>
  </div>
);

const OrderSummary = ({ category, plan, duration, meal, packaging, breakdown, onConfirm, onBack }: OrderSummaryProps) => {
  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="max-w-md mx-auto">
      <h2 className="font-display text-2xl font-bold text-foreground mb-6 text-center">Order Summary</h2>

      <div className="bg-card rounded-2xl border border-border p-5 sm:p-6 space-y-1">
        <div className="pb-3 mb-3 border-b border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Plan Details</p>
          <p className="font-semibold text-foreground mt-1">
            {CATEGORY_LABELS[category]} – {PLAN_LABELS[plan]}
          </p>
          <p className="text-sm text-muted-foreground">{duration} Days • {MEAL_LABELS[meal]}</p>
        </div>

        <Row label="Meal Cost" value={fmt(breakdown.mealCost)} />
        <Row label="Delivery Charges" value={fmt(breakdown.deliveryCharges)} />
        <Row label={breakdown.packagingLabel} value={fmt(breakdown.packagingCharges)} />
        <Row label="GST (5%)" value={fmt(breakdown.gst)} />

        <div className="border-t border-border pt-3 mt-3">
          <Row label="Total Payable" value={fmt(breakdown.total)} bold />
        </div>

        {packaging === "steel" && (
          <p className="text-xs text-muted-foreground italic mt-2">
            * Steel box deposit is fully refundable
          </p>
        )}
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="flex-1 py-3 rounded-xl border-2 border-border text-foreground font-semibold hover:bg-muted transition-colors"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg"
        >
          Confirm & Pay
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
