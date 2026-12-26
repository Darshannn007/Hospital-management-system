/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authServices";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { IconArrowUpRight, IconCheck } from "@tabler/icons-react";
import CustomSelect from "../components/CustomSelect";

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

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("PATIENT");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    return () => {
      const savedTheme = localStorage.getItem("theme") || "light";
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      }
    };
  }, []);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    age: "",
    gender: "",
    phone: "",
    education: "",
    specialization: "",
    experience: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      await register({
        email: formData.email,
        password: formData.password,
        role,
        name: formData.name,
        age: role === "PATIENT" ? Number(formData.age) : null,
        gender: role === "PATIENT" ? formData.gender : null,
        phone: formData.phone,
        education: role === "DOCTOR" ? formData.education : null,
        specialization: role === "DOCTOR" ? formData.specialization : null,
        experience: role === "DOCTOR" ? formData.experience : null,
      });

      toast.success("Registered successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
      toast.error("Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    "Direct portal access to your health profile",
    "Instant appointment booking with specialists",
    "Digital invoices and online payment tracking",
    "Encrypted BCrypt authentication & RBAC security",
  ];

  return (
    <div className="min-h-screen w-full flex flex-col text-[#2b2026] overflow-x-hidden relative selection:bg-[#f1dbdd] selection:text-[#2b2026]">
      {/* Warm Stone Ambient Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 46% 32%, rgba(247,232,232,0.75) 0%, rgba(214,203,195,0.4) 50%, rgba(190,178,169,0.72) 100%)",
          }}
        />
        <div className="absolute -top-12 right-[18%] w-[28rem] h-[28rem] bg-[#e6b39d]/26 rounded-full blur-[110px] animate-blob-float" />
        <div className="absolute bottom-[-8%] left-[8%] w-[28rem] h-[28rem] bg-[#f1dbdd]/45 rounded-full blur-[100px] animate-blob-float [animation-delay:4s]" />
      </div>

      {/* Top Editorial Header */}
      <header className="relative z-20 w-full px-6 sm:px-10 lg:px-14 h-[76px] flex items-center justify-between border-b border-[#2b2026]/12 shrink-0">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <OrbitLogoMark className="w-7 h-7 text-[#2b2026]" />
          <div className="flex items-start gap-0.5">
            <span className="text-sm sm:text-[15px] font-semibold tracking-[0.14em] uppercase text-[#2b2026]">
              HMS
            </span>
            <span className="text-[8px] font-semibold text-[#7c5265] mt-0.5">®</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-soma-primary px-5 py-2.5 rounded-full text-xs font-medium flex items-center gap-2 cursor-pointer"
        >
          <span>Sign in</span>
          <IconArrowUpRight size={14} stroke={2} />
        </button>
      </header>

      <div className="relative z-20 px-6 sm:px-10 lg:px-14 pt-5 flex items-center justify-between">
        <span className="editorial-kicker">02 / Create Portal Account</span>
        <span className="editorial-kicker">02 — 02</span>
      </div>

      {/* Main Split Content */}
      <main className="relative z-10 flex-1 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-6 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT — Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block max-w-md space-y-6"
        >
          <p className="editorial-kicker text-[#5c4f4a]">Join our care network</p>
          <h1 className="text-5xl font-medium tracking-[-0.03em] leading-[1.02] text-[#2b2026]">
            Thoughtful care,{" "}
            <span className="font-editorial italic text-[#7c5265] font-normal">
              seamlessly connected.
            </span>
          </h1>
          <p className="text-sm text-[#5c4f4a] leading-relaxed">
            Register as a patient or specialist to manage appointments, billing receipts, and medical schedules from one calm workspace.
          </p>

          <div className="pt-2 space-y-3">
            {benefits.map((text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 text-xs font-medium text-[#3b2f2b]"
              >
                <span className="w-6 h-6 rounded-full bg-[#f1dbdd] border border-[#7c5265]/20 flex items-center justify-center shrink-0">
                  <IconCheck size={13} className="text-[#7c5265]" />
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Frosted Ceramic Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-lg rounded-[30px] p-6 sm:p-8 border border-white/65 shadow-[0_30px_65px_-28px_rgba(48,32,26,0.32),inset_0_1px_0_rgba(255,255,255,0.75)]"
          style={{
            background: "rgba(249, 244, 240, 0.74)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="mb-5">
            <p className="editorial-kicker text-[#7c5265]">New Member</p>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#2b2026] mt-1">
              Create your <span className="font-editorial italic font-medium text-[#7c5265]">account.</span>
            </h2>
          </div>

          {/* Role Toggle Pill */}
          <div className="mb-5">
            <label className="editorial-kicker block mb-2">Account Role</label>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#e4dbd4]/70 border border-[#2b2026]/10">
              {["PATIENT", "DOCTOR"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    role === r
                      ? "bg-[#2b2026] text-[#f8f3ef] shadow-sm keep-light-text"
                      : "text-[#5c4f4a] hover:text-[#2b2026]"
                  }`}
                >
                  {r === "PATIENT" ? "Patient" : "Doctor"}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="editorial-kicker block mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Aarav Sharma"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="editorial-kicker block mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@hospital.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="editorial-kicker block mb-1">Phone</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="editorial-kicker block mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                  required
                />
              </div>
              <div>
                <label className="editorial-kicker block mb-1">Confirm</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                  required
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {role === "PATIENT" ? (
                <motion.div
                  key="patient-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid grid-cols-2 gap-3"
                >
                  <div>
                    <label className="editorial-kicker block mb-1">Age</label>
                    <input
                      type="number"
                      name="age"
                      placeholder="25"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                      required
                    />
                  </div>
                  <div className="relative z-30">
                    <label className="editorial-kicker block mb-1">Gender</label>
                    <CustomSelect
                      value={formData.gender}
                      onChange={(val) =>
                        setFormData((prev) => ({ ...prev, gender: val }))
                      }
                      placeholder="Select"
                      options={[
                        { value: "Male", label: "Male" },
                        { value: "Female", label: "Female" },
                      ]}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="doctor-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="editorial-kicker block mb-1">Education</label>
                      <input
                        type="text"
                        name="education"
                        placeholder="MBBS, MD"
                        value={formData.education}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                        required
                      />
                    </div>
                    <div>
                      <label className="editorial-kicker block mb-1">Specialization</label>
                      <input
                        type="text"
                        name="specialization"
                        placeholder="Cardiologist"
                        value={formData.specialization}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="editorial-kicker block mb-1">Experience</label>
                    <input
                      type="text"
                      name="experience"
                      placeholder="8 years"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 glass-input rounded-2xl text-xs outline-none font-medium"
                      required
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-soma-primary py-3.5 rounded-full font-semibold text-xs tracking-wide flex items-center justify-center gap-2 mt-2 disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="hms-spinner w-4 h-4 border-2" />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <IconArrowUpRight size={15} stroke={2} />
                </>
              )}
            </button>
          </form>

          <p className="text-[11px] mt-5 text-center text-[#6d5d57]">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
              className="text-[#2b2026] font-semibold underline underline-offset-4 decoration-[#cf8a70] hover:text-[#7c5265] cursor-pointer transition-colors"
            >
              Sign in
            </span>
          </p>
        </motion.div>
      </main>
    </div>
  );
}

export default Register;
