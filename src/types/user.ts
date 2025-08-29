export interface UserInfo {
  id: string;
  nickname?: string;
  avatar?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  occupation?: string;
}