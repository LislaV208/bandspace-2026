export type Role = 'ADMIN' | 'MEMBER' | 'GUEST';

export interface Band {
  id: string;
  name: string;
  createdAt: string;
}

export interface Member {
  id: string;
  role: Role;
  band: Band;
}
