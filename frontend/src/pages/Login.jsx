/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { login, warmupBackend } from "../services/authServices";
import {
  IconArrowUpRight,
  IconLock,
  IconMail,
  IconShieldCheck,
} from "@tabler/icons-react";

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

/* Large themed HMS Orbit Emblem for the center hero slot */
function OrbitEmblemHero() {
  return (
    <div className="relative w-56 h-56 flex items-center justify-center pointer-events-none select-none">
      {/* Ambient blush & copper glow */}
      <div className="absolute w-44 h-44 rounded-full bg-[#e6b39d]/30 blur-3xl" />
      <div className="absolute w-36 h-36 rounded-full bg-[#f1dbdd]/45 blur-2xl" />

      {/* Subtle ceramic circular framing ring */}
      <div
        className="absolute w-44 h-44 rounded-full border border-[#2b2026]/10 shadow-[inset_0_1px_18px_rgba(255,255,255,0.55),0_20px_50px_-24px_rgba(43,32,38,0.22)]"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(252,247,244,0.62) 0%, rgba(241,219,221,0.26) 55%, rgba(214,203,195,0.12) 100%)",
          backdropFilter: "blur(10px)",
        }}
      />

      {/* Slowly rotating oversized OrbitLogoMark in login theme colors */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="relative z-10 w-40 h-40 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className="w-full h-full drop-shadow-[0_8px_18px_rgba(43,32,38,0.12)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hmsOrbitEspresso" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2b2026" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#5c4f4a" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="hmsOrbitPlum" x1="120" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7c5265" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#b5838d" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="hmsOrbitCopper" x1="60" y1="0" x2="60" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#cf8a70" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#e6b39d" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          <ellipse
            cx="60"
            cy="60"
            rx="48"
            ry="21"
            stroke="url(#hmsOrbitEspresso)"
            strokeWidth="2.6"
          />
          <ellipse
            cx="60"
            cy="60"
            rx="48"
            ry="21"
            transform="rotate(60 60 60)"
            stroke="url(#hmsOrbitPlum)"
            strokeWidth="2.6"
          />
          <ellipse
            cx="60"
            cy="60"
            rx="48"
            ry="21"
            transform="rotate(-60 60 60)"
            stroke="url(#hmsOrbitCopper)"
            strokeWidth="2.6"
          />

          {/* Orbit nodes */}
          <circle cx="108" cy="60" r="3" fill="#2b2026" opacity="0.75" />
          <circle cx="36" cy="18.4" r="3" fill="#7c5265" opacity="0.85" />
          <circle cx="36" cy="101.6" r="3" fill="#cf8a70" opacity="0.9" />
        </svg>
      </motion.div>

      {/* Pulsing copper core centered on top */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute z-20 w-4 h-4 rounded-full bg-[#cf8a70] shadow-[0_0_0_7px_rgba(207,138,112,0.22),0_0_20px_rgba(207,138,112,0.45)]"
      />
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

      {/* Sub-header micro label */}
      <div className="relative z-20 px-6 sm:px-10 lg:px-14 pt-5 flex items-center justify-between">
        <span className="editorial-kicker">Healthcare Management System</span>
      </div>

      {/* Main Split Content */}
      <main className="relative z-10 flex-1 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 py-8 lg:py-4 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8">
        {/* LEFT — Editorial Hero & Ceramic Centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex flex-1 items-center justify-start gap-0 xl:gap-0 pr-0"
        >
          <div className="w-fit max-w-[310px] space-y-5">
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
          </div>

          {/* Center HMS Orbit Emblem */}
          <div className="hidden xl:flex flex-col items-center -ml-10 -mt-12">
            <OrbitEmblemHero />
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
      <footer className="relative z-10 px-6 sm:px-10 lg:px-14 pb-5 pt-2 flex items-center justify-end text-[#6d5d57]">
        <span className="editorial-kicker hidden sm:inline">Encrypted • Role-Based • Real-Time</span>
      </footer>
    </div>
  );
}

export default Login;
