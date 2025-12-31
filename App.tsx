
import React from 'react';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-indigo-100 rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <main className="flex-1 flex items-center justify-center p-0 sm:p-4 md:p-8">
        <div className="w-full h-full sm:h-[90vh] md:h-[800px] flex flex-col">
          <ChatInterface />
        </div>
      </main>

      <footer className="hidden sm:block py-4 text-center text-gray-400 text-[10px] md:text-xs">
        &copy; {new Date().getFullYear()} PricePal AI. Powered by Gemini.
      </footer>
    </div>
  );
};

export default App;
