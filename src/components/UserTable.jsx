import { useState, useMemo, useEffect } from "react";
import { ROLES, ROLE_BADGE, PAGE_SIZE } from "../constants";

function RoleBadge({ role }) {
  const { bg, text } = ROLE_BADGE[role] || ROLE_BADGE.Viewer;
  return (
    <span
      className="text-xs font-bold px-3 py-1 rounded-full"
      style={{ background: bg, color: text }}
    >
      {role}
    </span>
  );
}

function Avatar({ name, role }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
      style={{
        background: `${ROLE_BADGE[role]?.bg ?? "rgba(127,179,232,.14)"}`,
        color:      `${ROLE_BADGE[role]?.text ?? "#a5c8e8"}`,
      }}
    >
      {initials}
    </div>
  );
}

function Pagination({ page, total, onChange }) {
  const btn = (label, target, disabled) => (
    <button
      key={label}
      onClick={() => !disabled && onChange(target)}
      disabled={disabled}
      className="rounded-lg text-xs font-medium transition-all hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed"
      style={{
        height: 34,
        padding: "0 12px",
        border: "1px solid rgba(255,255,255,0.12)",
        background: "transparent",
        color: "#aac4e0",
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      className="px-5 py-3 flex items-center justify-between flex-wrap gap-2"
      style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
    >
      <span className="text-xs" style={{ color: "#7fa8cc" }}>
        Page {page} of {total}
      </span>
      <div className="flex gap-1.5">
        {btn("← Prev", page - 1, page === 1)}
        {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className="w-8 rounded-lg text-xs font-semibold transition-all"
            style={{
              height: 34,
              border: p === page ? "none" : "1px solid rgba(255,255,255,0.12)",
              background: p === page ? "#1c4980" : "transparent",
              color: p === page ? "white" : "#aac4e0",
              cursor: "pointer",
            }}
          >
            {p}
          </button>
        ))}
        {btn("Next →", page + 1, page === total)}
      </div>
    </div>
  );
}

export default function UserTable({ users, newUserId }) {
  const [search,  setSearch]  = useState("");
  const [role,    setRole]    = useState("All");
  const [page,    setPage]    = useState(1);
  const [sortDir, setSortDir] = useState("asc");

  useEffect(() => { setPage(1); }, [search, role]);

  const filtered = useMemo(() => {
    return users
      .filter((u) => {
        const q  = search.toLowerCase();
        const ms = !q ||
          u.name.toLowerCase().includes(q)  ||
          u.email.toLowerCase().includes(q) ||
          u.role.toLowerCase().includes(q);
        return ms && (role === "All" || u.role === role);
      })
      .sort((a, b) =>
        sortDir === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
  }, [users, search, role, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows       = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const inputStyle = {
    height: 40,
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: 10,
    color: "white",
    outline: "none",
    fontSize: 13,
    padding: "0 12px",
  };

  return (
    <div
      className="rounded-2xl flex flex-col overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div
        className="px-5 py-4 flex flex-wrap gap-3 items-center justify-between"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div>
          <h2
            className="font-bold text-base"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            All Users
          </h2>
          <p className="text-xs" style={{ color: "#7fa8cc" }}>
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none"
              style={{ color: "#7fa8cc" }}
            >
              🔍
            </span>
            <input
              style={{ ...inputStyle, paddingLeft: 32, width: 180 }}
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            style={{ ...inputStyle, cursor: "pointer", paddingRight: 8 }}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="All">All Roles</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <th
                className="text-left px-5 py-3 text-xs uppercase tracking-wider font-semibold cursor-pointer select-none"
                style={{ color: "#7fa8cc" }}
                onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
              >
                Name
                <span className="ml-1 opacity-60">
                  {sortDir === "asc" ? "↑" : "↓"}
                </span>
              </th>
              {["Email", "Role"].map((h) => (
                <th
                  key={h}
                  className="text-left px-5 py-3 text-xs uppercase tracking-wider font-semibold"
                  style={{ color: "#7fa8cc" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-5 py-12 text-center text-sm"
                  style={{ color: "#7fa8cc" }}
                >
                  No users found matching your filters.
                </td>
              </tr>
            ) : (
              rows.map((user, i) => (
                <tr
                  key={user.id}
                  className={`tr-hover${user.id === newUserId ? " animate-row-pop" : ""}`}
                  style={{
                    borderBottom:
                      i < rows.length - 1
                        ? "1px solid rgba(255,255,255,0.05)"
                        : "none",
                    transition: "background 0.15s",
                  }}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} role={user.role} />
                      <span className="font-medium text-white">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5" style={{ color: "#aac4e0" }}>
                    {user.email}
                  </td>
                  <td className="px-5 py-3.5">
                    <RoleBadge role={user.role} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination page={page} total={totalPages} onChange={setPage} />
    </div>
  );
}
