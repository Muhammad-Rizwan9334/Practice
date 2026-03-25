"use client";

import { useRouter } from "next/navigation";

export default function users() {
    const router=useRouter()
  const data = [
    {
      id: 1,
      name: "Muhammad Rizwan",
      email: "rizwan@gmail.com",
      skills: "react-native",
    },
    { 
        id: 2, 
        name: "Muhammad Ali", 
        email: "ali@gmail.com", 
        skills: "react.js" 
    },
    {
      id: 3,
      name: "Muhammad Bilal",
      email: "bilal@gmail.com",
      skills: "Python",
    },
    {
      id: 4,
      name: "Muhammad Danish",
      email: "danish@gmail.com",
      skills: "mySql",
    },
    {
      id: 5,
      name: "Muhammad Ismail",
      email: "ismail@gmail.com",
      skills: "Designer",
    },
    {
      id: 6,
      name: "Muhammad Rehan",
      email: "rehan@gmail.com",
      skills: "Ai Developer",
    },
    {
      id: 7,
      name: "Muhammad Tariq",
      email: "tariq@gmail.com",
      skills: "Blogging",
    },
    {
      id: 8,
      name: "Muhammad Fahad",
      email: "fahad@gmail.com",
      skills:"networking",
    },


  ];
  return (
    <div className="min-h-screen bg-gray-100 text-center p-10">
      <h1 className="text-3xl font-bold mb-8 text-center"> Users List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((user) => (
          <div onClick={()=>router.push(`/users/${user.id}?name=${user.name}&email=${user.email}&skills=${user.skills}`)}
            key={user.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>

            <span className="inline-block mt-3 px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full">{user.skills}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
