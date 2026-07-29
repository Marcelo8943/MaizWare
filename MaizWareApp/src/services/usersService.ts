import { apiClient } from '@/services/apiClient';

export type RoleDto = {
  roleId: number;
  roleName: string;
  description?: string;
};

export type UserProfileDto = {
  userProfileId: number;
  firstName: string;
  lastName: string;
  phone?: string;
  birthDate?: string;
  gender?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
};

export type UserDto = {
  userId: number;
  email: string;
  isActive: boolean;
  createdAt: string;
  lastLoginAt?: string;
  profile?: UserProfileDto;
  roles: RoleDto[];
};

export type RegisterUserRequest = {
  email: string;
  password?: string;
  profile: {
    firstName: string;
    lastName: string;
    phone?: string;
    birthDate?: string;
    gender?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
  };
  roleIds?: number[];
};

export const usersService = {
  getUsers: () => apiClient.get<UserDto[]>('/users'),
  getUser: (userId: number) => apiClient.get<UserDto>(`/users/${userId}`),
  getRoles: () => apiClient.get<RoleDto[]>('/users/roles'),
  registerUser: (request: RegisterUserRequest) =>
    apiClient.post<UserDto>('/users', request),
  updateUser: (userId: number, request: unknown) =>
    apiClient.put<UserDto>(`/users/${userId}`, request),
  assignRoles: (userId: number, roleIds: number[]) =>
    apiClient.post<UserDto>(`/users/${userId}/roles`, { roleIds }),
  deleteUser: (userId: number) => apiClient.delete<void>(`/users/${userId}`),
};
