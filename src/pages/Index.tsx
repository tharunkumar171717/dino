import { useState } from "react";
import StepIndicator from "@/components/StepIndicator";
import SelectionCard from "@/components/SelectionCard";
import OrderSummary from "@/components/OrderSummary";
import ConfirmationScreen from "@/components/ConfirmationScreen";
import {
  Category, PlanType, Duration, MealSelection, PackagingType,
  CATEGORY_LABELS, PLAN_LABELS, DURATION_OPTIONS, MEAL_LABELS,
  MEAL_COUNT, calculateOrder, STEEL_PACKAGING, getPlasticPackaging,
} from "@/lib/pricing";
import { Leaf, Drumstick, Heart, Dumbbell, TrendingDown, CalendarDays, UtensilsCrossed, Package } from "lucide-react";

const STEPS = ["Category", "Plan", "Duration", "Meals", "Packaging", "Summary"];

const Index = () => {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<Category | null>(null);
  const [plan, setPlan] = useState<PlanType | null>(null);
  const [duration, setDuration] = useState<Duration | null>(null);
  const [meal, setMeal] = useState<MealSelection | null>(null);
  const [packaging, setPackaging] = useState<PackagingType | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const reset = () => {
    setStep(0);
    setCategory(null);
    setPlan(null);
    setDuration(null);
    setMeal(null);
    setPackaging(null);
    setConfirmed(false);
  };

  const breakdown =
    category && plan && duration && meal && packaging
      ? calculateOrder(category, plan, duration, meal, packaging)
      : null;

  if (confirmed && breakdown) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <ConfirmationScreen total={breakdown.total} onNewOrder={reset} />
      </div>
    );
  }

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6 px-4 text-center">
        <h1 className="font-display text-2xl sm:text-3xl font-bold">
          🍱 Meal Subscription
        </h1>
        <p className="text-sm opacity-80 mt-1">Fresh, healthy meals delivered daily</p>
      </div>

      <div className="max-w-lg mx-auto px-4 py-8">
        <StepIndicator steps={STEPS} currentStep={step} />

        {/* Step 0: Category */}
        {step === 0 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-foreground text-center mb-4">
              Choose your preference
            </h2>
            <SelectionCard
              label="Vegetarian"
              description="Plant-based nutritious meals"
              icon={<Leaf className="w-5 h-5" />}
              selected={category === "veg"}
              onClick={() => { setCategory("veg"); next(); }}
            />
            <SelectionCard
              label="Non-Vegetarian"
              description="Includes chicken, egg & fish options"
              icon={<Drumstick className="w-5 h-5" />}
              selected={category === "nonveg"}
              onClick={() => { setCategory("nonveg"); next(); }}
            />
          </div>
        )}

        {/* Step 1: Plan */}
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-foreground text-center mb-4">
              Select your plan
            </h2>
            {(["healthy", "highprotein", "weightloss"] as PlanType[]).map((p) => (
              <SelectionCard
                key={p}
                label={PLAN_LABELS[p]}
                description={
                  p === "healthy" ? "Balanced nutrition for everyday wellness"
                    : p === "highprotein" ? "Extra protein for active lifestyles"
                    : "Calorie-controlled for weight management"
                }
                icon={
                  p === "healthy" ? <Heart className="w-5 h-5" />
                    : p === "highprotein" ? <Dumbbell className="w-5 h-5" />
                    : <TrendingDown className="w-5 h-5" />
                }
                selected={plan === p}
                onClick={() => { setPlan(p); next(); }}
              />
            ))}
            <BackButton onClick={back} />
          </div>
        )}

        {/* Step 2: Duration */}
        {step === 2 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-foreground text-center mb-4">
              Choose duration
            </h2>
            {DURATION_OPTIONS.map((d) => (
              <SelectionCard
                key={d}
                label={`${d} Days`}
                description={d === 3 ? "Trial pack" : d === 7 ? "Weekly plan" : d === 21 ? "3-week plan" : "Monthly plan – Best value!"}
                icon={<CalendarDays className="w-5 h-5" />}
                selected={duration === d}
                onClick={() => { setDuration(d); next(); }}
              />
            ))}
            <BackButton onClick={back} />
          </div>
        )}

        {/* Step 3: Meal selection */}
        {step === 3 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-foreground text-center mb-4">
              Select meals per day
            </h2>
            {(Object.keys(MEAL_LABELS) as MealSelection[]).map((m) => {
              const cost = category && plan && duration
                ? calculateOrder(category, plan, duration, m, "steel").mealCost
                : 0;
              return (
                <SelectionCard
                  key={m}
                  label={MEAL_LABELS[m]}
                  description={cost ? `${fmt(cost)} for ${duration} days` : ""}
                  icon={<UtensilsCrossed className="w-5 h-5" />}
                  selected={meal === m}
                  onClick={() => { setMeal(m); next(); }}
                />
              );
            })}
            <BackButton onClick={back} />
          </div>
        )}

        {/* Step 4: Packaging */}
        {step === 4 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-foreground text-center mb-4">
              Choose packaging
            </h2>
            {(["steel", "plastic"] as PackagingType[]).map((pkg) => {
              const meals = meal ? MEAL_COUNT[meal] : 1;
              const cost = pkg === "steel" ? STEEL_PACKAGING[meals] : getPlasticPackaging(meals, duration!);
              return (
                <SelectionCard
                  key={pkg}
                  label={pkg === "steel" ? "Steel Boxes" : "Plastic Boxes"}
                  description={
                    pkg === "steel"
                      ? `${fmt(cost)} refundable deposit`
                      : `${fmt(cost)} non-refundable`
                  }
                  icon={<Package className="w-5 h-5" />}
                  selected={packaging === pkg}
                  onClick={() => { setPackaging(pkg); next(); }}
                />
              );
            })}
            <BackButton onClick={back} />
          </div>
        )}

        {/* Step 5: Summary */}
        {step === 5 && category && plan && duration && meal && packaging && breakdown && (
          <OrderSummary
            category={category}
            plan={plan}
            duration={duration}
            meal={meal}
            packaging={packaging}
            breakdown={breakdown}
            onConfirm={() => setConfirmed(true)}
            onBack={back}
          />
        )}
      </div>
    </div>
  );
};

const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="w-full mt-2 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
  >
    ← Go Back
  </button>
);

export default Index;
