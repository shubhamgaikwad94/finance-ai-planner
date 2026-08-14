import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    id: "conservative",
    name: "Stability Plan",
    subtitle: "Focus on protecting your capital",
    risk: "Low",
    riskLevel: "Lower Risk",
    expectedRange: "Lower volatility",
    color: "green",
    allocation: [
      { name: "Equity", percentage: 25 },
      { name: "Debt", percentage: 35 },
      { name: "FD", percentage: 30 },
      { name: "Gold", percentage: 10 },
    ],
    suitableFor:
      "Customers who prioritize stability and want to reduce exposure to market fluctuations.",
    advantages: [
      "Lower exposure to equity volatility",
      "Higher focus on stability",
      "Suitable for shorter or moderate horizons",
    ],
    considerations: [
      "Lower growth potential",
      "May take longer to achieve aggressive goals",
    ],
  },

  {
    id: "balanced",
    name: "Balanced Growth Plan",
    subtitle: "Balance growth and stability",
    risk: "Medium",
    riskLevel: "Moderate Risk",
    expectedRange: "Moderate volatility",
    color: "blue",
    recommended: true,
    allocation: [
      { name: "Equity", percentage: 45 },
      { name: "Debt", percentage: 25 },
      { name: "FD", percentage: 20 },
      { name: "Gold", percentage: 10 },
    ],
    suitableFor:
      "Customers looking for a balance between long-term growth and financial stability.",
    advantages: [
      "Balanced asset allocation",
      "Good diversification",
      "Suitable for medium to long-term goals",
    ],
    considerations: [
      "Can experience market fluctuations",
      "Returns are not guaranteed",
    ],
  },

  {
    id: "growth",
    name: "Growth Plan",
    subtitle: "Focus on long-term wealth creation",
    risk: "High",
    riskLevel: "Higher Risk",
    expectedRange: "Higher volatility",
    color: "purple",
    allocation: [
      { name: "Equity", percentage: 65 },
      { name: "Debt", percentage: 15 },
      { name: "FD", percentage: 10 },
      { name: "Gold", percentage: 10 },
    ],
    suitableFor:
      "Customers with longer investment horizons who can tolerate significant market fluctuations.",
    advantages: [
      "Higher equity exposure",
      "Strong long-term growth focus",
      "Suitable for longer horizons",
    ],
    considerations: [
      "Higher market volatility",
      "Greater possibility of temporary losses",
    ],
  },
];

function Plans() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [goal, setGoal] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("financeProfile");
    const savedGoal = localStorage.getItem("financialGoal");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    if (savedGoal) {
      setGoal(JSON.parse(savedGoal));
    }
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);

    localStorage.setItem(
      "selectedPlan",
      JSON.stringify(plan)
    );

    navigate("/compare");
  };

  const goalName = goal
    ? goal.type === "Other"
      ? goal.otherGoal
      : goal.type
    : "Your Financial Goal";

  const monthlyInvestment = goal
    ? Number(goal.monthlyInvestment || 0)
    : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-slate-800">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <button
            onClick={() => navigate("/")}
            className="text-2xl font-bold"
          >
            Finance<span className="text-blue-500">AI</span>
          </button>

          <div className="text-sm text-slate-400">
            Personalized Plans
          </div>

        </div>

      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Heading */}
        <div className="mb-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-400">
            ✨ AI-Ready Recommendations
          </div>

          <h1 className="text-4xl font-bold md:text-5xl">
            Your Financial Plans
          </h1>

          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            Based on your financial profile, investment preferences
            and goals, here are three different planning approaches.
          </p>

        </div>

        {/* Goal Summary */}
        <div className="mb-8 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">

          <div className="grid gap-5 md:grid-cols-3">

            <div>
              <p className="text-sm text-slate-500">
                Primary Goal
              </p>

              <p className="mt-1 text-lg font-semibold">
                {goalName}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Target Amount
              </p>

              <p className="mt-1 text-lg font-semibold">
                ₹
                {goal
                  ? Number(goal.target || 0).toLocaleString(
                      "en-IN"
                    )
                  : "0"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Monthly Investment
              </p>

              <p className="mt-1 text-lg font-semibold">
                ₹
                {monthlyInvestment.toLocaleString("en-IN")}
              </p>
            </div>

          </div>

        </div>

        {/* Plan Cards */}
        <div className="grid gap-6 lg:grid-cols-3">

          {plans.map((plan) => (

            <PlanCard
              key={plan.id}
              plan={plan}
              onSelect={() => handleSelectPlan(plan)}
            />

          ))}

        </div>

        {/* Recommendation Note */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex gap-4">

            <div className="text-2xl">
              🤖
            </div>

            <div>

              <h2 className="font-semibold">
                How these plans will work in the final system
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                In the final implementation, these plans will be
                generated using the customer's financial information,
                historical financial trends and ML-based analysis.
                Generative AI will then explain why each plan may
                be suitable for the customer's situation.
              </p>

            </div>

          </div>

        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs leading-5 text-slate-600">
          These plans are prototype examples for demonstration
          purposes. Investment returns are not guaranteed and
          actual recommendations will depend on the final
          analysis system.
        </p>

      </main>

    </div>
  );
}

