import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { register as registerRequest } from '../api/auth';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'patient' as 'patient' | 'doctor'
  });
  const navigate = useNavigate();
  const { mutate, isPending } = useMutation({
    mutationFn: () => registerRequest(form),
    onSuccess: () => {
      toast.success('Account created');
      navigate('/login');
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="card max-w-lg w-full p-8 space-y-4">
        <div>
          <p className="text-sm text-slate-500">Create account</p>
          <h1 className="text-3xl font-semibold">Join SHAPTS</h1>
        </div>
        <div className="grid gap-4">
          <input
            className="input"
            placeholder="Full name"
            value={form.name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input"
            placeholder="Email"
            value={form.email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="input"
            placeholder="Phone"
            value={form.phone}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, phone: e.target.value })}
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
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setForm({ ...form, role: e.target.value as 'patient' | 'doctor' })
            }
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>
        </div>
        <button className="btn-primary w-full" onClick={() => mutate()} disabled={isPending}>
          {isPending ? 'Creating...' : 'Register'}
        </button>
      </div>
    </div>
  );
};

export default Register;

