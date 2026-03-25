"use client";
import { useParams, useSearchParams } from "next/navigation";
export default function page() {
  const {id} = useParams();
  const searchParams=useSearchParams()
  const name =searchParams.get("name")
  const email =searchParams.get("email")
  const skills =searchParams.get("skills")


  return (
    <>
      <h2>User ID:{id}</h2>
      <h1>User name:{name}</h1>
      <p>User email:{email}</p>
      <span>User skills:{skills}</span>
    </>
  );
}
