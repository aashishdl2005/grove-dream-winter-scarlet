import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminListReviewsFn, adminSaveReviewFn } from "@/lib/server/fns";
import type { Review } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/reviews")({ component: Page });

function Page() {
  const [rows, setRows] = useState<Review[]>([]);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  useEffect(() => {
    void adminListReviewsFn().then(setRows);
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl">Reviews</h1>
      <p className="mt-2 max-w-xl text-sm text-sand">
        Only add notes from people who actually wrote to you. Unpublished items stay off the public site. Do not invent testimonials.
      </p>
      <form
        className="mt-6 max-w-xl space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          await adminSaveReviewFn({ data: { author_name: author, body, published: false } });
          toast.success("Saved as unpublished");
          setAuthor("");
          setBody("");
          setRows(await adminListReviewsFn());
        }}
      >
        <div>
          <Label>Author</Label>
          <Input value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </div>
        <div>
          <Label>Note</Label>
          <Textarea value={body} onChange={(e) => setBody(e.target.value)} required />
        </div>
        <Button type="submit">Add unpublished</Button>
      </form>
      <ul className="mt-8 space-y-3">
        {rows.map((r) => (
          <li key={r.id} className="rounded-xl border border-cream/10 p-4">
            <p className="text-cream">{r.author_name}</p>
            <p className="mt-1 text-sm text-sand">{r.body}</p>
            <p className="mt-2 text-xs text-muted">{r.published ? "Published" : "Unpublished"}</p>
          </li>
        ))}
        {rows.length === 0 ? <p className="text-sm text-muted">None yet — as it should be until real notes arrive.</p> : null}
      </ul>
    </div>
  );
}
