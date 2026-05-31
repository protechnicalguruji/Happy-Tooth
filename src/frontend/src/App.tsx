import { Layout } from "@/components/Layout";
import { LoadingScreen } from "@/components/LoadingScreen";
import { AboutPage } from "@/pages/About";
import { BlogEditPage } from "@/pages/BlogEdit";
import { BlogListPage } from "@/pages/BlogList";
import { BlogNewPage } from "@/pages/BlogNew";
import { BlogPostPage } from "@/pages/BlogPost";
import { BookPage } from "@/pages/Book";
import { ContactPage } from "@/pages/Contact";
import { DoctorPage } from "@/pages/Doctor";
import { EmergencyPage } from "@/pages/Emergency";
import { FaqPage } from "@/pages/Faq";
import { GalleryPage } from "@/pages/Gallery";
import { HomePage } from "@/pages/Home";
import { ServicesPage } from "@/pages/Services";
import { TechnologyPage } from "@/pages/Technology";
import { TestimonialsPage } from "@/pages/Testimonials";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { useState } from "react";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000 } },
});

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});
const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: GalleryPage,
});
const testimonialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/testimonials",
  component: TestimonialsPage,
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogListPage,
});
const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$postId",
  component: BlogPostPage,
});
const blogNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/new",
  component: BlogNewPage,
});
const blogEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/edit/$postId",
  component: BlogEditPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book",
  component: BookPage,
});
const emergencyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/emergency",
  component: EmergencyPage,
});
const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: FaqPage,
});
const doctorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/doctor",
  component: DoctorPage,
});
const technologyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/technology",
  component: TechnologyPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  servicesRoute,
  galleryRoute,
  testimonialsRoute,
  blogRoute,
  blogPostRoute,
  blogNewRoute,
  blogEditRoute,
  contactRoute,
  bookRoute,
  emergencyRoute,
  faqRoute,
  doctorRoute,
  technologyRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
        {!loading && <RouterProvider router={router} />}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
