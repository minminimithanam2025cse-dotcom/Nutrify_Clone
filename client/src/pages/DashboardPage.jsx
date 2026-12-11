import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plus,
  Trash2,
  Calendar,
  Heart,
  Minus,
  Droplets,
  ArrowRight,
  Coffee,
  Sun,
  Moon,
  Cookie,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api, formatNutrifyDate, formatISODate } from '../services/api';
import PageTransition from '../components/animations/PageTransition';
import CalorieRing from '../components/animations/CalorieRing';
import { WaterDropletGraphic, FreshLeaf } from '../components/animations/BotanicalElements';
import { FoodImage } from '../components/FoodImage';
import { WeeklyCaloriesBarChart } from '../components/charts/NutritionCharts';
import LogFoodModal from '../components/LogFoodModal';
import './DashboardPage.css';

const MEAL_SLOTS = [
  { key: 'Breakfast', icon: Coffee, color: '#C58A0E' },
  { key: 'Lunch', icon: Sun, color: '#1A5231' },
  { key: 'Dinner', icon: Moon, color: '#166AB3' },
  { key: 'Snacks', icon: Cookie, color: '#B43F29' },
];

export default function DashboardPage() {
  const { user, showToast } = useAuth();
  const [tracks, setTracks] = useState([]);
  const [allTracks, setAllTracks] = useState([]);
  const [dailyLog, setDailyLog] = useState({ waterMl: 1500, habits: {} });
  const [logModal, setLogModal] = useState({ open: false, mealType: 'Breakfast' });

  const todayISO = formatISODate(new Date());
  const todayStr = formatNutrifyDate(new Date());

  const loadData = useCallback(async () => {
    if (!user?.id) return;
    try {
      const [todayData, historyData] = await Promise.all([
        api.getTracksForDate(user.id, todayISO),
        api.getTracksForLastDays(user.id, 7),
      ]);
      const logData = api.getDailyLog(user.id, todayStr);
      setTracks(todayData || []);
      setAllTracks(historyData || []);
      setDailyLog(logData);
    } catch {
      showToast('Could not load dashboard data', 'error');
    }
  }, [user?.id, todayISO, todayStr, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totals = useMemo(() => {
    return tracks.reduce(
      (acc, item) => {
        const f = item.foodId;
        if (!f) return acc;
        const q = Number(item.quantity) || 1;
        acc.calories += (f.calories || 0) * q;
        acc.protein += (f.protein || 0) * q;
        acc.carbs += (f.carbs || 0) * q;
        acc.fats += (f.fats || 0) * q;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  }, [tracks]);

  const weeklyChart = useMemo(() => {
    const labels = [];
    const values = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = formatNutrifyDate(d);
      labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
      const sum = allTracks
        .filter((t) => t.date === key && t.foodId)
        .reduce((acc, t) => acc + (t.foodId.calories || 0) * (Number(t.quantity) || 1), 0);
      values.push(Math.round(sum));
    }
    return { labels, values };
  }, [allTracks]);

  const handleWaterUpdate = (nextMl) => {
    const updated = api.updateDailyLog(user.id, todayStr, { waterMl: nextMl });
    setDailyLog(updated);
  };

  const handleDeleteTrack = async (id) => {
    await api.removeTrackEntry(user.id, id);
    showToast('Meal entry removed');
    loadData();
  };

  const greeting = (() => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good Morning';
    if (hr < 17) return 'Good Afternoon';
    return 'Good Evening';
  })();

  const calorieGoal = user?.dailyCalorieGoal || 2100;
  const waterGoal = user?.waterGoalMl || 2500;
  const waterPct = ((dailyLog.waterMl || 0) / waterGoal) * 100;

  return (
    <PageTransition>
      <div className="page-shell dash-page">
        {/* Curved Forest-Green Wave Banner */}
        <section className="wave-hero-band dash-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={56} style={{ position: 'absolute', bottom: 32, left: 16 }} />

          <div className="container wave-hero-content">
            <div>
              <h1 className="wave-hero-title">
                {greeting}, {user?.name?.split(' ')[0] || 'Friend'}!
              </h1>
              <p className="wave-hero-sub">Healthy choices today, a happier you tomorrow.</p>
            </div>

            <div className="dash-hero-right">
              <div className="dash-date-pill">
                <Calendar size={15} />
                {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
              <button
                type="button"
                className="btn btn-gold ripple-btn"
                onClick={() => setLogModal({ open: true, mealType: 'Breakfast' })}
              >
                <Plus size={16} /> Log Meal
              </button>
              <img src="/images/hero-bowl.jpg" alt="Daily nourish bowl" className="dash-hero-bowl" />
            </div>
          </div>
        </section>

        <div className="container page-content-overlap">
          {/* Top Row: Ring + Progress Bars | Water Droplet Card */}
          <div className="dash-top-grid">
            <motion.div
              className="surface-card dash-goal-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div style={{ display: 'grid', placeItems: 'center' }}>
                <CalorieRing
                  consumed={Math.round(totals.calories)}
                  goal={calorieGoal}
                  size={190}
                  strokeWidth={15}
                  dark={false}
                  accentColor="#1A5231"
                  trackColor="#E8ECE7"
                  label="Daily Goal"
                />
              </div>

              <div className="dash-macro-bars">
                {[
                  { label: 'Calories', val: totals.calories, goal: calorieGoal, unit: '', color: '#F4C446' },
                  { label: 'Protein', val: totals.protein, goal: user?.proteinGoal || 130, unit: 'g', color: '#1A5231' },
                  { label: 'Carbs', val: totals.carbs, goal: user?.carbsGoal || 230, unit: 'g', color: '#EE9B36' },
                  { label: 'Fats', val: totals.fats, goal: user?.fatsGoal || 70, unit: 'g', color: '#E56B55' },
                ].map((m) => {
                  const pct = Math.min(100, Math.round((m.val / Math.max(m.goal, 1)) * 100));
                  return (
                    <div key={m.label}>
                      <div className="dash-macro-row-head">
                        <span>{m.label}</span>
                        <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                          {Math.round(m.val)}{m.unit} / {m.goal}{m.unit}
                        </span>
                      </div>
                      <div className="dash-macro-track">
                        <motion.div
                          className="dash-macro-fill"
                          style={{ background: m.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              className="dash-water-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
            >
              <span className="eyebrow eyebrow-sky">
                <Droplets size={13} /> Water Intake
              </span>

              <WaterDropletGraphic percentage={waterPct} />

              <div>
                <div className="dash-water-amount tabular-nums">
                  {((dailyLog.waterMl || 0) / 1000).toFixed(2)}L / {(waterGoal / 1000).toFixed(1)}L
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stay hydrated throughout the day</div>
              </div>

              <div className="dash-water-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ flex: 1, padding: '9px 12px', background: '#FFFFFF' }}
                  onClick={() => handleWaterUpdate(Math.max(0, (dailyLog.waterMl || 0) - 250))}
                >
                  <Minus size={15} /> 250ml
                </button>
                <button
                  type="button"
                  className="btn btn-primary ripple-btn"
                  style={{ flex: 1.4, padding: '9px 12px', background: '#2C92E6' }}
                  onClick={() => handleWaterUpdate((dailyLog.waterMl || 0) + 250)}
                >
                  <Plus size={15} /> +250ml
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: Your Meals Today + Motivational Quote & Weekly Progress */}
          <div className="dash-bottom-grid">
            <div className="surface-card dash-meals-card">
              <div className="dash-meals-head">
                <h2 style={{ fontSize: '1.45rem' }}>Your Meals Today</h2>
                <Link to="/tracking" className="auth-link-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  View All <ArrowRight size={15} />
                </Link>
              </div>

              <div className="dash-meals-row">
                {MEAL_SLOTS.map((slot) => {
                  const Icon = slot.icon;
                  const items = tracks.filter((t) => (t.mealType || 'Snacks') === slot.key);
                  return (
                    <div key={slot.key} className="dash-meal-slot">
                      <div className="dash-meal-slot-top">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                          <Icon size={16} color={slot.color} />
                          <span>{slot.key}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                          onClick={() => setLogModal({ open: true, mealType: slot.key })}
                        >
                          <Plus size={13} /> Add
                        </button>
                      </div>

                      {items.length === 0 ? (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', padding: '6px 0' }}>
                          No items logged yet.
                        </div>
                      ) : (
                        items.map((entry) => (
                          <div key={entry._id} className="dash-meal-entry">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 9, overflow: 'hidden' }}>
                              <FoodImage
                                src={entry.foodId?.image}
                                fallback={entry.foodId?.fallbackImage}
                                alt={entry.foodId?.name}
                                className="dash-meal-thumb"
                              />
                              <div style={{ overflow: 'hidden' }}>
                                <div style={{ fontWeight: 700, fontSize: '0.82rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                  {entry.foodId?.name}
                                </div>
                                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                                  {entry.quantity}× · {Math.round((entry.foodId?.calories || 0) * entry.quantity)} kcal
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteTrack(entry._id)}
                              aria-label="Remove entry"
                              style={{ border: 'none', background: 'transparent', color: '#B43F29' }}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="dash-side-stack">
              <div className="surface-card-gold dash-quote-card">
                <p className="dash-quote-text">“Healthy food is a form of self-love.”</p>
                <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 700, color: 'var(--green-primary)' }}>
                  <Heart size={15} fill="#E56B55" color="#E56B55" /> Keep nourishing mindfully
                </div>
              </div>

              <div className="surface-card dash-chart-card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: 14 }}>7-Day Calorie Rhythm</h3>
                <div style={{ height: 190 }}>
                  <WeeklyCaloriesBarChart labels={weeklyChart.labels} values={weeklyChart.values} goal={calorieGoal} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <LogFoodModal
          open={logModal.open}
          defaultMealType={logModal.mealType}
          defaultDate={todayISO}
          onClose={() => setLogModal((p) => ({ ...p, open: false }))}
          onLogged={loadData}
        />
      </div>
    </PageTransition>
  );
}
