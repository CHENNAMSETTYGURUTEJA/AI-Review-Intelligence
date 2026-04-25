import { useState } from 'react';
import { analyzeCSV, analyzeURL } from '../services/api';
import { Upload, Link as LinkIcon, BarChart3, Loader2, ThumbsUp, ThumbsDown, ShieldCheck, ShieldAlert } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

function ProductAnalyzer() {
  const [activeTab, setActiveTab] = useState('url');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleUrlSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a product URL');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await analyzeURL(url);
      setResult(data);
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Model failed to load. Please check backend.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a CSV file');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await analyzeCSV(file);
      setResult(data);
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Model failed to load. Please check backend.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#10b981', '#f43f5e']; // emerald, rose

  const getPieData = () => {
    if (!result) return [];
    return [
      { name: 'Genuine', value: result.genuine_count },
      { name: 'Fake', value: result.fake_count }
    ];
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in-up">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Product <span className="gradient-text">Analyzer</span></h1>
        <p className="text-slate-400">Analyze bulk reviews to get overall sentiment and trust score.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="glass-card p-6 sticky top-24">
            <div className="flex border-b border-slate-700 mb-6">
              <button
                className={`flex-1 pb-3 text-sm font-medium transition-all duration-300 border-b-2 ${activeTab === 'url' ? 'border-purple-500 text-purple-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                onClick={() => setActiveTab('url')}
              >
                Product URL
              </button>
              <button
                className={`flex-1 pb-3 text-sm font-medium transition-all duration-300 border-b-2 ${activeTab === 'csv' ? 'border-purple-500 text-purple-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                onClick={() => setActiveTab('csv')}
              >
                Upload CSV
              </button>
            </div>

            {activeTab === 'url' ? (
              <form onSubmit={handleUrlSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    E-commerce Product URL
                  </label>
                  <input
                    type="url"
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-300 text-sm"
                    placeholder="Paste Amazon / Flipkart / Myntra product URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <button 
                  type="submit" 
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  disabled={loading}
                >
                  {loading ? <><Loader2 className="h-5 w-5 animate-spin" /> Analyzing...</> : <><BarChart3 className="h-5 w-5" /> Analyze URL</>}
                </button>
              </form>
            ) : (
              <form onSubmit={handleFileSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Upload Reviews Dataset (.csv)
                  </label>
                  <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center bg-slate-900/50 hover:bg-slate-900/80 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                    <input
                      type="file"
                      accept=".csv"
                      className="hidden"
                      id="csv-upload"
                      onChange={(e) => setFile(e.target.files[0])}
                    />
                    <label htmlFor="csv-upload" className="cursor-pointer flex flex-col items-center">
                      <Upload className="h-10 w-10 text-slate-400 mb-2 group-hover:text-purple-400 transition-colors" />
                      <span className="text-sm text-slate-300 font-medium">
                        {file ? file.name : 'Click to select a file'}
                      </span>
                      <span className="text-xs text-slate-500 mt-1">Maximum 500 reviews recommended</span>
                    </label>
                  </div>
                </div>
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <button 
                  type="submit" 
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  disabled={loading || !file}
                >
                  {loading ? <><Loader2 className="h-5 w-5 animate-spin" /> Analyzing...</> : <><BarChart3 className="h-5 w-5" /> Analyze CSV</>}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          {result ? (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform duration-300">
                  <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-semibold">Total Reviews</p>
                  <p className="text-4xl font-black text-white">{result.total_reviews}</p>
                </div>
                <div className="glass-card p-6 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform duration-300">
                  <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-semibold">Trust Score</p>
                  <div className="flex items-center gap-2">
                    {result.overall_trust_score >= 70 ? (
                      <ShieldCheck className="h-7 w-7 text-emerald-400" />
                    ) : (
                      <ShieldAlert className="h-7 w-7 text-rose-400" />
                    )}
                    <p className={`text-4xl font-black ${result.overall_trust_score >= 70 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {result.overall_trust_score}%
                    </p>
                  </div>
                </div>
                <div className="glass-card p-6 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform duration-300">
                  <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-semibold">Sentiment</p>
                  <div className="flex w-full mt-2 h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: `${(result.positive_count / result.total_reviews) * 100}%` }}></div>
                    <div className="bg-slate-600" style={{ width: `${((result.total_reviews - result.positive_count - result.negative_count) / result.total_reviews) * 100}%` }}></div>
                    <div className="bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" style={{ width: `${(result.negative_count / result.total_reviews) * 100}%` }}></div>
                  </div>
                  <div className="flex justify-between w-full mt-2 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                    <span className="text-emerald-500">Pos</span><span>Neu</span><span className="text-rose-500">Neg</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6 flex flex-col">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-400" />
                    Authenticity Ratio
                  </h3>
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getPieData()}
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={95}
                          paddingAngle={8}
                          dataKey="value"
                          stroke="none"
                        >
                          {getPieData().map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={COLORS[index % COLORS.length]}
                              className="filter drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                            />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)' }}
                          itemStyle={{ color: '#f1f5f9', fontWeight: 'bold' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {/* Pros Section */}
                  <div className="bg-slate-900 p-5 rounded-xl border border-emerald-500 max-h-64 overflow-y-auto pr-2 custom-scrollbar shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                    <h3 className="text-emerald-400 font-bold mb-4 text-xl">✔ Pros</h3>
                    <ul className="space-y-3 text-sm leading-relaxed text-slate-200">
                      {result.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-500 font-bold">✔</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Cons Section */}
                  <div className="bg-slate-900 p-5 rounded-xl border border-rose-500 max-h-64 overflow-y-auto pr-2 custom-scrollbar shadow-[0_0_20px_rgba(244,63,94,0.1)]">
                    <h3 className="text-rose-400 font-bold mb-4 text-xl">✖ Cons</h3>
                    <ul className="space-y-3 text-sm leading-relaxed text-slate-200">
                      {result.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-rose-500 font-bold">✖</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-full min-h-[500px] border-dashed border-2 border-slate-800">
              <div className="relative mb-6">
                <div className="absolute -inset-4 bg-purple-500/20 blur-2xl rounded-full animate-pulse"></div>
                <BarChart3 className="relative h-24 w-24 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-300 mb-3">Awaiting Analysis</h3>
              <p className="text-slate-500 max-w-sm text-lg">
                Enter a product URL or upload a CSV file to generate deep AI intelligence.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductAnalyzer;

