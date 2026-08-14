import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    age: "",
    income: "",
    expenses: "",
    savings: "",
    investments: "",
    liabilities: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save data temporarily in browser
    localStorage.setItem(
      "financeProfile",
      JSON.stringify(formData)
    );

    navigate("/risk");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="mx-auto max-w-5xl px-6 py-5">
          <div className="text-2xl font-bold">
            Finance<span className="text-blue-500">AI</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">

        {/* Progress */}
        <div className="mb-10">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Step 1 of 5</span>
            <span>Financial Profile</span>
          </div>

          <div className="mt-3 h-2 rounded-full bg-slate-800">
            <div className="h-full w-1/5 rounded-full bg-blue-600" />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Tell us about your finances
          </h1>

          <p className="mt-3 text-slate-400">
            This information helps us understand your current
            financial position.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-8"
        >

          <div className="grid gap-6 md:grid-cols-2">

            {/* Age */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Age
              </label>

              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="25"
                required
                min="18"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* Income */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Monthly Income
              </label>

              <input
                type="number"
                name="income"
                value={formData.income}
                onChange={handleChange}
                placeholder="60000"
                required
                min="0"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* Expenses */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Monthly Expenses
              </label>

              <input
                type="number"
                name="expenses"
                value={formData.expenses}
                onChange={handleChange}
                placeholder="35000"
                required
                min="0"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* Savings */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Current Savings
              </label>

              <input
                type="number"
                name="savings"
                value={formData.savings}
                onChange={handleChange}
                placeholder="500000"
                required
                min="0"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* Investments */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Current Investments
              </label>

              <input
                type="number"
                name="investments"
                value={formData.investments}
                onChange={handleChange}
                placeholder="100000"
                min="0"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* Liabilities */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Loans / Liabilities
              </label>

              <input
                type="number"
                name="liabilities"
                value={formData.liabilities}
                onChange={handleChange}
                placeholder="50000"
                min="0"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

          </div>

          {/* Continue */}
          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold transition hover:bg-blue-500"
          >
            Continue to Risk Assessment →
          </button>

        </form>

      </main>
    </div>
  );
}

export default Profile;