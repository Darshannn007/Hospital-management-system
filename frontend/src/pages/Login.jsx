/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { login, warmupBackend } from "../services/authServices";
import { IconArrowUpRight, IconLock, IconMail, IconShieldCheck } from "@tabler/icons-react";

function OrbitLogoMark({ className = "w-7 h-7" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="20" cy="20" rx="16" ry="7" stroke="currentColor" strokeWidth="1.3" />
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

/* Pure CSS 3D Ceramic & Copper Sculptural Stack inspired by the SOMA reference */
function CeramicSculpture() {
  return (
    <div className="relative w-72 h-64 mx-auto flex flex-col items-center justify-end pointer-events-none select-none">
      {/* Ambient copper glow behind the stack */}
      <div className="absolute top-6 w-52 h-44 rounded-full bg-[#e6b39d]/35 blur-3xl" />

      {/* Stacked Glass/Ceramic Slabs */}
      <div className="relative w-44 h-48 z-10 flex items-center justify-center">
        {/* Bottom Porcelain Slab */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 w-36 h-32 rounded-[26px] border border-white/60 shadow-[0_18px_36px_-14px_rgba(62,40,34,0.3)]"
          style={{
            background: "linear-gradient(155deg, rgba(255,252,249,0.96) 0%, rgba(235,227,221,0.88) 100%)",
            transform: "rotate(-6deg) translate(-8px, 6px)",
          }}
        />
        {/* Middle Glowing Copper Glass Slab */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="absolute bottom-6 w-36 h-32 rounded-[26px] border border-[#f5d3c2]/70 shadow-[0_22px_40px_-14px_rgba(168,92,64,0.38),inset_0_2px_10px_rgba(255,244,238,0.65)]"
          style={{
            background:
              "linear-gradient(145deg, rgba(246,210,192,0.82) 0%, rgba(214,142,114,0.82) 55%, rgba(182,110,84,0.85) 100%)",
            transform: "rotate(5deg) translate(2px, 0px)",
            backdropFilter: "blur(10px)",
          }}
        />
        {/* Top Frosted Petal Blush Glass Slab */}
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="absolute top-0 w-38 h-32 rounded-[28px] border border-white/75 shadow-[0_24px_45px_-16px_rgba(124,82,101,0.28),inset_0_2px_12px_rgba(255,255,255,0.7)]"
          style={{
            background:
              "linear-gradient(160deg, rgba(252,238,240,0.82) 0%, rgba(241,211,215,0.72) 60%, rgba(226,182,188,0.68) 100%)",
            transform: "rotate(-7deg) translate(10px, -2px)",
            backdropFilter: "blur(14px)",
          }}
        />
      </div>

      {/* Rich Walnut Podium Base */}
      <div className="relative z-0 -mt-5 flex flex-col items-center">
        <div
          className="w-60 h-11 rounded-[50%] border border-[#6e554a]/40 shadow-[0_22px_36px_-12px_rgba(43,32,38,0.55)]"
          style={{
            background: "linear-gradient(180deg, #624b41 0%, #4b3830 55%, #3a2a23 100%)",
          }}
        />
      </div>
    </div>
  );
}

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    warmupBackend().catch((err) => {
      console.debug("Backend warmup failed", err);
    });

    // Always showcase the signature warm stone SOMA light palette on entry
    document.documentElement.classList.remove("dark");

    return () => {
      const savedTheme = localStorage.getItem("theme") || "light";
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      }
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await login({
        email: formData.email,
        password: formData.password,
      });

      const { token, email, role } = res.data;
      toast.success("Welcome back!");

      dispatch(
        loginSuccess({
          user: { email },
          token,
          role,
        })
      );

      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      toast.error("Invalid email or password");
      setError("Invalid credentials. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (email, password, roleLabel) => {
    const demoData = { email, password };
    setFormData(demoData);

    setTimeout(async () => {
      try {
        setIsLoading(true);
        setError("");
        const res = await login(demoData);
        const { token, email: resEmail, role } = res.data;

        dispatch(
          loginSuccess({
            user: { email: resEmail },
            token,
            role,
          })
        );

        toast.success(`Signed in as Demo ${roleLabel}`);
        navigate("/dashboard");
      } catch (err) {
        console.log(err);
        toast.error("Demo login failed");
      } finally {
        setIsLoading(false);
      }
    }, 350);
  };

  return (
    <div className="min-h-screen w-full flex flex-col text-[#2b2026] overflow-x-hidden relative selection:bg-[#f1dbdd] selection:text-[#2b2026]">
      {/* Warm Stone Editorial Ambient Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 52% 38%, rgba(247,232,232,0.75) 0%, rgba(214,203,195,0.4) 48%, rgba(190,178,169,0.72) 100%)",
          }}
        />
        <div className="absolute top-[18%] left-[38%] w-[30rem] h-[30rem] bg-[#e6b39d]/25 rounded-full blur-[110px] animate-blob-float" />
        <div className="absolute bottom-[-5%] right-[10%] w-[28rem] h-[28rem] bg-[#f1dbdd]/45 rounded-full blur-[100px] animate-blob-float [animation-delay:4s]" />
      </div>

      {/* Top Editorial Navigation Bar (matches reference header) */}
      <header className="relative z-20 w-full px-6 sm:px-10 lg:px-14 h-[76px] flex items-center justify-between border-b border-[#2b2026]/12 shrink-0">
        <div className="flex items-center gap-3">
          <OrbitLogoMark className="w-7 h-7 text-[#2b2026]" />
          <div className="flex items-start gap-0.5">
            <span className="text-sm sm:text-[15px] font-semibold tracking-[0.14em] uppercase text-[#2b2026]">
              HMS
            </span>
            <span className="text-[8px] font-semibold text-[#7c5265] mt-0.5">®</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-9 text-[12px] font-medium text-[#52433e]">
          <span className="hover:text-[#2b2026] transition-colors cursor-default">Clinical Suite</span>
          <span className="hover:text-[#2b2026] transition-colors cursor-default">Patient Portal</span>
          <span className="hover:text-[#2b2026] transition-colors cursor-default">Billing Ledger</span>
        </nav>

        <button
          type="button"
          onClick={() => navigate("/register")}
          className="btn-soma-primary px-5 py-2.5 rounded-full text-xs font-medium flex items-center gap-2 cursor-pointer"
        >
          <span>Create account</span>
          <IconArrowUpRight size={14} stroke={2} />
        </button>
      </header>

      {/* Sub-header micro labels */}
      <div className="relative z-20 px-6 sm:px-10 lg:px-14 pt-5 flex items-center justify-between">
        <span className="editorial-kicker">01 / Healthcare Management System</span>
        <span className="editorial-kicker">01 — 02</span>
      </div>

      {/* Main Split Content */}
      <main className="relative z-10 flex-1 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 py-8 lg:py-4 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8">
        {/* LEFT — Editorial Hero & Ceramic Centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex flex-1 items-center justify-between gap-6 pr-4"
        >
          <div className="max-w-sm space-y-5">
            <p className="editorial-kicker text-[#5c4f4a]">
              Feel something calmer in care.
            </p>

            <h1 className="text-[64px] xl:text-[74px] font-medium tracking-[-0.03em] leading-[0.94] text-[#2b2026]">
              HMS<span className="text-xl align-top ml-1 text-[#7c5265]">®</span>
            </h1>

            <div className="space-y-0.5 pt-1">
              <p className="text-[28px] xl:text-[32px] font-medium tracking-[-0.02em] leading-tight text-[#2b2026]">
                Soft by nature.
              </p>
              <p className="text-[31px] xl:text-[35px] font-editorial italic leading-tight text-[#7c5265]">
                Built for precision.
              </p>
            </div>

            <div className="pt-2 space-y-1 text-[11px] text-[#6d5d57] leading-relaxed">
              <p>Role-based clinical access / Smart appointments</p>
              <p>Pharmacy stocks / Automated digital billing</p>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full border border-[#2b2026]/25 flex items-center justify-center text-[#2b2026]">
                <IconArrowUpRight size={16} stroke={1.6} />
              </span>
              <span className="text-xs font-medium text-[#2b2026]">
                Secure portal access
              </span>
            </div>
          </div>

          {/* Center Ceramic Stack Sculpture */}
          <div className="hidden xl:flex flex-col items-center">
            <CeramicSculpture />
            <p className="editorial-kicker mt-6 text-[#6d5d57]">
              FIG. 01 — Balance / Care & Precision
            </p>
          </div>
        </motion.div>

        {/* RIGHT — Frosted Ceramic Sign-In Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="w-full max-w-[420px] rounded-[30px] p-7 sm:p-8 border border-white/65 shadow-[0_30px_65px_-28px_rgba(48,32,26,0.32),inset_0_1px_0_rgba(255,255,255,0.75)] shrink-0"
          style={{
            background: "rgba(249, 244, 240, 0.72)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="mb-6">
            <p className="editorial-kicker text-[#7c5265]">Portal Access</p>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#2b2026] mt-1">
              Welcome <span className="font-editorial italic font-medium text-[#7c5265]">back.</span>
            </h2>
            <p className="text-xs text-[#6d5d57] mt-1">
              Sign in with your credentials to continue.
            </p>
          </div>

          {/* Error Alert */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="bg-rose-500/10 border text-xs px-4 py-3 rounded-2xl mb-4 font-medium"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="editorial-kicker block mb-1.5">Email Address</label>
              <div className="relative">
                <IconMail
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c5265]/80 pointer-events-none"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="name@hospital.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 glass-input rounded-2xl text-xs outline-none font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="editorial-kicker block mb-1.5">Password</label>
              <div className="relative">
                <IconLock
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c5265]/80 pointer-events-none"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 glass-input rounded-2xl text-xs outline-none font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-soma-primary py-3.5 rounded-full font-semibold text-xs tracking-wide flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer mt-2"
            >
              {isLoading ? (
                <>
                  <div className="hms-spinner w-4 h-4 border-2" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <IconArrowUpRight size={15} stroke={2} />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="mt-6 pt-5 border-t border-[#2b2026]/10">
            <p className="editorial-kicker text-center mb-3">Quick Demo Access</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleDemoLogin("admin@gmail.com", "1234", "Admin")}
                className="btn-soma-ghost py-2.5 rounded-full text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <IconShieldCheck size={14} className="text-[#7c5265]" />
                <span>Admin</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin("patient1@gmail.com", "1234", "Patient")}
                className="btn-soma-ghost py-2.5 rounded-full text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Patient</span>
                <IconArrowUpRight size={13} className="text-[#cf8a70]" />
              </button>
            </div>
          </div>

          <p className="text-[11px] mt-5 text-center text-[#6d5d57]">
            New to HMS?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-[#2b2026] font-semibold underline underline-offset-4 decoration-[#cf8a70] hover:text-[#7c5265] cursor-pointer transition-colors"
            >
              Register now
            </span>
          </p>
        </motion.div>
      </main>

      {/* Bottom Micro Footer */}
      <footer className="relative z-10 px-6 sm:px-10 lg:px-14 pb-5 pt-2 flex items-center justify-between text-[#6d5d57]">
        <span className="editorial-kicker">Edition 2026 / HMS</span>
        <span className="editorial-kicker hidden sm:inline">Encrypted • Role-Based • Real-Time</span>
      </footer>
    </div>
  );
}

export default Login;
