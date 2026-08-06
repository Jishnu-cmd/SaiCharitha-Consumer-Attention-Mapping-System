import React, { useState, useEffect } from 'react';
import { Layers, Eye, Plus, Edit3, Trash2, Search, CheckCircle2, TrendingUp, Sparkles, MapPin, X } from 'lucide-react';
import Breadcrumbs from '../../components/layout/Breadcrumbs';

const SHELVES_STORAGE_KEY = 'retail_shelves_dmart_v3';

const INITIAL_SHELVES = [
  {
    id: 'sh-dmart-101',
    name: 'Row 1 Side A - Milk & Dairy Shelf',
    aisle: 'Row 1 Side A: Milk & Dairy',
    products: 'Fresh Milk 1L, Curd 400g, Amul Butter 500g, Paneer, Cheese, Ghee',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 145,
    gazeFixationRate: 94.2,
    avgDwellSec: 4.8,
    assignedSkusCount: 14,
    status: 'High Performance',
  },
  {
    id: 'sh-dmart-102',
    name: 'Row 1 Side B - Packaged Snacks Shelf',
    aisle: 'Row 1 Side B: Snacks',
    products: 'Biscuits 300g, Potato Chips 150g, Namkeen 400g, Cookies',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 140,
    gazeFixationRate: 91.5,
    avgDwellSec: 4.2,
    assignedSkusCount: 18,
    status: 'High Performance',
  },
  {
    id: 'sh-dmart-201',
    name: 'Row 2 Side A - Cooking Items & Staples Shelf',
    aisle: 'Row 2 Side A: Cooking Items',
    products: 'Fortune Basmati Rice 5kg, Rice Flour 1kg, Wheat Atta 10kg, Pulses',
    tier: 'Mid Shelf (Shelf 2)',
    heightCm: 110,
    gazeFixationRate: 86.4,
    avgDwellSec: 3.5,
    assignedSkusCount: 22,
    status: 'High Performance',
  },
  {
    id: 'sh-dmart-202',
    name: 'Row 2 Side B - Cooking Utensils Shelf',
    aisle: 'Row 2 Side B: Utensils',
    products: 'Stainless Steel Knives, Gas Lighters, Chopping Boards, Spatulas',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 135,
    gazeFixationRate: 88.9,
    avgDwellSec: 3.9,
    assignedSkusCount: 16,
    status: 'High Performance',
  },
  {
    id: 'sh-dmart-301',
    name: 'Row 3 Side A - Books & Stationery Shelf',
    aisle: 'Row 3 Side A: Books & Stationery',
    products: 'Classmate Registers 6-Pack, Ballpoint Pens, Pencils, Art Books',
    tier: 'Mid Shelf (Shelf 2)',
    heightCm: 120,
    gazeFixationRate: 82.1,
    avgDwellSec: 3.1,
    assignedSkusCount: 25,
    status: 'Moderate Focus',
  },
  {
    id: 'sh-dmart-302',
    name: 'Row 3 Side B - Face Wash & Soaps Shelf',
    aisle: 'Row 3 Side B: Hygiene & Soaps',
    products: 'Himalaya Face Wash 150ml, Dove Bathing Soaps 4-Pack, Surf Excel',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 142,
    gazeFixationRate: 89.6,
    avgDwellSec: 4.1,
    assignedSkusCount: 20,
    status: 'High Performance',
  },
  {
    id: 'sh-dmart-401',
    name: 'Row 4 Side A - Earphones & Speakers Shelf',
    aisle: 'Row 4 Side A: Electronics',
    products: 'boAt Wireless Earphones, Bluetooth Speakers, Audio Headsets',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 150,
    gazeFixationRate: 95.8,
    avgDwellSec: 5.4,
    assignedSkusCount: 12,
    status: 'High Performance',
  },
  {
    id: 'sh-dmart-402',
    name: 'Row 4 Side B - Powerbanks & Chargers Shelf',
    aisle: 'Row 4 Side B: Gadget Accessories',
    products: 'Mi 20000mAh Power Banks, Fast Chargers, Type-C Cables',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 148,
    gazeFixationRate: 93.4,
    avgDwellSec: 4.9,
    assignedSkusCount: 15,
    status: 'High Performance',
  },
];

