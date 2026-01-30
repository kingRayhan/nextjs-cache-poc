"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function revalidateByPath() {
  console.log("🔄 [Action] Revalidating path: /data-cache");
  // Second argument is the revalidation type: "page" | "layout"
  await revalidatePath("/data-cache", "page");
}

export async function revalidateByTag() {
  console.log("🔄 [Action] Revalidating tag: time-data");
  // Second argument is the profile: "max" uses stale-while-revalidate semantics
  revalidateTag("time-data", "max");
}
