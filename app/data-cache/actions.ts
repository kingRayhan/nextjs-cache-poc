"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function revalidateByPath() {
  console.log("🔄 [Action] Revalidating path: /data-cache");
  revalidatePath("/data-cache");
}

export async function revalidateByTag() {
  console.log("🔄 [Action] Revalidating tag: time-data");
  revalidateTag("time-data");
}
