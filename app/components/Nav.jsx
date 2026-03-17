import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">

        <Image src="/logo_registered-1.webp" width={120} height={40} alt="logo"/>

        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/">Products</Link>
          <Link href="/">Quality Standards</Link>
          <Link href="/">SDLC</Link>
          <Link href="/">TechStack</Link>
        </nav>

      </div>
    </header>
  );
}