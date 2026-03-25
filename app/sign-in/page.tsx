"use client";

import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  return (
    <>
      <h1>Sign-in Page</h1>
      <button onClick={() => router.push("/Login")}>
        Click me!
      </button>
    </>
  );
}