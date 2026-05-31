import type {
  Appointment as BackendAppointment,
  BlogPost as BackendBlogPost,
  GalleryItem as BackendGalleryItem,
} from "@/backend";

export type {
  BackendBlogPost as BlogPost,
  BackendAppointment as Appointment,
  BackendGalleryItem as GalleryItem,
};

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  hero?: boolean;
  whatsappMsg?: string;
  category: "hero" | "general";
}

export interface NavLink {
  label: string;
  href: string;
}

export interface WorkingHours {
  day: string;
  hours: string;
}

export interface BlogPostFormData {
  title: string;
  content: string;
  excerpt: string;
  author: string;
  coverImageUrl: string;
  tags: string[];
  published: boolean;
}

export interface AppointmentFormData {
  name: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
}
