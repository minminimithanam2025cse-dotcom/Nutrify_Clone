import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Calendar,
  Flame,
  Drumstick,
  Wheat,
  Droplet,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api, formatNutrifyDate, formatISODate } from '../services/api';
import PageTransition from '../components/animations/PageTransition';
import CalorieRing from '../components/animations/CalorieRing';
import AnimatedCounter from '../components/animations/AnimatedCounter';
import { NutritionOverviewMultiLineChart } from '../components/charts/NutritionCharts';
import { FreshLeaf } from '../components/animations/BotanicalElements';
import { FoodImage, RunnerIllustration } from '../components/FoodImage';
import LogFoodModal from '../components/LogFoodModal';
import './MyTrackingPage.css';

const HABITS = [
  { key: 'hydrate', label: 'Drink 2.5L Water' },
  { key: 'veggies', label: 'Eat Fruits & Vegetables' },
  { key: 'protein', label: 'Hit Protein Target' },
  { key: 'mindful', label: 'Exercise 30 min' },
  { key: 'noSugar', label: 'Zero Added Refined Sugar' },
];

export default function MyTrackingPage() {
  const { user, showToast } = useAuth();
  const [timeframe, setTimeframe] = useState('Week');
  const [selectedISO, setSelectedISO] = useState(formatISODate(new Date()));
  const [allTracks, setAllTracks] = useState([]);
  const [dailyLog, setDailyLog] = useState({ waterMl: 0, habits: {} });
  const [logOpen, setLogOpen] = useState(false);

  const selectedNutrifyDate = useMemo(() => formatNutrifyDate(new Date(selectedISO + 'T12:00:00')), [selectedISO]);

  const loadTracking = useCallback(async () => {
    if (!user?.id) return;
    try {
      const tracksData = await api.getTracksForLastDays(user.id, 30);
      const logData = api.getDailyLog(user.id, selectedNutrifyDate);
      setAllTracks(tracksData || []);
      setDailyLog(logData);
    } catch {
      showToast('Could not fetch tracking history', 'error');
    }
  }, [user?.id, selectedNutrifyDate, showToast]);

  useEffect(() => {
    loadTracking();
  }, [loadTracking]);

  const filteredTracks = useMemo(() => {
    if (timeframe === 'Week') {
      const anchor = new Date(selectedISO + 'T12:00:00');
      const allowed = new Set();
      for (let i = 0; i < 7; i++) {
        const d = new Date(anchor);
        d.setDate(d.getDate() - i);
        allowed.add(formatNutrifyDate(d));
      }
      return allTracks.filter((t) => allowed.has(t.date));
    }
    return allTracks;
  }, [allTracks, timeframe, selectedISO]);

  const selectedDaySummary = useMemo(() => {
    return allTracks
      .filter((t) => t.date === selectedNutrifyDate && t.foodId)
      .reduce(
        (acc, t) => {
          const q = Number(t.quantity) || 1;
          acc.calories += (t.foodId.calories || 0) * q;
          acc.protein += (t.foodId.protein || 0) * q;
          acc.carbs += (t.foodId.carbs || 0) * q;
          acc.fats += (t.foodId.fats || 0) * q;
          return acc;
        },
        { calories: 0, protein: 0, carbs: 0, fats: 0 }
      );
  }, [allTracks, selectedNutrifyDate]);

  const multiLineSeries = useMemo(() => {
    const count = timeframe === 'Month' ? 14 : 7;
    const labels = [];
    const calories = [];
    const protein = [];
    const carbs = [];
    const anchor = new Date(selectedISO + 'T12:00:00');
    for (let i = count - 1; i >= 0; i--) {
      const d = new Date(anchor);
      d.setDate(d.getDate() - i);
      const key = formatNutrifyDate(d);
      labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
      const dayItems = allTracks.filter((t) => t.date === key && t.foodId);
      calories.push(Math.round(dayItems.reduce((a, t) => a + (t.foodId.calories || 0) * (Number(t.quantity) || 1), 0)));
      protein.push(Math.round(dayItems.reduce((a, t) => a + (t.foodId.protein || 0) * (Number(t.quantity) || 1), 0)));
      carbs.push(Math.round(dayItems.reduce((a, t) => a + (t.foodId.carbs || 0) * (Number(t.quantity) || 1), 0)));
    }
    return { labels, calories, protein, carbs };
  }, [allTracks, timeframe, selectedISO]);

  const toggleHabit = (habitKey) => {
    const nextVal = !dailyLog.habits?.[habitKey];
    const updated = api.updateDailyLog(user.id, selectedNutrifyDate, {
      habits: { [habitKey]: nextVal },
    });
    setDailyLog(updated);
    if (Object.values(updated.habits || {}).filter(Boolean).length === HABITS.length) {
      showToast('All 5 daily habits achieved!');
    }
  };

  const handleDelete = async (trackId) => {
    await api.removeTrackEntry(user.id, trackId);
    showToast('Entry removed');
    loadTracking();
  };

  const goal = user?.dailyCalorieGoal || 2100;
  const periodCalories = filteredTracks.reduce(
    (acc, t) => acc + (t.foodId?.calories || 0) * (Number(t.quantity) || 1),
    0
  );
  const periodGoal = timeframe === 'Week' ? goal * 7 : goal * 30;

  return (
    <PageTransition>
      <div className="page-shell track-page">
        <section className="wave-hero-band track-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={54} style={{ position: 'absolute', bottom: 30, left: 18 }} />

          <div className="container wave-hero-content">
            <div>
              <h1 className="wave-hero-title">My Tracking</h1>
              <p className="wave-hero-sub">Track your progress, day by day!</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="track-timeframe-pills">
                {['Week', 'Month', 'Year'].map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    className={`track-tf-btn ${timeframe === tf ? 'active' : ''}`}
                    onClick={() => setTimeframe(tf)}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              <div className="field-input-wrap">
                <Calendar size={15} className="field-icon" />
                <input
                  type="date"
                  className="field-input has-icon"
                  style={{ paddingBlock: 8, borderRadius: 999 }}
                  value={selectedISO}
                  onChange={(e) => setSelectedISO(e.target.value)}
                />
              </div>

              <button type="button" className="btn btn-gold ripple-btn" onClick={() => setLogOpen(true)}>
                <Plus size={16} /> Log Food
              </button>
              <RunnerIllustration size={84} />
            </div>
          </div>
        </section>

        <div className="container page-content-overlap">
          <div className="track-top-grid">
            <div className="surface-card track-card">
              <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Nutrition Overview</h2>
              <div style={{ height: 255 }}>
                <NutritionOverviewMultiLineChart
                  labels={multiLineSeries.labels}
                  calories={multiLineSeries.calories}
                  protein={multiLineSeries.protein}
                  carbs={multiLineSeries.carbs}
                />
              </div>
            </div>

            <div className="surface-card track-ring-card">
              <h2 style={{ fontSize: '1.35rem' }}>{timeframe}ly Progress</h2>
              <CalorieRing
                consumed={Math.round(periodCalories)}
                goal={periodGoal}
                size={185}
                strokeWidth={15}
                dark={false}
                accentColor="#1A5231"
                trackColor="#E8ECE7"
                label="Goal Achieved"
              />
              <div style={{ fontWeight: 700, color: 'var(--green-primary)', fontSize: '0.92rem' }}>
                Great Job! Keep the momentum steady.
              </div>
            </div>
          </div>

          <div className="track-bottom-grid">
            <div className="surface-card track-card">
              <h2 style={{ fontSize: '1.35rem' }}>Today’s Summary ({selectedNutrifyDate})</h2>
              <div className="track-summary-4">
                {[
                  { label: 'Calories', val: selectedDaySummary.calories, suffix: '', icon: Flame, color: '#E56B55' },
                  { label: 'Protein', val: selectedDaySummary.protein, suffix: 'g', icon: Drumstick, color: '#1A5231' },
                  { label: 'Carbs', val: selectedDaySummary.carbs, suffix: 'g', icon: Wheat, color: '#EE9B36' },
                  { label: 'Fats', val: selectedDaySummary.fats, suffix: 'g', icon: Droplet, color: '#3898EC' },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="track-mini-stat">
                      <Icon size={20} color={s.color} />
                      <div className="track-mini-val tabular-nums">
                        <AnimatedCounter value={s.val} suffix={s.suffix} />
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>{s.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="surface-card track-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.35rem' }}>Your Habits</h2>
                <Trophy size={22} color="#F4C446" />
              </div>

              <div className="track-habits-list">
                {HABITS.map((h) => {
                  const done = Boolean(dailyLog.habits?.[h.key]);
                  return (
                    <motion.button
                      key={h.key}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleHabit(h.key)}
                      className={`track-habit-btn ${done ? 'done' : ''}`}
                    >
                      {done ? <CheckCircle2 size={18} color="#1A5231" /> : <Circle size={18} color="#8BA095" />}
                      <span>{h.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="surface-card track-card" style={{ marginTop: 22 }}>
            <h2 style={{ fontSize: '1.35rem' }}>Logged Meal History ({filteredTracks.length} entries)</h2>
            <div className="track-history-list">
              {filteredTracks.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No meals logged in this window yet.</p>
              ) : (
                filteredTracks.map((item) => (
                  <div key={item._id} className="track-history-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <FoodImage
                        src={item.foodId?.image}
                        fallback={item.foodId?.fallbackImage}
                        alt={item.foodId?.name}
                        style={{ width: 46, height: 46, borderRadius: 12, objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 700 }}>{item.foodId?.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {item.mealType} · {item.date} · {item.quantity}× serving
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--green-primary)' }}>
                        {Math.round((item.foodId?.calories || 0) * item.quantity)} kcal
                      </span>
                      <button type="button" className="btn btn-ghost" style={{ padding: 8, color: '#B43F29' }} onClick={() => handleDelete(item._id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <LogFoodModal open={logOpen} defaultDate={selectedISO} onClose={() => setLogOpen(false)} onLogged={loadTracking} />
      </div>
    </PageTransition>
  );
}
