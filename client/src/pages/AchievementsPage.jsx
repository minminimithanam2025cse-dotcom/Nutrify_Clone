import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Award, Flame, Droplets, Heart, CalendarDays, Sparkles, Lock, CheckCircle2, Trophy } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import AnimatedCounter from '../components/animations/AnimatedCounter';
import { FreshLeaf } from '../components/animations/BotanicalElements';
import './AchievementsPage.css';

export default function AchievementsPage() {
  const { user, showToast } = useAuth();
  const [tracks, setTracks] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (!user?.id) return;
    api
      .getTracksForLastDays(user.id, 30)
      .then((t) => {
        setTracks(t || []);
        setLogs(api.getAllDailyLogs(user.id));
      })
      .catch(() => {});
  }, [user?.id]);

  const stats = useMemo(() => {
    const uniqueDays = new Set(tracks.map((t) => t.date)).size;
    const totalMeals = tracks.length;
    const hydratedDays = logs.filter((l) => l.waterMl >= (user?.waterGoalMl || 2500)).length;
    const favCount = user?.favourites?.length || 0;
    const habitDays = logs.filter((l) => Object.values(l.habits || {}).filter(Boolean).length >= 3).length;
    return {
      streak: Math.max(uniqueDays, 1),
      totalMeals,
      hydratedDays,
      favCount,
      habitDays,
    };
  }, [tracks, logs, user]);

  const badges = [
    { id: 'first', title: 'Mindful First Step', desc: 'Log your first meal in Nutrify.', icon: Flame, progress: Math.min(stats.totalMeals, 1), target: 1, unlocked: stats.totalMeals >= 1, color: '#E56B55' },
    { id: 'water', title: 'Hydration Flow', desc: 'Reach your daily water target.', icon: Droplets, progress: Math.min(stats.hydratedDays, 1), target: 1, unlocked: stats.hydratedDays >= 1, color: '#2C92E6' },
    { id: 'fav', title: 'Whole-Food Curator', desc: 'Save 3 favourite foods.', icon: Heart, progress: Math.min(stats.favCount, 3), target: 3, unlocked: stats.favCount >= 3, color: '#E56B55' },
    { id: 'habits', title: 'Habit Rhythm', desc: 'Complete 3+ daily habits.', icon: Sparkles, progress: Math.min(stats.habitDays, 1), target: 1, unlocked: stats.habitDays >= 1, color: '#C58A0E' },
    { id: 'week', title: 'Seven-Day Nourisher', desc: 'Track across 7 active days.', icon: CalendarDays, progress: Math.min(stats.streak, 7), target: 7, unlocked: stats.streak >= 7, color: '#1A5231' },
    { id: 'master', title: 'Vitality Master', desc: 'Log 25 nourishing meals.', icon: Award, progress: Math.min(stats.totalMeals, 25), target: 25, unlocked: stats.totalMeals >= 25, color: '#143D25' },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const celebrate = () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.65 },
        colors: ['#143D25', '#1A5231', '#F4C446', '#E56B55'],
      });
    }
    showToast('Celebrating your wellness milestones!');
  };

  return (
    <PageTransition>
      <div className="page-shell ach-page">
        <section className="wave-hero-band ach-wave-band">
          <div className="wave-hero-gold-glow" />
          <FreshLeaf size={54} style={{ position: 'absolute', bottom: 30, left: 20 }} />
          <div className="container wave-hero-content">
            <div>
              <h1 className="wave-hero-title">Achievements</h1>
              <p className="wave-hero-sub">Celebrate daily streaks, weekly goals, and nutrition milestones.</p>
            </div>
            <button type="button" onClick={celebrate} className="btn btn-gold">
              <Sparkles size={16} /> Celebrate Progress
            </button>
          </div>
        </section>

        <div className="container page-content-overlap">
          <div className="ach-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Trophy size={46} color="#B45309" />
              <div>
                <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, color: '#92400E' }}>
                  Active Streak
                </div>
                <div className="font-display tabular-nums" style={{ fontSize: '2.35rem', fontWeight: 700 }}>
                  <AnimatedCounter value={stats.streak} suffix=" Day Streak" />
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Keep going!</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, color: '#144528' }}>
                Badges Unlocked
              </div>
              <div className="font-display tabular-nums" style={{ fontSize: '2.35rem', fontWeight: 700, marginTop: 4 }}>
                {unlockedCount} / {badges.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, color: '#B43F29' }}>
                Motivational Note
              </div>
              <div className="font-display" style={{ fontSize: '1.22rem', fontStyle: 'italic', marginTop: 8 }}>
                “Every mindful meal moves you closer to your best self.”
              </div>
            </div>
          </div>

          <div className="ach-grid">
            {badges.map((badge, idx) => {
              const Icon = badge.icon;
              const pct = Math.round((badge.progress / badge.target) * 100);
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.92, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, type: 'spring', stiffness: 220 }}
                  className="surface-card ach-card"
                  style={{ border: badge.unlocked ? `2px solid ${badge.color}` : '1px solid var(--border-subtle)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div
                      className="ach-icon-box"
                      style={{ background: badge.unlocked ? badge.color : 'var(--bg-cream-soft)', color: badge.unlocked ? '#FFFFFF' : 'var(--text-muted)' }}
                    >
                      <Icon size={23} />
                    </div>
                    <span className={`eyebrow ${badge.unlocked ? '' : 'eyebrow-gold'}`}>
                      {badge.unlocked ? <><CheckCircle2 size={12} /> Unlocked</> : <><Lock size={12} /> In Progress</>}
                    </span>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.2rem' }}>{badge.title}</h3>
                    <p style={{ marginTop: 5, fontSize: '0.86rem', color: 'var(--text-muted)' }}>{badge.desc}</p>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 700, marginBottom: 6 }}>
                      <span>Progress</span>
                      <span>{badge.progress} / {badge.target}</span>
                    </div>
                    <div className="dash-macro-track">
                      <motion.div
                        className="dash-macro-fill"
                        style={{ background: badge.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.85 }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="ach-footer-cheer">You’re doing great! 💚</div>
        </div>
      </div>
    </PageTransition>
  );
}
