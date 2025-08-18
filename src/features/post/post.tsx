"use client";
import { useSession } from "next-auth/react";

export default function Profile() {
  const { data: session } = useSession();

  return (
    <div>
      <h1>Profile Page</h1>
      {/* {session ? (
        <div>
          <p>Welcome, {session.user.name}!</p>
          <img src={session.user.image} alt={session.user.name} />
        </div>
      ) : (
        <p>Please log in to see your profile.</p>
      )} */}
      <p>Email: {session?.user.email}</p>
      <p>User ID: {session?.user.id}</p>
      <p>Session Type: {session?.user.type}</p>
      <p>Session Image: {session?.user.image}</p>
      <p>Session Name: {session?.user.name}</p>
      <p>Session Email: {session?.user.email}</p>
    </div>
  );
}
