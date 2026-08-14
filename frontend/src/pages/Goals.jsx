import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Goals() {
  const navigate = useNavigate();

  const [goal, setGoal] = useState({
    type: "Buy a House",
    otherGoal: "",
    target: "",
    duration: "",
    monthlyInvestment: "",
    priority: "High",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setGoal({
      ...goal,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // If user selects Other, make sure they specify the goal
    if (goal.type === "Other" && !goal.otherGoal.trim()) {
      return;
    }

    // Store goal information temporarily
    localStorage.setItem(
      "financialGoal",
      JSON.stringify(goal)
    );

    navigate("/analysis");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">

          <button
            onClick={() => navigate("/")}
            className="text-2xl font-bold"
          >
            Finance<span className="text-blue-500">AI</span>
          </button>

          <div className="text-sm text-slate-400">
            Financial Goals
          </div>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-3xl px-6 py-10">

        {/* Progress */}
        <div className="mb-10">

          <div className="flex justify-between text-sm text-slate-400">
            <span>Step 3 of 5</span>
            <span>Financial Goals</span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-3/5 rounded-full bg-blue-600" />
          </div>

        </div>

        {/* Heading */}
        <div className="mb-8">

          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
            🎯
          </div>

          <h1 className="text-4xl font-bold">
            What are you planning for?
          </h1>

          <p className="mt-3 text-slate-400">
            Tell us about your financial goal so we can create
            suitable planning options for you.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-8"
        >

          {/* Goal Type */}
          <div>

            <label className="mb-2 block text-sm font-medium">
              Financial Goal
            </label>

            <select
              name="type"
              value={goal.type}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
            >
              <option>Buy a House</option>
              <option>Buy a Car</option>
              <option>Education</option>
              <option>Retirement</option>
              <option>Emergency Fund</option>
              <option>Wealth Creation</option>
              <option>Other</option>
            </select>

          </div>

          {/* Other Goal */}
          {goal.type === "Other" && (
            <div className="mt-5">

              <label className="mb-2 block text-sm font-medium">
                Please specify your financial goal
              </label>

              <input
                type="text"
                name="otherGoal"
                value={goal.otherGoal}
                onChange={handleChange}
                placeholder="e.g. Start a business"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />

              <p className="mt-2 text-xs text-slate-500">
                Tell us what you want to achieve financially.
              </p>

            </div>
          )}

          {/* Target Amount */}
          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium">
              Target Amount
            </label>

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                ₹
              </span>

              <input
                type="number"
                name="target"
                value={goal.target}
                onChange={handleChange}
                placeholder="3000000"
                required
                min="1"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-9 pr-4 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />

            </div>

            <p className="mt-2 text-xs text-slate-500">
              How much money do you need for this goal?
            </p>

          </div>

          {/* Time Horizon */}
          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium">
              Time Horizon
            </label>

            <div className="relative">

              <input
                type="number"
                name="duration"
                value={goal.duration}
                onChange={handleChange}
                placeholder="8"
                required
                min="1"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 pr-20 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
                Years
              </span>

            </div>

            <p className="mt-2 text-xs text-slate-500">
              How many years do you have to achieve this goal?
            </p>

          </div>

          {/* Monthly Investment */}
          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium">
              Monthly Investment Capacity
            </label>

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                ₹
              </span>

              <input
                type="number"
                name="monthlyInvestment"
                value={goal.monthlyInvestment}
                onChange={handleChange}
                placeholder="15000"
                required
                min="0"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-9 pr-4 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />

            </div>

            <p className="mt-2 text-xs text-slate-500">
              How much can you invest every month toward this goal?
            </p>

          </div>

          {/* Goal Priority */}
          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium">
              Goal Priority
            </label>

            <div className="grid grid-cols-3 gap-3">

              {["High", "Medium", "Low"].map((priority) => (

                <button
                  key={priority}
                  type="button"
                  onClick={() =>
                    setGoal({
                      ...goal,
                      priority,
                    })
                  }
                  className={`rounded-xl border py-3 font-medium transition ${
                    goal.priority === priority
                      ? "border-blue-500 bg-blue-500/10 text-blue-400"
                      : "border-slate-700 bg-slate-950 text-slate-400 hover:border-slate-600"
                  }`}
                >
                  {priority}
                </button>

              ))}

            </div>

          </div>

          {/* Goal Preview */}
          <div className="mt-8 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">

            <p className="text-sm font-medium text-blue-400">
              Goal Preview
            </p>

            <p className="mt-2 text-lg font-semibold">

              {goal.type === "Other"
                ? goal.otherGoal || "Your custom goal"
                : goal.type}

            </p>

            {goal.target && (
              <p className="mt-2 text-sm text-slate-400">
                Target Amount: ₹
                {Number(goal.target).toLocaleString("en-IN")}
              </p>
            )}

            {goal.duration && (
              <p className="mt-1 text-sm text-slate-400">
                Time Horizon: {goal.duration} years
              </p>
            )}

            {goal.monthlyInvestment && (
              <p className="mt-1 text-sm text-slate-400">
                Monthly Investment: ₹
                {Number(
                  goal.monthlyInvestment
                ).toLocaleString("en-IN")}
              </p>
            )}

            <p className="mt-1 text-sm text-slate-400">
              Priority: {goal.priority}
            </p>

          </div>

          {/* Continue */}
          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold transition hover:bg-blue-500"
          >
            Analyze My Finances →
          </button>

        </form>

      </main>

    </div>
  );
}

export default Goals;