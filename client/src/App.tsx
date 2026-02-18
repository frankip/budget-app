import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="accounts" element={<div className="p-6 text-xl">Accounts Management (Coming Soon)</div>} />
          <Route path="reports" element={<div className="p-6 text-xl">Financial Reports (Coming Soon)</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
