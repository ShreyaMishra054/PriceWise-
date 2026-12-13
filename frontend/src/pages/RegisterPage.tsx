import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, UserPlus } from 'lucide-react';
import { authApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError(null);
    try {
      const res = await authApi.register({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      loginSuccess(res.token, res.user);
      navigate('/');
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Could not register account');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-purple-200 bg-white p-8 shadow-card space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-pw-secondary text-pw-primary">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-pw-text">Create Your Account</h1>
          <p className="text-xs text-pw-muted">
            Save products, track historical prices, and set instant price-drop alerts
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-pw-muted mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              {...register('name')}
              placeholder="Aarav Verma"
              className="w-full rounded-xl border border-pw-border bg-pw-surface px-4 py-2.5 text-sm text-pw-text focus:border-pw-primary focus:bg-white focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-pw-muted mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              {...register('email')}
              placeholder="aarav@example.com"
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
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-pw-border bg-pw-surface px-4 py-2.5 text-sm text-pw-text focus:border-pw-primary focus:bg-white focus:outline-none"
            />
            {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-pw-muted mb-1.5">
              Confirm Password
            </label>
            <input
              type="password"
              {...register('confirmPassword')}
              placeholder="Repeat password"
              className="w-full rounded-xl border border-pw-border bg-pw-surface px-4 py-2.5 text-sm text-pw-text focus:border-pw-primary focus:bg-white focus:outline-none"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          {serverError && (
            <div className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {serverError}
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="pw-btn-primary w-full py-3">
            <UserPlus className="h-4 w-4" />
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-xs text-pw-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-pw-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
