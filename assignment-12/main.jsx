import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Assignment12App from './Assignment12App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Assignment12App basePath="" />
    </BrowserRouter>
  </React.StrictMode>
);
