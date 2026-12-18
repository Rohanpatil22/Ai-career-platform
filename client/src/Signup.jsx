import { useState } from "react";
import { ArrowRight, Eye, EyeOff, FileCheck2, Sparkles, Target } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "./services/api.js";
import { toast } from "react-toastify";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const accountData = { name: data.name, email: data.email, password: data.password };
      await api.post("/auth/register", accountData);
      toast.success("Account created. Sign in to get started!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "We couldn't create your account. Please try again.");
    }
  };

  return (
    <main className="min-h-[calc(100vh-4.75rem)] bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.06] lg:min-h-[680px] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-950 to-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[46px] border-white/[0.04]" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-400/10 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100"><Sparkles size={14} /> Start with a plan</span>
            <h1 className="mt-8 max-w-sm text-4xl font-bold leading-tight tracking-tight">Your next opportunity starts here.</h1>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">Bring your career goals into focus with practical tools for every stage of your search.</p>
          </div>
          <div className="relative space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4"><span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-400/15 text-blue-200"><FileCheck2 size={18} /></span><span className="text-sm font-medium text-slate-200">Make your resume application-ready</span></div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4"><span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-400/15 text-violet-200"><Target size={18} /></span><span className="text-sm font-medium text-slate-200">Prepare for your next interview</span></div>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-7 lg:hidden">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Sparkles size={22} /></span>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Get started</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Create your account</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Set up your workspace and take the next step in your job search.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4" noValidate>
              <div>
                <label htmlFor="signup-name" className="mb-2 block text-sm font-semibold text-slate-700">Full name</label>
                <input id="signup-name" type="text" autoComplete="name" placeholder="Your name" {...register("name", { required: "Name is required", minLength: { value: 2, message: "Enter at least 2 characters" } })} className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${errors.name ? "border-red-400" : "border-slate-200"}`} />
                {errors.name && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="signup-email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
                <input id="signup-email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" } })} className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${errors.email ? "border-red-400" : "border-slate-200"}`} />
                {errors.email && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="signup-password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <input id="signup-password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="At least 6 characters" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Use at least 6 characters" } })} className={`w-full rounded-xl border bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${errors.password ? "border-red-400" : "border-slate-200"}`} />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-slate-400 hover:text-slate-700">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
                {errors.password && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.password.message}</p>}
              </div>

              <div>
                <label htmlFor="signup-confirm-password" className="mb-2 block text-sm font-semibold text-slate-700">Confirm password</label>
                <input id="signup-confirm-password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter your password again" {...register("confirmPassword", { required: "Please confirm your password", validate: (value) => value === password || "Passwords do not match" })} className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${errors.confirmPassword ? "border-red-400" : "border-slate-200"}`} />
                {errors.confirmPassword && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.confirmPassword.message}</p>}
              </div>

              <button type="submit" disabled={isSubmitting} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-700/15 transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Creating account…" : "Create account"} {!isSubmitting && <ArrowRight size={17} />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-blue-700 hover:text-blue-900">Sign in</Link></p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Signup;
