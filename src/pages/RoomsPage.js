import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { getRooms, getDeletedRooms, saveRoom } from "../api/roomApi";
import RoomsTable from "../components/RoomsTable";
import RoomForm from "../components/RoomForm";
import DeletedRooms from "../components/DeletedRooms";

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [deleted, setDeleted] = useState([]);
  const [showDeleted, setShowDeleted] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [editRoom, setEditRoom] = useState(null);

  const loadRooms = async () => {
    const res = await getRooms();
    setRooms(res.data.result.rooms || []);
  };

  const loadDeleted = async () => {
    const res = await getDeletedRooms();
    setDeleted(res.data.result.deleted_rooms || []);
  };

  useEffect(() => {
    loadRooms();
    loadDeleted();
  }, []);

  const addRoom = (data) =>
    saveRoom({ ...data, action_flag: 1, RoomStatus: 1 });

  const deleteRoom = (id) =>
    saveRoom({ RoomID: id, action_flag: 3 }).then(loadRooms);

  const activateRoom = (id) =>
    saveRoom({ RoomID: id, action_flag: 4 }).then(loadRooms);

  return (
    <>
      <Button onClick={() => setOpenForm(true)}>Add New Room</Button>
      <Button onClick={() => setShowDeleted(!showDeleted)}>
        {showDeleted ? "View Active" : "View Deleted"}
      </Button>

      {!showDeleted ? (
        <RoomsTable
          rooms={rooms}
          onEdit={(r) => { setEditRoom(r); setOpenForm(true); }}
          onDelete={deleteRoom}
        />
      ) : (
        <DeletedRooms rooms={deleted} onActivate={activateRoom} />
      )}

      <RoomForm
        open={openForm}
        room={editRoom}
        onClose={() => { setOpenForm(false); setEditRoom(null); }}
        onSave={addRoom}
      />
    </>
  );
}
