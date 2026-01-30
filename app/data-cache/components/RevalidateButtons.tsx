"use client";

import { useTransition } from "react";
import { revalidateByPath, revalidateByTag } from "../actions";

export default function RevalidateButtons() {
  const [isPendingPath, startTransitionPath] = useTransition();
  const [isPendingTag, startTransitionTag] = useTransition();

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => startTransitionPath(() => revalidateByPath())}
        disabled={isPendingPath}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
      >
        {isPendingPath ? "Revalidating..." : "revalidatePath('/data-cache')"}
      </button>
      <button
        onClick={() => startTransitionTag(() => revalidateByTag())}
        disabled={isPendingTag}
        className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 disabled:opacity-50"
      >
        {isPendingTag ? "Revalidating..." : "revalidateTag('time-data')"}
      </button>
    </div>
  );
}
