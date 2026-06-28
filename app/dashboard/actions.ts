"use server";

import { db } from "@/db";
import { catLitters } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function createCatLitter(formData: FormData) {
  const brand = formData.get("brand") as string;
  const name = formData.get("name") as string;
  const type = formData.get("type") as string;
  const price = Number(formData.get("price"));
  const liters = Number(formData.get("liters"));
  const rating = Number(formData.get("rating"));
  const notes = formData.get("notes") as string;

  await db.insert(catLitters).values({
    brand,
    name,
    type,
    price,
    liters,
    rating,
    notes,
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/dashboard");
}

export async function deleteCatLitter(formData: FormData) {
  const id = Number(formData.get("id"));

  await db.delete(catLitters).where(eq(catLitters.id, id));

  revalidatePath("/dashboard");
}