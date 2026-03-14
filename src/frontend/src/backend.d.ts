import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Vlog {
    id: bigint;
    title: string;
    createdAt: bigint;
    description: string;
    youtubeUrl: string;
}
export interface UserProfile {
    name: string;
}
export interface Poem {
    id: bigint;
    title: string;
    content: string;
    createdAt: bigint;
    category?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPoem(id: bigint, title: string, content: string, category: string | null, createdAt: bigint): Promise<void>;
    createVlog(id: bigint, title: string, youtubeUrl: string, description: string, createdAt: bigint): Promise<void>;
    deletePoem(id: bigint): Promise<void>;
    deleteVlog(id: bigint): Promise<void>;
    getAllPoems(): Promise<Array<Poem>>;
    getAllVlogs(): Promise<Array<Vlog>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updatePoem(id: bigint, title: string, content: string, category: string | null): Promise<void>;
    updateVlog(id: bigint, title: string, youtubeUrl: string, description: string): Promise<void>;
}
