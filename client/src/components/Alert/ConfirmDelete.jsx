import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';

export default function ConfirmDelete({ open, onConfirm, onCancel, name }) {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>Удаление</DialogTitle>
      <DialogContent>Вы уверены, что хотите удалить «{name}»?</DialogContent>
      <DialogActions>
        <Button onClick={onCancel} autoFocus>
          Отмена
        </Button>
        <Button color="error" onClick={onConfirm}>
          Удалить
        </Button>
      </DialogActions>
    </Dialog>
  );
}
