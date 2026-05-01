import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import MarketOverview from './pages/MarketOverview';
import Algorithms from './pages/Algorithms';
import Portfolio from './pages/Portfolio';
import TradingLogs from './pages/TradingLogs';
import RiskTax from './pages/RiskTax';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="market" element={<MarketOverview />} />
          <Route path="algorithms" element={<Algorithms />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="logs" element={<TradingLogs />} />
          <Route path="risk" element={<RiskTax />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
