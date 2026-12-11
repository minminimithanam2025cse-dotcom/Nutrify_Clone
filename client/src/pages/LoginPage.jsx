import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Leaf, X, CheckCircle2, Trophy, Compass, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import {
  FreshLeaf,
  StrawberrySvg,
  OrangeSliceSvg,
  BlueberryClusterSvg,
} from '../components/animations/BotanicalElements';
import './AuthPages.css';

export default function LoginPage() {
  const { login, showToast } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStatus, setForgotStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password, rememberMe });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotStatus(
      `Reset guidance prepared for ${forgotEmail}. Contact your Nutrify administrator if you need immediate password recovery.`
    );
    showToast('Password reset instructions prepared');
  };

  return (
    <PageTransition>
      <div className="login-page-wrap">
        <div className="login-shell">
          {/* Left Deep Emerald Botanical Hero */}
          <motion.div
            className="login-hero-pane"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="login-hero-glow" />
            <StrawberrySvg size={52} style={{ position: 'absolute', top: 28, right: 34 }} />
            <OrangeSliceSvg size={58} style={{ position: 'absolute', bottom: 210, right: 20 }} />
            <BlueberryClusterSvg size={44} style={{ position: 'absolute', top: '42%', left: 16 }} />
            <FreshLeaf size={56} style={{ position: 'absolute', bottom: 18, left: 16 }} />

            <div>
              <div className="login-brand-row">
                <span className="login-brand-icon">
                  <Leaf size={20} />
                </span>
                <span className="login-brand-title">Nutrify</span>
              </div>

              <h1 className="login-headline">
                Eat Smart. Track Healthy.
                <span className="login-headline-accent">Live Better.</span>
              </h1>
              <p className="login-subtext">
                Fuel your better self with real food intelligence and joyful daily rituals.
              </p>

              <div className="login-pillars-3">
                {[
                  { icon: Trophy, label: 'Track Nutrition' },
                  { icon: Compass, label: 'Discover Healthy Foods' },
                  { icon: Star, label: 'Achieve Your Goals' },
                ].map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.label} className="login-pillar-chip">
                      <span className="login-pillar-circle">
                        <Icon size={17} />
                      </span>
                      <span>{p.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="login-visual-collage">
              <img
                src="/images/hero-bowl.jpg"
                alt="Fresh nourish harvest bowl"
                className="login-bowl-photo"
              />
              <img
                src="/images/food-berry-smoothie.jpg"
                alt="Berry smoothie bowl"
                className="login-smoothie-photo"
              />
            </div>
          </motion.div>

          {/* Right Overlapping White Form Card */}
          <motion.div
            className="login-form-card"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="login-card-title">Welcome Back!</h2>
            <p className="login-card-sub">Sign in to continue your wellness journey</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="field-group">
                <label className="field-label" htmlFor="login-email">
                  Email Address
                </label>
                <div className="field-input-wrap">
                  <Mail size={17} className="field-icon" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field-input has-icon"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="login-password">
                  Password
                </label>
                <div className="field-input-wrap">
                  <Lock size={17} className="field-icon" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter your password"
                    className="field-input has-icon"
                    style={{ paddingRight: 42 }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="pw-toggle-btn"
                    aria-label="Toggle password visibility"
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="auth-row-between">
                <label className="auth-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    style={{ accentColor: 'var(--green-primary)', width: 16, height: 16 }}
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="auth-link-btn"
                  onClick={() => setForgotOpen(true)}
                >
                  Forgot Password?
                </button>
              </div>

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-login-grad ripple-btn"
                style={{ marginTop: 6, padding: '14px 24px' }}
              >
                {submitting ? 'Signing in…' : 'Login'} <ArrowRight size={18} />
              </motion.button>
            </form>

            <p className="auth-footer-note">
              Don’t have an account?{' '}
              <Link to="/register" className="auth-footer-link">
                Register Free
              </Link>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {forgotOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={() => setForgotOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>Reset Password</h3>
                <button type="button" className="btn btn-ghost" style={{ padding: 8 }} onClick={() => setForgotOpen(false)}>
                  <X size={18} />
                </button>
              </div>
              <p className="login-card-sub" style={{ marginTop: 8 }}>
                Enter your registered email address for account recovery instructions.
              </p>
              <form onSubmit={handleForgotSubmit} className="auth-form" style={{ marginTop: 16 }}>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="field-input"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />
                {forgotStatus && (
                  <div className="register-perk-row" style={{ fontSize: '0.85rem' }}>
                    <CheckCircle2 size={17} color="#1A5231" />
                    <span>{forgotStatus}</span>
                  </div>
                )}
                <button type="submit" className="btn btn-primary ripple-btn">
                  Continue
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
