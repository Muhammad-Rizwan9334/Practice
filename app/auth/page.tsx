"use client";

import axios from "axios";
import { title } from "process";
import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
};

export default function Page() {
  const [user, setUser] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUser(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);


  return (
    <>
      <h2 className="text-xl font-bold mb-4">Fetching user data</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        user.map((u) => (
          <div key={u.id} className="mb-2">
            <p>Name: {u.name}</p>
          </div>
        ))
      )}

      <button
        onClick={async()=>{
          
          const res =await axios.post("https://jsonplaceholder.typicode.com/users",{Name:"Muhammad Rizwan",Email:"rizwan@gmail.com"})
          console.log(res.data);
        }}
        className="bg-blue-500 text-white px-10 py-2 mt-4 rounded"
      >
        Send Data
      </button>
    </>
  );
}