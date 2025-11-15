"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";

export default function Home() {
  const { data: session } = useSession();
  const [info, setInfo] = useState(null);

  const fetchInfo = async () => {
    const r = await fetch("/api/gmail/info");
    setInfo(await r.json());
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Gmail Labels & Filters</h1>
      {!session && <button onClick={() => signIn("google")}>Sign in with Google</button>}
      {session && (
        <>
          <div>
            Signed in as {session.user?.email}
            <button onClick={() => signOut()} style={{ marginLeft: 8 }}>Sign out</button>
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={fetchInfo}>Load Labels & Filters</button>
            <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{info ? JSON.stringify(info, null, 2) : ""}</pre>
          </div>
        </>
      )}
    </main>
  );
}
