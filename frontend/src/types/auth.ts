// Defines the safe user and session shapes shared by the authentication flow.
export interface User {
  id: number | string;
  name: string;
  email: string;
  role: string;
}

export interface AuthSession {
  user: User;
  token?: string;
}
