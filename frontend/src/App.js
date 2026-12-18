import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/SideBar';
import Dashboard from './tabs/Dashboard';
import Analytic from './tabs/Analytic';
import Report from './tabs/Report';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sidebar />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="analytics" element={<Analytic />} />
          <Route path="reports" element={<Report />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;