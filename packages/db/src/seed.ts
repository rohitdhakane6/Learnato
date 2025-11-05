import { db } from "./index";
import { post } from "./schema/forum";
import { user } from "./schema/auth";
import { eq } from "drizzle-orm";

async function ensureDefaultUser() {
  const defaultEmail = "seed-user@example.com";
  const defaultUserId = "seed-user-1";

  const [existing] = await db
    .select()
    .from(user)
    .where(eq(user.email, defaultEmail));

  if (existing) return existing.id;

  const now = new Date();
  const [created] = await db
    .insert(user)
    .values({
      id: defaultUserId,
      name: "Seed User",
      email: defaultEmail,
      emailVerified: true,
      image: null,
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  return created.id;
}

async function main() {
  const authorId = await ensureDefaultUser();

  const posts = [
    {
      title: "How to use TypeScript effectively",
      content: "I'm exploring TypeScript and would love guidance and examples.",
      tags: ["typescript", "programming"],
      authorId,
    },
    {
      title: "Best practices for React state management",
      content: "What are the recommended approaches and trade-offs?",
      tags: ["react", "state-management"],
      authorId,
    },
    {
      title: "Troubleshooting Node.js async issues",
      content: "I encountered an issue in production. Any ideas?",
      tags: ["nodejs", "async"],
      authorId,
    },
    {
      title: "Guide to Drizzle ORM with PostgreSQL",
      content: "Looking for a concise explanation with references.",
      tags: ["drizzle-orm", "postgresql"],
      authorId,
    },
    {
      title: "Understanding Vite project structure",
      content: "How do you structure this in a real-world app?",
      tags: ["vite", "build-tools"],
      authorId,
    },
    {
      title: "Common pitfalls in authentication systems",
      content: "What are the performance considerations here?",
      tags: ["authentication", "security"],
      authorId,
    },
    {
      title: "How to test React components",
      content: "Looking for best testing practices and tools.",
      tags: ["react", "testing"],
      authorId,
    },
    {
      title: "Best practices for Node.js error handling",
      content: "Examples of error handling patterns in Node.js.",
      tags: ["nodejs", "error-handling"],
      authorId,
    },
    {
      title: "Troubleshooting TypeScript type errors",
      content: "How to solve type conflicts in complex projects?",
      tags: ["typescript", "errors"],
      authorId,
    },
    {
      title: "Guide to React hooks usage",
      content: "How to use hooks efficiently in large apps?",
      tags: ["react", "hooks"],
      authorId,
    },
    {
      title: "Understanding Drizzle ORM migrations",
      content: "How to manage database schema changes properly?",
      tags: ["drizzle-orm", "migrations"],
      authorId,
    },
    {
      title: "Common pitfalls in PostgreSQL indexing",
      content: "How to optimize queries and indexes?",
      tags: ["postgresql", "performance"],
      authorId,
    },
    {
      title: "How to structure Vite monorepo",
      content: "Looking for project organization best practices.",
      tags: ["vite", "monorepo"],
      authorId,
    },
    {
      title: "Best practices for authentication in SPAs",
      content: "JWT vs sessions, pros and cons?",
      tags: ["authentication", "spa"],
      authorId,
    },
    {
      title: "Troubleshooting React performance issues",
      content: "How to optimize re-renders and memory usage?",
      tags: ["react", "performance"],
      authorId,
    },
    {
      title: "Guide to Node.js clustering",
      content: "How to scale Node.js apps across CPUs?",
      tags: ["nodejs", "scaling"],
      authorId,
    },
    {
      title: "Understanding TypeScript generics",
      content: "Examples of generic types in large codebases.",
      tags: ["typescript", "generics"],
      authorId,
    },
    {
      title: "Common pitfalls in React context",
      content: "How to avoid unnecessary renders?",
      tags: ["react", "context"],
      authorId,
    },
    {
      title: "How to use Drizzle ORM relations",
      content: "Managing foreign keys and joins effectively.",
      tags: ["drizzle-orm", "relations"],
      authorId,
    },
    {
      title: "Best practices for PostgreSQL transactions",
      content: "How to handle rollbacks and atomic operations?",
      tags: ["postgresql", "transactions"],
      authorId,
    },
    {
      title: "Troubleshooting Vite plugin issues",
      content: "Common plugin errors and fixes.",
      tags: ["vite", "plugins"],
      authorId,
    },
    {
      title: "Guide to authentication with OAuth2",
      content: "Step by step integration for modern apps.",
      tags: ["authentication", "oauth2"],
      authorId,
    },
    {
      title: "Understanding React Suspense",
      content: "When and how to use Suspense effectively.",
      tags: ["react", "suspense"],
      authorId,
    },
    {
      title: "How to debug Node.js memory leaks",
      content: "Tools and approaches for memory profiling.",
      tags: ["nodejs", "memory-leaks"],
      authorId,
    },
    {
      title: "Best practices for TypeScript enums",
      content: "Usage patterns and caveats.",
      tags: ["typescript", "enums"],
      authorId,
    },
    {
      title: "Troubleshooting React Router issues",
      content: "Navigation and route matching errors.",
      tags: ["react", "router"],
      authorId,
    },
    {
      title: "Guide to Drizzle ORM transactions",
      content: "Atomic updates and rollbacks in Drizzle ORM.",
      tags: ["drizzle-orm", "transactions"],
      authorId,
    },
    {
      title: "Understanding PostgreSQL indexes",
      content: "How indexing impacts query performance.",
      tags: ["postgresql", "indexes"],
      authorId,
    },
    {
      title: "How to configure Vite for large apps",
      content: "Tips for optimizing build and dev server.",
      tags: ["vite", "configuration"],
      authorId,
    },
    {
      title: "Best practices for SPA authentication",
      content: "Token storage and refresh strategies.",
      tags: ["authentication", "spa"],
      authorId,
    },
    {
      title: "Troubleshooting React state bugs",
      content: "Identifying common mistakes in state updates.",
      tags: ["react", "state"],
      authorId,
    },
    {
      title: "Guide to Node.js streaming",
      content: "Working with streams efficiently.",
      tags: ["nodejs", "streams"],
      authorId,
    },
    {
      title: "Understanding TypeScript decorators",
      content: "Practical examples of decorators.",
      tags: ["typescript", "decorators"],
      authorId,
    },
    {
      title: "Common pitfalls in React props",
      content: "Avoiding unnecessary re-renders and bugs.",
      tags: ["react", "props"],
      authorId,
    },
    {
      title: "How to use Drizzle ORM migrations",
      content: "Versioning schema and applying migrations safely.",
      tags: ["drizzle-orm", "migrations"],
      authorId,
    },
    {
      title: "Best practices for PostgreSQL queries",
      content: "Optimizing SELECT, JOINs, and WHERE clauses.",
      tags: ["postgresql", "queries"],
      authorId,
    },
    {
      title: "Troubleshooting Vite dev server",
      content: "Fixing common build and HMR issues.",
      tags: ["vite", "dev-server"],
      authorId,
    },
    {
      title: "Guide to OAuth2 authentication",
      content: "Securing APIs and web apps with OAuth2.",
      tags: ["authentication", "oauth2"],
      authorId,
    },
    {
      title: "Understanding React memo",
      content: "How to prevent unnecessary renders using memo.",
      tags: ["react", "memo"],
      authorId,
    },
    {
      title: "How to profile Node.js applications",
      content: "Using built-in and third-party tools for profiling.",
      tags: ["nodejs", "profiling"],
      authorId,
    },
    {
      title: "Best practices for TypeScript types",
      content: "Organizing types in large codebases.",
      tags: ["typescript", "types"],
      authorId,
    },
    {
      title: "Troubleshooting React context bugs",
      content: "Fixing context and provider issues.",
      tags: ["react", "context"],
      authorId,
    },
    {
      title: "Guide to Drizzle ORM relations",
      content: "Handling one-to-many and many-to-many relations.",
      tags: ["drizzle-orm", "relations"],
      authorId,
    },
    {
      title: "Understanding PostgreSQL constraints",
      content: "Primary key, foreign key, and unique constraints.",
      tags: ["postgresql", "constraints"],
      authorId,
    },
    {
      title: "How to optimize Vite build",
      content: "Performance tuning for large projects.",
      tags: ["vite", "optimization"],
      authorId,
    },
    {
      title: "Best practices for authentication tokens",
      content: "Secure storage and rotation strategies.",
      tags: ["authentication", "tokens"],
      authorId,
    },
    {
      title: "Troubleshooting React lifecycle issues",
      content: "Handling component mounting and updates correctly.",
      tags: ["react", "lifecycle"],
      authorId,
    },
    {
      title: "Guide to Node.js debugging",
      content: "Step by step debugging Node.js apps.",
      tags: ["nodejs", "debugging"],
      authorId,
    },
    {
      title: "Understanding TypeScript utility types",
      content: "Practical examples of Partial, Pick, Omit, etc.",
      tags: ["typescript", "utility-types"],
      authorId,
    },
    {
      title: "Common pitfalls in React effects",
      content: "How to properly use useEffect and dependencies.",
      tags: ["react", "useeffect"],
      authorId,
    },
  ];

  await db.insert(post).values(posts);
  console.log(`Seeded ${posts.length} posts.`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
