/* eslint-disable no-unused-vars */
import { memo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";
import {
  IconLayoutDashboard,
  IconStethoscopeOff,
  IconUsers,
  IconUser,
  IconCalendar,
  IconStethoscope,
  IconLogout,
  IconArrowUpRight,
  IconFileInvoice,
  IconMedicineSyrup,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";

function OrbitLogoMark({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="20"
        cy="20"
        rx="16"
        ry="7"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="16"
        ry="7"
        transform="rotate(60 20 20)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="16"
        ry="7"
        transform="rotate(-60 20 20)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="20" cy="20" r="2.2" fill="#cf8a70" />
    </svg>
  );
}

function Sidebar({ onClose }) {
  const { role, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const displayName = user?.email
    ? user.email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : role || "User";

  const accessLabel =
    role === "ADMIN"
      ? "Full Administrator Access"
      : role === "DOCTOR"
      ? "Doctor Portal Access"
      : "Patient Portal Access";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    if (onClose) onClose();
  };

  const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
      to={to}
      onClick={onClose}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 px-4 py-2.5 rounded-full transition-all duration-300 border ${
          isActive
            ? "active-nav-outline"
            : "border-transparent text-[#3d3035] dark:text-[#b7a8a1] hover:text-[#2b2026] dark:hover:text-[#f5ede8] hover:bg-[#f7f2ee]/65 dark:hover:bg-white/6"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={17}
            stroke={1.6}
            className={`transition-colors shrink-0 ${
              isActive
                ? ""
                : "text-[#7c5265]/80 dark:text-[#e6b39d]/80 group-hover:text-[#2b2026] dark:group-hover:text-[#f5ede8]"
            }`}
          />
          <span className="font-medium text-[12px] tracking-[0.02em] truncate">
            {label}
          </span>
          {isActive && (
            <motion.div
              layoutId="sidebarActiveIndicator"
              className="ml-auto shrink-0"
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <IconArrowUpRight size={14} stroke={2} />
            </motion.div>
          )}
        </>
      )}
    </NavLink>
  );

  return (
    <div className="relative w-[264px] h-screen glass-sidebar flex flex-col p-5 overflow-hidden select-none shrink-0 z-30">
      {/* Subtle ceramic blush highlight */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -left-16 w-52 h-52 bg-[#f5e1e3]/50 dark:bg-[#dfb4a2]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-14 -right-12 w-40 h-40 bg-[#e6b39d]/30 dark:bg-[#7c5265]/6 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 min-h-0">
        {/* Brand Header (Echoes OTHERSPACE geometric mark) */}
        <div className="mb-7 pt-1">
          <div className="flex items-center gap-3 mb-5 px-1">
            <div className="text-[#2b2026] dark:text-[#f5ede8]">
              <OrbitLogoMark className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-start gap-0.5">
                <h2 className="text-[15px] font-bold tracking-[0.14em] uppercase text-[#2b2026] dark:text-[#f5ede8] leading-none">
                  HMS
                </h2>
                <span className="text-[8px] font-semibold text-[#7c5265] dark:text-[#e6b39d] -mt-0.5">
                  ®
                </span>
              </div>
              <p className="text-[9px] text-[#7e6f68] dark:text-[#a3928b] font-medium uppercase tracking-[0.16em] mt-1">
                Healthcare Studio
              </p>
            </div>
          </div>
          <div className="h-px bg-[#2b2026]/10 dark:bg-[#f5ede8]/10" />
        </div>

        <p className="editorial-kicker mb-3 px-3">01 / Navigation</p>

        {/* Nav List */}
        <nav className="space-y-1 flex-1 pr-0.5 overflow-y-auto sidebar-scrollbar">
          <NavItem to="/dashboard" icon={IconLayoutDashboard} label="Dashboard" />

          {role === "ADMIN" && (
            <>
              <NavItem
                to="/availability"
                icon={IconStethoscopeOff}
                label="Doctor Availability"
              />
              <NavItem
                to="/patients"
                icon={IconUsers}
                label="Patients Registry"
              />
              <NavItem
                to="/doctors"
                icon={IconStethoscope}
                label="Doctors Directory"
              />
              <NavItem
                to="/billing"
                icon={IconFileInvoice}
                label="Billing Ledger"
              />
              <NavItem
                to="/pharmacy"
                icon={IconMedicineSyrup}
                label="Pharmacy Stocks"
              />
            </>
          )}

          {role === "PATIENT" && (
            <>
              <NavItem
                to="/appointments"
                icon={IconCalendar}
                label="My Bookings"
              />
              <NavItem
                to="/doctors"
                icon={IconStethoscope}
                label="Find Doctors"
              />
              <NavItem
                to="/billing"
                icon={IconFileInvoice}
                label="My Invoices"
              />
            </>
          )}

          {role === "DOCTOR" && (
            <NavItem
              to="/appointments"
              icon={IconCalendar}
              label="My Schedule"
            />
          )}

          {role !== "PATIENT" && (
            <NavItem
              to="/appointments"
              icon={IconCalendar}
              label="Appointments"
            />
          )}
        </nav>
      </div>

      {/* Bottom Profile & Logout */}
      <div className="relative z-10 pt-4 border-t border-[#2b2026]/10 dark:border-[#f5ede8]/10 space-y-2">
        <motion.button
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => setShowProfile(true)}
          className="w-full bg-[#f7f2ee]/75 dark:bg-white/5 border border-[#2b2026]/10 dark:border-[#f5ede8]/10 rounded-2xl p-3 cursor-pointer text-left transition-colors hover:bg-[#f7f2ee] dark:hover:bg-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="w-9 h-9 rounded-full bg-linear-to-br from-[#f1dbdd] to-[#e6b39d] text-[#2b2026] flex items-center justify-center shadow-xs">
                <IconUser size={16} />
              </div>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#5d7a67] rounded-full border-2 border-[#f7f2ee] dark:border-[#261d21]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#2b2026] dark:text-[#f5ede8] truncate">
                {displayName}
              </p>
              <p className="text-[9px] text-[#7c5265] dark:text-[#e6b39d] font-semibold uppercase tracking-[0.16em] mt-0.5">
                {role}
              </p>
            </div>
          </div>
        </motion.button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-full text-[#5c4f4a] dark:text-[#b7a8a1] hover:text-[#9e434a] dark:hover:text-[#f3bcc0] hover:bg-[#f1dbdd]/55 dark:hover:bg-rose-500/10 transition-all duration-250 group"
        >
          <IconLogout size={16} stroke={1.6} />
          <span className="font-medium text-xs tracking-wide">Sign Out</span>
        </button>
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <div
            className="fixed inset-0 bg-[#2b2026]/45 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={() => setShowProfile(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              className="glass-card rounded-[28px] w-full max-w-sm p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-linear-to-br from-[#f1dbdd] to-[#e6b39d] text-[#2b2026] shadow-sm">
                  <IconUser size={22} />
                </div>
                <div>
                  <p className="editorial-kicker">HMS Registry ID</p>
                  <h2 className="text-lg font-semibold text-[#2b2026] dark:text-[#f5ede8]">
                    User Profile
                  </h2>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div className="border-b hms-divider pb-3">
                  <span className="editorial-kicker block">Account Name</span>
                  <span className="font-semibold text-[#2b2026] dark:text-[#f5ede8] text-sm mt-1 block">
                    {displayName}
                  </span>
                </div>
                <div className="border-b hms-divider pb-3">
                  <span className="editorial-kicker block">Email Address</span>
                  <span className="font-medium text-[#5c4f4a] dark:text-[#cbbcb5] text-xs mt-1 block">
                    {user?.email || "Not available"}
                  </span>
                </div>
                <div className="border-b hms-divider pb-3">
                  <span className="editorial-kicker block">Assigned Role</span>
                  <span className="font-semibold text-[#7c5265] dark:text-[#e6b39d] text-[10px] uppercase tracking-[0.16em] mt-1.5 inline-block px-3 py-1 rounded-full bg-[#f1dbdd]/70 dark:bg-[#e6b39d]/15 border border-[#7c5265]/20">
                    {role}
                  </span>
                </div>
                <div>
                  <span className="editorial-kicker block">Access Status</span>
                  <span className="font-semibold text-[#3f634b] dark:text-[#b5dbc1] text-[10px] uppercase tracking-[0.14em] mt-1.5 inline-block px-3 py-1 rounded-full bg-emerald-500/10 border">
                    {accessLabel}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowProfile(false)}
                className="w-full mt-7 btn-soma-primary py-3 rounded-full font-semibold text-xs tracking-wide"
              >
                Close Profile
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default memo(Sidebar);
