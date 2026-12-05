
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:4000/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Sign in failed.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-5 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-lime-700">Your account</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Welcome back</h1>
      <p className="mt-2 text-slate-600">Sign in to NOVA Fit.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label htmlFor="signin-email" className="block text-sm font-medium text-slate-700">
          Email address
        </label>
        <input
          id="signin-email"
          className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="signin-password" className="block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          id="signin-password"
          className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <button
          className="w-full rounded-lg bg-lime-400 p-3 font-semibold text-slate-950 hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
          type="submit"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-5 text-sm">
        New to NOVA Fit?{" "}
        <Link to="/signup" className="font-semibold text-lime-800 underline underline-offset-2">
          Create an account
        </Link>
      </p>
      </div>
    </main>
  );
}

export default SignIn;
