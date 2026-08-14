import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Analysis() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [goal, setGoal] = useState(null);
  const [riskAnswers, setRiskAnswers] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("financeProfile");
    const savedGoal = localStorage.getItem("financialGoal");
    const savedRisk = localStorage.getItem("riskQuestionnaire");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    if (savedGoal) {
      setGoal(JSON.parse(savedGoal));
    }

    if (savedRisk) {
      setRiskAnswers(JSON.parse(savedRisk));
    }
  }, []);

  if (!profile || !goal) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mb-4 text-4xl">📊</div>

          <h2 className="text-xl font-semibold">
            Financial information not found
          </h2>

          <p className="mt-2 text-slate-400">
            Please complete your financial profile first.
          </p>

          <button
            onClick={() => navigate("/profile")}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
          >
            Go to Profile
          </button>
        </div>
      </div>
    );
  }

  const income = Number(profile.income) || 0;
  const expenses = Number(profile.expenses) || 0;
  const savings = Number(profile.savings) || 0;
  const investments = Number(profile.investments) || 0;
  const liabilities = Number(profile.liabilities) || 0;

  const monthlySurplus = income - expenses;

  const netWorth =
    savings + investments - liabilities;

  const annualIncome = income * 12;

  const annualExpenses = expenses * 12;

  const savingsRate =
    income > 0
      ? (monthlySurplus / income) * 100
      : 0;

  const investmentPercentage =
    savings + investments > 0
      ? (investments / (savings + investments)) * 100
      : 0;

  const emergencyFundTarget = expenses * 6;

  const emergencyFundProgress =
    emergencyFundTarget > 0
      ? Math.min(
          (savings / emergencyFundTarget) * 100,
          100
        )
      : 0;

  const allocationData = [
    {
      name: "Savings",
      value: savings,
    },
    {
      name: "Investments",
      value: investments,
    },
    {
      name: "Liabilities",
      value: liabilities,
    },
  ].filter((item) => item.value > 0);

  const incomeExpenseData = [
    {
      name: "Income",
      amount: income,
    },
    {
      name: "Expenses",
      amount: expenses,
    },
    {
      name: "Surplus",
      amount: Math.max(monthlySurplus, 0),
    },
  ];

  const goalName =
    goal.type === "Other"
      ? goal.otherGoal
      : goal.type;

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

          <span className="text-sm text-slate-400">
            Financial Analysis
          </span>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Heading */}
        <div className="mb-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            📊 Financial Analysis
          </div>

          <h1 className="text-4xl font-bold md:text-5xl">
            Your Financial Overview
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Here's a summary of your current financial position
            based on the information you provided.
          </p>

        </div>

        {/* Summary Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          <SummaryCard
            title="Monthly Income"
            value={`₹${income.toLocaleString("en-IN")}`}
            icon="💵"
          />

          <SummaryCard
            title="Monthly Expenses"
            value={`₹${expenses.toLocaleString("en-IN")}`}
            icon="💳"
          />

          <SummaryCard
            title="Monthly Surplus"
            value={`₹${monthlySurplus.toLocaleString("en-IN")}`}
            icon="📈"
          />

          <SummaryCard
            title="Net Worth"
            value={`₹${netWorth.toLocaleString("en-IN")}`}
            icon="💰"
          />

        </div>

        {/* Financial Health */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">

          {/* Income vs Expenses */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              Monthly Cash Flow
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Income, expenses and available surplus
            </p>

            <div className="mt-6 h-72">

              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={incomeExpenseData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1e293b"
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                  />

                  <YAxis
                    stroke="#94a3b8"
                  />

                  <Tooltip
                    formatter={(value) =>
                      `₹${Number(value).toLocaleString("en-IN")}`
                    }
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      border: "1px solid #334155",
                      borderRadius: "10px",
                      color: "#fff",
                    }}
                  />

                  <Bar
                    dataKey="amount"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Financial Distribution */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              Financial Distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Current savings and investment position
            </p>

            <div className="mt-6 h-72">

              {allocationData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>

                    <Pie
                      data={allocationData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={95}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >

                      {allocationData.map(
                        (entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              [
                                "#3b82f6",
                                "#22c55e",
                                "#ef4444",
                              ][index % 3]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip
                      formatter={(value) =>
                        `₹${Number(value).toLocaleString("en-IN")}`
                      }
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #334155",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                    />

                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-slate-500">
                  No financial data available
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Financial Metrics */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="text-xl font-semibold">
            Financial Health Indicators
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">

            <Metric
              title="Savings Rate"
              value={`${Math.max(
                savingsRate,
                0
              ).toFixed(1)}%`}
              description="Percentage of monthly income remaining after expenses."
              progress={Math.min(
                Math.max(savingsRate, 0),
                100
              )}
            />

            <Metric
              title="Investment Share"
              value={`${investmentPercentage.toFixed(
                1
              )}%`}
              description="Share of savings and investments currently invested."
              progress={investmentPercentage}
            />

            <Metric
              title="Emergency Fund"
              value={`${emergencyFundProgress.toFixed(
                0
              )}%`}
              description="Progress toward a reference six-month expense reserve."
              progress={emergencyFundProgress}
            />

          </div>

        </div>

        {/* Goal */}
        <div className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-7">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>

              <p className="text-sm text-blue-400">
                Your Primary Goal
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                {goalName || "Financial Goal"}
              </h2>

              <p className="mt-2 text-slate-400">
                Target: ₹
                {Number(
                  goal.target || 0
                ).toLocaleString("en-IN")}
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-slate-950 p-4">

                <p className="text-xs text-slate-500">
                  Time Horizon
                </p>

                <p className="mt-1 font-semibold">
                  {goal.duration} years
                </p>

              </div>

              <div className="rounded-xl bg-slate-950 p-4">

                <p className="text-xs text-slate-500">
                  Monthly Investment
                </p>

                <p className="mt-1 font-semibold">
                  ₹
                  {Number(
                    goal.monthlyInvestment || 0
                  ).toLocaleString("en-IN")}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Risk Questionnaire Summary */}
        {riskAnswers && (
          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold">
              Investment Profile
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Information collected from your questionnaire.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">

              {Object.entries(riskAnswers).map(
                ([key, value]) => (
                  <div
                    key={key}
                    className="rounded-xl bg-slate-950 p-4"
                  >

                    <p className="text-xs capitalize text-slate-500">
                      {key
                        .replace(
                          /([A-Z])/g,
                          " $1"
                        )
                        .trim()}
                    </p>

                    <p className="mt-1 font-medium text-slate-200">
                      {value}
                    </p>

                  </div>
                )
              )}

            </div>

          </div>
        )}

        {/* Analysis Notice */}
        <div className="mt-8 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-7">

          <div className="flex gap-4">

            <div className="text-3xl">
              🤖
            </div>

            <div>

              <h2 className="text-xl font-semibold">
                Ready for AI & ML Analysis
              </h2>

              <p className="mt-2 leading-7 text-slate-400">
                Your financial information and questionnaire
                responses are ready to be processed by the
                machine learning and recommendation system.
                Historical financial data will later be used
                to analyze trends and generate suitable plans.
              </p>

            </div>

          </div>

        </div>

        {/* Generate Plans */}
        <button
          onClick={() => navigate("/plans")}
          className="mt-8 w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold transition hover:bg-blue-500"
        >
          Generate My Financial Plans ✨
        </button>

      </main>

    </div>
  );
}

/* Summary Card */

function SummaryCard({
  title,
  value,
  icon,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <div className="flex items-center justify-between">

        <span className="text-2xl">
          {icon}
        </span>

      </div>

      <p className="mt-5 text-sm text-slate-400">
        {title}
      </p>

      <p className="mt-2 text-2xl font-bold">
        {value}
      </p>

    </div>
  );
}

/* Metric */

function Metric({
  title,
  value,
  description,
  progress,
}) {
  return (
    <div className="rounded-xl bg-slate-950 p-5">

      <div className="flex items-center justify-between">

        <h3 className="font-medium">
          {title}
        </h3>

        <span className="font-bold text-blue-400">
          {value}
        </span>

      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">

        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{
            width: `${Math.min(
              Math.max(progress, 0),
              100
            )}%`,
          }}
        />

      </div>

      <p className="mt-3 text-xs leading-5 text-slate-500">
        {description}
      </p>

    </div>
  );
}

export default Analysis;