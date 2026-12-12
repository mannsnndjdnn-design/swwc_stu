import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/fonts.css';
import './styles/base.css';
import './styles/viz.css';
import './styles/home.css';
import './styles/issue.css';
import './styles/series.css';
import './styles/slides.css';
import './styles/explainer.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