export default function ShelvesPage() {
  const [shelves, setShelves] = useState([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingShelf, setEditingShelf] = useState(null);
  const [deletingShelfId, setDeletingShelfId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    aisle: 'Row 1 Side A: Milk & Dairy',
    tier: 'Eye-Level (Shelf 3)',
    heightCm: 145,
    status: 'High Performance',
  });


  useEffect(() => {
    try {
      const raw = localStorage.getItem(SHELVES_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(SHELVES_STORAGE_KEY, JSON.stringify(INITIAL_SHELVES));
        setShelves(INITIAL_SHELVES);
      } else {
        setShelves(JSON.parse(raw));
      }
    } catch (e) {
      setShelves(INITIAL_SHELVES);
    }
  }, []);

  const saveShelves = (updatedList) => {
    setShelves(updatedList);
    localStorage.setItem(SHELVES_STORAGE_KEY, JSON.stringify(updatedList));
  };

  const filteredShelves = shelves.filter(
    (sh) =>
      sh.name.toLowerCase().includes(search.toLowerCase()) ||
      sh.aisle.toLowerCase().includes(search.toLowerCase()) ||
      sh.tier.toLowerCase().includes(search.toLowerCase())
  );

  // CREATE SHELF
  const handleAddShelf = (e) => {
    e.preventDefault();
    const newShelf = {
      id: 'sh-' + Date.now(),
      name: formData.name,
      aisle: formData.aisle,
      tier: formData.tier,
      heightCm: Number(formData.heightCm || 120),
      gazeFixationRate: 75.0,
      avgDwellSec: 2.5,
      assignedSkusCount: 6,
      status: formData.status || 'Active',
    };
    saveShelves([newShelf, ...shelves]);
    setShowAddModal(false);
    setFormData({ name: '', aisle: 'Aisle 1 - Beverages', tier: 'Eye-Level (Shelf 3)', heightCm: 145, status: 'High Performance' });
  };

  // UPDATE SHELF
  const handleOpenEdit = (sh) => {
    setEditingShelf(sh);
    setFormData({
      name: sh.name,
      aisle: sh.aisle,
      tier: sh.tier,
      heightCm: sh.heightCm,
      status: sh.status,
    });
  };

  const handleUpdateShelf = (e) => {
    e.preventDefault();
    if (!editingShelf) return;
    const updated = shelves.map((sh) =>
      sh.id === editingShelf.id
        ? {
            ...sh,
            name: formData.name,
            aisle: formData.aisle,
            tier: formData.tier,
            heightCm: Number(formData.heightCm),
            status: formData.status,
          }
        : sh
    );
    saveShelves(updated);
    setEditingShelf(null);
  };

  // DELETE SHELF
  const handleConfirmDelete = () => {
    if (!deletingShelfId) return;
    const updated = shelves.filter((sh) => sh.id !== deletingShelfId);
    saveShelves(updated);
    setDeletingShelfId(null);
  };

  return (
    <div className="space-y-6 font-sans">
      <Breadcrumbs title="Store Shelves & Spatial Tier Mapping" subtitle="Monitor eye-gaze fixation, dwell times, and planogram shelf placements" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl backdrop-blur-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
              <Layers className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-100">Shelf Position & Attention Management</h1>
          </div>
          <p className="text-xs text-slate-400">
            Configure shelf height tiers, measure gaze fixation performance, and assign product planograms
          </p>
        </div>

        <button
          onClick={() => {
            setFormData({ name: '', aisle: 'Aisle 1 - Beverages', tier: 'Eye-Level (Shelf 3)', heightCm: 145, status: 'High Performance' });
            setShowAddModal(true);
          }}
          className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Provision New Shelf Position</span>
        </button>
      </div>

      {/* Search & Stats */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search shelf name, aisle, or tier..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        <div className="text-xs font-mono text-slate-400 flex items-center gap-4">
          <span>Total Shelves Mapped: <strong className="text-slate-100">{shelves.length}</strong></span>
          <span>Avg Gaze Capture: <strong className="text-purple-400">74.2%</strong></span>
        </div>
      </div>

      {/* Shelves Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredShelves.map((sh) => (
          <div
            key={sh.id}
            className="p-6 bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl space-y-4 backdrop-blur-xl shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] font-mono rounded-full">
                  {sh.tier}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                    sh.status === 'High Performance'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : sh.status === 'Moderate Focus'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  ● {sh.status}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white leading-tight">{sh.name}</h3>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> {sh.aisle} • Height: {sh.heightCm}cm
                </p>
                {sh.products && (
                  <p className="text-[11px] text-emerald-400 mt-1 font-mono font-semibold">
                    📦 Products: {sh.products}
                  </p>
                )}
              </div>


              {/* Gaze metrics */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2">
                <div className="p-2 bg-slate-950/80 border border-slate-800 rounded-xl">
                  <div className="text-[10px] text-slate-500 font-mono">Gaze Rate</div>
                  <div className="font-bold text-purple-400 mt-0.5">{sh.gazeFixationRate}%</div>
                </div>
                <div className="p-2 bg-slate-950/80 border border-slate-800 rounded-xl">
                  <div className="text-[10px] text-slate-500 font-mono">Avg Dwell</div>
                  <div className="font-bold text-emerald-400 mt-0.5">{sh.avgDwellSec}s</div>
                </div>
                <div className="p-2 bg-slate-950/80 border border-slate-800 rounded-xl">
                  <div className="text-[10px] text-slate-500 font-mono">SKUs Placed</div>
                  <div className="font-bold text-blue-400 mt-0.5">{sh.assignedSkusCount}</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500 font-mono">ID: {sh.id}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(sh)}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg border border-slate-700 transition"
                  title="Edit Shelf"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeletingShelfId(sh.id)}
                  className="p-1.5 bg-slate-800 hover:bg-rose-900/30 text-rose-400 rounded-lg border border-slate-700 transition"
                  title="Delete Shelf"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#131927] border border-slate-700/60 rounded-2xl shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-indigo-400" /> Provision New Shelf Position
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddShelf} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Shelf Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Shelf B3 - Eye Level"
                  className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Aisle Location</label>
                <input
                  type="text"
                  value={formData.aisle}
                  onChange={(e) => setFormData({ ...formData, aisle: e.target.value })}
                  placeholder="Aisle 1 - Beverages"
                  className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Shelf Height Tier</label>
                  <select
                    value={formData.tier}
                    onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                    className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                  >
                    <option value="Eye-Level (Shelf 3)">Eye-Level (Shelf 3)</option>
                    <option value="Top Shelf (Shelf 4)">Top Shelf (Shelf 4)</option>
                    <option value="Mid Shelf (Shelf 2)">Mid Shelf (Shelf 2)</option>
                    <option value="Bottom Shelf (Shelf 1)">Bottom Shelf (Shelf 1)</option>
                    <option value="Endcap Promo">Endcap Promo</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={formData.heightCm}
                    onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
                    className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow"
                >
                  Save Shelf
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingShelf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#131927] border border-slate-700/60 rounded-2xl shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-indigo-400" /> Edit Shelf Details
              </h3>
              <button onClick={() => setEditingShelf(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateShelf} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Shelf Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Aisle Location</label>
                <input
                  type="text"
                  value={formData.aisle}
                  onChange={(e) => setFormData({ ...formData, aisle: e.target.value })}
                  className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingShelf(null)}
                  className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow"
                >
                  Update Shelf
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {deletingShelfId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-[#131927] border border-rose-500/30 rounded-2xl shadow-2xl p-6 text-xs space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-100">Delete Shelf Position?</h3>
            <p className="text-slate-400">Are you sure you want to delete this shelf position mapping?</p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setDeletingShelfId(null)}
                className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow"
              >
                Yes, Delete Shelf
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
