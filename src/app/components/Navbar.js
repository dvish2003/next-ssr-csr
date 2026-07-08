import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="mx-4 rounded-4xl border border-black/10 bg-white/90 p-4 text-black shadow-sm backdrop-blur-3xl sticky top-3 flex items-center justify-between font-mono font-extrabold uppercase">
      <div>
        <h1 className="text-2xl sm:text-3xl">Next.JS</h1>
      </div>
      <div>
        <ul className="flex gap-4 sm:gap-5">
          <li>
            <Link href="/" className="text-sm sm:text-xl hover:underline hover:text-gray-600">
              Home
            </Link>
          </li>
          <li>
            <Link href="/page/about" className="text-sm sm:text-xl hover:underline hover:text-gray-600">
              About
            </Link>
          </li>
          <li>
            <Link href="/page/project" className="text-sm sm:text-xl hover:underline hover:text-gray-600">
              Project
            </Link>
          </li>
          <li>
            <Link href="/page/contact" className="text-sm sm:text-xl hover:underline hover:text-gray-600">
              Contact
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <ul className="flex gap-2 sm:gap-5">
          <li>
            <Link
              href="/login"
              className="rounded-4xl border border-black bg-white px-3 py-2 text-sm text-black hover:bg-black hover:text-white sm:px-6 sm:text-xl"
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              href="/register"
              className="rounded-4xl border border-black bg-white px-3 py-2 text-sm text-black hover:bg-black hover:text-white sm:px-6 sm:text-xl"
            >
              Register
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
