import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn, Sparkles } from 'lucide-react';
import { authApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/';
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);
    try {
      const res = await authApi.login(values);
      loginSuccess(res.token, res.user);
      navigate(from, { replace: true });
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-purple-200 bg-white p-8 shadow-card space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-pw-secondary text-pw-primary">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-pw-text">Welcome Back</h1>
          <p className="text-xs text-pw-muted">
            Sign in to access your Wishlist, Price Alerts, and personalized deals
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-pw-muted mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              {...register('email')}
              placeholder="priya@pricewise.in"
              className="w-full rounded-xl border border-pw-border bg-pw-surface px-4 py-2.5 text-sm text-pw-text focus:border-pw-primary focus:bg-white focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-pw-muted mb-1.5">
              Password
            </label>
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full rounded-xl border border-pw-border bg-pw-surface px-4 py-2.5 text-sm text-pw-text focus:border-pw-primary focus:bg-white focus:outline-none"
            />
            {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </div>

          {serverError && (
            <div className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {serverError}
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="pw-btn-primary w-full py-3">
            <LogIn className="h-4 w-4" />
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="rounded-2xl border border-purple-100 bg-pw-surface p-3.5 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-pw-muted">
            Quick Demo Accounts
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setValue('email', 'priya@pricewise.in');
                setValue('password', 'User@123');
              }}
              className="rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-pw-primary hover:bg-pw-secondary"
            >
              Customer Demo
            </button>
            <button
              type="button"
              onClick={() => {
                setValue('email', 'admin@pricewise.in');
                setValue('password', 'Admin@123');
              }}
              className="rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-pw-primary hover:bg-pw-secondary"
            >
              Admin Demo
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-pw-muted">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-bold text-pw-primary hover:underline">
            Create one now
          </Link>
        </p>
      </div>
    </div>
  );
};
