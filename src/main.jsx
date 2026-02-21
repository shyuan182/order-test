import React from 'react';
import ReactDOM from 'react-dom/client';
import { MenuProvider } from './context/MenuContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MenuProvider>
      <App />
    </MenuProvider>
  </React.StrictMode>
);
