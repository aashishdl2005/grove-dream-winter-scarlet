import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminDeleteFaqFn, adminListFaqsFn, adminSaveFaqFn } from "@/lib/server/fns";
import type { Faq } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/faq")({ component: Page });

function Page() {
  const [rows, setRows] = useState<Faq[]>([]);
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  useEffect(() => {
    void adminListFaqsFn().then(setRows);
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl">FAQ</h1>
      <form
        className="mt-6 max-w-xl space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          await adminSaveFaqFn({ data: { question: q, answer: a, published: true, display_order: rows.length + 1 } });
          toast.success("FAQ added");
          setQ("");
          setA("");
          setRows(await adminListFaqsFn());
        }}
      >
        <div>
          <Label>Question</Label>
          <Input value={q} onChange={(e) => setQ(e.target.value)} required />
        </div>
        <div>
          <Label>Answer</Label>
          <Textarea value={a} onChange={(e) => setA(e.target.value)} required />
        </div>
        <Button type="submit">Add</Button>
      </form>
      <ul className="mt-8 space-y-4">
        {rows.map((f) => (
          <li key={f.id} className="rounded-xl border border-cream/10 p-4">
            <p className="font-display text-xl">{f.question}</p>
            <p className="mt-2 text-sm text-sand">{f.answer}</p>
            <button
              type="button"
              className="mt-3 text-xs text-sand"
              onClick={async () => {
                await adminDeleteFaqFn({ data: { id: f.id } });
                setRows(await adminListFaqsFn());
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
