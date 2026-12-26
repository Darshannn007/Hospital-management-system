import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconUser,
  IconBell,
  IconSearch,
  IconSettings,
  IconMenu2,
  IconLogout,
  IconSun,
  IconMoon,
} from "@tabler/icons-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";
import { getAppointments } from "../services/appointmentService";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [showProfile, setShowProfile] = useState(false);
  const { role, user } = useSelector((state) => state.auth);
  const [notifications, setNotifications] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const headerRef = useRef(null);

  const displayName = user?.email
    ? user.email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : role || "User";

  const accessLabel =
    role === "ADMIN"
      ? "Full Administrator Access"
      : role === "DOCTOR"
      ? "Doctor Portal Access"
      : "Patient Portal Access";

  useEffect(() => {
    let active = true;
    getAppointments()
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res.data) ? res.data : [];
        const pendingItems = list
          .filter((a) => a.status === "PENDING")
          .slice(-5)
          .reverse()
          .map((a) => ({
            title: `Pending Appointment`,
            message: `${a.patientName || "Patient"} with ${a.doctor?.name ? `Dr. ${a.doctor.name}` : "Doctor"}`,
            time: a.date || "Scheduled",
            tone: "from-[#7c5265] to-[#cf8a70]",
          }));
        setNotifications(pendingItems);
      })
      .catch(() => {
        if (active) setNotifications([]);
      });
    return () => {
      active = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const handleCloseSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Subtle Organic Warm Glows (Blush + Copper Ceramic) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 right-[8%] w-[36rem] h-[36rem] bg-[#f4dce0]/55 dark:bg-[#dfb4a2]/6 rounded-full blur-[120px] animate-blob-float" />
        <div className="absolute bottom-[-8%] left-[12%] w-[34rem] h-[34rem] bg-[#e2a890]/30 dark:bg-[#7c5265]/8 rounded-full blur-[120px] animate-blob-float [animation-delay:4s]" />
        <div className="absolute top-[38%] left-[42%] w-[26rem] h-[26rem] bg-[#ffffff]/30 dark:bg-white/[0.015] rounded-full blur-[100px] animate-blob-float [animation-delay:8s]" />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block h-screen sticky top-0 shrink-0 z-20">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#2b2026]/40 backdrop-blur-sm z-40"
          onClick={handleCloseSidebar}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen z-50 md:hidden transform transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onClose={handleCloseSidebar} />
      </div>

      {/* Main Content Canvas */}
      <div className="flex-1 flex flex-col h-screen min-w-0 overflow-hidden relative z-10">
        {/* Top Editorial Hairline Header */}
        <motion.div
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          ref={headerRef}
          className="h-[68px] bg-[#ede5de]/65 dark:bg-[#161418]/85 backdrop-blur-xl px-4 sm:px-7 flex items-center justify-between border-b border-[#2b2026]/10 dark:border-white/8 sticky top-0 z-20 shrink-0"
        >
          {/* Left: Mobile menu + Editorial breadcrumb + Search */}
          <div className="flex items-center gap-4 min-w-0">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-[#2b2026] dark:text-[#f5ede8] rounded-full border border-[#2b2026]/12 dark:border-[#f5ede8]/14 bg-[#f7f2ee]/70 dark:bg-white/5 transition-colors"
            >
              <IconMenu2 size={19} />
            </motion.button>

            {/* Minimal Pill Search */}
            <div className="hidden md:flex items-center gap-2.5 bg-[#f9f5f1]/70 dark:bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-[#2b2026]/12 dark:border-[#f5ede8]/12 w-64 focus-within:w-72 focus-within:border-[#7c5265]/40 dark:focus-within:border-[#e6b39d]/40 transition-all duration-300">
              <IconSearch size={15} className="text-[#7c5265] dark:text-[#e6b39d] shrink-0" />
              <input
                type="text"
                placeholder="Search patient, doctor, invoice..."
                className="bg-transparent search-input text-xs outline-none w-full"
              />
            </div>
          </div>

          {/* Right: Controls + Profile Pill */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center bg-[#f9f5f1]/75 dark:bg-white/5 text-[#2b2026] dark:text-[#f5ede8] hover:bg-[#f1dbdd]/60 dark:hover:bg-white/10 rounded-full border border-[#2b2026]/12 dark:border-[#f5ede8]/12 transition-colors"
              title={theme === "dark" ? "Switch to Warm Ceramic Light" : "Switch to Espresso Velvet Dark"}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, scale: 0.75, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                {theme === "dark" ? (
                  <IconSun size={16} className="text-[#e6b39d]" />
                ) : (
                  <IconMoon size={16} className="text-[#523e36]" />
                )}
              </motion.div>
            </motion.button>

            {/* Notifications */}
            <div className="sm:relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setActiveDropdown((current) =>
                    current === "notifications" ? null : "notifications"
                  )
                }
                className="relative w-9 h-9 flex items-center justify-center bg-[#f9f5f1]/75 dark:bg-white/5 text-[#2b2026] dark:text-[#f5ede8] hover:bg-[#f1dbdd]/60 dark:hover:bg-white/10 rounded-full border border-[#2b2026]/12 dark:border-[#f5ede8]/12 transition-colors"
              >
                <IconBell size={16} />
                {notifications.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#7c5265] dark:bg-[#cf8a70] rounded-full text-[9px] keep-light-text text-[#f8f3ef] flex items-center justify-center font-bold shadow-sm">
                    {notifications.length}
                  </span>
                )}
              </motion.button>

              <AnimatePresence>
                {activeDropdown === "notifications" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-4 sm:right-0 mt-3 w-[calc(100vw-2rem)] sm:w-80 rounded-3xl glass-card overflow-hidden z-50 p-1.5 shadow-2xl"
                  >
                    <div className="px-4 py-3 border-b hms-divider">
                      <p className="editorial-kicker">Alerts & Notifications</p>
                    </div>

                    <div className="divide-y hms-divider max-h-72 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center text-xs text-[#7e6f68] dark:text-[#8f8687]">
                          No pending notifications
                        </div>
                      ) : (
                        notifications.map((item, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setActiveDropdown(null);
                              navigate("/appointments");
                            }}
                            className="flex gap-3 px-3.5 py-3 hover:bg-[#f1dbdd]/40 dark:hover:bg-white/5 transition-colors cursor-pointer rounded-2xl"
                          >
                            <div
                              className={`w-8 h-8 rounded-full bg-linear-to-br ${item.tone} flex items-center justify-center keep-light-text text-white shadow-sm shrink-0`}
                            >
                              <IconBell size={13} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-xs font-semibold text-[#2b2026] dark:text-[#f5ede8] truncate">
                                  {item.title}
                                </p>
                                <span className="text-[10px] text-[#7e6f68] shrink-0">
                                  {item.time}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5c4f4a] dark:text-[#cbbcb5] mt-0.5 leading-relaxed">
                                {item.message}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Settings */}
            <div className="sm:relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setActiveDropdown((current) =>
                    current === "settings" ? null : "settings"
                  )
                }
                className="w-9 h-9 flex items-center justify-center bg-[#f9f5f1]/75 dark:bg-white/5 text-[#2b2026] dark:text-[#f5ede8] hover:bg-[#f1dbdd]/60 dark:hover:bg-white/10 rounded-full border border-[#2b2026]/12 dark:border-[#f5ede8]/12 transition-colors"
              >
                <IconSettings size={16} />
              </motion.button>

              <AnimatePresence>
                {activeDropdown === "settings" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-4 sm:right-0 mt-3 w-48 rounded-2xl glass-card overflow-hidden z-50 p-1.5 shadow-2xl"
                  >
                    <div className="px-3.5 py-2 border-b hms-divider">
                      <p className="editorial-kicker">Session</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-semibold text-[#9e434a] dark:text-[#f3bcc0] hover:bg-[#f1dbdd]/50 dark:hover:bg-white/5 rounded-xl transition-colors"
                    >
                      <IconLogout size={15} />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-5 w-px bg-[#2b2026]/12 dark:bg-[#f5ede8]/12 mx-0.5" />

            {/* Profile Pill */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowProfile(true)}
              className="flex items-center gap-2.5 bg-[#2b2026] dark:bg-white/[0.07] dark:border dark:border-white/10 pl-1.5 pr-4 py-1.5 rounded-full cursor-pointer text-left shadow-sm keep-light-text"
            >
              <div className="w-7 h-7 rounded-full bg-[#cf8a70] dark:bg-[#dfb4a2]/20 flex items-center justify-center shrink-0">
                <IconUser size={14} className="text-[#f8f3ef] dark:text-[#dfb4a2]" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-[11px] font-semibold text-[#f8f3ef] dark:text-[#f3eeec] leading-none">
                  {displayName}
                </p>
                <p className="text-[9px] text-[#e6b39d] dark:text-[#dfb4a2] font-medium leading-none mt-1 tracking-[0.14em] uppercase">
                  {role}
                </p>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Main Page Canvas */}
        <div
          className={`flex-1 overflow-x-hidden overflow-y-auto z-10 relative transition-all duration-400 ${
            activeDropdown !== null || showProfile
              ? "blur-[5px] saturate-90 pointer-events-none scale-[0.995]"
              : ""
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* User Profile Modal */}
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
                  <h2 className="text-lg font-semibold text-[#2b2026] dark:text-[#f5ede8] tracking-tight">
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

export default MainLayout;
