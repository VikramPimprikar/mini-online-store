
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../api";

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
      const response = await fetch(`${API_URL}/api/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Sign in failed.");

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
    <main className="mx-auto max-w-md p-6">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-lime-700">Your account</p>
        <h1 className="mt-2 text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-gray-600">Sign in to NOVA Fit.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <label htmlFor="email" className="block">Email address</label>
          <input
            id="email"
            className="w-full rounded-lg border p-3"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password" className="block">Password</label>
          <input
            id="password"
            className="w-full rounded-lg border p-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p role="alert" className="rounded bg-red-50 p-3 text-red-700">{error}</p>}

          <button
            className="w-full rounded-lg bg-lime-400 p-3 font-semibold hover:bg-lime-300 disabled:opacity-50"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-5 text-sm">
          New to NOVA Fit? <Link to="/signup" className="font-semibold text-lime-800 underline">Create an account</Link>
        </p>
      </div>
    </main>
  );
}

export default SignIn;
