export enum AppRole {
    ADMIN = 'admin',
    USER = 'user',
}

export interface JwtPayload {
    sub: string;
    email: string;
    role: AppRole;
    iat?: number;
    exp?: number;
}