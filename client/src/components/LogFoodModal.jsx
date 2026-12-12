import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Plus, Flame } from 'lucide-react';
import { api, formatISODate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FoodImage } from './FoodImage';

export default function LogFoodModal({ open, onClose, onLogged, defaultMealType = 'Breakfast', defaultDate }) {
  const { user, showToast } = useAuth();
  const [foods, setFoods] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [mealType, setMealType] = useState(defaultMealType);
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMealType(defaultMealType);
  }, [defaultMealType]);

  useEffect(() => {
    if (!open) return;
    api
      .getShowcaseFoods()
      .then((list) => {
        setFoods(list || []);
        if (list?.length && !selectedFood) setSelectedFood(list[0]);
      })
      .catch(() => {});
  }, [open]);

  const filtered = foods.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase()) ||
    f.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFood) return;
    setSubmitting(true);
    try {
      await api.addFoodTrack({
        userId: user.id,
        food: selectedFood,
        foodId: selectedFood._id,
        mealType,
        quantity: Number(quantity),
        date: defaultDate || formatISODate(new Date()),
      });
      showToast(`Logged ${selectedFood.name} to ${mealType}`);
      onLogged?.();
      onClose();
    } catch (err) {
      showToast(err.message || 'Could not log food', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(13, 37, 27, 0.55)',
            backdropFilter: 'blur(8px)',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="surface-card"
            style={{ width: '100%', maxWidth: 580, padding: 28, maxHeight: '90vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div>
                <span className="eyebrow">Quick Log</span>
                <h3 style={{ marginTop: 6, fontSize: '1.45rem' }}>Add Meal to Tracking</h3>
              </div>
              <button type="button" className="btn btn-ghost" style={{ padding: 10 }} onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="field-input-wrap">
                <Search size={16} className="field-icon" />
                <input
                  className="field-input has-icon"
                  placeholder="Search whole foods or recipes…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gap: 8,
                  maxHeight: 220,
                  overflowY: 'auto',
                  paddingRight: 4,
                }}
              >
                {filtered.map((food) => {
                  const isSel = selectedFood?._id === food._id;
                  return (
                    <button
                      key={food._id}
                      type="button"
                      onClick={() => setSelectedFood(food)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: 10,
                        borderRadius: 16,
                        border: isSel ? '2px solid var(--green-primary)' : '1px solid var(--border-subtle)',
                        background: isSel ? 'var(--green-pale)' : '#fff',
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <FoodImage
                          src={food.image}
                          fallback={food.fallbackImage}
                          alt={food.name}
                          style={{ width: 46, height: 46, borderRadius: 12, objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{food.name}</div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                            {food.servingSize} {food.servingUnit} · P {food.protein}g · C {food.carbs}g · F {food.fats}g
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          color: 'var(--green-dark)',
                        }}
                      >
                        <Flame size={14} color="#E07A5F" /> {food.calories} kcal
                      </span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="field-group">
                  <label className="field-label">Meal Slot</label>
                  <select
                    className="field-input"
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value)}
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Snacks">Snacks</option>
                  </select>
                </div>

                <div className="field-group">
                  <label className="field-label">Servings (multiplier)</label>
                  <input
                    type="number"
                    min="0.25"
                    max="10"
                    step="0.25"
                    className="field-input"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" disabled={submitting || !selectedFood} className="btn btn-primary ripple-btn">
                <Plus size={18} />
                {submitting
                  ? 'Logging…'
                  : `Log ${Math.round((selectedFood?.calories || 0) * Number(quantity || 1))} kcal`}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
