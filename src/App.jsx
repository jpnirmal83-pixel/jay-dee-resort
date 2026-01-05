import React from 'react';
import { ResortProvider } from './context/ResortContext';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <ResortProvider>
      <div className="min-h-screen text-white">
        <Dashboard />
      </div>
    </ResortProvider>
  );
}

export default App;
