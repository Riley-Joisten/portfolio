import React from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const LOCAL_API_ORIGIN = 'http://localhost:5000';
const getApiOrigin = () => {
  const configuredOrigin = process.env.REACT_APP_API_ORIGIN?.trim();

  if (configuredOrigin) {
    return configuredOrigin;
  }

  if (typeof window === 'undefined') {
    return LOCAL_API_ORIGIN;
  }

  const { protocol, hostname, port } = window.location;
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1';

  if (isLocalHost) {
    return LOCAL_API_ORIGIN;
  }

  // Direct access to the frontend container uses port 3003, while the API is
  // published separately on port 5000.
  if (port === '3003') {
    return `${protocol}//${hostname}:5000`;
  }

  // When routed through Caddy, API paths stay on the same host and are proxied
  // to the backend for us.
  return window.location.origin;
};

const apiOrigin = getApiOrigin();
const API_PATH_PREFIXES = [
  '/loginPage',
  '/registerUser',
  '/inventory',
  '/receivefish',
  '/supplieraddress',
  '/handleorder',
  '/menuitems',
  '/users',
  '/cards',
  '/profile',
  '/analytics',
];

const isApiRequest = (url = '') =>
  API_PATH_PREFIXES.some((prefix) => url.includes(prefix));

const isHtmlDocument = (data, headers = {}) => {
  const contentType = headers['content-type'] || headers['Content-Type'] || '';

  if (contentType.includes('text/html')) {
    return true;
  }

  return typeof data === 'string' && data.trimStart().toLowerCase().startsWith('<!doctype html');
};

axios.interceptors.request.use((config) => {
  if (typeof config.url === 'string' && config.url.startsWith(LOCAL_API_ORIGIN)) {
    config.url = config.url.replace(LOCAL_API_ORIGIN, apiOrigin);
  }

  return config;
});

axios.interceptors.response.use(
  (response) => {
    if (isApiRequest(response.config?.url) && isHtmlDocument(response.data, response.headers)) {
      return Promise.reject(
        new Error(
          'The frontend received HTML instead of JSON from the API. This usually means the public host is pointing at the frontend without proxying API routes to the backend.'
        )
      );
    }

    return response;
  },
  (error) => Promise.reject(error)
);

if (
  typeof window !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1' &&
  apiOrigin === LOCAL_API_ORIGIN
) {
  console.warn(
    'REACT_APP_API_ORIGIN is not set. API requests are still pointing to http://localhost:5000.'
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
