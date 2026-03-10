// All pricing data for the meal subscription service

export type Category = "veg" | "nonveg";
export type PlanType = "healthy" | "highprotein" | "weightloss";
export type Duration = 3 | 7 | 21 | 28;
export type MealSelection =
  | "breakfast"
  | "lunch"
  | "dinner"
  | "breakfast_lunch"
  | "lunch_dinner"
  | "breakfast_dinner"
  | "fullday";
export type PackagingType = "steel" | "plastic";

export const CATEGORY_LABELS: Record<Category, string> = {
  veg: "Veg",
  nonveg: "Non-Veg",
};

export const PLAN_LABELS: Record<PlanType, string> = {
  healthy: "Healthy Diet",
  highprotein: "High Protein",
  weightloss: "Weight Loss",
};

export const DURATION_OPTIONS: Duration[] = [3, 7, 21, 28];

export const MEAL_LABELS: Record<MealSelection, string> = {
  breakfast: "Breakfast Only",
  lunch: "Lunch Only",
  dinner: "Dinner Only",
  breakfast_lunch: "Breakfast + Lunch",
  lunch_dinner: "Lunch + Dinner",
  breakfast_dinner: "Breakfast + Dinner",
  fullday: "Full Day (3 Meals)",
};

export const MEAL_COUNT: Record<MealSelection, number> = {
  breakfast: 1,
  lunch: 1,
  dinner: 1,
  breakfast_lunch: 2,
  lunch_dinner: 2,
  breakfast_dinner: 2,
  fullday: 3,
};

// Pricing table: [category][planType][duration][mealSelection] = total cost
const PRICING: Record<Category, Record<PlanType, Record<Duration, Record<MealSelection, number>>>> = {
  veg: {
    healthy: {
      3:  { breakfast: 606, lunch: 666, dinner: 666, breakfast_lunch: 1272, lunch_dinner: 1332, breakfast_dinner: 1272, fullday: 1938 },
      7:  { breakfast: 1337, lunch: 1477, dinner: 1477, breakfast_lunch: 2814, lunch_dinner: 2954, breakfast_dinner: 2814, fullday: 4291 },
      21: { breakfast: 3822, lunch: 4242, dinner: 4242, breakfast_lunch: 8064, lunch_dinner: 8484, breakfast_dinner: 8064, fullday: 12306 },
      28: { breakfast: 4844, lunch: 5404, dinner: 5404, breakfast_lunch: 10248, lunch_dinner: 10808, breakfast_dinner: 10248, fullday: 15652 },
    },
    highprotein: {
      3:  { breakfast: 750, lunch: 795, dinner: 795, breakfast_lunch: 1545, lunch_dinner: 1590, breakfast_dinner: 1545, fullday: 2340 },
      7:  { breakfast: 1659, lunch: 1764, dinner: 1764, breakfast_lunch: 3423, lunch_dinner: 3528, breakfast_dinner: 3423, fullday: 5187 },
      21: { breakfast: 4746, lunch: 5061, dinner: 5061, breakfast_lunch: 9807, lunch_dinner: 10122, breakfast_dinner: 9807, fullday: 14868 },
      28: { breakfast: 6020, lunch: 6440, dinner: 6440, breakfast_lunch: 12460, lunch_dinner: 12880, breakfast_dinner: 12460, fullday: 18900 },
    },
    weightloss: {
      3:  { breakfast: 558, lunch: 618, dinner: 618, breakfast_lunch: 1176, lunch_dinner: 1236, breakfast_dinner: 1176, fullday: 1794 },
      7:  { breakfast: 1232, lunch: 1372, dinner: 1372, breakfast_lunch: 2604, lunch_dinner: 2744, breakfast_dinner: 2604, fullday: 3976 },
      21: { breakfast: 3528, lunch: 3948, dinner: 3948, breakfast_lunch: 7476, lunch_dinner: 7896, breakfast_dinner: 7476, fullday: 11424 },
      28: { breakfast: 4480, lunch: 5040, dinner: 5040, breakfast_lunch: 9520, lunch_dinner: 10080, breakfast_dinner: 9520, fullday: 14560 },
    },
  },
  nonveg: {
    healthy: {
      3:  { breakfast: 654, lunch: 714, dinner: 714, breakfast_lunch: 1368, lunch_dinner: 1428, breakfast_dinner: 1368, fullday: 2082 },
      7:  { breakfast: 1442, lunch: 1582, dinner: 1582, breakfast_lunch: 3024, lunch_dinner: 3164, breakfast_dinner: 3024, fullday: 4606 },
      21: { breakfast: 4116, lunch: 4536, dinner: 4536, breakfast_lunch: 8652, lunch_dinner: 9072, breakfast_dinner: 8652, fullday: 13188 },
      28: { breakfast: 5236, lunch: 5796, dinner: 5796, breakfast_lunch: 11032, lunch_dinner: 11592, breakfast_dinner: 11032, fullday: 16828 },
    },
    highprotein: {
      3:  { breakfast: 789, lunch: 834, dinner: 834, breakfast_lunch: 1623, lunch_dinner: 1668, breakfast_dinner: 1623, fullday: 2457 },
      7:  { breakfast: 1743, lunch: 1848, dinner: 1848, breakfast_lunch: 3591, lunch_dinner: 3696, breakfast_dinner: 3591, fullday: 5439 },
      21: { breakfast: 4998, lunch: 5313, dinner: 5313, breakfast_lunch: 10311, lunch_dinner: 10626, breakfast_dinner: 10311, fullday: 15624 },
      28: { breakfast: 6356, lunch: 6776, dinner: 6776, breakfast_lunch: 13132, lunch_dinner: 13552, breakfast_dinner: 13132, fullday: 19908 },
    },
    weightloss: {
      3:  { breakfast: 609, lunch: 669, dinner: 669, breakfast_lunch: 1278, lunch_dinner: 1338, breakfast_dinner: 1278, fullday: 1947 },
      7:  { breakfast: 1344, lunch: 1484, dinner: 1484, breakfast_lunch: 2828, lunch_dinner: 2968, breakfast_dinner: 2828, fullday: 4312 },
      21: { breakfast: 3843, lunch: 4263, dinner: 4263, breakfast_lunch: 8106, lunch_dinner: 8526, breakfast_dinner: 8106, fullday: 12369 },
      28: { breakfast: 4872, lunch: 5432, dinner: 5432, breakfast_lunch: 10304, lunch_dinner: 10864, breakfast_dinner: 10304, fullday: 15736 },
    },
  },
};

