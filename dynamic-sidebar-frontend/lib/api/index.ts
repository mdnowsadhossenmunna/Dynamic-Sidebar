import { apiClient } from './client';
import { API_ENDPOINTS } from '../constants';
import {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  MenuResponse,
} from '../types';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials,
      false
    );
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      credentials,
      false
    );
  },

  logout: async (): Promise<void> => {
    return apiClient.post<void>(API_ENDPOINTS.AUTH.LOGOUT, {}, true);
  },
};

export const menuApi = {
  getMenuItems: async (): Promise<MenuResponse> => {
    return apiClient.get<MenuResponse>(API_ENDPOINTS.MENU.GET_ITEMS, true);
  },
};
