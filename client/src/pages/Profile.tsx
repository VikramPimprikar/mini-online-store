import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getProfile, updateProfile } from "../api";
import type { UserProfile } from "../types";

const fields = [
  ["name", "Full Name", "text"],
  ["email", "Email Address", "email"],
  ["phone", "Phone Number", "tel"],
  ["address", "Full Address", "text"],
] as const;

function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(Boolean(token));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) return;

    getProfile(token)
      .then((data) => {
        setUser(data);
        setForm({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
        });
        localStorage.setItem("user", JSON.stringify(data));
      })
      .catch((err) => {
        if ([401, 404].includes(err.status)) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/signin", { replace: true });
        } else {
          setMessage(err.message || "Unable to load profile.");
        }
      })
      .finally(() => setLoading(false));
  }, [token, navigate]);

  if (!token) return <Navigate to="/signin" replace />;

  function change(key: keyof typeof form, value: string) {
    setForm({ ...form, [key]: value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!form.name.trim()) return setMessage("Name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return setMessage("Enter a valid email.");

    setSaving(true);
    try {
      const updated = await updateProfile(token, form);
      setUser(updated);
      localStorage.setItem("user", JSON.stringify(updated));
      setEditing(false);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to save profile.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass = "w-full rounded-lg border p-3";

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-2 text-3xl font-bold">My Profile</h1>
      <p>Manage your NOVA Fit account.</p>

      {message && <p className="my-4">{message}</p>}
      {loading ? <p>Loading profile...</p> : editing ? (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {fields.map(([key, label, type]) => (
            <label key={key} className="block">
              {label}
              {key === "address" ? (
                <textarea className={inputClass} value={form.address}
                  onChange={(e) => change("address", e.target.value)} />
              ) : (
                <input className={inputClass} type={type}
                  value={form[key]} required={key === "name" || key === "email"}
                  onChange={(e) => change(key, e.target.value)} />
              )}
            </label>
          ))}
          <button disabled={saving} className="rounded-lg bg-lime-400 p-3">
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button type="button" disabled={saving}
            onClick={() => {
              setForm({
                name: user?.name || "",
                email: user?.email || "",
                phone: user?.phone || "",
                address: user?.address || "",
              });
              setEditing(false);
              setMessage("");
            }} className="ml-3 border p-3">
            Cancel
          </button>
        </form>
      ) : (
        <>
          {fields.map(([key, label]) => (
            <p key={key} className="my-4">
              <strong>{label}:</strong> {user?.[key] || "Not provided"}
            </p>
          ))}
          <button onClick={() => {
            setMessage("");
            setEditing(true);
          }} className="rounded-lg bg-lime-400 p-3">
            Edit Profile
          </button>
        </>
      )}

      <Link to="/products" className="ml-3 underline">
        Continue Shopping
      </Link>
    </main>
  );
}

export default Profile;
