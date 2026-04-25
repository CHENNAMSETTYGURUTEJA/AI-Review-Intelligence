import { Network, Database, Server, Layout, ShieldCheck } from 'lucide-react';

function About() {
  return (
    <div className="max-w-4xl mx-auto py-8 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About the <span className="gradient-text">Project</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          The AI Review Intelligence Dashboard is an end-to-end Machine Learning web application designed to detect deceptive product reviews using Natural Language Processing.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Network className="h-6 w-6 text-primary" />
            Machine Learning Pipeline
          </h2>
          <div className="glass-card p-6">
            <p className="text-slate-300 mb-6 leading-relaxed">
              Our core detection engine uses a robust NLP (Natural Language Processing) pipeline. It analyzes textual patterns, word frequencies, and semantic structures to differentiate between authentic user experiences and fabricated promotional content.
            </p>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-700 -z-10 -translate-y-1/2"></div>
              
              <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl w-full md:w-1/4 text-center z-10">
                <div className="bg-primary/20 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-primary font-bold">1</div>
                <h4 className="font-bold text-sm">Text Cleaning</h4>
                <p className="text-xs text-slate-400 mt-1">Lowercasing, special char removal</p>
              </div>
              
              <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl w-full md:w-1/4 text-center z-10">
                <div className="bg-primary/20 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-primary font-bold">2</div>
                <h4 className="font-bold text-sm">Vectorization</h4>
                <p className="text-xs text-slate-400 mt-1">TF-IDF feature extraction</p>
              </div>
              
              <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl w-full md:w-1/4 text-center z-10">
                <div className="bg-primary/20 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-primary font-bold">3</div>
                <h4 className="font-bold text-sm">Classification</h4>
                <p className="text-xs text-slate-400 mt-1">Logistic Regression Model</p>
              </div>
              
              <div className="bg-slate-800 border border-primary/50 p-4 rounded-xl w-full md:w-1/4 text-center z-10 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                <div className="bg-primary w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold">4</div>
                <h4 className="font-bold text-sm text-primary">Prediction</h4>
                <p className="text-xs text-slate-400 mt-1">Fake/Genuine & Trust Score</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Server className="h-6 w-6 text-emerald-500" />
            System Architecture
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6 border-t-4 border-t-blue-500">
              <Layout className="h-8 w-8 text-blue-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">Frontend</h3>
              <ul className="text-sm text-slate-400 space-y-1 list-disc list-inside">
                <li>React.js (Vite)</li>
                <li>Tailwind CSS</li>
                <li>Recharts</li>
                <li>Responsive Design</li>
              </ul>
            </div>
            
            <div className="glass-card p-6 border-t-4 border-t-green-500">
              <Server className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">Backend</h3>
              <ul className="text-sm text-slate-400 space-y-1 list-disc list-inside">
                <li>FastAPI (Python)</li>
                <li>RESTful endpoints</li>
                <li>CORS handling</li>
                <li>CSV Processing</li>
              </ul>
            </div>
            
            <div className="glass-card p-6 border-t-4 border-t-purple-500">
              <Database className="h-8 w-8 text-purple-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">Data & ML</h3>
              <ul className="text-sm text-slate-400 space-y-1 list-disc list-inside">
                <li>scikit-learn</li>
                <li>SQLite Database</li>
                <li>SQLAlchemy ORM</li>
                <li>Pandas & Numpy</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-secondary" />
            Real-World Application
          </h2>
          <div className="glass-card p-6">
            <p className="text-slate-300 leading-relaxed">
              E-commerce platforms lose billions annually to deceptive marketing and fake reviews. This system demonstrates a scalable approach to content moderation. By implementing this tool, businesses can:
            </p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-secondary/20 p-1 rounded">
                  <ShieldCheck className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <strong className="text-slate-200">Protect Consumers:</strong> Ensure buyers make decisions based on authentic feedback.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-secondary/20 p-1 rounded">
                  <ShieldCheck className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <strong className="text-slate-200">Automate Moderation:</strong> Reduce manual workload by automatically flagging suspicious content.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-secondary/20 p-1 rounded">
                  <ShieldCheck className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <strong className="text-slate-200">Analyze Competitors:</strong> Process competitor product pages to understand genuine market sentiment.
                </div>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
