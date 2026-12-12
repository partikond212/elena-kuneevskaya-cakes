"use cache";
import { cacheLife } from "next/cache";
import { createReader } from "@keystatic/core/reader";
import config from "@/keystatic.config";
import type { Cake, Filling } from "@/types";

const reader = createReader(process.cwd(), config);

export async function getCakes(): Promise<Cake[]> {
  cacheLife("max");
  const entries = await reader.collections.cakes.all();
  if (entries.length === 0) {
    throw new Error(`Keystatic: торты не найдены (cwd=${process.cwd()})`);
  }
  return entries.map(({ slug, entry }) => ({
    id: slug,
    title: entry.title,
    price: entry.price,
    unitValue: entry.unitValue,
    image: entry.image,
    categories: [...entry.categories],
  }));
}

export async function getFillings(): Promise<Filling[]> {
  cacheLife("max");
  const entries = await reader.collections.fillings.all();
  if (entries.length === 0) {
    throw new Error(`Keystatic: начинки не найдены (cwd=${process.cwd()})`);
  }
  return entries.map(({ slug, entry }) => ({
    slug,
    name: entry.name,
    desc: entry.desc,
    image: entry.image,
  }));
}