import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminAddUserFn, adminListUsersFn, adminRemoveUserFn } from "@/lib/server/fns";
import type { AdminUserRow } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/users")({ component: Page });

function Page() {
  const [rows, setRows] = useState<AdminUserRow[]>([]);
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  useEffect(() => {
    void adminListUsersFn().then(setRows);
  }, []);
  return (
    <div>
      <h1 className="font-display text-4xl">Admin users</h1>
      <p className="mt-2 text-sm text-sand">The first person to sign in becomes owner. Additional admins are added by user id from Better Auth.</p>
      <form
        className="mt-6 max-w-lg space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await adminAddUserFn({ data: { user_id: userId, email, role: "admin" } });
            toast.success("Admin added");
            setRows(await adminListUsersFn());
          } catch {
            toast.error("Only the owner can add admins");
          }
        }}
      >
        <div>
          <Label>User id</Label>
          <Input value={userId} onChange={(e) => setUserId(e.target.value)} required />
        </div>
        <div>
          <Label>Email</Label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <Button type="submit">Add admin</Button>
      </form>
      <ul className="mt-8 divide-y divide-cream/10">
        {rows.map((u) => (
          <li key={u.user_id} className="flex items-center justify-between py-3 text-sm">
            <span>
              {u.email || u.user_id} · {u.role}
            </span>
            <button
              type="button"
              className="text-sand"
              onClick={async () => {
                const res = await adminRemoveUserFn({ data: { user_id: u.user_id } });
                if ("error" in res && res.error) toast.error(res.error);
                setRows(await adminListUsersFn());
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
