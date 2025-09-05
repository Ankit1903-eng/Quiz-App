import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [cpwd, setCpwd] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    if (!name.trim()) return setErr("Name is required");
    if (!email.trim()) return setErr("Email is required");
    if (!pwd) return setErr("Password is required");
    if (pwd !== cpwd) return setErr("Passwords do not match");

    try {
      setLoading(true);
      // TODO: Replace with your real register API call
      // await api.register({ name, email, password: pwd });

      // ✔ Registration success → go to Login (do NOT set user here)
      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-6 md:px-10 py-10">
        {/* LEFT: gradient hero */}
        <section className="relative hidden lg:block">
          <div className="h-[560px] rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-pink-500" />
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(#fff 1px, transparent 1px), radial-gradient(#fff 1px, transparent 1px)",
                backgroundSize: "26px 26px",
                backgroundPosition: "0 0,13px 13px",
              }}
            />
            <div className="relative z-10 h-full flex flex-col justify-center px-12 text-white">
              <div className="mb-8">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                  {/* user-plus icon */}
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4 20c0-3.3137 3.5817-6 8-6s8 2.6863 8 6" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M18.5 6v4M16.5 8h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <h1 className="inline-block text-6xl font-black tracking-tight bg-white/15 rounded-xl px-4 py-2">
                Quiz
              </h1>
              <p className="mt-6 text-2xl font-semibold">Create your account.</p>
              <p className="text-xl opacity-90">It takes less than a minute.</p>
            </div>
          </div>
        </section>

        {/* RIGHT: register card */}
        <section className="flex items-center justify-center">
          <div className="w-full max-w-md bg-white text-gray-900 rounded-3xl shadow-2xl p-8 md:p-10">
            <h2 className="text-4xl font-extrabold text-center">Register</h2>
            <p className="mt-2 text-center text-gray-600">
              Join and start your learning journey.
            </p>

            <form onSubmit={onSubmit} className="mt-7 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M4 20c0-3.3137 3.5817-6 8-6s8 2.6863 8 6" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    Full Name
                  </span>
                </label>
                <input
                  className="w-full h-11 rounded-xl border border-gray-300 px-4 outline-none focus:ring-2 focus:ring-violet-500"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    Email Address
                  </span>
                </label>
                <input
                  type="email"
                  className="w-full h-11 rounded-xl border border-gray-300 px-4 outline-none focus:ring-2 focus:ring-violet-500"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                    Password
                  </span>
                </label>
                <input
                  type="password"
                  className="w-full h-11 rounded-xl border border-gray-300 px-4 outline-none focus:ring-2 focus:ring-violet-500"
                  placeholder="••••••••"
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                    Confirm Password
                  </span>
                </label>
                <input
                  type="password"
                  className="w-full h-11 rounded-xl border border-gray-300 px-4 outline-none focus:ring-2 focus:ring-violet-500"
                  placeholder="••••••••"
                  value={cpwd}
                  onChange={(e) => setCpwd(e.target.value)}
                  required
                />
              </div>

              {err && <p className="text-red-500 text-sm">{err}</p>}

              <button
                type="submit"
                disabled={loading}
                className="h-11 w-full rounded-xl text-white font-semibold shadow-md bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition disabled:opacity-70"
              >
                {loading ? "Creating..." : "Register"}
              </button>
            </form>

            <p className="mt-6 text-center text-gray-600">
              Already have an account?{" "}
              <Link to="/login" className="text-violet-600 font-semibold hover:underline">
                Login
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
