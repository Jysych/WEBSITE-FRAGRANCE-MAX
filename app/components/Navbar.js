import Link from "next/link";
import Image from "next/image";
import "./Navbar.css"; // We'll style it separately

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link href="/">
          <Image src="/logo.png" alt="Fragrance Max Logo" width={50} height={50} />
        </Link>

        {/* Nav Links */}
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}