/* Plan Card */

function PlanCard({ plan, onSelect }) {

  const colorClasses = {
    green: {
      border: "border-green-500/30",
      badge: "bg-green-500/10 text-green-400",
      button: "bg-green-600 hover:bg-green-500",
      bar: "bg-green-500",
    },

    blue: {
      border: "border-blue-500/40",
      badge: "bg-blue-500/10 text-blue-400",
      button: "bg-blue-600 hover:bg-blue-500",
      bar: "bg-blue-500",
    },

    purple: {
      border: "border-purple-500/30",
      badge: "bg-purple-500/10 text-purple-400",
      button: "bg-purple-600 hover:bg-purple-500",
      bar: "bg-purple-500",
    },
  };

  const colors = colorClasses[plan.color];

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border bg-slate-900 p-7 ${
        colors.border
      }`}
    >

      {/* Recommended */}
      {plan.recommended && (
        <div className="absolute right-5 top-5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
          Recommended
        </div>
      )}

      {/* Plan Header */}
      <div>

        <div
          className={`mb-4 inline-block rounded-full px-3 py-1 text-xs font-medium ${colors.badge}`}
        >
          {plan.riskLevel}
        </div>

        <h2 className="text-2xl font-bold">
          {plan.name}
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          {plan.subtitle}
        </p>

      </div>

      {/* Risk */}
      <div className="mt-6 rounded-xl bg-slate-950 p-4">

        <div className="flex items-center justify-between">

          <span className="text-sm text-slate-500">
            Risk Level
          </span>

          <span className="font-semibold">
            {plan.risk}
          </span>

        </div>

        <div className="mt-3">

          <div className="h-2 rounded-full bg-slate-800">

            <div
              className={`h-full rounded-full ${colors.bar}`}
              style={{
                width:
                  plan.risk === "Low"
                    ? "30%"
                    : plan.risk === "Medium"
                    ? "60%"
                    : "90%",
              }}
            />

          </div>

        </div>

        <p className="mt-2 text-xs text-slate-500">
          {plan.expectedRange}
        </p>

      </div>

      {/* Allocation */}
      <div className="mt-7">

        <h3 className="font-semibold">
          Asset Allocation
        </h3>

        <div className="mt-4 space-y-4">

          {plan.allocation.map((asset) => (

            <div key={asset.name}>

              <div className="mb-1 flex justify-between text-sm">

                <span className="text-slate-400">
                  {asset.name}
                </span>

                <span className="font-medium">
                  {asset.percentage}%
                </span>

              </div>

              <div className="h-2 rounded-full bg-slate-800">

                <div
                  className={`h-full rounded-full ${colors.bar}`}
                  style={{
                    width: `${asset.percentage}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Suitability */}
      <div className="mt-7">

        <h3 className="font-semibold">
          Suitable For
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          {plan.suitableFor}
        </p>

      </div>

      {/* Advantages */}
      <div className="mt-7">

        <h3 className="font-semibold">
          Advantages
        </h3>

        <ul className="mt-3 space-y-2">

          {plan.advantages.map((item) => (

            <li
              key={item}
              className="flex gap-2 text-sm text-slate-400"
            >
              <span className="text-green-400">
                ✓
              </span>

              {item}
            </li>

          ))}

        </ul>

      </div>

      {/* Considerations */}
      <div className="mt-7">

        <h3 className="font-semibold">
          Considerations
        </h3>

        <ul className="mt-3 space-y-2">

          {plan.considerations.map((item) => (

            <li
              key={item}
              className="flex gap-2 text-sm text-slate-400"
            >
              <span className="text-yellow-400">
                !
              </span>

              {item}
            </li>

          ))}

        </ul>

      </div>

      {/* Select */}
      <button
        onClick={onSelect}
        className={`mt-8 w-full rounded-xl py-4 font-semibold transition ${colors.button}`}
      >
        Select This Plan →
      </button>

    </div>
  );
}

export default Plans;