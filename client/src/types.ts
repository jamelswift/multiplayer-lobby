export type ID = string;
export type Access = "public" | "private";

export interface Goal {
  goal_id: ID;
  title: string;
  description: string;
  targetAmount?: number;
}

export interface PlayerInfo {
  occupation: string;
  income: number;
  expenses: number;
  debt: number;
  goal: Goal;
}

export interface Player {
  player_id: ID;
  name: string;
  online: boolean;
  created_at: number;
  info: PlayerInfo;
  ready?: boolean;
  room_id?: ID | null;
}

export interface Room {
  room_id: ID;
  room_name: string;
  host_id: ID;
  max_players: number;
  duration: "5y" | "10y" | "nolimit";
  access: Access;
  join_code?: string;
  status: "waiting" | "ongoing" | "finished";
  created_at: number;
  players: ID[]; // room ปกติส่งกลับมาเป็น player_id[]
}

// ✅ ใช้ Omit เพื่อแทน players เป็น Player[]
export interface RoomWithPlayers extends Omit<Room, "players"> {
  players: Player[];
}

export interface PublicRoomSummary {
  room_id: ID;
  room_name: string;
  host: string;
  players: number;
  max_players: number;
  duration: string;
  access: Access;
  status: string;
}
