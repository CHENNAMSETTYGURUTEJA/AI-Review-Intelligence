import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReviewChecker from './pages/ReviewChecker';
import ProductAnalyzer from './pages/ProductAnalyzer';
import Dashboard from './pages/Dashboard';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-slate-100 flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/checker" element={<ReviewChecker />} />
            <Route path="/analyzer" element={<ProductAnalyzer />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="border-t border-slate-800 py-6 text-center text-slate-400">
          <p>© {new Date().getFullYear()} AI Review Intelligence Dashboard. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
