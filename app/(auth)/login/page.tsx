import { headers } from "next/headers";
import { LogForm } from "./_components/Login-Form";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (session) {
    return redirect("/");
  }
  return (
    <div>
      <LogForm />
    </div>
  );
}
