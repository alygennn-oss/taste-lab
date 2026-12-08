import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './ui/App';
import './ui/styles.css';
import { loadSerifSC } from './ui/fonts/load';
loadSerifSC();
createRoot(document.getElementById('root')!).render(<App />);
