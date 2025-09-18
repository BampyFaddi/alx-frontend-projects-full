import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-gray-100 p-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-xl font-bold">My ALX Project</h1>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-center">
          <Link href="/" className="hover:text-yellow-400 transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-yellow-400 transition-colors">
            About
          </Link>
          <Link href="/projects" className="hover:text-yellow-400 transition-colors">
            Projects
          </Link>
          <Link href="/contact" className="hover:text-yellow-400 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
