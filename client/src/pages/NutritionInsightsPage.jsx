import React, { useEffect, useState, useMemo } from 'react';
import { Sparkles, TrendingUp, Award, Flame } from 'lucide-react';
import { api, formatNutrifyDate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import AnimatedCounter from '../components/animations/AnimatedCounter';
import {
  WeeklyCaloriesBarChart,
  MacroDoughnutChart,
} from '../components/charts/NutritionCharts';
import { FreshLeaf } from '../components/animations/BotanicalElements';
import { FoodImage } from '../components/FoodImage';
import './NutritionInsightsPage.css';

export default function NutritionInsightsPage() {
  const { user, showToast } = useAuth();
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    if (!user?.id) return;
    api
      .getTracksForLastDays(user.id, 28)
      .then((data) => setTracks(data || []))
      .catch(() => showToast('Could not load nutrition insights', 'error'));
  }, [user?.id, showToast]);

  const goal = user?.dailyCalorieGoal || 2100;

  const analytics = useMemo(() => {
    const dailyLabels = [];
    const dailyValues = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = formatNutrifyDate(d);
      dailyLabels.push(d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }));
      const sum = tracks
        .filter((t) => t.date === key && t.foodId)
        .reduce((acc, t) => acc + (t.foodId.calories || 0) * (Number(t.quantity) || 1), 0);
      dailyValues.push(Math.round(sum));
    }

    const weeklyLabels = ['Week 1', 'Week 2', 'Week 3', 'This Week'];
    const weeklyAvg = [0, 0, 0, 0];
    for (let w = 0; w < 4; w++) {
      let total = 0;
      for (let dayOffset = w * 7; dayOffset < (w + 1) * 7; dayOffset++) {
        const d = new Date();
        d.setDate(d.getDate() - (27 - dayOffset));
        const key = formatNutrifyDate(d);
        total += tracks
          .filter((t) => t.date === key && t.foodId)
          .reduce((acc, t) => acc + (t.foodId.calories || 0) * (Number(t.quantity) || 1), 0);
      }
      weeklyAvg[w] = Math.round(total / 7);
    }

    let protein = 0;
    let carbs = 0;
    let fats = 0;
    let totalCal = 0;
    const foodFreq = new Map();

    for (const t of tracks) {
      if (!t.foodId) continue;
      const q = Number(t.quantity) || 1;
      protein += (t.foodId.protein || 0) * q;
      carbs += (t.foodId.carbs || 0) * q;
      fats += (t.foodId.fats || 0) * q;
      totalCal += (t.foodId.calories || 0) * q;

      const id = t.foodId._id;
      const existing = foodFreq.get(id) || { food: t.foodId, count: 0, calories: 0 };
      existing.count += 1;
      existing.calories += (t.foodId.calories || 0) * q;
      foodFreq.set(id, existing);
    }

    const topFoods = Array.from(foodFreq.values()).sort((a, b) => b.count - a.count).slice(0, 5);
    const activeDays = new Set(tracks.map((t) => t.date)).size;
    const avgCalories = activeDays > 0 ? Math.round(totalCal / activeDays) : 0;
    const goalCompletion = avgCalories > 0 ? Math.min(100, Math.round((avgCalories / goal) * 100)) : 0;

    return {
      dailyLabels,
      dailyValues,
      weeklyLabels,
      weeklyAvg,
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fats: Math.round(fats),
      topFoods,
      avgCalories,
      goalCompletion,
      activeDays,
    };
  }, [tracks, goal]);

  return (
    <PageTransition>
      <div className="page-shell ins-page">
        <section className="wave-hero-band ins-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={52} style={{ position: 'absolute', bottom: 32, left: 22 }} />
          <div className="container wave-hero-content">
            <div>
              <h1 className="wave-hero-title">Nutrition Insights</h1>
              <p className="wave-hero-sub">Daily calorie trends, macro ratios, and personalized wellness analytics.</p>
            </div>
          </div>
        </section>

        <div className="container page-content-overlap">
          <div className="ins-kpi-grid">
            {[
              { label: 'Avg Daily Intake', val: analytics.avgCalories, suffix: ' kcal', icon: Flame },
              { label: 'Goal Completion', val: analytics.goalCompletion, suffix: '%', icon: Award },
              { label: 'Total Protein', val: analytics.protein, suffix: ' g', icon: TrendingUp },
              { label: 'Active Days', val: analytics.activeDays, suffix: ' days', icon: Sparkles },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="surface-card ins-kpi-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>{m.label}</span>
                    <Icon size={17} color="#1A5231" />
                  </div>
                  <div className="ins-kpi-val tabular-nums">
                    <AnimatedCounter value={m.val} suffix={m.suffix} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="ins-charts-top">
            <div className="surface-card ins-card">
              <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Calorie Trend (Last 7 Days)</h2>
              <div style={{ height: 265 }}>
                <WeeklyCaloriesBarChart labels={analytics.dailyLabels} values={analytics.dailyValues} goal={goal} />
              </div>
            </div>

            <div className="surface-card ins-card">
              <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Macronutrient Distribution</h2>
              <div style={{ height: 265 }}>
                <MacroDoughnutChart protein={analytics.protein} carbs={analytics.carbs} fats={analytics.fats} />
              </div>
            </div>
          </div>

          <div className="ins-charts-bottom">
            <div className="surface-card ins-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Monthly Progress (Weekly Avg)</h2>
              <div style={{ height: 230 }}>
                <WeeklyCaloriesBarChart labels={analytics.weeklyLabels} values={analytics.weeklyAvg} goal={goal} />
              </div>
            </div>

            <div className="surface-card ins-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Most Consumed Foods</h2>
              {analytics.topFoods.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Log meals in Food Gallery or Dashboard to see your top staples here.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: 10 }}>
                  {analytics.topFoods.map((entry) => (
                    <div key={entry.food._id} className="ins-top-food-row">
                      <FoodImage src={entry.food.image} fallback={entry.food.fallbackImage} alt={entry.food.name} style={{ width: 42, height: 42, borderRadius: 10, objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{entry.food.name}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {entry.count}× logged · {Math.round(entry.calories)} kcal
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="surface-card-emerald ins-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="eyebrow eyebrow-gold" style={{ alignSelf: 'flex-start' }}>
                <Sparkles size={13} /> Personalized Insights
              </span>
              <div className="ins-tip-box">
                <div style={{ fontWeight: 700, color: 'var(--gold)' }}>Energy Pacing</div>
                <p style={{ marginTop: 5, fontSize: '0.86rem', color: 'rgba(250,247,238,0.85)' }}>
                  Your average daily intake is {analytics.avgCalories} kcal across {analytics.activeDays} active tracking days.
                </p>
              </div>
              <div className="ins-tip-box">
                <div style={{ fontWeight: 700, color: '#74C69D' }}>Macro Focus</div>
                <p style={{ marginTop: 5, fontSize: '0.86rem', color: 'rgba(250,247,238,0.85)' }}>
                  Pair whole-grain meals with high-protein bowls and leafy greens for steady energy throughout the day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
