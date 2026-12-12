import { getCollection } from "astro:content";
import { filterAndSortPublishedPosts } from "./blog";

export async function getExperiments() {
  return filterAndSortPublishedPosts(await getCollection("experiments"));
}
