export type UserRecord = {
    id: string;
    email: string;
    passwordHash: string;
    createdAt: string;
};
export declare class UsersService {
    private readonly usersFilePath;
    private readUsers;
    private writeUsers;
    findByEmail(email: string): Promise<UserRecord | null>;
    createUser(user: UserRecord): Promise<UserRecord>;
}
