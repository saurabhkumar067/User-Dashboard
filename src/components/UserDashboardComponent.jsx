import { useState, useCallback, useMemo } from "react";
import { useUserService } from "../hooks/useUserService";
import Modal    from "./Modal";
import RoleChart from "./RoleChart";
import UserTable from "./UserTable";
import StatCard  from "./StatCard";
import { COLOR_NAVY } from "../constants";

export default function UserDashboardComponent() {
  const { users, addUser } = useUserService();
  const [modalOpen, setModalOpen] = useState(false);
  const [newUserId, setNewUserId] = useState(null);

  const handleAddUser = useCallback(
    (formData) => {
      const newUser = addUser(formData);
      setNewUserId(newUser.id);
      setTimeout(() => setNewUserId(null), 2000);
      setModalOpen(false);
    },
    [addUser]
  );

  const stats = useMemo(
    () => [
      { label: "Total Users", value: users.length,                                   icon: "👥", accent: "#60a5fa" },
      { label: "Admins",      value: users.filter((u) => u.role === "Admin").length,  icon: "🛡️", accent: "#1c4980" },
      { label: "Editors",     value: users.filter((u) => u.role === "Editor").length, icon: "✏️", accent: "#2d7dd2" },
      { label: "Viewers",     value: users.filter((u) => u.role === "Viewer").length, icon: "👁️", accent: "#7fb3e8" },
    ],
    [users]
  );

  return (
    <>
      <div
        className="min-h-screen"
        style={{
          background:
            "linear-gradient(160deg, #1a2f4a 0%, #2e2e2e 60%, #1e1e1e 100%)",
          fontFamily: "'DM Sans', sans-serif",
          color: "white",
        }}
      >
        <header
          className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between"
          style={{
            background: "rgba(28,44,66,0.88)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white"
              style={{ background: COLOR_NAVY }}
            >
              UD
            </div>
            <div>
              <h1
                className="font-bold text-lg leading-none"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                User Dashboard
              </h1>
              <p className="text-xs mt-0.5" style={{ color: "#7fa8cc" }}>
                Manage &amp; monitor team members
              </p>
            </div>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 rounded-xl font-semibold text-sm text-white
                       transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{
              height: 48,
              background: COLOR_NAVY,
              border: "1px solid rgba(255,255,255,0.15)",
              fontFamily: "'DM Sans', sans-serif",
              cursor: "pointer",
            }}
          >
            <span className="text-base leading-none">＋</span>
            Add User
          </button>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-1">
              <RoleChart users={users} />
            </div>

            <div className="xl:col-span-2">
              <UserTable users={users} newUserId={newUserId} />
            </div>
          </div>
        </main>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddUser}
      />
    </>
  );
}
