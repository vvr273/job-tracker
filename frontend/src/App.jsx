import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import AddApplication from './pages/AddApplication';
import KanbanBoard from './pages/KanbanBoard';
import ResumeManager from './pages/ResumeManager';
import AIMatcher from './pages/AIMatcher';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes inside Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/add-application" element={<AddApplication />} />
            <Route path="/edit-application/:id" element={<AddApplication />} />
            <Route path="/kanban" element={<KanbanBoard />} />
            <Route path="/resumes" element={<ResumeManager />} />
            <Route path="/ai-matcher" element={<AIMatcher />} />
          </Route>
        </Routes>
      </AuthProvider>
      <ToastContainer 
        position="bottom-right"
        theme="dark"
        toastClassName="bg-surface-dark text-slate-200 border border-border-dark shadow-xl"
      />
    </Router>
  );
}

export default App;
