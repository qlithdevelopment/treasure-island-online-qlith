import { useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Globe,
  LogOut,
  X,
  ChevronsLeft,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import logoIcon from "../../assets/home/logo_icon_transparent.png";

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Properties", path: "/admin/properties", icon: Building2 },
  { name: "Contact Inquiries", path: "/admin/contacts", icon: MessageSquare },
  { name: "View Website", path: "/", icon: Globe },
];

export default function AdminSidebar({
  isOpen,
  isCollapsed = false,
  onToggleCollapse,
  onClose,
  onLogout,
}) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [tooltip, setTooltip] = useState(null);

  const showTooltip = (e, label, collapsed) => {
    if (!collapsed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const hideTooltip = () => setTooltip(null);

  const handleToggle = () => {
    hideTooltip();
    if (onToggleCollapse) onToggleCollapse();
  };

  const handleLogout = async () => {
    hideTooltip();
    if (onLogout) {
      onLogout();
      return;
    }
    try {
      await logout();
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const renderNavContent = (collapsed) => (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col">
        <div
          className={`flex items-center h-[76px] border-b border-slate-200/70 bg-gradient-to-br from-orange-50/55 via-white to-white shrink-0 ${
            collapsed ? "justify-center px-2" : "justify-between gap-2 px-3.5"
          }`}
        >
          <Link
            to="/"
            onClick={() => {
              hideTooltip();
              if (onClose) onClose();
            }}
            onMouseEnter={(e) => showTooltip(e, "Treasure Island — Home", collapsed)}
            onMouseLeave={hideTooltip}
            onFocus={(e) => showTooltip(e, "Treasure Island — Home", collapsed)}
            onBlur={hideTooltip}
            className={`flex items-center group cursor-pointer ${
              collapsed ? "justify-center" : "gap-2.5 min-w-0"
            }`}
            aria-label="Go to Home Page"
          >
            <div
              className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50/70 border border-orange-200/80 shadow-[0_4px_12px_rgba(248,121,7,0.12)] group-hover:border-[#F87907] group-hover:shadow-[0_6px_16px_rgba(248,121,7,0.22)] transition-all duration-300 group-hover:scale-105 ${
                collapsed
                  ? "h-11 w-11 rounded-xl p-1.5"
                  : "h-13 w-13 rounded-2xl p-2"
              }`}
            >
              <img
                src={logoIcon}
                alt="Treasure Island Logo"
                className="h-full w-full object-contain filter drop-shadow-xs"
              />
            </div>

            <div
              className={`min-w-0 overflow-hidden transition-all duration-300 ease-in-out ${
                collapsed
                  ? "max-w-0 opacity-0 pointer-events-none"
                  : "max-w-[140px] opacity-100"
              }`}
            >
              <div className="text-[15px] font-bold tracking-tight text-slate-900 leading-tight group-hover:text-[#F87907] transition-colors truncate whitespace-nowrap">
                Treasure Island
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-400 truncate whitespace-nowrap">
                Admin Management
              </div>
            </div>
          </Link>

          {!collapsed && (
            <>
              <button
                type="button"
                onClick={handleToggle}
                aria-label="Collapse sidebar"
                aria-expanded={true}
                title="Collapse sidebar"
                className="hidden md:flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F87907] to-[#EA580C] text-white shadow-[0_4px_12px_rgba(248,121,7,0.35)] hover:shadow-[0_6px_16px_rgba(248,121,7,0.5)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <ChevronsLeft size={14} strokeWidth={2.5} />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                aria-label="Close sidebar"
              >
                <X size={20} />
              </button>
            </>
          )}
        </div>

        <div className={`${collapsed ? "px-3 pt-4" : "px-4 pt-5"}`}>
          <div className="mb-3 flex items-center justify-center">
            {collapsed ? (
              <button
                type="button"
                onClick={handleToggle}
                onMouseEnter={(e) => showTooltip(e, "Expand sidebar", collapsed)}
                onMouseLeave={hideTooltip}
                onFocus={(e) => showTooltip(e, "Expand sidebar", collapsed)}
                onBlur={hideTooltip}
                aria-label="Expand sidebar"
                aria-expanded={false}
                className="hidden md:flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#F87907] to-[#EA580C] text-white shadow-[0_4px_12px_rgba(248,121,7,0.35)] hover:shadow-[0_6px_16px_rgba(248,121,7,0.5)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <ChevronsLeft size={15} strokeWidth={2.5} className="rotate-180" />
              </button>
            ) : (
              <span className="w-full px-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Menu
              </span>
            )}
          </div>

          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={() => {
                    hideTooltip();
                    if (onClose) onClose();
                  }}
                  onMouseEnter={(e) => showTooltip(e, item.name, collapsed)}
                  onMouseLeave={hideTooltip}
                  onFocus={(e) => showTooltip(e, item.name, collapsed)}
                  onBlur={hideTooltip}
                  aria-label={item.name}
                  className={({ isActive }) =>
                    `group relative flex items-center rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      collapsed
                        ? "h-11 w-11 mx-auto justify-center"
                        : "gap-3 px-3.5 py-2.5"
                    } ${
                      isActive
                        ? "bg-gradient-to-r from-[#F87907] to-[#EA580C] text-white shadow-[0_6px_18px_rgba(248,121,7,0.32)]"
                        : "text-slate-600 hover:bg-orange-50/75 hover:text-[#EA580C]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={18}
                        className={`shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "text-white"
                            : "text-slate-400 group-hover:text-[#F87907] group-hover:scale-110"
                        }`}
                      />
                      {!collapsed && (
                        <>
                          <span className="truncate whitespace-nowrap">
                            {item.name}
                          </span>
                          {isActive && (
                            <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-white/90 shadow-xs" />
                          )}
                        </>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      <div
        className={`mt-auto border-t border-slate-100 bg-slate-50/40 ${
          collapsed ? "p-3" : "p-4"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (onClose) onClose();
            handleLogout();
          }}
          onMouseEnter={(e) => showTooltip(e, "Logout", collapsed)}
          onMouseLeave={hideTooltip}
          onFocus={(e) => showTooltip(e, "Logout", collapsed)}
          onBlur={hideTooltip}
          aria-label="Logout"
          className={`group flex items-center rounded-xl border border-rose-100/90 bg-rose-50/60 text-xs sm:text-sm font-semibold text-rose-600 hover:border-rose-500 hover:bg-rose-500 hover:text-white hover:shadow-[0_6px_16px_rgba(244,63,94,0.28)] transition-all duration-200 cursor-pointer ${
            collapsed
              ? "h-11 w-11 mx-auto justify-center"
              : "w-full gap-3 px-3.5 py-2.5"
          }`}
        >
          <LogOut
            size={18}
            className="shrink-0 text-rose-500 group-hover:text-white transition-colors duration-200"
          />
          {!collapsed && (
            <span className="truncate whitespace-nowrap">Logout</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden md:block fixed top-0 left-0 bottom-0 h-screen z-30 border-r border-slate-200/80 bg-white shadow-[4px_0_24px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="h-full overflow-y-auto overflow-x-hidden">
          {renderNavContent(isCollapsed)}
        </div>
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
            onClick={onClose}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-72 max-w-[85vw] h-screen z-50 bg-white shadow-2xl overflow-y-auto">
            {renderNavContent(false)}
          </aside>
        </div>
      )}

      {isCollapsed &&
        tooltip &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            style={{ top: tooltip.top, left: tooltip.left }}
            className="hidden md:flex fixed z-50 pointer-events-none -translate-y-1/2 items-center drop-shadow-[0_10px_24px_rgba(15,23,42,0.28)]"
          >
            <span className="h-2.5 w-2.5 -mr-1.5 rotate-45 rounded-[1px] bg-slate-900" />
            <span className="relative rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap">
              {tooltip.label}
            </span>
          </div>,
          document.body
        )}
    </>
  );
}
