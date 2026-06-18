// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// ── Stat card ──────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon }) {
  return (
    <div className="bg-white border border-ash rounded-xl p-6 flex items-center gap-5">
      <div className="w-11 h-11 bg-paper rounded-lg flex items-center justify-center text-ink shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-semibold text-ink">{value}</p>
        <p className="text-muted text-sm">{label}</p>
      </div>
    </div>
  );
}

// ── Sidebar link ───────────────────────────────────────────────────────────────
function NavItem({ icon, label, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium transition
        ${active
          ? "bg-ink text-white"
          : "text-muted hover:bg-ash hover:text-ink"
        }`}
    >
      {icon}
      {label}
    </button>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "—";

  return (
    <div className="min-h-screen bg-paper flex">
      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      <aside className="w-60 bg-white border-r border-ash flex flex-col p-4 shrink-0">
        {/* Brand */}
        <div className="px-2 mb-8 mt-2">
          <span className="font-serif text-xl text-ink">The Blog</span>
          <span className="block text-xs text-muted mt-0.5">Dashboard</span>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 flex-1">
          <NavItem
            active
            icon={<HomeIcon />}
            label="Overview"
          />
          <NavItem
            icon={<PostIcon />}
            label="My Posts"
          />
          <NavItem
            icon={<DraftIcon />}
            label="Drafts"
          />
          <NavItem
            icon={<SettingsIcon />}
            label="Settings"
          />
        </nav>

        {/* User + logout */}
        <div className="border-t border-ash pt-4 mt-4">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center text-sm font-semibold shrink-0">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-ink truncate">{user?.username}</p>
              <p className="text-xs text-muted truncate">{user?.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            <LogoutIcon />
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-ink">
              Good to see you, <span className="font-serif">{user?.username}</span> 👋
            </h1>
            <p className="text-muted text-sm mt-1">Here's what's happening with your blog.</p>
          </div>

          {/* Quick action */}
          <button className="flex items-center gap-2 bg-ink text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-neutral-800 transition">
            <PlusIcon />
            New post
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard label="Total posts"    value={user?._count?.posts ?? 0} icon={<PostIcon />} />
          <StatCard label="Published"      value="—"  icon={<EyeIcon />} />
          <StatCard label="Member since"   value={joinDate} icon={<CalendarIcon />} />
        </div>

        {/* Placeholder sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-ash rounded-xl p-6">
            <h2 className="font-semibold text-ink mb-4">Recent Posts</h2>
            <p className="text-muted text-sm">
              Your posts will appear here. Start writing to fill this space.
            </p>
          </div>

          <div className="bg-white border border-ash rounded-xl p-6">
            <h2 className="font-semibold text-ink mb-4">Analytics</h2>
            <p className="text-muted text-sm">
              Views and engagement metrics will show here once posts are published.
            </p>
          </div>
        </div>

        {/* Account info */}
        <div className="mt-6 bg-white border border-ash rounded-xl p-6">
          <h2 className="font-semibold text-ink mb-4">Account</h2>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <div>
              <dt className="text-muted">Username</dt>
              <dd className="font-medium text-ink">{user?.username}</dd>
            </div>
            <div>
              <dt className="text-muted">Email</dt>
              <dd className="font-medium text-ink">{user?.email}</dd>
            </div>
            <div>
              <dt className="text-muted">Role</dt>
              <dd>
                <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full
                  ${user?.role === "ADMIN"
                    ? "bg-accent/10 text-accent"
                    : "bg-ash text-ink"
                  }`}>
                  {user?.role}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Joined</dt>
              <dd className="font-medium text-ink">{joinDate}</dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  );
}

// ── Inline SVG icons ──────────────────────────────────────────────────────────
const HomeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const PostIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const DraftIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);
const SettingsIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const LogoutIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);
const EyeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);
const CalendarIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);