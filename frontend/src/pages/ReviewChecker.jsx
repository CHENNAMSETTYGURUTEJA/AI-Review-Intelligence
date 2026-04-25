import { useState } from 'react';
import { predictReview } from '../services/api';
import { ShieldAlert, ShieldCheck, Search, Loader2 } from 'lucide-react';

function ReviewChecker() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please enter a review to check.');
      return;
    }
    
    setError('');
    setLoading(true);
    setResult(null);
    
    try {
      const data = await predictReview(text);
      setResult(data);
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Model failed to load. Please check backend.';
      setError(errorMsg);
      console.error(err);
    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4 tracking-tight">Review <span className="gradient-text">Checker</span></h1>
        <p className="text-slate-400 text-lg">Harness AI to distinguish between genuine experiences and synthetic spam.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="glass-card p-8 border-t-4 border-t-purple-500 shadow-xl shadow-purple-500/10">
          <form onSubmit={handleCheck} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">
                Review Text Content
              </label>
              <textarea
                className="w-full px-4 py-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all duration-300 min-h-[250px] resize-none text-slate-200 leading-relaxed"
                placeholder="Paste the review here... (e.g. This app changed my life, but the UI is a bit clunky.)"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            
            {error && <p className="text-red-400 text-sm font-medium flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" /> {error}
            </p>}
            
            <button 
              type="submit" 
              className="w-full mt-3 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 transition text-white font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-purple-500/30 disabled:opacity-50"
              disabled={loading || !text.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  Analyzing Pattern...
                </>
              ) : (
                <>
                  <Search className="h-6 w-6" />
                  Verify Authenticity
                </>
              )}
            </button>
          </form>
        </div>

        <div className="glass-card p-8 flex flex-col justify-center min-h-[450px] transition-all duration-500 relative overflow-hidden group">
          {result ? (
            <div className="text-center animate-fade-in relative z-10">
              <div className="mb-8 flex justify-center">
                {result.prediction === 'Genuine' ? (
                  <div className="bg-emerald-500/20 p-6 rounded-full shadow-[0_0_50px_rgba(16,185,129,0.4)] animate-pulse-slow">
                    <ShieldCheck className="h-20 w-20 text-emerald-400" />
                  </div>
                ) : (
                  <div className="bg-rose-500/20 p-6 rounded-full shadow-[0_0_50px_rgba(244,63,94,0.4)] animate-pulse-slow">
                    <ShieldAlert className="h-20 w-20 text-rose-400" />
                  </div>
                )}
              </div>
              
              <h2 className="text-4xl font-black mb-4">
                {result.prediction === 'Genuine' ? (
                  <span className="text-emerald-400">Verified Genuine</span>
                ) : (
                  <span className="text-rose-400">Detection: Fake</span>
                )}
              </h2>
              
              <div className="mb-8 max-w-sm mx-auto">
                <div className="flex justify-between items-end mb-2">
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Confidence Score</p>
                  <span className="font-black text-2xl text-white">{result.trust_score}%</span>
                </div>
                <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden p-1 border border-slate-700">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${result.prediction === 'Genuine' ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)]'}`}
                    style={{ width: `${result.trust_score}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="bg-slate-900/80 p-6 rounded-2xl text-left border border-slate-700/50 backdrop-blur-sm">
                <p className="text-xs font-black text-purple-400 mb-2 uppercase tracking-widest">Neural Analysis Explanation</p>
                <p className="text-slate-300 text-lg leading-relaxed font-medium italic">"{result.explanation}"</p>
              </div>
            </div>
          ) : (
            <div className="text-center text-slate-500 py-12">
              <div className="mb-6 opacity-10">
                <ShieldCheck className="h-32 w-32 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-slate-600 mb-2">Neural Engine Ready</h3>
              <p className="text-slate-500 max-w-xs mx-auto">Submit review text to activate the authenticity analysis sequence.</p>
            </div>
          )}
          
          {/* Decorative background element */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-colors"></div>
        </div>
      </div>
    </div>
  );
}

export default ReviewChecker;
