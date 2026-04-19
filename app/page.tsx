"use client";
import { useState } from "react";

export default function Home() {
  const [data, setData] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: `Analyze this employee engagement survey data and generate an HR report:\n\n${data}` }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setOutput(d.text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
            AI Employee Engagement Analyzer
          </h1>
          <p className="text-gray-400 text-lg">Transform survey data into actionable HR insights with AI</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-3">
            <label className="block text-sm font-medium text-gray-300">Paste engagement survey data (CSV or summary)</label>
            <textarea
              value={data}
              onChange={(e) => setData(e.target.value)}
              rows={12}
              placeholder={`Survey data format (CSV with headers recommended):\nemployee_id,department,tenure,engagement_score,manager_score,work_life_balance,sentiment_comment\nE001,Engineering,2 years,4,3,2,"Long hours affecting my health"\nE002,Sales,5 years,5,5,4,"Great team and culture"\n...`}
              className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-4 text-gray-100 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 font-mono text-xs"
            />
            <p className="text-xs text-gray-500">Tip: Include department, tenure, quantitative scores, and free-text comments for best results</p>
          </div>

          <button
            type="submit"
            disabled={loading || !data.trim()}
            className="w-full py-3 px-6 bg-violet-600 hover:bg-violet-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Analyzing surveys...
              </>
            ) : (
              "Generate Engagement Report"
            )}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-200 mb-3">Employee Engagement Report</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}
