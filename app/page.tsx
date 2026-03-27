import Link from "next/link";


export default function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Link href="/login">Login</Link>
      <br />
      <Link href="/dashboard">Dashboard</Link>
    </div>
  );
}
