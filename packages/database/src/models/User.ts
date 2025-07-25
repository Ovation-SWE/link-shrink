export interface User {
  id: string;
  email: string;
  username: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateUserInput {
  email: string;
  username: string;
  password_hash: string;
}

export interface UpdateUserInput {
  email?: string;
  username?: string;
  password_hash?: string;
}