export const DELIVERY_CHARGES: Record<Duration, number> = {
  3: 99,
  7: 199,
  21: 499,
  28: 599,
};

export const STEEL_PACKAGING: Record<number, number> = {
  1: 799,
  2: 1599,
  3: 1999,
};

export const PLASTIC_PACKAGING_28: Record<number, number> = {
  1: 599,
  2: 799,
  3: 999,
};

export function getPlasticPackaging(meals: number, duration: Duration): number {
  const base = PLASTIC_PACKAGING_28[meals] || 0;
  if (duration === 28) return base;
  return Math.round(base * (duration / 28));
}

export function getMealCost(
  category: Category,
  plan: PlanType,
  duration: Duration,
  meal: MealSelection
): number {
  return PRICING[category][plan][duration][meal];
}

export const GST_RATE = 0.05;

export interface OrderBreakdown {
  mealCost: number;
  deliveryCharges: number;
  packagingCharges: number;
  packagingLabel: string;
  subtotal: number;
  gst: number;
  total: number;
}

export function calculateOrder(
  category: Category,
  plan: PlanType,
  duration: Duration,
  meal: MealSelection,
  packaging: PackagingType
): OrderBreakdown {
  const mealCost = getMealCost(category, plan, duration, meal);
  const deliveryCharges = DELIVERY_CHARGES[duration];
  const meals = MEAL_COUNT[meal];
  const packagingCharges =
    packaging === "steel"
      ? STEEL_PACKAGING[meals]
      : getPlasticPackaging(meals, duration);
  const packagingLabel =
    packaging === "steel"
      ? `Steel Boxes (Refundable Deposit)`
      : `Plastic Boxes`;

  const subtotal = mealCost + deliveryCharges + packagingCharges;
  const gst = Math.round(mealCost * GST_RATE);
  const total = subtotal + gst;

  return { mealCost, deliveryCharges, packagingCharges, packagingLabel, subtotal, gst, total };
}
