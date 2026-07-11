const siteUrl = (
  import.meta.env.SITE_URL ||
  import.meta.env.PUBLIC_SITE_URL ||
  "https://quietpages-eta.vercel.app"
).replace(/\/$/, "");

export const SITE = {
  name: "RAM | Random Access Memories",
  description:
    "Questions, ideas, and reflections from the edge of understanding.",
  url: siteUrl,
  locale: "en-US",
  language: "en",
  repositoryUrl: "https://github.com/FrankJKB/my-blog"
};

export const NAVIGATION = [
  { to: "/", label: "Home" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" }
];

export const categories = [
  { slug: "spirituality", name: "Spirituality" },
  { slug: "sciencefiction", name: "Science Fiction" },
  { slug: "psychedelics", name: "Psychedelics" },
  { slug: "psychology", name: "Psychology" },
  { slug: "technology", name: "Technology" },
  { slug: "philosophy", name: "Philosophy" }
];

export const tags = [
  { slug: "meditation", name: "Meditation" },
  { slug: "alteredstates", name: "Altered States" },
  { slug: "ai", name: "AI" },
  { slug: "books", name: "Books" },
  { slug: "paradoxes", name: "Paradoxes" },
  { slug: "consciousness", name: "Consciousness" },
  { slug: "relationships", name: "Relationships" },
  { slug: "curiosity", name: "Curiosity" }
];
