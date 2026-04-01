"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const options_challenge = (
    <>
      <option value="tantrums">tantrums</option>
              <option value="sleep issues">sleep issues</option>
              <option value="screen time">screen time</option>
              <option value="sibling conflict">sibling conflict</option>
              <option value="homework resistance">homework resistance</option>
              <option value="defiance">defiance</option>
              <option value="anxiety/fear">anxiety/fear</option>
              <option value="sharing/turning-taking">sharing/turning-taking</option>
              <option value="potty training">potty training</option>
              <option value="picky eating">picky eating</option>
              <option value="other">other</option>
    </>
  );
const options_style = (
    <>
      <option value="authoritative">authoritative</option>
              <option value="attachment-based">attachment-based</option>
              <option value="positive discipline">positive discipline</option>
              <option value="gentle parenting">gentle parenting</option>
              <option value="not sure / flexible">not sure / flexible</option>
    </>
  );
const options_parentState = (
    <>
      <option value="calm and centered">calm and centered</option>
              <option value="somewhat stressed">somewhat stressed</option>
              <option value="very stressed">very stressed</option>
              <option value="at breaking point">at breaking point</option>
    </>
  );
export default function Page() {
  const [form, setForm] = useState({
          ["childAge"]: "",
          ["challenge"]: "",
          ["style"]: "",
          ["familyStructure"]: "",
          ["neurodivergence"]: "",
          ["parentState"]: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            "childAge": form["childAge"],
            "challenge": form["challenge"],
            "style": form["style"],
            "familyStructure": form["familyStructure"],
            "neurodivergence": form["neurodivergence"],
            "parentState": form["parentState"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: "hsl(var(--tw-slate-900))", border: "1px solid hsl(var(--tw-slate-500))" }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ color: "hsl(var(--tw-slate-400))" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">
            <span className="text-slate-400">AI</span> Parenting Coach & Child Development Guide
          </h1>
          <p className="text-gray-400 text-base">Age-appropriate parenting strategies, behavior management, and development guides.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
<div><label className="block text-sm font-medium text-gray-300 mb-2">Child Age(s)</label><input type="text" value={form["childAge"]} onChange={(e)=>setForm({...form,"childAge":e.target.value})} placeholder="Enter child age(s)..." className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Parenting Challenge</label><select value={form["challenge"]} onChange={(e)=>setForm({...form,"challenge":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_challenge}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Parenting Style Preference</label><select value={form["style"]} onChange={(e)=>setForm({...form,"style":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_style}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Family Structure</label><input type="text" value={form["familyStructure"]} onChange={(e)=>setForm({...form,"familyStructure":e.target.value})} placeholder="Enter family structure..." className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Neurodivergence Considerations</label><textarea value={form["neurodivergence"]} onChange={(e)=>setForm({...form,"neurodivergence":e.target.value})} placeholder="Enter neurodivergence considerations..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Parent Emotional State</label><select value={form["parentState"]} onChange={(e)=>setForm({...form,"parentState":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_parentState}</select></div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ backgroundColor: loading ? "hsl(0,0%,12%)" : "hsl(var(--tw-slate-500))" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Generate My Plan
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-700 text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: "hsl(0,0%,15%)", backgroundColor: "rgba(20,20,20,0.5)" }}>
            <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: "hsl(var(--tw-slate-500)/30)" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(var(--tw-slate-500))" }} />
              <span className="text-sm font-medium" style={{ color: "hsl(var(--tw-slate-400))" }}>
                Your Generated Plan
              </span>
            </div>
            <div className="p-6 prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-gray-200">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
