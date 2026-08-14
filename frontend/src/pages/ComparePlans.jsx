import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const defaultPlans = [
  {
    id: "conservative",
    name: "Stability Plan",
    risk: "Low",
    riskLevel: "Lower Risk",
    allocation: {
      Equity: 25,
      Debt: 35,
      FD: 30,
      Gold: 10,
    },
    volatility: "Low",
    growthPotential: "Lower",
    diversification: "High",
    suitableFor: "Stability-focused investors",
  },

  {
    id: "balanced",
    name: "Balanced Growth Plan",
    risk: "Medium",
    riskLevel: "Moderate Risk",
    allocation: {
      Equity: 45,
      Debt: 25,
      FD: 20,
      Gold: 10,
    },
    volatility: "Moderate",
    growthPotential: "Moderate",
    diversification: "High",
    suitableFor: "Balanced growth investors",
  },

  {
    id: "growth",
    name: "Growth Plan",
    risk: "High",
    riskLevel: "Higher Risk",
    allocation: {
      Equity: 65,
      Debt: 15,
      FD: 10,
      Gold: 10,
    },
    volatility: "High",
    growthPotential: "Higher",
    diversification: "Moderate",
    suitableFor: "Long-term growth investors",
  },
];

function ComparePlans() {
  const navigate = useNavigate();

  const [plans, setPlans] = useState(defaultPlans);
  const [goal, setGoal] = useState(null);

  // No plan selected initially
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  useEffect(() => {
    const savedPlans = localStorage.getItem("financialPlans");
    const savedGoal = localStorage.getItem("financialGoal");

    if (savedPlans) {
      try {
        setPlans(JSON.parse(savedPlans));
      } catch {
        setPlans(defaultPlans);
      }
    }

    if (savedGoal) {
      try {
        setGoal(JSON.parse(savedGoal));
      } catch {
        setGoal(null);
      }
    }
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlanId(plan.id);

    localStorage.setItem(
      "selectedPlan",
      JSON.stringify(plan)
    );
  };

  const handleContinue = () => {
    if (!selectedPlanId) {
      return;
    }

    navigate("/selected-plan");
  };

  const goalName = goal
    ? goal.type === "Other"
      ? goal.otherGoal
      : goal.type
    : "Financial Goal";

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
            Compare Plans
          </div>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Heading */}
        <div className="mb-8">

          <div className="mb-4 inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            📊 Plan Comparison
          </div>

          <h1 className="text-4xl font-bold md:text-5xl">
            Compare Your Plans
          </h1>

          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            Compare the risk, allocation, growth potential and
            suitability of each financial planning option before
            selecting the plan that best fits your goals.
          </p>

        </div>

        {/* Goal Summary */}
        <div className="mb-8 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">

          <div className="grid gap-5 md:grid-cols-3">

            <div>
              <p className="text-sm text-slate-500">
                Financial Goal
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
                Time Horizon
              </p>

              <p className="mt-1 text-lg font-semibold">
                {goal?.duration || "--"} years
              </p>
            </div>

          </div>

        </div>

        {/* Desktop Comparison */}
        <div className="hidden overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 lg:block">

          <div className="overflow-x-auto">

            <table className="w-full min-w-[950px] border-collapse">

              <thead>

                <tr className="border-b border-slate-800">

                  <th className="w-64 p-6 text-left">
                    <span className="text-slate-400">
                      Feature
                    </span>
                  </th>

                  {plans.map((plan) => (

                    <th
                      key={plan.id}
                      className="min-w-[220px] p-6 text-center"
                    >

                      <h2 className="text-xl font-bold">
                        {plan.name}
                      </h2>

                      <p className="mt-2 text-sm text-slate-500">
                        {plan.riskLevel}
                      </p>

                      {/* Selected indicator */}
                      {selectedPlanId === plan.id && (
                        <div className="mt-3 inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                          ✓ Selected
                        </div>
                      )}

                    </th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {/* Risk */}
                <ComparisonRow
                  label="Risk Level"
                  values={plans.map((plan) => (
                    <RiskBadge
                      key={plan.id}
                      risk={plan.risk}
                    />
                  ))}
                />

                {/* Equity */}
                <ComparisonRow
                  label="Equity"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.allocation.Equity}%
                    </span>
                  ))}
                />

                {/* Debt */}
                <ComparisonRow
                  label="Debt"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.allocation.Debt}%
                    </span>
                  ))}
                />

                {/* FD */}
                <ComparisonRow
                  label="Fixed Deposit"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.allocation.FD}%
                    </span>
                  ))}
                />

                {/* Gold */}
                <ComparisonRow
                  label="Gold"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.allocation.Gold}%
                    </span>
                  ))}
                />

                {/* Volatility */}
                <ComparisonRow
                  label="Market Volatility"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.volatility}
                    </span>
                  ))}
                />

                {/* Growth */}
                <ComparisonRow
                  label="Growth Potential"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.growthPotential}
                    </span>
                  ))}
                />

                {/* Diversification */}
                <ComparisonRow
                  label="Diversification"
                  values={plans.map((plan) => (
                    <span key={plan.id}>
                      {plan.diversification}
                    </span>
                  ))}
                />

                {/* Suitable For */}
                <ComparisonRow
                  label="Suitable For"
                  values={plans.map((plan) => (
                    <span
                      key={plan.id}
                      className="text-sm leading-5 text-slate-400"
                    >
                      {plan.suitableFor}
                    </span>
                  ))}
                />

                {/* Select Buttons */}
                <tr className="border-t border-slate-800">

                  <td className="p-6">
                    <span className="font-semibold">
                      Choose Plan
                    </span>
                  </td>

                  {plans.map((plan) => {

                    const isSelected =
                      selectedPlanId === plan.id;

                    return (
                      <td
                        key={plan.id}
                        className="p-6 text-center"
                      >

                        <button
                          onClick={() =>
                            handleSelectPlan(plan)
                          }
                          className={`w-full rounded-xl px-5 py-3 font-semibold transition ${
                            isSelected
                              ? "bg-blue-600 text-white hover:bg-blue-500"
                              : "border border-slate-700 bg-slate-950 text-white hover:border-blue-500 hover:bg-blue-500/10"
                          }`}
                        >
                          {isSelected
                            ? "✓ Selected"
                            : "Select Plan →"}
                        </button>

                      </td>
                    );
                  })}

                </tr>

              </tbody>

            </table>

          </div>

        </div>

        {/* Mobile / Tablet Cards */}
        <div className="space-y-5 lg:hidden">

          {plans.map((plan) => {

            const isSelected =
              selectedPlanId === plan.id;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl border bg-slate-900 p-6 transition ${
                  isSelected
                    ? "border-blue-500 bg-blue-500/5"
                    : "border-slate-800"
                }`}
              >

                {/* Header */}
                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h2 className="text-2xl font-bold">
                      {plan.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {plan.riskLevel}
                    </p>

                  </div>

                  <RiskBadge risk={plan.risk} />

                </div>

                {/* Selected */}
                {isSelected && (
                  <div className="mt-4 inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                    ✓ Selected
                  </div>
                )}

                {/* Stats */}
                <div className="mt-6 grid grid-cols-2 gap-3">

                  <MiniStat
                    label="Equity"
                    value={`${plan.allocation.Equity}%`}
                  />

                  <MiniStat
                    label="Debt"
                    value={`${plan.allocation.Debt}%`}
                  />

                  <MiniStat
                    label="FD"
                    value={`${plan.allocation.FD}%`}
                  />

                  <MiniStat
                    label="Gold"
                    value={`${plan.allocation.Gold}%`}
                  />

                  <MiniStat
                    label="Volatility"
                    value={plan.volatility}
                  />

                  <MiniStat
                    label="Growth"
                    value={plan.growthPotential}
                  />

                </div>

                {/* Suitable */}
                <div className="mt-5 rounded-xl bg-slate-950 p-4">

                  <p className="text-xs text-slate-500">
                    Suitable For
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    {plan.suitableFor}
                  </p>

                </div>

                {/* Button */}
                <button
                  onClick={() =>
                    handleSelectPlan(plan)
                  }
                  className={`mt-5 w-full rounded-xl py-3 font-semibold transition ${
                    isSelected
                      ? "bg-blue-600 text-white hover:bg-blue-500"
                      : "border border-slate-700 bg-slate-950 text-white hover:border-blue-500 hover:bg-blue-500/10"
                  }`}
                >
                  {isSelected
                    ? "✓ Selected"
                    : "Select This Plan →"}
                </button>

              </div>
            );
          })}

        </div>

        {/* Continue Button */}
        <div className="mt-8 flex justify-center">

          <button
            onClick={handleContinue}
            disabled={!selectedPlanId}
            className={`rounded-xl px-10 py-4 font-semibold transition ${
              selectedPlanId
                ? "bg-blue-600 hover:bg-blue-500"
                : "cursor-not-allowed bg-slate-800 text-slate-500"
            }`}
          >
            Continue With Selected Plan →
          </button>

        </div>

        {/* Message */}
        {!selectedPlanId && (
          <p className="mt-4 text-center text-sm text-slate-500">
            Select a plan above to continue.
          </p>
        )}

        {/* Understanding Risk */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex gap-4">

            <div className="text-2xl">
              💡
            </div>

            <div>

              <h2 className="font-semibold">
                Understanding the comparison
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                A higher-risk plan generally has greater exposure
                to assets such as equity and can experience larger
                short-term fluctuations. A lower-risk plan focuses
                more on stability. Diversification spreads your
                investment across different asset categories.
              </p>

            </div>

          </div>

        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs leading-5 text-slate-600">
          These allocations are prototype examples for the
          hackathon frontend. They are not financial advice and
          do not represent guaranteed returns.
        </p>

      </main>

    </div>
  );
}

/* Comparison Row */

function ComparisonRow({ label, values }) {
  return (
    <tr className="border-t border-slate-800">

      <td className="p-6 font-medium text-slate-300">
        {label}
      </td>

      {values.map((value, index) => (
        <td
          key={index}
          className="p-6 text-center text-slate-300"
        >
          {value}
        </td>
      ))}

    </tr>
  );
}

/* Risk Badge */

function RiskBadge({ risk }) {

  const styles = {
    Low: "bg-green-500/10 text-green-400 border-green-500/20",
    Medium: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    High: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-sm font-medium ${
        styles[risk] || styles.Medium
      }`}
    >
      {risk} Risk
    </span>
  );
}

/* Mobile Mini Stat */

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-950 p-4">

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-1 font-semibold text-slate-200">
        {value}
      </p>

    </div>
  );
}

export default ComparePlans;