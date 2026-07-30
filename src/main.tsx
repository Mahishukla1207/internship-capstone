import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from './context/AppContext';
import { AppDashboard } from './App';
import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';
import './styles/utility.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider>
      <AppDashboard />
    </AppProvider>
  </React.StrictMode>
);
