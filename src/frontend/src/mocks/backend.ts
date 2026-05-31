import type { backendInterface } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const samplePosts = [
  {
    id: BigInt(1),
    title: "Transform Your Smile: A Complete Guide to Cosmetic Dentistry",
    content:
      "At Happy Tooth, we believe every smile tells a story. Modern cosmetic dentistry has revolutionized the way we approach smile transformations...",
    excerpt:
      "Discover how modern cosmetic dentistry can transform your smile and boost your confidence.",
    author: "Happy Tooth Team",
    publishedAt: now,
    updatedAt: now,
    coverImageUrl:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
    tags: ["cosmetic dentistry", "smile design", "confidence"],
    published: true,
  },
  {
    id: BigInt(2),
    title: "Why Clear Aligners Are Changing Modern Orthodontics",
    content:
      "Clear aligners have transformed the orthodontic landscape, offering patients a discreet, comfortable, and highly effective alternative to traditional metal braces...",
    excerpt:
      "Clear aligners offer a discreet, comfortable path to a straighter smile without traditional braces.",
    author: "Happy Tooth Team",
    publishedAt: now - BigInt(86400000) * BigInt(1_000_000),
    updatedAt: now - BigInt(86400000) * BigInt(1_000_000),
    coverImageUrl:
      "https://images.unsplash.com/photo-1588776814546-1ffbb3bc1fff?w=800&q=80",
    tags: ["clear aligners", "orthodontics", "braces"],
    published: true,
  },
];

const sampleGalleryItems = [
  {
    id: BigInt(1),
    title: "Complete Smile Makeover",
    treatment: "Smile Designing",
    description:
      "Full smile transformation with porcelain veneers and teeth whitening.",
    beforeImageUrl:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80",
    afterImageUrl:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80",
  },
  {
    id: BigInt(2),
    title: "Dental Implant Restoration",
    treatment: "Dental Implants",
    description: "Single tooth replacement with a premium titanium implant.",
    beforeImageUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    afterImageUrl:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
  },
  {
    id: BigInt(3),
    title: "Clear Aligner Treatment",
    treatment: "Clear Aligners",
    description: "12-month aligner treatment for a perfectly aligned smile.",
    beforeImageUrl:
      "https://images.unsplash.com/photo-1588776814546-1ffbb3bc1fff?w=600&q=80",
    afterImageUrl:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
  },
];

const sampleAppointments: Array<{
  id: bigint;
  status: string;
  serviceType: string;
  name: string;
  createdAt: bigint;
  preferredDate: string;
  preferredTime: string;
  phone: string;
}> = [];

export const mockBackend: backendInterface = {
  createAppointment: async (name, phone, serviceType, preferredDate, preferredTime) => {
    const newAppt = {
      id: BigInt(sampleAppointments.length + 1),
      status: "pending",
      serviceType,
      name,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      preferredDate,
      preferredTime,
      phone,
    };
    sampleAppointments.push(newAppt);
    return newAppt;
  },

  createPost: async (title, content, excerpt, author, publishedAt, coverImageUrl, tags, published) => ({
    id: BigInt(samplePosts.length + 1),
    title,
    content,
    excerpt,
    author,
    publishedAt,
    updatedAt: publishedAt,
    coverImageUrl,
    tags,
    published,
  }),

  deletePost: async (_id) => true,

  getAppointments: async () => sampleAppointments,

  getGalleryItems: async () => sampleGalleryItems,

  getPost: async (id) => samplePosts.find((p) => p.id === id) ?? null,

  getPosts: async () => samplePosts,

  getPublishedPosts: async () => samplePosts.filter((p) => p.published),

  updateAppointmentStatus: async (id, status) => {
    const appt = sampleAppointments.find((a) => a.id === id);
    if (appt) { appt.status = status; return appt; }
    return null;
  },

  updatePost: async (id, title, content, excerpt, author, coverImageUrl, tags, published) => {
    const post = samplePosts.find((p) => p.id === id);
    if (post) {
      post.title = title;
      post.content = content;
      post.excerpt = excerpt;
      post.author = author;
      post.coverImageUrl = coverImageUrl;
      post.tags = tags;
      post.published = published;
      post.updatedAt = BigInt(Date.now()) * BigInt(1_000_000);
      return post;
    }
    return null;
  },
};
