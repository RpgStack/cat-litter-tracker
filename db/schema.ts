import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const catLitters = sqliteTable("cat_litters", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  brand: text("brand").notNull(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  price: real("price").notNull(),
  liters: real("liters").notNull(),
  rating: integer("rating").notNull(),
  notes: text("notes"),
  createdAt: text("created_at").notNull(),
});