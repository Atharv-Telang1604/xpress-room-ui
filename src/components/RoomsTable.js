import {
  Table, TableHead, TableRow, TableCell,
  TableBody, Button
} from "@mui/material";

export default function RoomsTable({ rooms, onEdit, onDelete }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          {[
            "RoomID","RoomAlise","RoomName",
            "RoomTypeId","RFloorId",
            "DisplayIndex","Discription","Actions"
          ].map(h => <TableCell key={h}>{h}</TableCell>)}
        </TableRow>
      </TableHead>
      <TableBody>
        {rooms.map(r => (
          <TableRow key={r.RoomID}>
            <TableCell>{r.RoomID}</TableCell>
            <TableCell>{r.RoomAlise}</TableCell>
            <TableCell>{r.RoomName}</TableCell>
            <TableCell>{r.RoomTypeId}</TableCell>
            <TableCell>{r.RFloorId}</TableCell>
            <TableCell>{r.DisplayIndex}</TableCell>
            <TableCell>{r.Discription}</TableCell>
            <TableCell>
              <Button onClick={() => onEdit(r)}>Edit</Button>
              <Button color="error" onClick={() => onDelete(r.RoomID)}>
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
