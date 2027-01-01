import { useSignOut } from "@/hooks/useAuth";
import { useSession } from "@/hooks/useSession";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";

function Navbar() {
  const { user, isPending } = useSession();
  const signOut = useSignOut();

  return (
    <>
      <header className="border-b border-zinc-800">
        <nav className="shell flex min-h-16 flex-wrap items-center gap-5 py-3">
          <Link to="/" className="text-xl font-bold tracking-tight">
            Exchange<span className="text-lime-300">.</span>
          </Link>

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link text-white" : "nav-link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/stocks"
            className={({ isActive }) =>
              isActive ? "nav-link text-white" : "nav-link"
            }
          >
            Stocks
          </NavLink>

          <div className="ml-auto flex flex-wrap items-center gap-4">
            {isPending ? (
              <span className="nav-link">Checking session…</span>
            ) : user ? (
              <>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    isActive ? "nav-link text-white" : "nav-link"
                  }
                >
                  {user.username}
                </NavLink>
                <button
                  className="btn-secondary"
                  onClick={() => signOut.mutate()}
                  disabled={signOut.isPending}
                >
                  {signOut.isPending ? "Logging out…" : "Logout"}
                </button>
              </>
            ) : (
              <>
                <NavLink to="/auth/signin" className="nav-link">
                  Login
                </NavLink>
                <NavLink to="/auth/signup" className="btn-primary">
                  Signup
                </NavLink>
              </>
            )}
          </div>
        </nav>

        {signOut.error && (
          <p role="alert" className="shell error pb-3">
            {signOut.error.message}
          </p>
        )}
      </header>
    </>
  );
}

export default Navbar;
