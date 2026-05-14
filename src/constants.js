export const COLOR_DARK = "#383838";
export const COLOR_NAVY = "#1c4980";

export const ROLES = ["Admin", "Editor", "Viewer"];

export const ROLE_COLORS = {
  Admin:  "#1c4980",
  Editor: "#2d7dd2",
  Viewer: "#7fb3e8",
};

export const ROLE_BADGE = {
  Admin:  { bg: "rgba(28,73,128,.22)",   text: "#60a5fa" },
  Editor: { bg: "rgba(45,125,210,.18)",  text: "#67c3f3" },
  Viewer: { bg: "rgba(127,179,232,.14)", text: "#a5c8e8" },
};

export const INITIAL_USERS = [
  { id: 1, name: "Moksh",  email: "moksh@gmail.com",   role: "Admin"  },
  { id: 2, name: "Priya Mehta",  email: "priya@gmail.com",  role: "Editor" },
  { id: 3, name: "Abhik",   email: "abhik@gmail.com", role: "Viewer" },
  { id: 4, name: "Dushyant",     email: "dushyant@gmail.com",    role: "Editor" },
  { id: 5, name: "Maya Patel",   email: "maya@gmail.com",   role: "Viewer" },
  { id: 6, name: "Saurabh",    email: "saurabh@gmail.com",  role: "Admin"  },
  { id: 7, name: "Vikash",      email: "vikash@gmail.com",   role: "Viewer" },
  { id: 8, name: "Umesh",    email: "umesh@gmail.com",   role: "Editor" },
];

export const PAGE_SIZE = 5;
