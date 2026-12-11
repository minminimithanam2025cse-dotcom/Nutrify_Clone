import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, LogOut, Shield, Bell, Heart, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import PageTransition from '../components/animations/PageTransition';
import { FreshLeaf } from '../components/animations/BotanicalElements';
import './ProfilePage.css';

const AVATAR_CHOICES = [
  '/images/hero-bowl.jpg',
  '/images/register-wellness.jpg',
  '/images/login-botanical.jpg',
  '/images/food-salmon-quinoa.jpg',
  '/images/food-berry-smoothie.jpg',
];

const DIET_PREFS = [
  'Balanced Whole Foods',
  'Vegetarian',
  'Vegan',
  'High-Protein',
  'Mediterranean',
  'Gluten-Free',
  'Low-Sugar',
];

export default function ProfilePage() {
  const { user, setUser, logout, showToast } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    age: 25,
    mobile: '',
    height: 170,
    weight: 65,
    bio: '',
    avatar: '/images/hero-bowl.jpg',
    dailyCalorieGoal: 2100,
    proteinGoal: 130,
    carbsGoal: 230,
    fatsGoal: 70,
    waterGoalMl: 2500,
    dietaryPreferences: ['Balanced Whole Foods'],
    notifications: {
      mealReminders: true,
      hydrationAlerts: true,
      weeklyInsights: true,
    },
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        age: user.age || 25,
        mobile: user.mobile || '',
        height: user.height || 170,
        weight: user.weight || 65,
        bio: user.bio || '',
        avatar: user.avatar || '/images/hero-bowl.jpg',
        dailyCalorieGoal: user.dailyCalorieGoal || 2100,
        proteinGoal: user.proteinGoal || 130,
        carbsGoal: user.carbsGoal || 230,
        fatsGoal: user.fatsGoal || 70,
        waterGoalMl: user.waterGoalMl || 2500,
        dietaryPreferences: user.dietaryPreferences?.length ? user.dietaryPreferences : ['Balanced Whole Foods'],
        notifications: user.notifications || {
          mealReminders: true,
          hydrationAlerts: true,
          weeklyInsights: true,
        },
      });
    }
  }, [user]);

  const toggleDietPref = (pref) => {
    setForm((prev) => {
      const exists = prev.dietaryPreferences.includes(pref);
      return {
        ...prev,
        dietaryPreferences: exists
          ? prev.dietaryPreferences.filter((p) => p !== pref)
          : [...prev.dietaryPreferences, pref],
      };
    });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.updateProfile(user.id, {
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
        dailyCalorieGoal: Number(form.dailyCalorieGoal),
        proteinGoal: Number(form.proteinGoal),
        carbsGoal: Number(form.carbsGoal),
        fatsGoal: Number(form.fatsGoal),
        waterGoalMl: Number(form.waterGoalMl),
      });
      setUser(res.user);
      showToast('Profile & nutrition goals saved!');
    } catch (err) {
      showToast(err.message || 'Could not update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const bmi =
    form.height && form.weight ? (form.weight / Math.pow(form.height / 100, 2)).toFixed(1) : '22.5';

  return (
    <PageTransition>
      <div className="page-shell prof-page">
        <section className="wave-hero-band prof-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={54} style={{ position: 'absolute', bottom: 32, left: 20 }} />

          <div className="container prof-hero-row" style={{ position: 'relative', zIndex: 2 }}>
            <div className="prof-identity">
              <img src={form.avatar} alt={form.name} className="prof-avatar-lg" />
              <div>
                <span className="eyebrow eyebrow-gold">{user?.role === 'admin' ? 'Admin' : 'Wellness Member'}</span>
                <h1 className="wave-hero-title" style={{ marginTop: 6 }}>{form.name || user?.name}</h1>
                <p className="wave-hero-sub">
                  {user?.email} · BMI {bmi} · Goal {form.dailyCalorieGoal} kcal
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="btn btn-gold"
            >
              <LogOut size={17} /> Logout
            </button>
          </div>
        </section>

        <div className="container page-content-overlap">
          <form onSubmit={handleSaveProfile} className="prof-grid">
            <div className="surface-card prof-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <UserIcon size={19} color="#1A5231" />
                <h2 style={{ fontSize: '1.35rem' }}>Personal Details</h2>
              </div>

              <div>
                <div className="field-label" style={{ marginBottom: 8 }}>Profile Portrait</div>
                <div className="prof-avatar-choices">
                  {AVATAR_CHOICES.map((imgUrl) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setForm({ ...form, avatar: imgUrl })}
                      className={`prof-avatar-choice-btn ${form.avatar === imgUrl ? 'active' : ''}`}
                    >
                      <img src={imgUrl} alt="Avatar" className="prof-avatar-choice-img" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Full Name</label>
                <input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="register-grid-2">
                <div className="field-group">
                  <label className="field-label">Age</label>
                  <input type="number" className="field-input" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
                </div>
                <div className="field-group">
                  <label className="field-label">Mobile</label>
                  <input className="field-input" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                </div>
              </div>

              <div className="register-grid-2">
                <div className="field-group">
                  <label className="field-label">Height (cm)</label>
                  <input type="number" className="field-input" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} />
                </div>
                <div className="field-group">
                  <label className="field-label">Weight (kg)</label>
                  <input type="number" className="field-input" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Wellness Bio</label>
                <textarea rows={2} className="field-input" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
              </div>
            </div>

            <div className="surface-card prof-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Heart size={19} color="#E56B55" />
                <h2 style={{ fontSize: '1.35rem' }}>Health Goals & Preferences</h2>
              </div>

              <div className="register-grid-2">
                <div className="field-group">
                  <label className="field-label">Daily Calorie Goal</label>
                  <input type="number" className="field-input" value={form.dailyCalorieGoal} onChange={(e) => setForm({ ...form, dailyCalorieGoal: e.target.value })} />
                </div>
                <div className="field-group">
                  <label className="field-label">Water Goal (ml)</label>
                  <input type="number" className="field-input" value={form.waterGoalMl} onChange={(e) => setForm({ ...form, waterGoalMl: e.target.value })} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                <div className="field-group">
                  <label className="field-label">Protein (g)</label>
                  <input type="number" className="field-input" value={form.proteinGoal} onChange={(e) => setForm({ ...form, proteinGoal: e.target.value })} />
                </div>
                <div className="field-group">
                  <label className="field-label">Carbs (g)</label>
                  <input type="number" className="field-input" value={form.carbsGoal} onChange={(e) => setForm({ ...form, carbsGoal: e.target.value })} />
                </div>
                <div className="field-group">
                  <label className="field-label">Fats (g)</label>
                  <input type="number" className="field-input" value={form.fatsGoal} onChange={(e) => setForm({ ...form, fatsGoal: e.target.value })} />
                </div>
              </div>

              <div>
                <div className="field-label" style={{ marginBottom: 8 }}>Dietary Preferences</div>
                <div className="prof-diet-chips">
                  {DIET_PREFS.map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => toggleDietPref(pref)}
                      className={`prof-diet-chip ${form.dietaryPreferences.includes(pref) ? 'active' : ''}`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 700 }}>
                  <Bell size={16} color="#1A5231" /> Notifications
                </div>
                {[
                  ['mealReminders', 'Mindful meal reminders'],
                  ['hydrationAlerts', 'Hydration alerts'],
                  ['weeklyInsights', 'Weekly nutrition insights'],
                ].map(([key, label]) => (
                  <label key={key} className="prof-notif-row">
                    <span>{label}</span>
                    <input
                      type="checkbox"
                      checked={Boolean(form.notifications?.[key])}
                      onChange={(e) =>
                        setForm({ ...form, notifications: { ...form.notifications, [key]: e.target.checked } })
                      }
                      style={{ accentColor: 'var(--green-primary)', width: 17, height: 17 }}
                    />
                  </label>
                ))}
              </div>

              <button type="submit" disabled={saving} className="btn btn-primary ripple-btn">
                <Save size={17} /> {saving ? 'Saving…' : 'Edit & Save Profile'}
              </button>
            </div>
          </form>

          <div className="surface-card-soft prof-card" style={{ marginTop: 22, maxWidth: 620 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Shield size={18} color="#143D25" />
              <h3 style={{ fontSize: '1.25rem' }}>Security Settings</h3>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Authenticated via JWT for <strong>{user?.email}</strong>. Use Logout above to end your active session.
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
