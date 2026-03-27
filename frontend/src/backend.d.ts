import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    title: string;
    content: string;
    messageType: MessageType;
    timestamp: bigint;
    schoolClass: SchoolClass;
}
export interface NewMessage {
    title: string;
    content: string;
    messageType: MessageType;
    schoolClass: SchoolClass;
}
export type SchoolClass = string;
export interface UserProfile {
    name: string;
}
export enum MessageType {
    important = "important",
    regular = "regular"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addClass(newClass: SchoolClass): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteMessage(messageId: bigint): Promise<void>;
    editMessage(messageId: bigint, updatedMsg: NewMessage): Promise<void>;
    getAllClasses(): Promise<Array<SchoolClass>>;
    getAllMessages(): Promise<Array<Message>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getImportantMessagesByClass(className: SchoolClass): Promise<Array<Message>>;
    getImportantNoticesByClass(className: SchoolClass): Promise<Array<Message>>;
    getMessageCountByClass(className: SchoolClass): Promise<bigint>;
    getMessagesByClass(className: SchoolClass): Promise<Array<Message>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    postMessage(newMsg: NewMessage): Promise<bigint>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
