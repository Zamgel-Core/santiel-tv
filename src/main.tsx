import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './MarketingApp.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
