export enum UserRole {
    CLIENT = 'client',
    TRAINER = 'trainer',
    ADMIN = 'admin'
}

export default interface IUser {
    _id: string;
    Email: string;
    Password?: string;
    role: UserRole;
    Active: boolean;
    UserInformation: string;
    createdAt: string;
    updatedAt: string;
}
