import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Plus, Trash2, CalendarDays, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import { FreshLeaf } from '../components/animations/BotanicalElements';
import { FoodImage } from '../components/FoodImage';
import './MealPlannerPage.css';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

const emptyDays = () =>
  DAYS.reduce((acc, day) => {
    acc[day] = { Breakfast: [], Lunch: [], Dinner: [], Snacks: [] };
    return acc;
  }, {});

export default function MealPlannerPage() {
  const { user, showToast } = useAuth();
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [activeSlot, setActiveSlot] = useState('Breakfast');
  const [days, setDays] = useState(emptyDays);
  const [foods, setFoods] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    api
      .getShowcaseFoods()
      .then((catalog) => {
        setFoods(catalog || []);
        const saved = api.getMealPlan(user.id);
        if (saved) {
          const merged = emptyDays();
          for (const d of DAYS) {
            for (const s of SLOTS) {
              merged[d][s] = saved[d]?.[s] || [];
            }
          }
          setDays(merged);
        } else if (catalog?.length) {
          const starter = emptyDays();
          starter.Monday.Breakfast = [catalog.find((c) => c.name.includes('Oatmeal')) || catalog[0]];
          starter.Monday.Lunch = [catalog.find((c) => c.name.includes('Quinoa')) || catalog[1] || catalog[0]];
          starter.Monday.Dinner = [catalog.find((c) => c.name.includes('Salmon')) || catalog[2] || catalog[0]];
          starter.Monday.Snacks = [catalog.find((c) => c.name.includes('Almonds')) || catalog[3] || catalog[0]];
          setDays(starter);
        }
      })
      .catch(() => showToast('Could not load meal plan', 'error'));
  }, [user?.id, showToast]);

  const addFoodToSlot = (food) => {
    setDays((prev) => ({
      ...prev,
      [selectedDay]: {
        ...prev[selectedDay],
        [activeSlot]: [...prev[selectedDay][activeSlot], food],
      },
    }));
    showToast(`Added ${food.name} to ${selectedDay} ${activeSlot}`);
  };

  const removeFoodFromSlot = (slotKey, index) => {
    setDays((prev) => ({
      ...prev,
      [selectedDay]: {
        ...prev[selectedDay],
        [slotKey]: prev[selectedDay][slotKey].filter((_, idx) => idx !== index),
      },
    }));
  };

  const handleSavePlan = () => {
    setSaving(true);
    try {
      api.saveMealPlan(user.id, days);
      showToast('Weekly meal plan saved!');
    } finally {
      setSaving(false);
    }
  };

  const dayNutrition = useMemo(() => {
    const dayObj = days[selectedDay] || {};
    const allItems = SLOTS.flatMap((s) => dayObj[s] || []);
    return allItems.reduce(
      (acc, f) => {
        if (typeof f === 'object' && f !== null) {
          acc.calories += f.calories || 0;
          acc.protein += f.protein || 0;
          acc.carbs += f.carbs || 0;
          acc.fats += f.fats || 0;
        }
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  }, [days, selectedDay]);

  const calGoal = user?.dailyCalorieGoal || 2000;

  return (
    <PageTransition>
      <div className="page-shell mp-page">
        <section className="wave-hero-band mp-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={54} style={{ position: 'absolute', bottom: 30, left: 20 }} />

          <div className="container wave-hero-content">
            <div>
              <h1 className="wave-hero-title">Meal Planner</h1>
              <p className="wave-hero-sub">Plan your meals for a healthier week!</p>
            </div>
            <div className="mp-week-pill">
              <CalendarDays size={16} /> Mon – Sun Schedule
            </div>
          </div>
        </section>

        <div className="container page-content-overlap">
          <div className="surface-card mp-days-strip">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                className={`mp-day-btn ${selectedDay === day ? 'active' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          <div className="mp-main-split">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDay}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mp-slots-4"
              >
                {SLOTS.map((slot) => {
                  const slotMeals = days[selectedDay]?.[slot] || [];
                  const leadMeal = slotMeals[0];
                  const isTarget = activeSlot === slot;

                  return (
                    <div key={slot} className={`surface-card mp-slot-card ${isTarget ? 'target' : ''}`}>
                      <h2 className="mp-slot-title">{slot}</h2>

                      <FoodImage
                        src={leadMeal?.image}
                        fallback={leadMeal?.fallbackImage}
                        alt={leadMeal?.name || slot}
                        className="mp-round-photo"
                      />

                      <div className="mp-slot-items">
                        {slotMeals.length === 0 ? (
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No meal yet</div>
                        ) : (
                          slotMeals.map((m, idx) => (
                            <div key={`${m._id || idx}-${idx}`} className="mp-slot-pill">
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {m.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFoodFromSlot(slot, idx)}
                                style={{ border: 'none', background: 'transparent', color: '#B43F29' }}
                                aria-label="Remove meal"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ))
                        )}
                      </div>

                      <button
                        type="button"
                        className={`btn ${isTarget ? 'btn-primary' : 'btn-outline'}`}
                        style={{
                          width: '100%',
                          padding: '7px 10px',
                          fontSize: '0.76rem',
                          ...(isTarget
                            ? { background: '#EA580C', borderColor: '#EA580C' }
                            : { color: '#C2410C', borderColor: '#FDBA74' }),
                        }}
                        onClick={() => setActiveSlot(slot)}
                      >
                        {isTarget ? `Adding to ${slot}` : `+ Select ${slot}`}
                      </button>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Right Daily Nutrition Summary + Save Plan */}
            <aside className="surface-card mp-daily-panel">
              <h3 style={{ fontSize: '1.3rem' }}>Daily Nutrition</h3>
              <div className="font-display tabular-nums" style={{ fontSize: '1.85rem', fontWeight: 700, color: 'var(--green-dark)' }}>
                {Math.round(dayNutrition.calories)} <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>/ {calGoal} kcal</span>
              </div>

              {[
                { label: 'Calories', val: dayNutrition.calories, goal: calGoal, color: '#FBBF24' },
                { label: 'Protein', val: dayNutrition.protein, goal: user?.proteinGoal || 130, color: '#1F683A' },
                { label: 'Carbs', val: dayNutrition.carbs, goal: user?.carbsGoal || 230, color: '#F59E0B' },
                { label: 'Fats', val: dayNutrition.fats, goal: user?.fatsGoal || 70, color: '#EF6C57' },
              ].map((b) => {
                const pct = Math.min(100, Math.round((b.val / Math.max(b.goal, 1)) * 100));
                return (
                  <div key={b.label}>
                    <div className="dash-macro-row-head" style={{ fontSize: '0.8rem' }}>
                      <span>{b.label}</span>
                      <span>{Math.round(b.val)}</span>
                    </div>
                    <div className="dash-macro-track">
                      <div className="dash-macro-fill" style={{ width: `${pct}%`, background: b.color }} />
                    </div>
                  </div>
                );
              })}

              <button type="button" disabled={saving} onClick={handleSavePlan} className="btn btn-register-grad ripple-btn" style={{ marginTop: 6 }}>
                <Save size={16} /> {saving ? 'Saving…' : 'Save Plan'} <ArrowRight size={16} />
              </button>
            </aside>
          </div>

          <div className="surface-card mp-picker-panel">
            <h3 style={{ fontSize: '1.28rem' }}>
              Add Foods to <span style={{ color: 'var(--green-primary)' }}>{selectedDay} · {activeSlot}</span>
            </h3>
            <div className="mp-picker-grid">
              {foods.map((food) => (
                <div key={food._id} className="mp-picker-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
                    <FoodImage
                      src={food.image}
                      fallback={food.fallbackImage}
                      alt={food.name}
                      style={{ width: 44, height: 44, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.84rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {food.name}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {food.calories} kcal · {food.category}
                      </div>
                    </div>
                  </div>
                  <button type="button" className="btn btn-primary" style={{ padding: '7px 11px', fontSize: '0.75rem', background: '#EA580C' }} onClick={() => addFoodToSlot(food)}>
                    <Plus size={14} /> Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
