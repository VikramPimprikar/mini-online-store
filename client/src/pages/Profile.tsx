import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getProfile, updateProfile } from "../api";
import type { UserProfile } from "../types";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100";

const EDIT_FIELDS: { key: "name" | "email" | "phone" | "address"; label: string; type?: string; placeholder: string; required?: boolean }[] = [
  { key: "name", label: "Full Name", type: "text", placeholder: "Enter your full name", required: true },
  { key: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true },
  { key: "phone", label: "Phone Number", type: "tel", placeholder: "Enter your phone number" },
  { key: "address", label: "Full Address", placeholder: "Enter your street address, city, state, and PIN code" },
];

const toForm = (u: UserProfile | null) => ({
  name: u?.name || "",
  email: u?.email || "",
  phone: u?.phone || "",
  address: u?.address || "",
});

function getSavedUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem("user");
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const initialUser = getSavedUser();

  const [user, setUser] = useState<UserProfile | null>(initialUser);
  const [form, setForm] = useState(() => toForm(initialUser));
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(Boolean(token));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!token) return;
    getProfile(token)
      .then((profile) => {
        setUser(profile);
        setForm(toForm(profile));
        localStorage.setItem("user", JSON.stringify(profile));
      })
      .catch((err) => {
        const status = (err as { status?: number }).status;
        if (status === 401 || status === 404) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/signin", { replace: true });
          return;
        }
        setError(err instanceof Error ? err.message : "Unable to load profile.");
      })
      .finally(() => setLoading(false));
  }, [token, navigate]);

  if (!token) return <Navigate to="/signin" replace />;

  function toggleEdit(editing: boolean) {
    setForm(toForm(user));
    setError("");
    if (editing) setSuccessMessage("");
    setIsEditing(editing);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    setError("");
    setSuccessMessage("");

    if (!form.name.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSaving(true);
    try {
      const updated = await updateProfile(token, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
      setUser(updated);
      setForm(toForm(updated));
      localStorage.setItem("user", JSON.stringify(updated));
      setIsEditing(false);
      setSuccessMessage("Profile updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-[60vh] bg-slate-50 px-5 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-lime-700">Your account</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">My Profile</h1>
            <p className="mt-2 text-slate-600">Manage your personal details for your NOVA Fit account.</p>
          </div>
          {!isEditing && !loading && (
            <button type="button" onClick={() => toggleEdit(true)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:border-lime-500 hover:bg-lime-50">
              Edit Profile
            </button>
          )}
        </div>

        {successMessage && <p role="status" className="mt-6 rounded-lg bg-lime-50 p-3 text-sm font-medium text-lime-800">{successMessage}</p>}
        {error && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {loading && !user ? (
          <p className="mt-8 text-slate-600">Loading profile...</p>
        ) : isEditing ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {EDIT_FIELDS.map((field) => (
              <div key={field.key}>
                <label htmlFor={`profile-${field.key}`} className="mb-1 block text-sm font-medium text-slate-700">{field.label}</label>
                {field.key === "address" ? (
                  <textarea id="profile-address" rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder={field.placeholder} className={INPUT_CLASS} />
                ) : (
                  <input id={`profile-${field.key}`} type={field.type} value={form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} placeholder={field.placeholder} required={field.required} className={INPUT_CLASS} />
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" disabled={saving} className="rounded-lg bg-lime-400 px-5 py-3 font-semibold text-slate-950 hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50">
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button type="button" onClick={() => toggleEdit(false)} disabled={saving} className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            {[["Full Name", user?.name], ["Email Address", user?.email], ["Phone Number", user?.phone], ["Full Address", user?.address]].map(([label, value]) => (
              <div key={label}>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="font-semibold whitespace-pre-line text-slate-900">{value || "Not provided"}</p>
              </div>
            ))}
          </div>
        )}

        <Link to="/products" className="mt-6 inline-block rounded-lg bg-lime-400 px-5 py-3 font-semibold text-slate-950 hover:bg-lime-300">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default Profile;
