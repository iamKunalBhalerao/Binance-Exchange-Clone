import { useSignIn, useSignUp } from "@/hooks/useAuth";
import { useSession } from "@/hooks/useSession";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";

type AuthFormProps = {
  mode: "signin" | "signup";
};

function AuthForm({ mode }: AuthFormProps) {
  const isSignUp = mode === "signup";
  const { user, isPending } = useSession();
  const signup = useSignUp();
  const signin = useSignIn();
  const auth = isSignUp ? signup : signin;
  const location = useLocation();

  const destination = location.state?.from ?? "/profile";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    auth.mutate(new FormData(e.currentTarget));
  }

  if (isPending) return <p className="text-zinc-400">Checking session…</p>;
  if (user) return <Navigate to={destination} replace />;

  return (
    <>
      <section className="panel mx-auto max-w-lg">
        <h1 className="page-title">
          {isSignUp ? "Create an account" : "Log in"}
        </h1>

        <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
          {isSignUp && (
            <label className="field">
              Username
              <input
                name="username"
                autoComplete="username"
                minLength={2}
                maxLength={30}
                required
              />
            </label>
          )}

          <label className="field">
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label className="field">
            Password
            <input
              name="password"
              type="password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              minLength={8}
              maxLength={72}
              required
            />
          </label>

          {auth.isError && (
            <p role="alert" className="error">
              {auth.error.message}
            </p>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={auth.isPending}
          >
            {auth.isPending
              ? "Please wait…"
              : isSignUp
                ? "Create account"
                : "Log in"}
          </button>
        </form>
        <p className="mt-5 text-sm text-zinc-400">
          {isSignUp ? "Already have an account? " : "New to Exchange? "}
          <Link
            className="text-zinc-100 underline"
            to={isSignUp ? "/auth/signin" : "/auth/signup"}
          >
            {isSignUp ? "Log in" : "Sign up"}
          </Link>
        </p>
      </section>
    </>
  );
}

export default AuthForm;
