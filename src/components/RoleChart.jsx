import { useMemo } from "react";
import {
  PieChart, Pie, Cell,
  Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";
import { ROLES, ROLE_COLORS } from "../constants";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, payload: p } = payload[0];
  return (
    <div
      className="rounded-xl px-4 py-3 shadow-xl text-sm"
      style={{
        background: "#1a3250",
        border: "1px solid rgba(255,255,255,0.12)",
        color: "white",
      }}
    >
      <p className="font-bold">{name}</p>
      <p style={{ color: "#93c5fd" }}>
        {value} user{value !== 1 ? "s" : ""} ({p.percent}%)
      </p>
    </div>
  );
}

export default function RoleChart({ users }) {
  // Derive chart data from the live users array
  const data = useMemo(() => {
    const counts = { Admin: 0, Editor: 0, Viewer: 0 };
    users.forEach((u) => { if (counts[u.role] !== undefined) counts[u.role]++; });
    const total = users.length;
    return ROLES.map((r) => ({
      name:    r,
      value:   counts[r],
      percent: total > 0 ? Math.round((counts[r] / total) * 100) : 0,
    }));
  }, [users]);

  return (
    <div
      className="rounded-2xl p-6 flex flex-col h-full"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <h2
        className="font-bold text-base mb-0.5"
        style={{ fontFamily: "'Syne', sans-serif" }}
      >
        Role Distribution
      </h2>
      <p className="text-xs mb-4" style={{ color: "#7fa8cc" }}>
        Live breakdown of user roles
      </p>

      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="50%"
            innerRadius={52}
            outerRadius={88}
            paddingAngle={3}
            dataKey="value"
            animationBegin={0}
            animationDuration={700}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={ROLE_COLORS[entry.name]} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ color: "#aac4e0", fontSize: 12 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-4 flex flex-col gap-2.5">
        {data.map((d) => (
          <div
            key={d.name}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: ROLE_COLORS[d.name] }}
              />
              <span className="text-xs" style={{ color: "#aac4e0" }}>
                {d.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="h-1 rounded-full"
                style={{
                  width: Math.max(20, d.percent * 1.3),
                  background: ROLE_COLORS[d.name],
                  opacity: 0.5,
                  transition: "width 0.5s ease",
                }}
              />
              <span
                className="text-xs font-semibold w-9 text-right"
                style={{ color: "#e2f0ff" }}
              >
                {d.percent}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
