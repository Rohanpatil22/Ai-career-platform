import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Sparkles } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "./services/api.js";
import { safeReturnPath } from "./services/authRedirect.js";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await api.post("/auth/login", data);
      toast.success("Welcome back!");
      navigate(safeReturnPath(searchParams.get("next")), { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "We couldn't sign you in. Please try again.");
    }
  };

  return (
    <main className="min-h-[calc(100vh-4.75rem)] bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.06] lg:min-h-[620px] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 top-20 h-72 w-72 rounded-full border-[46px] border-white/[0.04]" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-blue-400/10 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100"><Sparkles size={14} /> Your next chapter</span>
            <h1 className="mt-8 max-w-sm text-4xl font-bold leading-tight tracking-tight">Make every career move count.</h1>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">Pick up where you left off. Your career tools are ready when you are.</p>
          </div>
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
            <p className="text-sm leading-6 text-slate-200">“A little preparation can change the way you show up.”</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-blue-300">Interview AI</p>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><LockKeyhole size={22} /></span>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Welcome back</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Sign in to continue</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Enter your account details to open your career workspace.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
                <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                })} className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${errors.email ? "border-red-400" : "border-slate-200"}`} />
                {errors.email && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Password must be at least 6 characters" },
                  })} className={`w-full rounded-xl border bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${errors.password ? "border-red-400" : "border-slate-200"}`} />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-slate-400 hover:text-slate-700">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.password.message}</p>}
              </div>

              <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-700/15 transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Signing in…" : "Sign in"} {!isSubmitting && <ArrowRight size={17} />}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">New to Interview AI? <Link to="/signup" className="font-bold text-blue-700 hover:text-blue-900">Create your account</Link></p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
