import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Clock,
  Scale,
  Plus,
  CheckCircle2,
  ChefHat,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { api, formatISODate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import { FoodImage } from '../components/FoodImage';
import { MacroDoughnutChart } from '../components/charts/NutritionCharts';
import { FreshLeaf } from '../components/animations/BotanicalElements';
import './FoodDetailPage.css';

// Standard FDA-style 2000 kcal Daily Values for all 13 foodSchema.js nutrients
const DAILY_VALUES = [
  { key: 'calories', label: 'Calories', unit: 'kcal', dv: 2000, color: '#F4C446', group: 'Energy & Macros' },
  { key: 'protein', label: 'Protein', unit: 'g', dv: 50, color: '#1A5231', group: 'Energy & Macros' },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g', dv: 275, color: '#EE9B36', group: 'Energy & Macros' },
  { key: 'fats', label: 'Total Fats', unit: 'g', dv: 78, color: '#E56B55', group: 'Energy & Macros' },
  { key: 'fiber', label: 'Dietary Fiber', unit: 'g', dv: 28, color: '#2E8B57', group: 'Energy & Macros' },
  { key: 'sugar', label: 'Sugar', unit: 'g', dv: 50, color: '#D97706', group: 'Energy & Macros', limit: true },
  { key: 'saturatedFat', label: 'Saturated Fat', unit: 'g', dv: 20, color: '#C2410C', group: 'Heart & Fats', limit: true },
  { key: 'cholesterol', label: 'Cholesterol', unit: 'mg', dv: 300, color: '#B43F29', group: 'Heart & Fats', limit: true },
  { key: 'sodium', label: 'Sodium', unit: 'mg', dv: 2300, color: '#64748B', group: 'Heart & Fats', limit: true },
  { key: 'potassium', label: 'Potassium', unit: 'mg', dv: 4700, color: '#2A9D8F', group: 'Vitamins & Minerals' },
  { key: 'vitaminC', label: 'Vitamin C', unit: 'mg', dv: 90, color: '#F59E0B', group: 'Vitamins & Minerals' },
  { key: 'calcium', label: 'Calcium', unit: 'mg', dv: 1300, color: '#3898EC', group: 'Vitamins & Minerals' },
  { key: 'iron', label: 'Iron', unit: 'mg', dv: 18, color: '#7C3AED', group: 'Vitamins & Minerals' },
];

export default function FoodDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, toggleFavourite, isFavourite, showToast } = useAuth();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [multiplier, setMultiplier] = useState(1);
  const [mealType, setMealType] = useState('Lunch');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .getShowcaseFoodById(id)
      .then((data) => setFood(data))
      .catch(() => showToast('Food item not found', 'error'))
      .finally(() => setLoading(false));
  }, [id, showToast]);

  const scale = (v) => Math.round((Number(v) || 0) * multiplier * 10) / 10;

  // Dynamic data analysis derived from foodSchema.js's 13 nutrient fields
  const analysis = useMemo(() => {
    if (!food) return null;

    const pCal = (food.protein || 0) * 4;
    const cCal = (food.carbs || 0) * 4;
    const fCal = (food.fats || 0) * 9;
    const totalMacroCal = Math.max(pCal + cCal + fCal, 1);

    const macroPct = {
      protein: Math.round((pCal / totalMacroCal) * 100),
      carbs: Math.round((cCal / totalMacroCal) * 100),
      fats: Math.round((fCal / totalMacroCal) * 100),
    };

    // NutriBalance Score (0-100)
    let score = 65;
    if (food.protein >= 15) score += 10;
    if (food.fiber >= 6) score += 10;
    if (food.vitaminC >= 20 || food.potassium >= 400) score += 8;
    if (food.iron >= 2.5 || food.calcium >= 100) score += 5;
    if (food.saturatedFat <= 4) score += 4;
    if (food.sodium > 600) score -= 8;
    if (food.sugar > 22) score -= 5;
    score = Math.min(98, Math.max(45, score));

    const verdicts = [];
    if (food.protein >= 15) {
      verdicts.push({ ok: true, title: 'High Protein Density', detail: `${scale(food.protein)}g supports muscle repair & satiety.` });
    } else {
      verdicts.push({ ok: true, title: 'Light Protein Profile', detail: `${scale(food.protein)}g — pair with yogurt, eggs, or legumes.` });
    }

    if (food.fiber >= 6) {
      verdicts.push({ ok: true, title: 'Fiber-Rich Gut Fuel', detail: `${scale(food.fiber)}g fiber slows glucose absorption.` });
    } else {
      verdicts.push({ ok: true, title: 'Gentle Digestion', detail: `${scale(food.fiber)}g dietary fiber per serving.` });
    }

    if (food.saturatedFat <= 5 && food.sodium <= 450) {
      verdicts.push({ ok: true, title: 'Heart-Smart Balance', detail: `Low saturated fat (${scale(food.saturatedFat)}g) & ${scale(food.sodium)}mg sodium.` });
    } else {
      verdicts.push({ ok: false, title: 'Sodium / Sat-Fat Watch', detail: `${scale(food.sodium)}mg sodium & ${scale(food.saturatedFat)}g sat fat.` });
    }

    if (food.vitaminC >= 20 || food.potassium >= 450) {
      verdicts.push({ ok: true, title: 'Micronutrient Powerhouse', detail: `${scale(food.vitaminC)}mg Vit C · ${scale(food.potassium)}mg Potassium.` });
    } else {
      verdicts.push({ ok: true, title: 'Mineral Contribution', detail: `${scale(food.calcium)}mg Calcium · ${scale(food.iron)}mg Iron.` });
    }

    return { macroPct, score, verdicts };
  }, [food, multiplier]);

  const handleAddTracking = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setAdding(true);
    try {
      await api.addFoodTrack({
        userId: user.id,
        food,
        foodId: food._id,
        mealType,
        quantity: multiplier,
        date: formatISODate(new Date()),
      });
      showToast(`Logged ${multiplier}× ${food.name} to ${mealType}`);
    } catch (err) {
      showToast(err.message || 'Could not add to tracking', 'error');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <div className="page-shell container" style={{ paddingTop: 120, textAlign: 'center' }}>Analyzing nutrition data…</div>;
  }

  if (!food) {
    return (
      <div className="page-shell container" style={{ paddingTop: 120, textAlign: 'center' }}>
        <h2>Food item not found</h2>
        <Link to="/foods" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Gallery</Link>
      </div>
    );
  }

  const fav = isFavourite(food._id);

  return (
    <PageTransition>
      <div className="page-shell fd-page">
        <section className="wave-hero-band fd-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={54} style={{ position: 'absolute', bottom: 32, right: 24 }} />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <Link to="/foods" className="fd-back-link">
              <ArrowLeft size={16} /> Back to Food Gallery
            </Link>
            <h1 className="wave-hero-title">{food.name}</h1>
            <p className="wave-hero-sub">{food.description}</p>
            <div className="fd-meta-pills">
              <span className="eyebrow eyebrow-gold">{food.category}</span>
              <span className="eyebrow">{food.foodType}</span>
              <span className="eyebrow eyebrow-sky">
                <Scale size={13} /> {scale(food.servingSize)} {food.servingUnit}
              </span>
              <span className="eyebrow">
                <Clock size={13} /> {food.prepTime || 10} min
              </span>
            </div>
          </div>
        </section>

        <div className="container page-content-overlap">
          {/* Top Row: Photo + Log Action | Deep Nutrient Analysis */}
          <div className="fd-hero-grid">
            <div className="surface-card fd-photo-card">
              <div className="fd-photo-frame">
                <FoodImage src={food.image} fallback={food.fallbackImage} alt={food.name} />
              </div>

              <div className="fd-serving-box">
                <div className="field-label">Serving Size Multiplier ({scale(food.servingSize)} {food.servingUnit})</div>
                <div className="fd-mult-row">
                  {[0.5, 1, 1.5, 2].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMultiplier(m)}
                      className={`btn ${multiplier === m ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ padding: '7px 15px', fontSize: '0.84rem' }}
                    >
                      {m}×
                    </button>
                  ))}
                </div>
              </div>

              <div className="fd-track-bar">
                <select
                  className="field-input"
                  style={{ width: 'auto', minWidth: 125 }}
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snacks">Snacks</option>
                </select>
                <button type="button" disabled={adding} onClick={handleAddTracking} className="btn btn-primary ripple-btn" style={{ flex: 1 }}>
                  <Plus size={17} /> {adding ? 'Logging…' : `Log ${scale(food.calories)} kcal`}
                </button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 1.25 }}
                  onClick={() => toggleFavourite(food._id)}
                  className="btn btn-outline"
                  style={{ padding: '11px 14px' }}
                  aria-label="Toggle favourite"
                >
                  <Heart size={18} color={fav ? '#E56B55' : '#1A5231'} fill={fav ? '#E56B55' : 'none'} />
                </motion.button>
              </div>
            </div>

            {/* Deep Nutrition Intelligence Card */}
            <div className="surface-card fd-analysis-card">
              <div className="fd-score-head">
                <div>
                  <span className="eyebrow eyebrow-gold">
                    <Sparkles size={13} /> Data Analysis
                  </span>
                  <h2 style={{ marginTop: 8, fontSize: '1.5rem' }}>Nutrition & Energy Breakdown</h2>
                </div>
                <div className="fd-score-badge">
                  <div className="fd-score-num">{analysis.score}</div>
                  <div style={{ fontSize: '0.74rem', lineHeight: 1.2 }}>
                    <div style={{ fontWeight: 700 }}>NutriScore</div>
                    <div style={{ opacity: 0.78 }}>out of 100</div>
                  </div>
                </div>
              </div>

              <div className="fd-energy-grid">
                <div style={{ height: 170 }}>
                  <MacroDoughnutChart
                    protein={scale(food.protein)}
                    carbs={scale(food.carbs)}
                    fats={scale(food.fats)}
                  />
                </div>

                <div className="fd-energy-bars">
                  {[
                    { label: 'Protein Energy', pct: analysis.macroPct.protein, g: scale(food.protein), color: '#143D25' },
                    { label: 'Carb Energy', pct: analysis.macroPct.carbs, g: scale(food.carbs), color: '#F4C446' },
                    { label: 'Fat Energy', pct: analysis.macroPct.fats, g: scale(food.fats), color: '#E56B55' },
                  ].map((b) => (
                    <div key={b.label}>
                      <div className="dash-macro-row-head" style={{ fontSize: '0.82rem' }}>
                        <span>{b.label} ({b.g}g)</span>
                        <span>{b.pct}% of kcal</span>
                      </div>
                      <div className="dash-macro-track">
                        <motion.div
                          className="dash-macro-fill"
                          style={{ background: b.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${b.pct}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="fd-verdict-grid">
                {analysis.verdicts.map((v) => (
                  <div key={v.title} className="fd-verdict-chip">
                    {v.ok ? <ShieldCheck size={18} color="#1A5231" /> : <AlertTriangle size={18} color="#C2410C" />}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>{v.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{v.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Complete 13-Nutrient Daily Value % Analysis */}
          <div className="surface-card fd-dv-section">
            <span className="eyebrow">All 13 Food Schema Nutrients</span>
            <h2 style={{ marginTop: 8, fontSize: '1.55rem' }}>
              Daily Value % (DV) Nutrient Analysis — {scale(food.servingSize)} {food.servingUnit}
            </h2>

            <div className="fd-dv-grid">
              {DAILY_VALUES.map((item) => {
                const amount = scale(food[item.key]);
                const dvPct = Math.round((amount / item.dv) * 100);
                const fillWidth = Math.min(100, dvPct);
                const status = item.limit
                  ? dvPct > 30 ? 'Moderate-High' : 'Low / Safe'
                  : dvPct >= 20 ? 'Rich Source' : dvPct >= 8 ? 'Good Source' : 'Trace';

                return (
                  <div key={item.key} className="fd-dv-item">
                    <div className="fd-dv-top">
                      <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.label}</span>
                      <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--green-dark)' }}>
                        {amount} {item.unit}
                      </span>
                    </div>
                    <div className="fd-dv-track">
                      <motion.div
                        className="fd-dv-fill"
                        style={{ background: item.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${fillWidth}%` }}
                        transition={{ duration: 0.75 }}
                      />
                    </div>
                    <div className="fd-dv-foot">
                      <span>{dvPct}% Daily Value</span>
                      <span>{status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ingredients & Preparation Steps */}
          <div className="fd-recipe-grid">
            <div className="surface-card fd-recipe-card">
              <span className="eyebrow">Ingredients</span>
              <h3 style={{ marginTop: 8, fontSize: '1.35rem' }}>What’s Inside</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0', display: 'grid', gap: 11 }}>
                {(food.ingredients || []).map((ing, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '0.92rem' }}>
                    <CheckCircle2 size={17} color="#1A5231" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card fd-recipe-card">
              <span className="eyebrow eyebrow-gold">
                <ChefHat size={13} /> Method
              </span>
              <h3 style={{ marginTop: 8, fontSize: '1.35rem' }}>Preparation Steps</h3>
              <div style={{ marginTop: 16, display: 'grid', gap: 14 }}>
                {(food.steps || []).map((step, i) => (
                  <div key={i} className="fd-step-row">
                    <span className="fd-step-num">{i + 1}</span>
                    <p style={{ fontSize: '0.92rem' }}>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
