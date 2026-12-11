import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Flame,
  Droplets,
  CalendarDays,
  BarChart3,
  CheckCircle2,
  Compass,
  Activity,
  Trophy,
  Heart,
  Quote,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import { FoodImage } from '../components/FoodImage';
import {
  FreshLeaf,
  StrawberrySvg,
  OrangeSliceSvg,
  BlueberryClusterSvg,
} from '../components/animations/BotanicalElements';
import Footer from '../components/layout/Footer';
import './LandingPage.css';

const FEATURES = [
  {
    icon: Flame,
    badge: '13 Nutrients',
    title: 'Deep Food Data Analysis',
    desc: 'Inspect protein, carbs, fats, fiber, sugar, cholesterol, sodium, potassium, vitamin C, calcium, and iron for every meal.',
    bg: 'var(--gold-soft)',
    color: 'var(--gold-deep)',
  },
  {
    icon: Droplets,
    badge: 'Hydration Wave',
    title: 'Animated Water Rhythm',
    desc: 'Stay hydrated with rising-droplet visual tracking and daily healthy habit streaks.',
    bg: 'var(--sky-soft)',
    color: '#166AB3',
  },
  {
    icon: CalendarDays,
    badge: 'Weekly Flow',
    title: 'Monday–Sunday Meal Planner',
    desc: 'Organize Breakfast, Lunch, Dinner, and Snacks with instant nutrition totals.',
    bg: 'var(--green-pale)',
    color: 'var(--green-primary)',
  },
  {
    icon: BarChart3,
    badge: 'Smart Charts',
    title: 'Weekly & Monthly Insights',
    desc: 'Spot calorie consistency, macro ratios, and most-consumed foods in clean interactive graphs.',
    bg: 'var(--coral-soft)',
    color: '#B43F29',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Create Your Profile',
    desc: 'Sign up with your age, height, and weight to personalize your daily calorie and hydration goals.',
  },
  {
    step: '02',
    title: 'Analyze & Log Meals',
    desc: 'Browse the Food Gallery, inspect complete 13-nutrient analysis, and log servings directly to your day.',
  },
  {
    step: '03',
    title: 'Track & Celebrate',
    desc: 'Watch progress rings fill, weekly charts rise, and achievement milestones unlock.',
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    api
      .getShowcaseFoods()
      .then((list) => setFoods((list || []).slice(0, 4)))
      .catch(() => {});
  }, []);

  return (
    <PageTransition>
      <div className="landing-page-wrap">
        {/* Deep Forest Curved-Wave Hero */}
        <section className="landing-hero">
          <FreshLeaf size={64} style={{ position: 'absolute', top: 90, left: 24 }} />
          <OrangeSliceSvg size={64} style={{ position: 'absolute', top: 104, right: 32 }} />
          <StrawberrySvg size={50} style={{ position: 'absolute', bottom: 84, left: '44%' }} />
          <BlueberryClusterSvg size={46} style={{ position: 'absolute', bottom: 72, right: 36 }} />

          <div className="container landing-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <span className="eyebrow eyebrow-gold">
                <Sparkles size={14} /> Eat Smart · Track Healthy · Live Better
              </span>

              <h1 className="landing-headline">
                Fuel Your <span className="landing-headline-gold">Better Self</span>, every single meal.
              </h1>

              <p className="landing-lead">
                Nutrify turns daily nutrition tracking into a vibrant botanical wellness experience—combining
                13-nutrient food data analysis, meal planning, hydration waves, and smart progress insights.
              </p>

              <div className="landing-cta-row">
                <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn btn-gold ripple-btn">
                  Start Tracking <ArrowRight size={18} />
                </Link>
                <Link
                  to="/foods"
                  className="btn btn-outline"
                  style={{ color: '#FAF7EE', borderColor: 'rgba(255,255,255,0.35)' }}
                >
                  <Compass size={18} /> Explore Foods
                </Link>
              </div>

              <div className="landing-pillars">
                {[
                  { icon: Activity, label: 'Track Nutrition' },
                  { icon: BarChart3, label: 'Monitor Progress' },
                  { icon: Trophy, label: 'Achieve Goals' },
                  { icon: Heart, label: 'Live Healthy' },
                ].map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.label} className="landing-pillar-item">
                      <span className="landing-pillar-icon">
                        <Icon size={18} />
                      </span>
                      <span>{p.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              className="landing-hero-visual"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12 }}
            >
              <div className="landing-bowl-frame">
                <img src="/images/hero-bowl.jpg" alt="Nutrify fresh nourish bowl" />
              </div>

              <div className="landing-float-badge bottom anim-float-gentle">
                <Flame size={22} color="#E56B55" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Harvest Quinoa Bowl</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    485 kcal · 21g Protein · 11g Fiber
                  </div>
                </div>
              </div>

              <div className="landing-float-badge top anim-float-slow">
                <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>82% Goal Achieved</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="landing-section">
          <div className="container">
            <div className="landing-section-head">
              <div>
                <span className="eyebrow">Built Around Your Nutrition Data</span>
                <h2 className="landing-section-title">Everything you need for mindful wellness</h2>
              </div>
            </div>

            <div className="landing-grid-4">
              {FEATURES.map((f, idx) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    className="surface-card landing-feature-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="landing-feature-icon" style={{ background: f.bg, color: f.color }}>
                      <Icon size={22} />
                    </div>
                    <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>{f.badge}</span>
                    <h3 style={{ fontSize: '1.25rem' }}>{f.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{f.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Food Discovery Preview */}
        <section className="landing-section" style={{ paddingTop: 12 }}>
          <div className="container">
            <div className="landing-section-head">
              <div>
                <span className="eyebrow eyebrow-gold">Food Gallery</span>
                <h2 className="landing-section-title">Explore healthy, delicious options</h2>
              </div>
              <Link to="/foods" className="btn btn-outline">
                Open Food Gallery <ArrowRight size={16} />
              </Link>
            </div>

            <div className="landing-grid-4">
              {foods.map((food) => (
                <motion.div key={food._id} whileHover={{ y: -6 }}>
                  <Link to={`/foods/${food._id}`} className="surface-card landing-food-card">
                    <div className="landing-food-img-wrap">
                      <FoodImage src={food.image} fallback={food.fallbackImage} alt={food.name} />
                      <span className="landing-food-cat">{food.category}</span>
                    </div>
                    <div className="landing-food-body">
                      <h3 style={{ fontSize: '1.1rem' }}>{food.name}</h3>
                      <div className="landing-food-meta">
                        <span>{food.calories} kcal</span>
                        <span>P {food.protein}g · C {food.carbs}g · F {food.fats}g</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Banner */}
        <section className="landing-section" style={{ paddingTop: 12 }}>
          <div className="container">
            <div className="surface-card-emerald landing-benefits-banner">
              <div>
                <span className="eyebrow eyebrow-gold">Complete Nutrient Intelligence</span>
                <h2 style={{ marginTop: 14, fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', color: '#FAF7EE' }}>
                  Analyze every macro & micronutrient in one click.
                </h2>
                <div style={{ marginTop: 22, display: 'grid', gap: 11 }}>
                  {[
                    'Calories, Protein, Carbs, Fats, Fiber & Sugar balance',
                    'Saturated Fat, Cholesterol & Sodium heart-health check',
                    'Potassium, Vitamin C, Calcium & Iron Daily Value %',
                  ].map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <CheckCircle2 size={18} color="#F4C446" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <img
                src="/images/food-salmon-quinoa.jpg"
                alt="Herb-crusted salmon and quinoa"
                style={{ borderRadius: 24, width: '100%', height: 270, objectFit: 'cover' }}
              />
            </div>
          </div>
        </section>

        {/* How It Works & Testimonials */}
        <section className="landing-section" style={{ paddingTop: 12 }}>
          <div className="container">
            <div className="landing-steps-grid">
              {HOW_IT_WORKS.map((s) => (
                <div key={s.step} className="surface-card-soft landing-step-card">
                  <div className="landing-step-num">{s.step}</div>
                  <h3 style={{ marginTop: 10, fontSize: '1.25rem' }}>{s.title}</h3>
                  <p style={{ marginTop: 8, color: 'var(--text-muted)', fontSize: '0.92rem' }}>{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="surface-card-gold" style={{ marginTop: 32, padding: 32, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, maxWidth: 680 }}>
                <Quote size={28} color="#C58A0E" />
                <div>
                  <div className="font-display" style={{ fontSize: '1.35rem', color: 'var(--green-dark)' }}>
                    “Healthy food is a form of self-love. Small mindful habits build lasting energy.”
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4, fontWeight: 600 }}>
                    Your Health. Our Priority.
                  </div>
                </div>
              </div>
              <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn btn-primary ripple-btn">
                Begin Today <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}
