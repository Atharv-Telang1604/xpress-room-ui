import { Table, TableHead, TableRow, TableCell, TableBody, Button } from "@mui/material";

export default function DeletedRooms({ rooms, onActivate }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>RoomID</TableCell>
          <TableCell>RoomName</TableCell>
          <TableCell>Action</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rooms.map(r => (
          <TableRow key={r.RoomID}>
            <TableCell>{r.RoomID}</TableCell>
            <TableCell>{r.RoomName}</TableCell>
            <TableCell>
              <Button onClick={() => onActivate(r.RoomID)}>
                Activate
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
