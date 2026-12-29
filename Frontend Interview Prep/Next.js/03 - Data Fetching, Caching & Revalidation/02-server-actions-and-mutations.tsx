import React from "react";

/**
 * Topic: Server Action Validation + Form State Contract
 */
export type ActionResult = { ok: boolean; error?: string };

export async function createCommentAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  // In real Next.js: `"use server"` directive at top of function/file
  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 3) {
    return { ok: false, error: "Comment must be at least 3 characters." };
  }
  // Perform auth check -> DB insert -> revalidateTag("comments")
  return { ok: true };
}

export function CommentFormView({
  state,
  action,
  isPending,
}: {
  state: ActionResult;
  action: (payload: FormData) => void;
  isPending: boolean;
}) {
  return (
    <form action={action}>
      <textarea name="body" required />
      {state.error ? <p role="alert">{state.error}</p> : null}
      <button type="submit" disabled={isPending}>
        {isPending ? "Posting..." : "Post"}
      </button>
    </form>
  );
}
