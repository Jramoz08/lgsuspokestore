import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

export type UserRecord = {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

@Injectable()
export class UsersService {
  private readonly usersFilePath = path.join(process.cwd(), 'data', 'users.json');

  private async readUsers(): Promise<UserRecord[]> {
    const raw = await fs.readFile(this.usersFilePath, 'utf-8');
    return JSON.parse(raw) as UserRecord[];
  }

  private async writeUsers(users: UserRecord[]): Promise<void> {
    await fs.writeFile(this.usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
  }

  async findByEmail(email: string): Promise<UserRecord | null> {
    const users = await this.readUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase()) ?? null;
  }

  async createUser(user: UserRecord): Promise<UserRecord> {
    const users = await this.readUsers();
    users.push(user);
    await this.writeUsers(users);
    return user;
  }
}