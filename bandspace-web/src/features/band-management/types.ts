export enum Role {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  GUEST = 'GUEST',
}

export interface BandUser {
  id: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
}

export interface BandMember {
  id: string;
  role: Role;
  user: BandUser;
}

export interface BandDetails {
  id: string;
  name: string;
  createdAt: string;
  members: BandMember[];
}
