import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import {
  FreshLeaf,
  StrawberrySvg,
  OrangeSliceSvg,
  GreenAppleSvg,
  BlueberryClusterSvg,
} from '../components/animations/BotanicalElements';
import './AuthPages.css';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    age: 25,
    height: 170,
    weight: 65,
    mobile: '',
  });
  const [showMetrics, setShowMetrics] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const ageNum = Number(form.age);
    if (ageNum < 18 || ageNum > 65) {
      setError('Age must be between 18 and 65.');
      return;
    }

    setSubmitting(true);
    try {
      const regResult = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        age: ageNum,
        height: Number(form.height) || 170,
        weight: Number(form.weight) || 65,
        mobile: form.mobile.trim(),
      });
      if (regResult?.createdOnly) {
        navigate('/login', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Could not complete registration');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="register-page-wrap">
        <FreshLeaf size={62} style={{ position: 'absolute', bottom: 24, left: 24 }} />
        <FreshLeaf size={56} style={{ position: 'absolute', bottom: 32, right: 28 }} />

        <div className="register-shell">
          {/* Left Column: Wellness Value Pitch */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow eyebrow-gold">Eat Smart · Live Better</span>
            <h1 className="register-pitch-title" style={{ marginTop: 14 }}>
              Join the <span className="register-pitch-highlight">Nutrify Family!</span>
            </h1>
            <p className="register-pitch-sub">Track your nutrition, nutrition insights & healthy recipes.</p>

            <div className="register-perks">
              {[
                'Personalized Nutrition Plans',
                '13-Nutrient Food Data Analysis',
                'Healthy Recipes & Weekly Planner',
              ].map((perk) => (
                <div key={perk} className="register-perk-row">
                  <CheckCircle2 size={20} color="#EA580C" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center Column: Hero Imagery with Orbiting Floating Ingredients */}
          <motion.div
            className="register-orbit-stage"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <GreenAppleSvg size={54} style={{ position: 'absolute', top: 6, left: 10, zIndex: 4 }} />
            <OrangeSliceSvg size={54} style={{ position: 'absolute', top: 28, right: 4, zIndex: 4 }} />
            <StrawberrySvg size={48} style={{ position: 'absolute', bottom: 42, left: 2, zIndex: 4 }} />
            <BlueberryClusterSvg size={46} style={{ position: 'absolute', bottom: 18, right: 12, zIndex: 4 }} />

            <div className="register-sun-circle">
              <img
                src="/images/register-wellness.jpg"
                alt="Healthy lifestyle green smoothie and fresh fruit bowl"
              />
            </div>
          </motion.div>

          {/* Right Column: White Create Account Card */}
          <motion.div
            className="register-card"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h2 className="register-card-title">Create Account</h2>
            <p className="register-card-sub">Start your healthy journey today</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="field-group">
                <label className="field-label" htmlFor="reg-name">
                  Full Name
                </label>
                <div className="field-input-wrap">
                  <User size={16} className="field-icon" />
                  <input
                    id="reg-name"
                    type="text"
                    required
                    minLength={3}
                    placeholder="Abi Priya"
                    className="field-input has-icon"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="reg-email">
                  Email Address
                </label>
                <div className="field-input-wrap">
                  <Mail size={16} className="field-icon" />
                  <input
                    id="reg-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field-input has-icon"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
              </div>

              <div className="register-grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="reg-pass">
                    Password
                  </label>
                  <div className="field-input-wrap">
                    <Lock size={16} className="field-icon" />
                    <input
                      id="reg-pass"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      placeholder="Min 8 chars"
                      className="field-input has-icon"
                      style={{ paddingRight: 40 }}
                      value={form.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                    />
                    <button
                      type="button"
                      className="pw-toggle-btn"
                      aria-label="Toggle password visibility"
                      onClick={() => setShowPassword((s) => !s)}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="reg-confirm">
                    Confirm Password
                  </label>
                  <div className="field-input-wrap">
                    <Lock size={16} className="field-icon" />
                    <input
                      id="reg-confirm"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      placeholder="Repeat"
                      className="field-input has-icon"
                      style={{ paddingRight: 40 }}
                      value={form.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    />
                    <button
                      type="button"
                      className="pw-toggle-btn"
                      aria-label="Toggle confirm password visibility"
                      onClick={() => setShowConfirmPassword((s) => !s)}
                    >
                      {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Account Role</label>
                <div className="register-role-switch">
                  {[
                    { value: 'user', label: 'User (Member)' },
                    { value: 'admin', label: 'Admin (Curator)' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`register-role-btn ${form.role === opt.value ? 'active' : ''}`}
                      onClick={() => handleChange('role', opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="register-metrics-toggle"
                onClick={() => setShowMetrics((s) => !s)}
              >
                <SlidersHorizontal size={14} />
                {showMetrics ? 'Hide body metrics' : 'Customize Age, Height, Weight & Mobile'}
              </button>

              {showMetrics && (
                <div className="register-metrics-box">
                  <div className="field-group">
                    <label className="field-label">Age (18–65)</label>
                    <input
                      type="number"
                      min={18}
                      max={65}
                      className="field-input"
                      value={form.age}
                      onChange={(e) => handleChange('age', e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Mobile</label>
                    <input
                      type="text"
                      placeholder="9876543210"
                      className="field-input"
                      value={form.mobile}
                      onChange={(e) => handleChange('mobile', e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Height (cm)</label>
                    <input
                      type="number"
                      className="field-input"
                      value={form.height}
                      onChange={(e) => handleChange('height', e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Weight (kg)</label>
                    <input
                      type="number"
                      className="field-input"
                      value={form.weight}
                      onChange={(e) => handleChange('weight', e.target.value)}
                    />
                  </div>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-register-grad ripple-btn"
                style={{ marginTop: 4, padding: '14px 24px' }}
              >
                {submitting ? 'Creating Account…' : 'Register'} <ArrowRight size={18} />
              </motion.button>
            </form>

            <p className="auth-footer-note">
              Already have an account?{' '}
              <Link to="/login" className="auth-footer-link" style={{ color: '#EA580C' }}>
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
