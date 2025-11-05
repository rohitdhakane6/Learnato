import { authClient } from "../../lib/auth-client";
import { Button } from "../../components/ui/button";

export default function AuthPage() {
  const { data: session } = authClient.useSession();

  async function handleSignOut() {
    await authClient.signOut();
    window.location.reload();
  }

  if (session?.user) {
    return (
      <div style={{ display: "grid", gap: 12 }}>
        <div>
          You are signed in as {session.user.email || session.user.name}
        </div>
        <Button onClick={handleSignOut}>Sign out</Button>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div>Sign in to post and interact.</div>
      <Button onClick={() => (window.location.href = "/api/auth/sign-in")}>
        Sign in
      </Button>
    </div>
  );
}
