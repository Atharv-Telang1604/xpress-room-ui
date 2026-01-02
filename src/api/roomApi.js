import axios from "axios";
import { API_BASE, API_CONFIG } from "../config/constants";

const post = (url, data) =>
  axios.post(`${API_BASE}${url}`, {
    ...API_CONFIG,
    ...data,
  });

export const getRooms = () =>
  post("get_room_list_demo.php", {});

export const getDeletedRooms = () =>
  post("get_room_list_deleted_demo.php", {});

export const saveRoom = (payload) =>
  post("save_room_demo.php", payload);
