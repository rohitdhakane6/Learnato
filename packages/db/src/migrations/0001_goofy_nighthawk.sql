CREATE TABLE "post" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"author_id" text,
	"votes" integer DEFAULT 0 NOT NULL,
	"answered" boolean DEFAULT false NOT NULL,
	"tags" text[] DEFAULT ARRAY[]::text[] NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "forum_post_vote" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "forum_reply" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid NOT NULL,
	"content" text NOT NULL,
	"author_id" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "post" ADD CONSTRAINT "post_author_id_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "forum_post_vote" ADD CONSTRAINT "forum_post_vote_post_id_post_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "forum_post_vote" ADD CONSTRAINT "forum_post_vote_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "forum_reply" ADD CONSTRAINT "forum_reply_post_id_post_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "forum_reply" ADD CONSTRAINT "forum_reply_author_id_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "forum_post_votes_idx" ON "post" USING btree ("votes");--> statement-breakpoint
CREATE INDEX "forum_post_created_at_idx" ON "post" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "forum_post_answered_idx" ON "post" USING btree ("answered");--> statement-breakpoint
CREATE INDEX "forum_post_author_idx" ON "post" USING btree ("author_id");--> statement-breakpoint
CREATE UNIQUE INDEX "forum_post_vote_unique_idx" ON "forum_post_vote" USING btree ("post_id","user_id");--> statement-breakpoint
CREATE INDEX "forum_post_vote_post_idx" ON "forum_post_vote" USING btree ("post_id");--> statement-breakpoint
CREATE INDEX "forum_post_vote_user_idx" ON "forum_post_vote" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "forum_reply_post_idx" ON "forum_reply" USING btree ("post_id");--> statement-breakpoint
CREATE INDEX "forum_reply_author_idx" ON "forum_reply" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "forum_reply_created_at_idx" ON "forum_reply" USING btree ("created_at");