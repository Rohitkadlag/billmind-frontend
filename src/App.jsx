import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import BillsPage from './pages/BillsPage';
import UploadPage from './pages/UploadPage';
import ChatPage from './pages/ChatPage';
import { ToastContainer } from './hooks/useToast.jsx';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<div className="animate-in"><DashboardPage /></div>} />
            <Route path="bills" element={<div className="animate-in"><BillsPage /></div>} />
            <Route path="upload" element={<div className="animate-in"><UploadPage /></div>} />
            <Route path="chat" element={<div className="animate-in"><ChatPage /></div>} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
