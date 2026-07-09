import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authApi } from '../api/authApi';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [devToken, setDevToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.forgotPassword(email);
      setSent(true);
      if (data.resetToken) setDevToken(data.resetToken);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-24 max-w-md mx-auto">
      <h1 className="font-display text-4xl text-ink text-center mb-2">Forgot Password</h1>
      <p className="text-ink/50 text-center mb-10">We'll send you a link to reset it.</p>

      {sent ? (
        <div className="text-center">
          <p className="text-ink/70 mb-4">
            If an account exists for <strong>{email}</strong>, a reset link has been sent.
          </p>
          {devToken && (
            <div className="border border-ink/10 p-4 text-left text-xs text-ink/50 break-all">
              <p className="mb-2 uppercase tracking-widest2 text-[10px]">Dev preview (no mail server configured):</p>
              <Link to={`/reset-password/${devToken}`} className="text-amber-dark underline">
                Reset your password →
              </Link>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <input required type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" />
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
      )}

      <p className="text-center text-sm text-ink/50 mt-8">
        <Link to="/login" className="text-ink underline underline-offset-4">Back to Sign In</Link>
      </p>
    </div>
  );
};

export default ForgotPassword;
