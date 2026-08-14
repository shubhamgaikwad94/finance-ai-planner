import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SelectedPlan() {
  const navigate = useNavigate();

  const [plan, setPlan] = useState(null);
  const [goal, setGoal] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedPlan = localStorage.getItem("selectedPlan");
    const savedGoal = localStorage.getItem("financialGoal");
    const savedProfile = localStorage.getItem("financeProfile");

    if (savedPlan) {
      try {
        setPlan(JSON.parse(savedPlan));
      } catch {
        setPlan(null);
      }
    }

    if (savedGoal) {
      try {
        setGoal(JSON.parse(savedGoal));
      } catch {
        setGoal(null);
      }
    }

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch {
        setProfile(null);
      }
    }
  }, []);

  if (!plan) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="text-center">

          <div className="mb-4 text-5xl">
            📊
          </div>

          <h1 className="text-2xl font-bold">
            No Plan Selected
          </h1>

          <p className="mt-3 text-slate-400">
            Please compare the available plans and select one first.
          </p>

          <button
            onClick={() => navigate("/compare")}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
          >
            Compare Plans
          </button>

        </div>
      </div>
    );
  }

  const goalName = goal
    ? goal.type === "Other"
      ? goal.otherGoal
      : goal.type
    : "Financial Goal";

  const targetAmount = goal
    ? Number(goal.target || 0)
    : 0;

  const monthlyInvestment = goal
    ? Number(goal.monthlyInvestment || 0)
    : 0;

  const duration = goal
    ? Number(goal.duration || 0)
    : 0;

  const income = profile
    ? Number(profile.income || 0)
    : 0;

  const expenses = profile
    ? Number(profile.expenses || 0)
    : 0;

  const monthlySurplus = income - expenses;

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
            Selected Financial Plan
          </div>

        </div>

      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-6 py-10">

        {/* Success Message */}
        <div className="mb-8 rounded-2xl border border-green-500/20 bg-green-500/5 p-6">

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-2xl">
              ✓
            </div>

            <div>

              <p className="text-sm font-medium text-green-400">
                Plan Selected
              </p>

              <h1 className="mt-1 text-3xl font-bold">
                {plan.name}
              </h1>

              <p className="mt-2 text-slate-400">
                You have selected this plan for your financial goal.
              </p>

            </div>

          </div>

        </div>

        {/* Goal Summary */}
        <div className="mb-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">

          <h2 className="text-lg font-semibold">
            Your Financial Goal
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">

            <InfoBox
              label="Goal"
              value={goalName}
            />

            <InfoBox
              label="Target Amount"
              value={`₹${targetAmount.toLocaleString("en-IN")}`}
            />

            <InfoBox
              label="Time Horizon"
              value={`${duration} years`}
            />

          </div>

        </div>

        {/* Selected Plan Overview */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-7">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <span className="inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400">
                ✓ Selected Plan
              </span>

              <h2 className="mt-4 text-3xl font-bold">
                {plan.name}
              </h2>

              <p className="mt-2 text-slate-400">
                {plan.riskLevel}
              </p>

            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 px-8 py-5 text-center">

              <p className="text-sm text-slate-500">
                Risk Level
              </p>

              <p className="mt-1 text-2xl font-bold text-blue-400">
                {plan.risk}
              </p>

            </div>

          </div>

          {/* Allocation */}
          <div className="mt-10">

            <h3 className="text-xl font-semibold">
              Asset Allocation
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              How the selected plan distributes investments
              across different asset categories.
            </p>

            <div className="mt-6 space-y-5">

              {Object.entries(plan.allocation || {}).map(
                ([asset, percentage]) => (
                  <div key={asset}>

                    <div className="mb-2 flex items-center justify-between">

                      <span className="font-medium">
                        {asset === "FD"
                          ? "Fixed Deposit"
                          : asset}
                      </span>

                      <span className="font-semibold text-blue-400">
                        {percentage}%
                      </span>

                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-800">

                      <div
                        className="h-full rounded-full bg-blue-600 transition-all"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />

                    </div>

                  </div>
                )
              )}

            </div>

          </div>

        </div>

        {/* Investment Summary */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">

          <InfoCard
            icon="💰"
            title="Monthly Investment"
            value={`₹${monthlyInvestment.toLocaleString(
              "en-IN"
            )}`}
            description="Planned monthly contribution"
          />

          <InfoCard
            icon="📈"
            title="Growth Potential"
            value={plan.growthPotential || "Moderate"}
            description="Based on the selected approach"
          />

          <InfoCard
            icon="📊"
            title="Volatility"
            value={plan.volatility || "Moderate"}
            description="Expected level of market fluctuation"
          />

        </div>

        {/* AI Explanation */}
        <div className="mt-6 rounded-3xl border border-purple-500/20 bg-purple-500/5 p-7">

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-2xl">
              🤖
            </div>

            <div className="flex-1">

              <span className="text-sm font-medium text-purple-400">
                GenAI Explanation
              </span>

              <h2 className="mt-2 text-2xl font-bold">
                Why this plan may suit you
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                Based on your financial profile, investment
                preferences and selected financial goal, this plan
                provides a structured approach to balancing growth
                and stability.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-5">

                <p className="leading-7 text-slate-300">
                  The selected plan uses diversification across
                  different asset categories. This can help avoid
                  depending entirely on a single type of investment.
                  The actual suitability of the plan will be
                  determined in the final system using your
                  financial information, historical data and ML
                  analysis.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Why This Plan */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              ✓ Potential Advantages
            </h2>

            <ul className="mt-5 space-y-3">

              <ListItem text="Diversified across multiple asset categories" />

              <ListItem text="Designed around your selected financial goal" />

              <ListItem text="Allows a structured monthly investment approach" />

              <ListItem text="Balances different levels of investment risk" />

            </ul>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              ⚠ Important Considerations
            </h2>

            <ul className="mt-5 space-y-3">

              <ListItem text="Investment returns are not guaranteed" />

              <ListItem text="Market values can fluctuate" />

              <ListItem text="Actual results may differ from historical trends" />

              <ListItem text="The final system will evaluate your complete financial profile" />

            </ul>

          </div>

        </div>

        {/* Financial Snapshot */}
        {profile && (
          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              Your Financial Snapshot
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-3">

              <InfoBox
                label="Monthly Income"
                value={`₹${income.toLocaleString("en-IN")}`}
              />

              <InfoBox
                label="Monthly Expenses"
                value={`₹${expenses.toLocaleString("en-IN")}`}
              />

              <InfoBox
                label="Monthly Surplus"
                value={`₹${Math.max(
                  monthlySurplus,
                  0
                ).toLocaleString("en-IN")}`}
              />

            </div>

          </div>
        )}

        {/* Final Action */}
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-7 text-center">

          <h2 className="text-2xl font-bold">
            Your plan is ready
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-400">
            In the final version of FinanceAI, this section will
            contain a personalized explanation generated using
            GenAI and the risk/trend analysis produced by the ML
            system.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">

            <button
              onClick={() => navigate("/compare")}
              className="rounded-xl border border-slate-700 px-6 py-3 font-semibold hover:border-blue-500 hover:bg-blue-500/10"
            >
              ← Compare Again
            </button>

            <button
              onClick={() => window.print()}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
            >
              🖨 Print / Save Plan
            </button>

          </div>

        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs leading-5 text-slate-600">
          FinanceAI is a prototype for educational and hackathon
          demonstration purposes. This page does not provide
          financial advice or guarantee investment returns.
        </p>

      </main>

    </div>
  );
}

/* Info Box */

function InfoBox({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-950 p-5">

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-2 font-semibold text-slate-200">
        {value}
      </p>

    </div>
  );
}

/* Info Card */

function InfoCard({
  icon,
  title,
  value,
  description,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
          {icon}
        </div>

        <h3 className="font-semibold">
          {title}
        </h3>

      </div>

      <p className="mt-5 text-2xl font-bold">
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>

    </div>
  );
}

/* List Item */

function ListItem({ text }) {
  return (
    <li className="flex gap-3 text-sm leading-6 text-slate-400">

      <span className="mt-1 text-blue-400">
        •
      </span>

      <span>
        {text}
      </span>

    </li>
  );
}

export default SelectedPlan;