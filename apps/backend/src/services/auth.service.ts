import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { config } from '../config/config';
import { AppError } from '../middleware/errorHandler';

export class AuthService {
  async register(email: string, password: string, username: string) {
    // TODO: Implement user registration
    // - Validate input
    // - Check if user already exists
    // - Hash password
    // - Create user in database
    // - Generate JWT token
    throw new Error('Not implemented');
  }

  async login(email: string, password: string) {
    // TODO: Implement user login
    // - Find user by email
    // - Verify password
    // - Generate JWT token
    throw new Error('Not implemented');
  }

  async refreshToken(refreshToken: string) {
    // TODO: Implement token refresh
    // - Verify refresh token
    // - Generate new access token
    throw new Error('Not implemented');
  }

  private generateToken(userId: string): string {
    return jwt.sign({ userId }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });
  }

  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  private async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }
}
