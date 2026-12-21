import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex print:block print:min-h-0 print:bg-white">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 print:pl-0">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto print:p-0 print:max-w-none">
          <Outlet />
        </main>

        <footer className="py-4 px-8 border-t border-slate-200 text-center text-xs text-slate-500 bg-white no-print print:hidden">
          © {new Date().getFullYear()} Shree Dashashremali 42 Gnati Suraksha Samiti — Financial CRM System (Director Edition)
        </footer>
      </div>
    </div>
  );
}
