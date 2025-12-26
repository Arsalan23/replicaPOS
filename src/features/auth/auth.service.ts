import type { LoginCredentials, VerifyCodePayload, ResetPasswordPayload, AuthResponse } from './auth.types';
import { mockUsers } from './auth.mock';

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const user = mockUsers.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      throw new Error('Invalid credentials');
    }

    return {
      user: {
        id: '1',
        email: user.email,
        name: 'John Doe',
        role: user.role,
      },
      token: 'mock-jwt-token-' + Date.now(),
    };
  }

  static async verifyCode(payload: VerifyCodePayload): Promise<boolean> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock: Any 6-digit code is valid
    return payload.code.length === 6;
  }

  static async resetPassword(payload: ResetPasswordPayload): Promise<boolean> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (payload.newPassword !== payload.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    return true;
  }

  static async logout(): Promise<void> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    localStorage.removeItem('token');
  }
}

