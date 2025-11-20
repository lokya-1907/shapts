import type { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Register from '../pages/Register';
import PatientDashboard from '../pages/patient/PatientDashboard';
import DoctorDashboard from '../pages/doctor/DoctorDashboard';
import AdminDashboard from '../pages/admin/AdminDashboard';
import { useAuthContext } from '../context/AuthContext';

const ProtectedRoute = ({
  children,
  roles
}: {
  children: ReactElement;
  roles: Array<'patient' | 'doctor' | 'admin'>;
}) => {
  const { user } = useAuthContext();
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role as any)) return <Navigate to="/" replace />;
  return children;
};

const AppRouter = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route
      path="/patient/*"
      element={
        <ProtectedRoute roles={['patient']}>
          <PatientDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/doctor/*"
      element={
        <ProtectedRoute roles={['doctor']}>
          <DoctorDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin/*"
      element={
        <ProtectedRoute roles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRouter;

