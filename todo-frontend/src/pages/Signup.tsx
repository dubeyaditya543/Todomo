import { type SubmitHandler, useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const {
    handleSubmit,
    reset,
    register,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>();

  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState<ApiError | null>(null);

  const onSubmitSignup: SubmitHandler<SignupForm> = async (
    data: SignupForm,
  ) => {
    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
    };

    try {
      const response = await fetch("http://localhost:8080/api/v1/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        setErrorMsg(error);
        console.error("Signup failed", error);
        return;
      }

      const result = await response.json();
      console.log("success", result);
      reset();
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen w-full bg-[#0d0e12] p-4">
      <div className="w-full max-w-90 bg-[#111217] border border-[#222631] rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative overflow-hidden animate-fade-in">
        <div className="flex flex-col gap-1 items-center">
          <div className="w-8 h-8 rounded-full bg-[#ff5b4f] shadow-md shadow-[#ff5b4f]/30 flex items-center justify-center mb-1">
            <span className="text-white text-base font-bold">T</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100">Create Account</h1>
          <p className="text-xs text-slate-400">Join Todomo today</p>
        </div>

        <form onSubmit={handleSubmit(onSubmitSignup)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1">Name</label>
            <input
              className="w-full bg-[#1b1d24] border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-[#ff5b4f] focus:ring-1 focus:ring-[#ff5b4f]/30 transition-all duration-200"
              type="text"
              placeholder="John Doe"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 char(s) long",
                },
              })}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1">Email</label>
            <input
              className="w-full bg-[#1b1d24] border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-[#ff5b4f] focus:ring-1 focus:ring-[#ff5b4f]/30 transition-all duration-200"
              type="email"
              placeholder="example@eg.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /[A-Z0-9._%+-]+@[A-Z0-9-]+.+.[A-Z]{2,4}/gim,
                  message: "Invalid email provided",
                },
              })}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1">Password</label>
            <input
              className="w-full bg-[#1b1d24] border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-[#ff5b4f] focus:ring-1 focus:ring-[#ff5b4f]/30 transition-all duration-200"
              type="password"
              placeholder="********"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 char(s) long",
                },
              })}
            />
          </div>

          {(errors.name || errors.email || errors.password) && (
            <div className="text-[11px] font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg animate-fade-in">
              {errors.name
                ? errors.name.message
                : errors.email
                ? errors.email.message
                : errors.password?.message}
            </div>
          )}

          {errorMsg && (
            <div className="text-[11px] font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg animate-fade-in">
              {errorMsg.message}
            </div>
          )}

          <button
            className="w-full bg-[#ff5b4f] hover:bg-[#e44232] disabled:opacity-60 disabled:hover:bg-[#ff5b4f] text-white text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#ff5b4f]/10 cursor-pointer mt-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-slate-300 border-t-white rounded-full animate-spin"></div>
            ) : (
              "Sign Up"
            )}
          </button>

          <p className="text-xs font-light text-slate-400 text-center mt-2">
            Already have an account?{" "}
            <NavLink to="/login" className="text-[#ff5b4f] hover:underline font-semibold">
              Sign In
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  );
}

