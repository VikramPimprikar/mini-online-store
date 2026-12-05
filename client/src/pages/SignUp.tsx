import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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
      const response = await fetch("http://localhost:4000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed.");
      }

      navigate("/signin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-5 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-lime-700">Join NOVA Fit</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Create an account</h1>
      <p className="mt-2 text-slate-600">Join NOVA Fit today.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label htmlFor="signup-name" className="block text-sm font-medium text-slate-700">
          Full name
        </label>
        <input
          id="signup-name"
          className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          placeholder="Full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="signup-email" className="block text-sm font-medium text-slate-700">
          Email address
        </label>
        <input
          id="signup-email"
          className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="signup-password" className="block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          id="signup-password"
          className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          type="password"
          placeholder="Password (minimum 8 characters)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          required
        />

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <button
          className="w-full rounded-lg bg-lime-400 p-3 font-semibold text-slate-950 hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p className="mt-5 text-sm">
        Already have an account?{" "}
        <Link to="/signin" className="font-semibold text-lime-800 underline underline-offset-2">
          Sign in
        </Link>
      </p>
      </div>
    </main>
  );
}

export default SignUp;
