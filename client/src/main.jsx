import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './common/Layout.jsx';
import ProtectedRouter from './common/ProtectedRouter.jsx';
import {
  Main,
  Profile,
  ProductDetail,
  ProductCreate,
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
        path: '/profile',
        element: (
          <ProtectedRouter>
            <Profile />
          </ProtectedRouter>
        ),
      },
      {
        path: '/products/create',
        element: (
          <ProtectedRouter>
            <ProductCreate />
          </ProtectedRouter>
        ),
      },
      {
        path: '/products/:id',
        element: <ProductDetail />,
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
        path: '*',
        element: <Page404 />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
);
