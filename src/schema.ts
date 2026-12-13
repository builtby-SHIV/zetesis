import { pgTable, text, vector } from "drizzle-orm/pg-core";

export const shot_vector = pgTable("shote_vector", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text("name"),
    embedding: vector('embedding', { dimensions: 768 })
})