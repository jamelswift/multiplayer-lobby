import axios from "axios";
import type { Player, Room, RoomWithPlayers, PublicRoomSummary } from "./types";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:4000/api"
});

export const createPlayer = async (name: string) => {
  const { data } = await API.post<Player>("/players", { name });
  return data;
};

export const createPlayersBulk = async (names: string[]) => {
  const { data } = await API.post<Player[]>("/players/bulk", { names });
  return data;
};

export const createRoom = async (payload: {
  host_id: string; room_name: string; max_players: number;
  duration: "5y" | "10y" | "nolimit"; access: "public" | "private";
}) => {
  const { data } = await API.post<Room>("/rooms", payload);
  return data;
};

export const publicRooms = async () => {
  const { data } = await API.get<PublicRoomSummary[]>("/rooms/public");
  return data;
};

export const joinRoomById = async (room_id: string, player_id: string) => {
  const { data } = await API.post<Room>("/rooms/" + room_id + "/join", { player_id });
  return data;
};

export const joinByCode = async (player_id: string, code: string) => {
  const { data } = await API.post<Room>("/join-by-code", { player_id, code });
  return data;
};

export const leaveRoom = async (room_id: string, player_id: string) => {
  await API.post("/rooms/" + room_id + "/leave", { player_id });
};

export const setReady = async (room_id: string, player_id: string, ready: boolean) => {
  await API.post("/rooms/" + room_id + "/ready", { player_id, ready });
};

export const startGame = async (room_id: string) => {
  const { data } = await API.post<{ ok: boolean }>("/rooms/" + room_id + "/start", {});
  return data.ok;
};

export const getRoom = async (room_id: string) => {
  const { data } = await API.get<RoomWithPlayers>("/rooms/" + room_id);
  return data;
};
