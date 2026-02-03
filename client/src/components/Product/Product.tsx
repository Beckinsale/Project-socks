import { Link, useLocation, useOutletContext } from 'react-router-dom';
import { Typography, Card, Stack, Button, Box } from '@mui/material';
import { useState } from 'react';
import ConfirmDelete from '../Alert/ConfirmDelete';

const TypographySx = {
  width: '260px',
  maxHeight: '1.5em',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  WebkitLineClamp: 1,
  WebkitBoxOrient: 'vertical',
  lineHeight: '1.5',
  textWrap: 'nowrap',
};

export default function Product({ product, removeProduct }) {
  const { user } = useOutletContext();
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const deleteClickHandler = () => setOpenConfirmDialog(true);
  const cancelHandler = () => setOpenConfirmDialog(false);
  const confirmHandler = (id) => {
    removeProduct(id);
    setOpenConfirmDialog(false);
  };

  return (
    <>
      <Card
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <Stack alignItems="center" sx={{ p: '20px' }}>
          <Box>
            <Link to={`/products/${product.id}`}>
              <Typography
                variant="h4"
                sx={{
                  mt: 2,
                  ...TypographySx,
                  textAlign: 'center',
                }}
              >
                {product.title}
              </Typography>
            </Link>
          </Box>
          <Stack
            direction="row"
            alignItems="start"
            sx={{
              mt: 4,
              '@media (max-width: 1199px)': {
                height: '70px',
              },
            }}
          >
            {user && user.role === 'seller' && !isHomePage && (
              <Button
                onClick={deleteClickHandler}
                variant="outlined"
                color="error"
              >
                Удалить
              </Button>
            )}
            {user && user.role === 'buyer' && !isHomePage && (
              <Button
                onClick={deleteClickHandler}
                variant="outlined"
                color="error"
              >
                Удалить из корзины
              </Button>
            )}
          </Stack>
        </Stack>
      </Card>
      <ConfirmDelete
        open={openConfirmDialog}
        onConfirm={() => confirmHandler(product.id)}
        onCancel={cancelHandler}
        name={product.title}
      />
    </>
  );
}
