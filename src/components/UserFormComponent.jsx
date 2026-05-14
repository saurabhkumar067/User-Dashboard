import { useState } from "react";
import { ROLES, COLOR_NAVY } from "../constants";

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label
        className="text-xs font-semibold uppercase tracking-widest"
        style={{ color: "#8fa8c8" }}
      >
        {label}
      </label>
      {children}
      {error && (
        <span className="text-xs" style={{ color: "#f87171" }}>
          {error}
        </span>
      )}
    </div>
  );
}

const inputBase = {
  height: 48,
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.13)",
};

const inputClass =
  "w-full rounded-xl px-4 text-white outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-400/60 text-sm";

function Spinner() {
  return (
    <svg
      className="animate-spin-custom w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12" cy="12" r="10"
        stroke="currentColor" strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8z"
      />
    </svg>
  );
}

function validate(form) {
  const errors = {};
  if (!form.name.trim())  errors.name  = "Name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address";
  if (!form.role) errors.role = "Please select a role";
  return errors;
}

export default function UserFormComponent({ onSubmit, onClose }) {
  const [form,       setForm]       = useState({ name: "", email: "", role: "" });
  const [errors,     setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    const errs = validate(form);
    if (Object.keys(errs).length) return setErrors(errs);
    setSubmitting(true);
    setTimeout(() => {
      onSubmit(form);
      setSubmitting(false);
    }, 600);
  };

  return (
    <div className="flex flex-col gap-5">
      <Field label="Full Name" error={errors.name}>
        <input
          className={inputClass}
          style={inputBase}
          placeholder="e.g. Jane Smith"
          value={form.name}
          onChange={set("name")}
        />
      </Field>

      <Field label="Email Address" error={errors.email}>
        <input
          type="email"
          className={inputClass}
          style={inputBase}
          placeholder="jane@company.com"
          value={form.email}
          onChange={set("email")}
        />
      </Field>

      <Field label="Role" error={errors.role}>
        <select
          className={`${inputClass} cursor-pointer`}
          style={inputBase}
          value={form.role}
          onChange={set("role")}
        >
          <option value="" disabled>Select a role…</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </Field>

      <div className="flex gap-3 pt-1">
        <button
          onClick={onClose}
          className="flex-1 rounded-xl font-semibold text-sm transition-all duration-200 hover:bg-white/10"
          style={{
            height: 48,
            border: "1px solid rgba(255,255,255,0.18)",
            color: "#aac4e0",
            background: "transparent",
          }}
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="flex-1 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:brightness-110 active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
          style={{ height: 48, background: COLOR_NAVY, border: "none" }}
        >
          {submitting ? <><Spinner />Adding…</> : "Add User"}
        </button>
      </div>
    </div>
  );
}
