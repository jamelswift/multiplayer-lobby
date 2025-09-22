export type ID = string;

export type Access = "public" | "private";
export type GameStatus = "waiting" | "ongoing" | "finished";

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
  // lobby flags
  ready?: boolean;
  room_id?: ID | null;
}

export interface Room {
  room_id: ID;
  room_name: string;
  host_id: ID;
  max_players: number; // 1..4
  duration: "5y" | "10y" | "nolimit";
  access: Access;
  join_code?: string; // for private
  status: GameStatus; // waiting/ongoing/finished
  created_at: number;
  players: ID[]; // player_id[]
}

export interface PublicRoomSummary {
  room_id: ID;
  room_name: string;
  host: string;
  players: number;
  max_players: number;
  duration: string;
  access: Access;
  status: GameStatus;
}
