export interface Room {
  roomid: number;
  roomName: string;
  type: 'Single' | 'Twin' | 'Double' | 'Family' | 'Suite' | string;
  accessible: boolean;
  image: string;
  description: string;
  features: string[];
  roomPrice: number;
}

export interface RoomListResponse {
  rooms: Room[];
}

export interface CreateRoomPayload {
  roomName: string;
  type: 'Single' | 'Twin' | 'Double' | 'Family' | 'Suite';
  accessible: boolean;
  description: string;
  image?: string;
  roomPrice: number;
  features: string[];
}
