import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Flame, Plus, BarChart2, X, Smile } from 'lucide-react';
import { api, formatISODate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/animations/PageTransition';
import { FoodImage } from '../components/FoodImage';
import {
  FreshLeaf,
  StrawberrySvg,
  OrangeSliceSvg,
  BlueberryClusterSvg,
} from '../components/animations/BotanicalElements';
import './FoodGalleryPage.css';

const CATEGORIES = [
  'All',
  'Fruits',
  'Vegetables',
  'Grains',
  'Protein',
  'Dairy',
  'Nuts',
  'Beverages',
];

export default function FoodGalleryPage() {
  const { user, isAuthenticated, toggleFavourite, isFavourite, showToast } = useAuth();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newFood, setNewFood] = useState({
    name: '',
    category: 'Fruits',
    image: '/images/hero-bowl.jpg',
    servingSize: 100,
    servingUnit: 'g',
    calories: 240,
    protein: 10,
    carbs: 28,
    fats: 8,
    fiber: 5,
    sugar: 4,
    saturatedFat: 1,
    cholesterol: 0,
    sodium: 90,
    potassium: 320,
    vitaminC: 18,
    calcium: 60,
    iron: 2,
    foodType: 'Vegetarian',
  });

  const loadFoods = async () => {
    setLoading(true);
    try {
      const list = await api.getShowcaseFoods();
      setFoods(list || []);
    } catch {
      showToast('Failed to load food gallery', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const filtered = useMemo(() => {
    return foods.filter((f) => {
      const matchesQuery =
        !search.trim() ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        (f.category || '').toLowerCase().includes(search.toLowerCase());
      if (!matchesQuery) return false;
      if (category === 'All') return true;
      if (category === 'Protein') {
        return f.category === 'Meat' || f.protein >= 15 || (f.tags || []).includes('Protein');
      }
      return f.category === category;
    });
  }, [foods, search, category]);

  const handleQuickLog = async (food) => {
    if (!isAuthenticated) {
      showToast('Sign in to track foods', 'info');
      return;
    }
    try {
      await api.addFoodTrack({
        userId: user.id,
        food,
        foodId: food._id,
        mealType: 'Lunch',
        quantity: 1,
        date: formatISODate(new Date()),
      });
      showToast(`Added ${food.name} to today's tracking`);
    } catch (err) {
      showToast(err.message || 'Could not log food', 'error');
    }
  };

  const handleCreateFood = async (e) => {
    e.preventDefault();
    try {
      await api.addFood(newFood);
      showToast('New food saved to MongoDB!');
      setAddModalOpen(false);
      loadFoods();
    } catch (err) {
      showToast(err.message || 'Could not add food', 'error');
    }
  };

  return (
    <PageTransition>
      <div className="page-shell gallery-page-wrap">
        <div className="container">
        {/* Clean Light Header matching Mockup */}
        <div className="gallery-top-strip">
          <div>
            <h1 className="gallery-title-xl">Food Gallery</h1>
            <p className="gallery-sub-text">
              Explore {foods.length}+ healthy & delicious whole foods with full nutrient analysis.
            </p>
          </div>

          <div className="gallery-search-box">
            <div className="field-input-wrap">
              <Search size={17} className="field-icon" />
              <input
                type="text"
                placeholder="Search food…"
                className="field-input has-icon"
                style={{ borderRadius: 999 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="surface-card gallery-filter-bar">
          <div className="gallery-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`gallery-pill ${category === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {user?.role === 'admin' && (
            <button type="button" className="btn btn-gold ripple-btn" onClick={() => setAddModalOpen(true)}>
              <Plus size={16} /> Add Food (Admin)
            </button>
          )}
        </div>

        {/* Left Food Grid + Right Good Food Good Mood Banner */}
        <div className="gallery-split-layout">
          {loading ? (
            <div style={{ textAlign: 'center', padding: 56, color: 'var(--text-muted)' }}>
              Loading whole foods…
            </div>
          ) : (
            <motion.div layout className="gallery-grid">
              <AnimatePresence>
                {filtered.map((food, idx) => {
                  const fav = isFavourite(food._id);
                  return (
                    <motion.article
                      key={food._id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.28) }}
                      whileHover={{ y: -6 }}
                      className="surface-card gallery-card"
                    >
                      <Link to={`/foods/${food._id}`} className="gallery-img-box">
                        <FoodImage
                          src={food.image}
                          fallback={food.fallbackImage}
                          alt={food.name}
                        />
                        <span className="gallery-type-pill">{food.foodType}</span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 1.3 }}
                          className="gallery-fav-btn"
                          aria-label="Favourite food"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleFavourite(food._id);
                          }}
                        >
                          <Heart size={16} color={fav ? '#EF6C57' : '#144528'} fill={fav ? '#EF6C57' : 'none'} />
                        </motion.button>
                        <div className="gallery-kcal-badge">
                          <Flame size={13} color="#EF6C57" /> {food.calories} kcal
                        </div>
                      </Link>

                      <div className="gallery-card-body">
                        <div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#EA580C' }}>
                            {food.category} · {food.servingSize} {food.servingUnit}
                          </span>
                          <Link to={`/foods/${food._id}`}>
                            <h3 style={{ marginTop: 3, fontSize: '1.05rem', color: '#431407' }}>{food.name}</h3>
                          </Link>
                        </div>

                        <div className="gallery-macro-strip" style={{ background: '#FFF7ED' }}>
                          <span>P {food.protein}g</span>
                          <span>C {food.carbs}g</span>
                          <span>F {food.fats}g</span>
                        </div>

                        <div className="gallery-actions">
                          <Link
                            to={`/foods/${food._id}`}
                            className="btn btn-outline"
                            style={{ flex: 1, padding: '7px 8px', fontSize: '0.76rem', color: '#C2410C', borderColor: '#FDBA74' }}
                          >
                            <BarChart2 size={13} /> Analyze
                          </Link>
                          <button
                            type="button"
                            className="btn btn-primary ripple-btn"
                            style={{ flex: 1, padding: '7px 8px', fontSize: '0.76rem', background: 'linear-gradient(90deg, #FB923C 0%, #EA580C 100%)' }}
                            onClick={() => handleQuickLog(food)}
                          >
                            <Plus size={13} /> Track
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Signature Right Editorial Banner from Mockup */}
          <aside className="good-mood-banner">
            <FreshLeaf size={54} style={{ position: 'absolute', top: 14, left: 10 }} />
            <StrawberrySvg size={44} style={{ position: 'absolute', top: 18, right: 16 }} />
            <OrangeSliceSvg size={54} style={{ position: 'absolute', bottom: 18, left: 14 }} />
            <BlueberryClusterSvg size={42} style={{ position: 'absolute', bottom: 22, right: 16 }} />

            <Smile size={34} color="#144528" style={{ marginBottom: 10, position: 'relative', zIndex: 2 }} />
            <div className="good-mood-words">
              Good Food,
              <br />
              Good Mood
            </div>
            <p className="good-mood-sub">
              Click any item to inspect its 13-nutrient profile & Daily Value % breakdown.
            </p>
          </aside>
        </div>

        {/* Admin Add Food Modal */}
        <AnimatePresence>
          {addModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-backdrop" onClick={() => setAddModalOpen(false)}>
              <motion.form
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="modal-card"
                style={{ maxWidth: 540, maxHeight: '90vh', overflowY: 'auto', display: 'grid', gap: 12 }}
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleCreateFood}
              >
                <div className="modal-header">
                  <h3>Add Food to Database</h3>
                  <button type="button" className="btn btn-ghost" style={{ padding: 8 }} onClick={() => setAddModalOpen(false)}>
                    <X size={18} />
                  </button>
                </div>
                <input className="field-input" required placeholder="Food Name" value={newFood.name} onChange={(e) => setNewFood({ ...newFood, name: e.target.value })} />
                <div className="register-grid-2">
                  <select className="field-input" value={newFood.category} onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}>
                    {['Fruits', 'Vegetables', 'Dairy', 'Grains', 'Meat', 'Nuts', 'Beverages'].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select className="field-input" value={newFood.foodType} onChange={(e) => setNewFood({ ...newFood, foodType: e.target.value })}>
                    {['Vegetarian', 'Vegan', 'Non-Vegetarian'].map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  {['calories', 'protein', 'carbs', 'fats', 'fiber', 'sugar', 'sodium', 'vitaminC'].map((k) => (
                    <div key={k} className="field-group">
                      <label className="field-label">{k}</label>
                      <input type="number" className="field-input" value={newFood[k]} onChange={(e) => setNewFood({ ...newFood, [k]: Number(e.target.value) })} />
                    </div>
                  ))}
                </div>
                <button type="submit" className="btn btn-primary">Save Food</button>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
