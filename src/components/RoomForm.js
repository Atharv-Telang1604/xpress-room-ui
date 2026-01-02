import { Dialog, DialogTitle, DialogContent, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";

export default function RoomForm({ open, onClose, onSave, room }) {
  const [form, setForm] = useState({
    RoomAlise: "",
    RoomName: "",
    RoomTypeId: "",
    RFloorId: "",
    DisplayIndex: "",
    Discription: "",
  });

  useEffect(() => {
    if (room) setForm(room);
  }, [room]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    onSave(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{room ? "Edit Room" : "Add Room"}</DialogTitle>
      <DialogContent>
        {Object.keys(form).map((key) => (
          <TextField
            key={key}
            margin="dense"
            fullWidth
            name={key}
            label={key}
            value={form[key]}
            onChange={handleChange}
          />
        ))}
        <Button variant="contained" onClick={submit} sx={{ mt: 2 }}>
          Save
        </Button>
      </DialogContent>
    </Dialog>
  );
}
