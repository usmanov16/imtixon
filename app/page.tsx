import Link from "next/link";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

export default async function Page() {
  const users = await getUsers();

  return (
    <main className="p-10   min-h-screen">
      <h1 className="flex text-3xl font-bold mb-6 justify-center">Users</h1>
      <div className="grid  grid-cols-1 gap-6">
        
        {users.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`}>
            <div className="card cursor-pointer bg-gray-600    p-4  rounded">
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
          </Link>
        ))}

      </div>
    </main>
  );
}
