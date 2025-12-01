import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import AuthPage from './components/pages/AuthPage';
import ChatPage from './components/pages/ChatPage';

const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/auth', element: <AuthPage /> },
      { path: '/chat', element: <ChatPage userId={1} /> } // передаём userId для примера
    ]
  }
];

export default function App() {
  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
}
