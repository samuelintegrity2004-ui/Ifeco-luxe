import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/account';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-24 max-w-md mx-auto">
      <h1 className="font-display text-4xl text-ink text-center mb-2">Welcome Back</h1>
      <p className="text-ink/50 text-center mb-10">Sign in to your Ifeco Luxe account</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          required
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="input-field"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          className="input-field"
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-ink/60">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-ink/60 hover:text-ink underline underline-offset-4">
            Forgot password?
          </Link>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-sm text-ink/50 mt-8">
        New to Ifeco Luxe? <Link to="/register" className="text-ink underline underline-offset-4">Create an account</Link>
      </p>
      <p className="text-center text-xs text-ink/30 mt-4">
        Demo admin: admin@ifecoluxe.com / Admin@12345
      </p>
    </div>
  );
};

export default Login;
