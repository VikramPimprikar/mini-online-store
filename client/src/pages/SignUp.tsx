
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../api";

function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Signup failed.");

      navigate("/signin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-lime-700">Join NOVA Fit</p>
        <h1 className="mt-2 text-3xl font-bold">Create an account</h1>
        <p className="mt-2 text-gray-600">Join NOVA Fit today.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <label htmlFor="name" className="block">Full name</label>
          <input
            id="name"
            className="w-full rounded-lg border p-3"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="email" className="block">Email address</label>
          <input
            id="email"
            className="w-full rounded-lg border p-3"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password" className="block">Password</label>
          <input
            id="password"
            className="w-full rounded-lg border p-3"
            type="password"
            placeholder="Password (minimum 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          {error && <p role="alert" className="rounded bg-red-50 p-3 text-red-700">{error}</p>}

          <button
            className="w-full rounded-lg bg-lime-400 p-3 font-semibold hover:bg-lime-300 disabled:opacity-50"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-5 text-sm">
          Already have an account?{" "}
          <Link to="/signin" className="font-semibold text-lime-800 underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

export default SignUp;
