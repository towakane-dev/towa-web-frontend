import { headers } from "next/headers";

interface SessionUser {
  id: string;
  email?: string;
  name?: string;
}

interface ServerSession {
  user?: SessionUser;
}

export async function getServerSession(): Promise<ServerSession | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    return null;
  }

  const incomingHeaders = await headers();
  const cookie = incomingHeaders.get("cookie");
  if (!cookie) {
    return null;
  }

  try {
    const res = await fetch(`${apiUrl}/api/auth/get-session`, {
      headers: { cookie },
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as ServerSession | null;
    return data?.user ? data : null;
  } catch {
    return null;
  }
}
