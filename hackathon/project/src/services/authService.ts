import { mockApi } from './api';
import { User } from '../types';

interface AuthResponse {
  token: string;
  user: User;
}

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  return {
    token: 'mock-jwt-token',
    user: {
      id: 'user-1',
      name: 'Jane Doe',
      email,
      role: 'admin',
      avatar: 'https://i.pravatar.cc/150?u=jane',
      createdAt: new Date().toISOString(),
    },
  };
};

export const registerUser = async (
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  return {
    token: 'mock-jwt-token',
    user: {
      id: 'user-' + Date.now(),
      name,
      email,
      role: 'user',
      createdAt: new Date().toISOString(),
    },
  };
};

export const fetchUserProfile = async (): Promise<User> => {
  return mockApi.get<User>('/user/profile');
};

export const logoutUser = async (): Promise<void> => {
  return;
};
