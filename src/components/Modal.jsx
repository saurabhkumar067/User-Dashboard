import { lazy, Suspense, useEffect } from "react";

const UserFormComponent = lazy(() => import("./UserFormComponent"));

function FormSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-3">
      <svg
        className="animate-spin-custom w-7 h-7"
        style={{ color: "#4a9eda" }}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          className="opacity-25"
          cx="12" cy="12" r="10"
          stroke="currentColor" strokeWidth="4"
        />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
      </svg>
      <span className="text-sm" style={{ color: "#7fa8cc" }}>
        Loading form…
      </span>
    </div>
  );
}

export default function Modal({ open, onClose, onSubmit }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(0,0,0,0.72)",
        backdropFilter: "blur(6px)",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-modal-in"
        style={{
          background: "linear-gradient(145deg, #1e3a5f 0%, #152c47 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div>
            <h2
              className="text-white font-bold text-lg leading-none"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Add New User
            </h2>
            <p className="text-xs mt-1" style={{ color: "#7fa8cc" }}>
              Fill in the details below
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
            style={{ border: "none", background: "rgba(255,255,255,0.06)", cursor: "pointer" }}
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5">
          <Suspense fallback={<FormSkeleton />}>
            <UserFormComponent onSubmit={onSubmit} onClose={onClose} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
