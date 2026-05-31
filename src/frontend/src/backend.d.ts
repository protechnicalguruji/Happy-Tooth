import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: Id;
    coverImageUrl: string;
    title: string;
    content: string;
    published: boolean;
    tags: Array<string>;
    publishedAt: Timestamp;
    author: string;
    updatedAt: Timestamp;
    excerpt: string;
}
export type Timestamp = bigint;
export interface GalleryItem {
    id: Id;
    title: string;
    afterImageUrl: string;
    treatment: string;
    beforeImageUrl: string;
    description: string;
}
export interface Appointment {
    id: Id;
    status: string;
    serviceType: string;
    name: string;
    createdAt: Timestamp;
    preferredDate: string;
    preferredTime: string;
    phone: string;
}
export type Id = bigint;
export interface backendInterface {
    createAppointment(name: string, phone: string, serviceType: string, preferredDate: string, preferredTime: string): Promise<Appointment>;
    createPost(title: string, content: string, excerpt: string, author: string, publishedAt: Timestamp, coverImageUrl: string, tags: Array<string>, published: boolean): Promise<BlogPost>;
    deletePost(id: Id): Promise<boolean>;
    getAppointments(): Promise<Array<Appointment>>;
    getGalleryItems(): Promise<Array<GalleryItem>>;
    getPost(id: Id): Promise<BlogPost | null>;
    getPosts(): Promise<Array<BlogPost>>;
    getPublishedPosts(): Promise<Array<BlogPost>>;
    updateAppointmentStatus(id: Id, status: string): Promise<Appointment | null>;
    updatePost(id: Id, title: string, content: string, excerpt: string, author: string, coverImageUrl: string, tags: Array<string>, published: boolean): Promise<BlogPost | null>;
}
