import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.tsx';
import './index.css';

function resolveRouterBasename(): string | undefined {
  const rawBase = import.meta.env.BASE_URL;
  if (!rawBase || rawBase === './' || rawBase === '.') {
    return undefined;
  }
  const trimmed = rawBase.replace(/\/+$/, '');
  return trimmed || '/';
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={resolveRouterBasename()}>
    <App />
  </BrowserRouter>,
);
