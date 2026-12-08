
import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { getProfile, updateProfile } from "../api";
import type { UserProfile } from "../types";

function Profile() {
  const token = localStorage.getItem("token") || "";
  const [user, setUser] = useState<UserProfile | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) return;
    getProfile(token)
      .then(data => {
        setUser(data);
        setForm({ name: data.name || "", email: data.email || "", phone: data.phone || "", address: data.address || "" });
        localStorage.setItem("user", JSON.stringify(data));
      })
      .catch(() => setMessage("Unable to load profile."))
      .finally(() => setLoading(false));
  }, [token]);

  if (!token) return <Navigate to="/signin" replace />;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setMessage("Enter a name and valid email.");
      return;
    }
    setSaving(true);
    try {
      const data = await updateProfile(token, form);
      setUser(data);
      localStorage.setItem("user", JSON.stringify(data));
      setEditing(false);
      setMessage("Profile updated successfully.");
    } catch {
      setMessage("Unable to update profile.");
    } finally {
      setSaving(false);
    }
  }

  function cancelEdit() {
    setForm({
      name: user?.name || "", email: user?.email || "",
      phone: user?.phone || "", address: user?.address || ""
    });
    setEditing(false);
    setMessage("");
  }

  const fields = [
    { key: "name", label: "Full Name" },
    { key: "email", label: "Email Address" },
    { key: "phone", label: "Phone Number" },
    { key: "address", label: "Full Address" }
  ] as const;

  const inputStyle = "mt-1 w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 focus:border-lime-500 focus:outline-none";

  return (
    <main className="mx-auto max-w-2xl px-5 py-10 text-gray-800">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-widest text-lime-700">NOVAFIT ACCOUNT</p>
        <h1 className="mt-2 text-3xl font-bold">My Profile</h1>
        <p className="mt-2 text-gray-500">Manage your personal information.</p>
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 flex items-center gap-4 border-b pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lime-100 text-2xl font-bold text-lime-800">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-xl font-bold">{user?.name || "Your Account"}</h2>
            <p className="text-sm text-gray-500">Personal Information</p>
          </div>
        </div>

        {message && <p className="mb-4 rounded-lg bg-lime-50 p-3 text-sm">{message}</p>}

        {loading ? <p className="py-6 text-gray-500">Loading profile...</p> : editing ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(field => (
              <label key={field.key} className="block text-sm font-medium">
                {field.label}
                {field.key === "address" ? (
                  <textarea className={inputStyle} rows={3} value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })} />
                ) : (
                  <input className={inputStyle} type={field.key === "email" ? "email" : "text"}
                    value={form[field.key]} required={field.key === "name" || field.key === "email"}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })} />
                )}
              </label>
            ))}
            <button disabled={saving} className="rounded-lg bg-lime-400 px-5 py-3 font-semibold hover:bg-lime-500 disabled:opacity-60">
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" onClick={cancelEdit} className="ml-2 rounded-lg border px-5 py-3 hover:bg-gray-50">Cancel</button>
          </form>
        ) : (
          <>
            <div className="divide-y divide-gray-100">
              {fields.map(field => (
                <div key={field.key} className="py-4">
                  <p className="mb-1 text-sm text-gray-500">{field.label}</p>
                  <p className="break-words font-medium">{user?.[field.key] || "Not provided"}</p>
                </div>
              ))}
            </div>
            <button onClick={() => { setEditing(true); setMessage(""); }}
              className="mt-5 rounded-lg bg-lime-400 px-5 py-3 font-semibold hover:bg-lime-500">
              Edit Profile
            </button>
          </>
        )}
      </section>

      <Link to="/products" className="mt-6 inline-flex font-medium text-gray-700 hover:text-lime-700">
        ← Continue Shopping
      </Link>
    </main>
  );
}

export default Profile;
