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
    getProfile(token).then(data => {
      setUser(data);
      setForm({ name: data.name || "", email: data.email || "", phone: data.phone || "", address: data.address || "" });
      localStorage.setItem("user", JSON.stringify(data));
    }).catch(() => setMessage("Unable to load profile."))
      .finally(() => setLoading(false));
  }, [token]);

  if (!token) return <Navigate to="/signin" replace />;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setMessage("Enter a name and valid email.");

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

  const fields = [
    ["name", "Full Name"], ["email", "Email Address"],
    ["phone", "Phone Number"], ["address", "Full Address"],
  ] as const;

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">My Profile</h1>
      <p>Manage your NOVAFIT account.</p>

      <section className="my-5 border p-5">
        <h2 className="mb-4 text-xl font-bold">Personal Information</h2>
        {message && <p>{message}</p>}
        {loading ? <p>Loading profile...</p> : editing ? (
          <form onSubmit={handleSubmit}>
            {fields.map(([key, label]) => (
              <label key={key} className="my-3 block">
                {label}
                {key === "address" ? (
                  <textarea className="w-full border p-2" value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })} />
                ) : (
                  <input className="w-full border p-2"
                    type={key === "email" ? "email" : "text"} value={form[key]}
                    required={key === "name" || key === "email"}
                    onChange={e => setForm({ ...form, [key]: e.target.value })} />
                )}
              </label>
            ))}
            <button disabled={saving} className="bg-lime-400 p-2">
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" className="ml-2 border p-2"
              onClick={() => {
                setForm({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "", address: user?.address || "" });
                setEditing(false);
                setMessage("");
              }}>Cancel</button>
          </form>
        ) : (
          <>
            {fields.map(([key, label]) => (
              <p key={key} className="my-4">
                <strong>{label}:</strong> {user?.[key] || "Not provided"}
              </p>
            ))}
            <button className="bg-lime-400 p-2" onClick={() => { setEditing(true); setMessage(""); }}>
              Edit Profile
            </button>
          </>
        )}
      </section>

      <Link to="/products" className="underline">Continue Shopping →</Link>
    </main>
  );
}

export default Profile;