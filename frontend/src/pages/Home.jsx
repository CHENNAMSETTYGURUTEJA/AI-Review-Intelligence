import { Link } from 'react-router-dom';
import { ShieldCheck, Search, BarChart3, ArrowRight } from 'lucide-react';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-24">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mb-16 animate-fade-in-up">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
          <ShieldCheck className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
          Detect Fake Reviews with <span className="gradient-text">AI Precision</span>
        </h1>
        <p className="text-xl text-slate-400 mb-10 leading-relaxed">
          Our advanced NLP machine learning models analyze text patterns, sentiment, and metadata to protect you from deceptive reviews and ensure authentic shopping experiences.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/checker" className="primary-btn flex items-center gap-2 w-full sm:w-auto justify-center">
            <Search className="h-5 w-5" />
            Check a Review
          </Link>
          <Link to="/analyzer" className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-6 rounded-lg transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center">
            <BarChart3 className="h-5 w-5" />
            Analyze Product
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="glass-card p-8 hover:border-primary/50 transition-colors">
          <div className="bg-primary/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <Search className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Instant Fake Detection</h3>
          <p className="text-slate-400">
            Paste any review and our logistic regression model will instantly calculate a trust score based on linguistic patterns and spam indicators.
          </p>
        </div>
        
        <div className="glass-card p-8 hover:border-secondary/50 transition-colors">
          <div className="bg-secondary/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <BarChart3 className="h-6 w-6 text-secondary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Bulk Product Analysis</h3>
          <p className="text-slate-400">
            Upload a CSV of reviews to get a comprehensive breakdown of product sentiment, fake vs genuine ratio, and auto-generated pros/cons.
          </p>
        </div>

        <div className="glass-card p-8 hover:border-indigo-500/50 transition-colors">
          <div className="bg-indigo-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <ShieldCheck className="h-6 w-6 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Trust Analytics</h3>
          <p className="text-slate-400">
            Monitor historical data and visualize the overall reliability of reviews across different platforms through an intuitive dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
