import { useState } from "react";

export default function EMICalculator() {
  const [principal, setPrincipal] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    // Validation
    if (!principal || !interestRate || !tenure) {
      setError("Please fill in all fields");
      return;
    }

    const p = parseFloat(principal);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseInt(tenure);

    if (p <= 0 || interestRate < 0 || n <= 0) {
      setError("Please enter valid positive numbers");
      return;
    }

    let emi;
    if (r === 0) {
      emi = p / n;
    } else {
      emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    const totalAmount = emi * n;
    const totalInterest = totalAmount - p;

    setResult({
      emi: Math.round(emi * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      principal: p,
      interestRate: parseFloat(interestRate),
      tenure: n,
    });
  };

  const handleReset = () => {
    setPrincipal("");
    setInterestRate("");
    setTenure("");
    setResult(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
          EMI Calculator
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Calculate Your EMI
            </h2>

            <form onSubmit={calculateEMI} className="space-y-6">
              {/* Principal Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  placeholder="Enter loan amount"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  step="1000"
                  min="0"
                />
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Interest Rate (%)
                </label>
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  placeholder="Enter interest rate"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  step="0.1"
                  min="0"
                />
              </div>

              {/* Tenure */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tenure (Months)
                </label>
                <input
                  type="number"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  placeholder="Enter tenure in months"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  step="1"
                  min="1"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Calculate EMI
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              EMI Details
            </h2>

            {result ? (
              <div className="space-y-6">
                {/* EMI Amount */}
                <div className="bg-indigo-50 rounded-lg p-6 border-l-4 border-indigo-600">
                  <p className="text-gray-600 text-sm mb-2">Monthly EMI</p>
                  <p className="text-4xl font-bold text-indigo-600">
                    ₹{result.emi.toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Total Amount */}
                <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                  <p className="text-gray-600 text-sm mb-2">Total Amount to Pay</p>
                  <p className="text-3xl font-bold text-blue-600">
                    ₹{result.totalAmount.toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Total Interest */}
                <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-600">
                  <p className="text-gray-600 text-sm mb-2">Total Interest</p>
                  <p className="text-3xl font-bold text-green-600">
                    ₹{result.totalInterest.toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Summary Table */}
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-800 mb-4">Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Principal Amount:</span>
                      <span className="font-semibold text-gray-800">
                        ₹{result.principal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between border-t pt-3">
                      <span className="text-gray-600">Interest Rate:</span>
                      <span className="font-semibold text-gray-800">
                        {result.interestRate}% p.a.
                      </span>
                    </div>
                    <div className="flex justify-between border-t pt-3">
                      <span className="text-gray-600">Tenure:</span>
                      <span className="font-semibold text-gray-800">
                        {result.tenure} months
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
                <p className="text-gray-500 text-center">
                  Enter your loan details and click "Calculate EMI" to see results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
