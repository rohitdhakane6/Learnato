import {
  pgTable,
  text,
  integer,
  timestamp,
  boolean,
  index,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { sql } from "drizzle-orm";

export const post = pgTable(
  "post",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    content: text("content").notNull(),
    authorId: text("author_id").references(() => user.id, {
      onDelete: "cascade",
    }),
    votes: integer("votes").notNull().default(0),
    answered: boolean("answered").notNull().default(false),
    tags: text("tags")
      .array()
      .notNull()
      .default(sql`ARRAY[]::text[]`),
    createdAt: timestamp("created_at", { withTimezone: false })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: false })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("forum_post_votes_idx").on(table.votes),
    index("forum_post_created_at_idx").on(table.createdAt),
    index("forum_post_answered_idx").on(table.answered),
    index("forum_post_author_idx").on(table.authorId),
  ]
);

export const reply = pgTable(
  "forum_reply",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    postId: uuid("post_id")
      .notNull()
      .references(() => post.id, { onDelete: "cascade" }),
    content: text("content").notNull(),
    authorId: text("author_id").references(() => user.id, {
      onDelete: "cascade",
    }),
    createdAt: timestamp("created_at", { withTimezone: false })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("forum_reply_post_idx").on(table.postId),
    index("forum_reply_author_idx").on(table.authorId),
    index("forum_reply_created_at_idx").on(table.createdAt),
  ]
);

// Track unique upvotes per (post, user)
export const postVote = pgTable(
  "forum_post_vote",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    postId: uuid("post_id")
      .notNull()
      .references(() => post.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: false })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("forum_post_vote_unique_idx").on(table.postId, table.userId),
    index("forum_post_vote_post_idx").on(table.postId),
    index("forum_post_vote_user_idx").on(table.userId),
  ]
);
