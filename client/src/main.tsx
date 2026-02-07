import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './common/Layout.js';
import ProtectedRouter from './common/ProtectedRouter.js';

import {
  Main,
  Profile,
  Cart,
  Favorite,
  DetailSock,
  CustomSocks,
  Register,
  Login,
  Error,
  Page404,
} from './pages/index.js';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Main />,
      },
      {
        path: '/create',
        element: <CustomSocks />,
      },
      {
        path: '/create/:id',
        element: <DetailSock />,
      },
      {
        path: '/register',
        element: <Register />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/profile',
        element: (
          <ProtectedRouter>
            <Profile />
          </ProtectedRouter>
        ),
      },
      {
        path: '/favorites',
        element: (
          <ProtectedRouter>
            <Favorite />
          </ProtectedRouter>
        ),
      },
      {
        path: '/cart',
        element: (
          <ProtectedRouter>
            <Cart />
          </ProtectedRouter>
        ),
      },
      {
        path: '*',
        element: <Page404 />,
      },
    ],
  },
]);

const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);
  root.render(<RouterProvider router={router} />);
} else {
  console.error('Root не найден');
}
