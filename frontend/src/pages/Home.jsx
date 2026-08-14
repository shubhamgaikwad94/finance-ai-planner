import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="text-2xl font-bold"
          >
            Finance<span className="text-blue-500">AI</span>
          </button>

          {/* Navbar Buttons */}
          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate("/login")}
              className="rounded-lg px-4 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/signup")}
              className="rounded-lg bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-500"
            >
              Sign Up
            </button>

          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6">

        <div className="w-full max-w-6xl text-center">

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            <span>✨</span>
            AI-Powered Financial Planning
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Build a financial plan
            <span className="block text-blue-500">
              designed for you.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            Understand your financial position, risk preference and
            financial goals. Explore personalized planning options
            powered by data and Generative AI.
          </p>

          {/* Main CTA */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <button
              onClick={() => navigate("/login")}
              className="rounded-xl bg-blue-600 px-9 py-4 text-lg font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              Start Planning →
            </button>

            <button
              onClick={() => navigate("/signup")}
              className="rounded-xl border border-slate-700 bg-slate-900 px-9 py-4 text-lg font-semibold transition hover:border-blue-500 hover:bg-blue-500/10"
            >
              Create Account
            </button>

          </div>

          {/* Features */}
          <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Personalized */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition hover:-translate-y-1 hover:border-slate-700">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                👤
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                Personalized
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Built around your income, savings, expenses,
                risk preference and financial goals.
              </p>

            </div>

            {/* Goal Based */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition hover:-translate-y-1 hover:border-slate-700">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                🎯
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                Goal Based
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Create financial plans based on your goals,
                target amount and investment horizon.
              </p>

            </div>

            {/* Data Driven */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition hover:-translate-y-1 hover:border-slate-700">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                📊
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                Data Driven
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Analyze historical financial trends to support
                the planning and recommendation process.
              </p>

            </div>

            {/* GenAI */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition hover:-translate-y-1 hover:border-slate-700">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                🤖
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                GenAI Powered
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Generate personalized explanations and compare
                different financial planning options.
              </p>

            </div>

          </div>

          {/* Bottom Information */}
          <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-500">

            <span>✓ Risk-aware</span>
            <span>✓ Goal-oriented</span>
            <span>✓ Data-driven</span>
            <span>✓ AI-assisted</span>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-600">
        FinanceAI • AI-powered financial planning prototype
      </footer>

    </div>
  );
}

export default Home;