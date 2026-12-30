import React from "react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="flex h-full items-center justify-center px-6 text-center text-white">
      <div>
        <p className="text-sm font-semibold tracking-[0.3em] text-gray-500">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
        <p className="mt-2 text-gray-400">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block text-sm font-medium text-yellow-400 hover:text-yellow-300"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
