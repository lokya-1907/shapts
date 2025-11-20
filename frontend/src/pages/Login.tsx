import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login as loginRequest } from '../api/auth';
import { useAuthContext } from '../context/AuthContext';

const Login = () => {
  const [params] = useSearchParams();
  const presetRole = params.get('role');
  const [form, setForm] = useState({ email: '', password: '', role: presetRole || 'patient' });
  const { login } = useAuthContext();
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: () => loginRequest({ email: form.email, password: form.password }),
    onSuccess: (data) => {
      login({ user: data.user, accessToken: data.accessToken });
      toast.success('Welcome back');
      navigate(`/${data.user.role}`);
    },
    onError: () => toast.error('Invalid credentials')
  });

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:block bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80')] bg-cover" />
      <div className="p-10 flex flex-col justify-center max-w-md">
        <p className="text-sm text-slate-500">Smart Health Appointment System</p>
        <h1 className="text-3xl font-bold mb-6">Sign in to SHAPTS</h1>
        <div className="space-y-4">
          <input
            className="input"
            placeholder="Email"
            value={form.email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={form.password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, password: e.target.value })}
          />
          <select
            className="input"
            value={form.role}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setForm({ ...form, role: e.target.value })}
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>
          <button className="btn-primary w-full" onClick={() => mutate()} disabled={isPending}>
            {isPending ? 'Signing in...' : 'Sign in'}
          </button>
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <Link className="text-brand" to="/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

