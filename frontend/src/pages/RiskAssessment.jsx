import { useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  {
    id: "investmentExperience",
    title: "How would you describe your investment experience?",
    description: "This helps us understand your familiarity with financial products.",
    options: [
      {
        label: "Beginner",
        value: "Beginner",
      },
      {
        label: "Some Experience",
        value: "Intermediate",
      },
      {
        label: "Experienced Investor",
        value: "Experienced",
      },
    ],
  },

  {
    id: "investmentHorizon",
    title: "How long do you plan to keep your money invested?",
    description: "Longer investment horizons may allow more flexibility.",
    options: [
      {
        label: "Less than 2 years",
        value: "Short",
      },
      {
        label: "2 – 5 years",
        value: "Medium",
      },
      {
        label: "More than 5 years",
        value: "Long",
      },
    ],
  },

  {
    id: "lossReaction",
    title: "If your investment temporarily falls by 15%, what would you do?",
    description: "There is no right or wrong answer. Choose what you would actually do.",
    options: [
      {
        label: "Sell my investment",
        value: "Sell",
      },
      {
        label: "Wait for the investment to recover",
        value: "Hold",
      },
      {
        label: "Continue investing or invest more",
        value: "InvestMore",
      },
    ],
  },

  {
    id: "incomeStability",
    title: "How stable is your current income?",
    description: "Consider your job/business stability and expected future income.",
    options: [
      {
        label: "Income can vary significantly",
        value: "Low",
      },
      {
        label: "Generally stable",
        value: "Medium",
      },
      {
        label: "Very stable",
        value: "High",
      },
    ],
  },

  {
    id: "liquidityNeed",
    title: "How soon might you need access to your invested money?",
    description: "Liquidity means how easily you may need to access your money.",
    options: [
      {
        label: "I may need it soon",
        value: "High",
      },
      {
        label: "I may need some of it",
        value: "Medium",
      },
      {
        label: "I can leave it invested",
        value: "Low",
      },
    ],
  },

  {
    id: "marketComfort",
    title: "How comfortable are you with market fluctuations?",
    description: "Markets can move up and down over time.",
    options: [
      {
        label: "I prefer stability",
        value: "Low",
      },
      {
        label: "I can accept moderate fluctuations",
        value: "Medium",
      },
      {
        label: "I am comfortable with significant fluctuations",
        value: "High",
      },
    ],
  },

  {
    id: "investmentObjective",
    title: "What is your primary investment objective?",
    description: "Choose the objective that matters most to you.",
    options: [
      {
        label: "Protect my savings",
        value: "CapitalProtection",
      },
      {
        label: "Balance growth and stability",
        value: "BalancedGrowth",
      },
      {
        label: "Maximize long-term growth",
        value: "Growth",
      },
    ],
  },
];

function RiskAssessment() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState({});

  const question = questions[currentQuestion];

  const selectedValue = answers[question.id];

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value) => {
    setAnswers({
      ...answers,
      [question.id]: value,
    });
  };

  const handleNext = () => {
    if (!selectedValue) {
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      localStorage.setItem(
        "riskQuestionnaire",
        JSON.stringify(answers)
      );

      navigate("/goals");
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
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

          <span className="text-sm text-slate-400">
            Risk & Financial Profile
          </span>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-3xl px-6 py-10">

        {/* Progress */}
        <div className="mb-10">

          <div className="flex items-center justify-between text-sm text-slate-400">

            <span>
              Step 2 of 5
            </span>

            <span>
              {currentQuestion + 1} / {questions.length}
            </span>

          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">

            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        {/* Question Card */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 md:p-10">

          <div className="mb-8">

            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400">
              Question {currentQuestion + 1}
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">
              {question.title}
            </h1>

            <p className="mt-4 leading-7 text-slate-400">
              {question.description}
            </p>

          </div>

          {/* Options */}
          <div className="space-y-4">

            {question.options.map((option) => {

              const isSelected =
                selectedValue === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    handleAnswer(option.value)
                  }
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-slate-700 bg-slate-950 hover:border-blue-500 hover:bg-blue-500/5"
                  }`}
                >

                  <div className="flex items-center gap-4">

                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-blue-500 bg-blue-500"
                          : "border-slate-600"
                      }`}
                    >

                      {isSelected && (
                        <div className="h-2 w-2 rounded-full bg-white" />
                      )}

                    </div>

                    <span className="text-slate-200">
                      {option.label}
                    </span>

                  </div>

                </button>
              );
            })}

          </div>

          {/* Navigation */}
          <div className="mt-8 flex gap-4">

            <button
              type="button"
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className={`rounded-xl border px-6 py-4 font-semibold ${
                currentQuestion === 0
                  ? "cursor-not-allowed border-slate-800 text-slate-700"
                  : "border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              ← Back
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!selectedValue}
              className={`flex-1 rounded-xl py-4 font-semibold transition ${
                selectedValue
                  ? "bg-blue-600 hover:bg-blue-500"
                  : "cursor-not-allowed bg-slate-800 text-slate-500"
              }`}
            >
              {currentQuestion === questions.length - 1
                ? "Continue to Goals →"
                : "Next Question →"}
            </button>

          </div>

        </div>

        {/* Explanation */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-5">

          <div className="flex gap-3">

            <span className="text-xl">
              💡
            </span>

            <p className="text-sm leading-6 text-slate-400">
              Your answers will later be combined with your
              financial profile and historical financial data
              by our ML system to determine suitable financial
              planning options.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default RiskAssessment;