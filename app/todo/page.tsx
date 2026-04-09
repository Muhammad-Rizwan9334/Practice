"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
useRouter;
export default function TodoList() {
  const router = useRouter();
  return (
    <div className="max-w-full p-6">
      <div className="flex justify-between items-cente mb-8">
        <h1 className="text-3xl font-bold mb-8">My Todos</h1>
        <Button
          className="bg-blue-500 px-8 rounded-full hover:bg-blue:600"
          onClick={() => router.push("todo/create")}
        >
          Create
        </Button>
      </div>
    </div>
  );
}
