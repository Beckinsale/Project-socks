import { Typography } from '@mui/material';
import ProductForm from '../../components/Product/ProductForm';
import { useNavigate } from 'react-router-dom';
import { Navigate, useOutletContext } from 'react-router';

export default function ProductCreate() {
  const navigate = useNavigate();
  const { user } = useOutletContext();

  if (user.role !== 'seller') {
    return <Navigate to={'/404'} replace />;
  }

  return (
    <>
      <Typography
        variant="h2"
        component="h1"
        sx={{ mt: 10, textAlign: 'center' }}
      >
        Cоздать товар
      </Typography>
      <ProductForm onSuccess={() => navigate('/profile')} />
    </>
  );
}
