import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  return <main className="min-h-screen bg-canvas text-ink"><div className="mx-auto max-w-6xl px-5 py-8 sm:px-8"><h1 className="font-display text-3xl font-extrabold tracking-tight">Daymark</h1><p className="mt-2 text-muted">Make room for what matters.</p></div></main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
