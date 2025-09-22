import axios from "axios";
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:4000/api"
});
export const createPlayer = async (name) => {
    const { data } = await API.post("/players", { name });
    return data;
};
export const createPlayersBulk = async (names) => {
    const { data } = await API.post("/players/bulk", { names });
    return data;
};
export const createRoom = async (payload) => {
    const { data } = await API.post("/rooms", payload);
    return data;
};
export const publicRooms = async () => {
    const { data } = await API.get("/rooms/public");
    return data;
};
export const joinRoomById = async (room_id, player_id) => {
    const { data } = await API.post("/rooms/" + room_id + "/join", { player_id });
    return data;
};
export const joinByCode = async (player_id, code) => {
    const { data } = await API.post("/join-by-code", { player_id, code });
    return data;
};
export const leaveRoom = async (room_id, player_id) => {
    await API.post("/rooms/" + room_id + "/leave", { player_id });
};
export const setReady = async (room_id, player_id, ready) => {
    await API.post("/rooms/" + room_id + "/ready", { player_id, ready });
};
export const startGame = async (room_id) => {
    const { data } = await API.post("/rooms/" + room_id + "/start", {});
    return data.ok;
};
export const getRoom = async (room_id) => {
    const { data } = await API.get("/rooms/" + room_id);
    return data;
};
