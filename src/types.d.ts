import { Weather, Visibility } from './enums.ts';

export interface Note {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment: string;
}

export type NonSensitiveNote = Omit<Note, 'comment'>;

export type NewNote = Omit<Note, 'id'>;

export interface UserRecord {
  id: number;
  userName: string;
  password: string;
  active: boolean;
}