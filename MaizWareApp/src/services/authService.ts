import { apiClient } from '@/services/apiClient';
import { UserDto } from '@/services/usersService';

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
};

export type AuthResponse = {
  user: UserDto;
};

export const authService = {
  login: (request: LoginRequest) =>
    apiClient.post<AuthResponse>('/auth/login', request),
  register: (request: RegisterRequest) =>
    apiClient.post<AuthResponse>('/auth/register', request),
};

