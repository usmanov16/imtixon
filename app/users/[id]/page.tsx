
import React from "react";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;

};


export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; 

  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store", 
  });
  const user: User = await res.json();

  return (
    <main className="min-h-screen   p-10">
      <div className="max-w-xl mx-auto bg-gray-600 p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-4">{user.name}</h1>
        <p className="text-gray-400 mb-2">Username: {user.username}</p>
        <p className="text-gray-400 mb-2">Email: {user.email}</p>
        <p className="text-gray-400 mb-2">Phone: {user.phone}</p>
        <p className="text-gray-400 mb-2">Website: {user.website}</p>
        
      </div>
    </main>
  );
}
