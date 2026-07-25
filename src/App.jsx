import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Store, 
  ShoppingBag, 
  PackageCheck, 
  PackageX, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Gift, 
  Wallet, 
  Sliders, 
  ArrowRight, 
  UserCheck, 
  RefreshCw, 
  Search, 
  Check, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Info, 
  Zap, 
  Heart, 
  Tag, 
  Wifi, 
  Battery, 
  Smartphone,
  ExternalLink,
  Award
} from 'lucide-react';

// ==========================================
// MOCK DATA OBJECT (Centralized & Editable)
// ==========================================
const MOCK_DATA = {
  customer: {
    name: 'Ananya Sharma',
    tier: 'Tira Red Luxe Tier',
    consultation: {
      location: 'Tira Studio, Bandra West',
      skinType: 'Combination & Sensitive Skin',
      visitsCount: 2,
      totalSpend: 8400,
      notes: 'Prefers oil-free hydrators & non-comedogenic matte finish.'
    },
    loyalty: {
      inStorePoints: 620,
      appPoints: 340,
    }
  },
  
  timelinePurchases: [
    { id: 'p1', title: 'Estée Lauder Advanced Night Repair (50ml)', brand: 'Estée Lauder', price: 7200, channel: 'In-Store', store: 'Tira Studio, Bandra', date: '14 Nov 2025', category: 'Skincare' },
    { id: 'p2', title: 'Clinique Moisture Surge 100H Auto-Replenishing', brand: 'Clinique', price: 1200, channel: 'In-Store', store: 'Tira Studio, Bandra', date: '02 Dec 2025', category: 'Skincare' },
    { id: 'p3', title: 'MAC Powder Kiss Liquid Lipcolour (Chili)', brand: 'MAC Cosmetics', price: 2150, channel: 'App', store: 'Tira App Express', date: '18 Jan 2026', category: 'Makeup' },
    { id: 'p4', title: 'Fenty Beauty Gloss Bomb Universal Lip', brand: 'Fenty Beauty', price: 1900, channel: 'App', store: 'Tira App Express', date: '10 Feb 2026', category: 'Makeup' },
  ],

  recommendations: [
    { id: 'r1', title: "Fenty Beauty Eaze Drop Skin Tint", brand: "Fenty Beauty", price: 3150, match: "99% Skin Match", tag: "Oil-Free Finish", bg: "from-amber-100 to-rose-50" },
    { id: 'r2', title: "NARS Radiant Creamy Concealer", brand: "NARS", price: 2800, match: "97% Skin Match", tag: "Non-Comedogenic", bg: "from-rose-100 to-neutral-50" },
    { id: 'r3', title: "Laneige Water Bank Blue Hyaluronic", brand: "Laneige", price: 3050, match: "95% Skin Match", tag: "Barrier Repair", bg: "from-sky-100 to-indigo-50" },
    { id: 'r4', title: "Sol de Janeiro Brazilian Bum Bum", brand: "Sol de Janeiro", price: 2400, match: "92% Skin Match", tag: "Best-seller", bg: "from-amber-50 to-orange-100" },
  ],

  checkout: {
    items: [
      { id: 'c1', name: "Fenty Beauty Pro Filt'r Soft Matte Foundation", quantity: 1, price: 3400, isGift: false, brand: "Fenty Beauty" },
      { id: 'c2', name: "FREE GIFT: NARS Mini Afterglow Lip Oil (₹2500+ Perk)", quantity: 1, price: 0, isGift: true, brand: "NARS" },
      { id: 'c3', name: "Tira Luxe Silk Scrunchie (Complimentary)", quantity: 1, price: 0, isGift: true, brand: "Tira Luxe" },
    ],
    subtotal: 3400,
    shipping: 'FREE Express Delivery',
  },

  reconciliationChecklist: [
    { label: "Product: Fenty Beauty Foundation (30ml)", status: "verified", detail: "SKU #FB-FND-210" },
    { label: "Free Gift: NARS mini lip oil", status: "verified", detail: "SKU #NR-LIP-MINI" },
    { label: "Promotional discount applied", status: "verified", detail: "Code TIRALUXE25" }
  ],

  walletBases: {
    tiraBase: 420,
    retailBase: 890,
    jioBase: 1200
  }
};

export default function App() {
  // Global Navigation State
  const [activeTab, setActiveTab] = useState('identity'); // 'identity' | 'fulfillment' | 'wallet'

  // Tab 1 States
  const [identityMode, setIdentityMode] = useState('after'); // 'before' | 'after'
  const [showPointsBreakdown, setShowPointsBreakdown] = useState(false);

  // Tab 2 States
  const [fulfillmentMode, setFulfillmentMode] = useState('after'); // 'before' | 'after'
  const [simulateMismatch, setSimulateMismatch] = useState(false);
  const [deliverySimulated, setDeliverySimulated] = useState(false);

  // Tab 3 States (Spend sliders)
  const [tiraSpend, setTiraSpend] = useState(4500);
  const [retailSpend, setRetailSpend] = useState(12000);
  const [jioSpend, setJioSpend] = useState(1499);
  const [selectedRedemption, setSelectedRedemption] = useState(2500);

  // Live calculation for Wallet Points
  const liveWallet = useMemo(() => {
    const tiraBonus = Math.floor(tiraSpend * 0.1); // 10 pts per ₹100
    const retailBonus = Math.floor(retailSpend * 0.03); // 3 pts per ₹100
    const jioBonus = Math.floor(jioSpend * 0.1); // 10 pts per ₹100

    const tiraTotal = MOCK_DATA.walletBases.tiraBase + tiraBonus;
    const retailTotal = MOCK_DATA.walletBases.retailBase + retailBonus;
    const jioTotal = MOCK_DATA.walletBases.jioBase + jioBonus;
    const grandTotal = tiraTotal + retailTotal + jioTotal;

    return {
      tiraTotal,
      retailTotal,
      jioTotal,
      grandTotal,
      tiraBonus,
      retailBonus,
      jioBonus
    };
  }, [tiraSpend, retailSpend, jioSpend]);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-neutral-100 flex flex-col items-center py-6 px-3 sm:px-6">
      
      {/* ================= HEADER SECTION ================= */}
      <header className="w-full max-w-4xl mb-6 text-center flex flex-col items-center">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-[#C41E3A] text-white text-[10px] sm:text-xs font-bold tracking-widest px-2.5 py-0.5 rounded-full uppercase shadow-sm">
            Reliance Retail Beauty
          </span>
          <span className="bg-amber-500/20 text-[#C9A961] border border-[#C9A961]/40 text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Tira Red Luxe
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif-beauty bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
          Tira Ecosystem Layer
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mt-1">
          Interactive prototype bridging Reliance Retail's beauty gap: Omnichannel Profile, Fulfillment Verification, & Cross-Ecosystem Loyalty.
        </p>

        {/* Global Segmented Control Navigation */}
        <div className="mt-6 w-full max-w-md bg-neutral-900/90 border border-neutral-800 p-1.5 rounded-2xl flex shadow-xl">
          <button
            onClick={() => setActiveTab('identity')}
            className={`flex-1 py-2 px-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 ${
              activeTab === 'identity'
                ? 'bg-[#C41E3A] text-white shadow-md shadow-[#C41E3A]/30'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span className="truncate">Omnichannel Identity</span>
          </button>

          <button
            onClick={() => setActiveTab('fulfillment')}
            className={`flex-1 py-2 px-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 ${
              activeTab === 'fulfillment'
                ? 'bg-[#C41E3A] text-white shadow-md shadow-[#C41E3A]/30'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <PackageCheck className="w-3.5 h-3.5" />
            <span className="truncate">Cart-Fulfillment Sync</span>
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex-1 py-2 px-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 ${
              activeTab === 'wallet'
                ? 'bg-[#C41E3A] text-white shadow-md shadow-[#C41E3A]/30'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span className="truncate">Reliance Wallet</span>
          </button>
        </div>
      </header>

      {/* ================= MAIN DISPLAY FRAME ================= */}
      <main className="w-full max-w-md flex flex-col items-center">

        {/* Dynamic Mobile Frame Container */}
        <div className="w-full bg-[#0d0d0d] border-2 border-neutral-800/80 rounded-[38px] p-3 shadow-2xl shadow-rose-950/20 relative overflow-hidden">
          
          {/* Simulated Mobile Notch / Bar */}
          <div className="w-full flex items-center justify-between px-5 pt-1.5 pb-2 text-[10px] text-neutral-400 font-mono select-none">
            <span className="font-semibold text-neutral-200">9:41</span>
            <div className="w-20 h-4 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-[#C41E3A] rounded-full animate-pulse"></div>
            </div>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-neutral-300" />
              <Battery className="w-3.5 h-3.5 text-neutral-300" />
            </div>
          </div>

          {/* Authentic Tira App Header Banner inside Frame */}
          <div className="bg-[#000000] text-white px-4 py-3 rounded-2xl flex items-center justify-between border border-neutral-800 mb-3 shadow-md">
            <div className="flex items-center gap-2">
              <span className="font-serif-beauty text-lg tracking-[0.25em] font-black text-white">TIRA</span>
              <span className="bg-[#C41E3A] text-[9px] font-bold tracking-widest px-1.5 py-0.5 rounded text-white uppercase">RED</span>
            </div>
            {/* 100% Authentic Badge Motif */}
            <div className="flex items-center gap-1 bg-neutral-900 border border-[#C9A961]/40 px-2 py-1 rounded-full">
              <ShieldCheck className="w-3 h-3 text-[#C9A961]" />
              <span className="text-[9px] font-semibold text-[#C9A961] tracking-tight">100% Authentic</span>
            </div>
          </div>

          {/* ================= TAB 1: OMNICHANNEL IDENTITY ================= */}
          {activeTab === 'identity' && (
            <div className="space-y-3 animate-fade-in">
              
              {/* Before / After Mode Switcher */}
              <div className="bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 pl-2">State Toggle:</span>
                <div className="flex bg-neutral-950 p-1 rounded-xl border border-neutral-800">
                  <button
                    onClick={() => setIdentityMode('before')}
                    className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      identityMode === 'before'
                        ? 'bg-neutral-800 text-rose-400 shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    BEFORE (Siloed)
                  </button>
                  <button
                    onClick={() => setIdentityMode('after')}
                    className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      identityMode === 'after'
                        ? 'bg-[#C41E3A] text-white shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    AFTER (Unified)
                  </button>
                </div>
              </div>

              {/* BEFORE STATE CONTENT */}
              {identityMode === 'before' ? (
                <div className="space-y-3">
                  
                  {/* Annotation Warning Box */}
                  <div className="bg-amber-950/40 border border-amber-500/40 p-3 rounded-2xl text-amber-200 text-xs leading-relaxed flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-amber-300 mb-0.5">Gap 1 Identified: Identity Disconnection</p>
                      <p>In-store visit: 2 consultations, ₹8,400 spent at Bandra Tira Studio. <strong className="text-white underline decoration-amber-400">App sees: nothing.</strong></p>
                    </div>
                  </div>

                  {/* Generic Mobile Screen */}
                  <div className="tira-card space-y-3">
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                      <div>
                        <h3 className="font-bold text-sm text-neutral-900">App Profile</h3>
                        <p className="text-[11px] text-neutral-500">Standard Registered User</p>
                      </div>
                      <span className="bg-neutral-100 text-neutral-600 text-[10px] font-semibold px-2 py-0.5 rounded">
                        Online Profile
                      </span>
                    </div>

                    {/* Generic Search */}
                    <div className="bg-neutral-100 rounded-xl p-2 flex items-center gap-2 text-neutral-400 text-xs">
                      <Search className="w-3.5 h-3.5" />
                      <span>Search makeup, skincare, fragrance...</span>
                    </div>

                    {/* Generic Category Grid */}
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {['Skincare', 'Makeup', 'Fragrance', 'Haircare'].map((cat, i) => (
                        <div key={i} className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-2 text-center">
                          <div className="w-6 h-6 bg-neutral-200 rounded-full mx-auto mb-1 flex items-center justify-center text-neutral-500 text-xs">
                            💄
                          </div>
                          <span className="text-[10px] font-semibold text-neutral-700 block">{cat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Sparse / Empty App History */}
                    <div className="pt-2 border-t border-neutral-100">
                      <h4 className="text-xs font-bold text-neutral-800 mb-2">Order History (App Only)</h4>
                      <div className="bg-neutral-50 rounded-xl p-4 text-center border border-dashed border-neutral-300">
                        <ShoppingBag className="w-6 h-6 text-neutral-400 mx-auto mb-1.5 opacity-60" />
                        <p className="text-xs font-medium text-neutral-600">No App Purchases Found</p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">Your physical store consultations & ₹8,400 offline purchases are not synced here.</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* AFTER STATE CONTENT - UNIFIED PROFILE */
                <div className="space-y-3">
                  
                  {/* Unified Profile Welcome Header */}
                  <div className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-rose-950 border border-rose-900/50 p-3.5 rounded-2xl text-white shadow-lg relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#C41E3A]/20 rounded-full blur-xl pointer-events-none"></div>
                    
                    <div className="flex items-start justify-between relative z-10">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#C41E3A] to-[#8B0000] rounded-full flex items-center justify-center font-bold text-white shadow-md">
                          AS
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-bold text-sm text-white">Welcome back, Ananya</h3>
                            <span className="bg-[#C9A961] text-neutral-950 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">
                              Tira Red
                            </span>
                          </div>
                          <p className="text-[11px] text-rose-200/90 mt-0.5">
                            Unified Identity Active · Tira Studio Synced
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Skin Consultation Consultation Banner */}
                    <div className="mt-3 bg-neutral-950/80 border border-rose-500/30 p-2.5 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs">
                        <Sparkles className="w-4 h-4 text-[#C9A961] shrink-0" />
                        <div>
                          <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">In-Store Consultation Profile</p>
                          <p className="text-xs font-bold text-rose-200">Combination & Sensitive Skin</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">Tira Bandra</span>
                    </div>

                    {/* Interactive Loyalty Points Balance */}
                    <div className="mt-2.5 pt-2.5 border-t border-neutral-800 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-400 block">Unified Tira Points Balance</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-extrabold text-[#C9A961]">{MOCK_DATA.customer.loyalty.inStorePoints + MOCK_DATA.customer.loyalty.appPoints}</span>
                          <span className="text-xs text-neutral-400">pts</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowPointsBreakdown(!showPointsBreakdown)}
                        className="bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-rose-300 px-2.5 py-1 rounded-lg border border-neutral-700 transition-all flex items-center gap-1"
                      >
                        <span>Breakdown</span>
                        <ChevronRight className={`w-3 h-3 transition-transform ${showPointsBreakdown ? 'rotate-90' : ''}`} />
                      </button>
                    </div>

                    {showPointsBreakdown && (
                      <div className="mt-2 p-2 bg-neutral-950 rounded-xl border border-neutral-800 text-[11px] space-y-1 animate-fade-in">
                        <div className="flex justify-between text-neutral-300">
                          <span className="flex items-center gap-1"><Store className="w-3 h-3 text-rose-400" /> In-Store Purchases</span>
                          <span className="font-bold">{MOCK_DATA.customer.loyalty.inStorePoints} pts</span>
                        </div>
                        <div className="flex justify-between text-neutral-300">
                          <span className="flex items-center gap-1"><Smartphone className="w-3 h-3 text-amber-400" /> App Orders</span>
                          <span className="font-bold">{MOCK_DATA.customer.loyalty.appPoints} pts</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Personalized Recommendations Shelf */}
                  <div className="tira-card space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#C41E3A]" />
                        <h4 className="font-bold text-xs text-neutral-900">Recommended for Your Skin Profile</h4>
                      </div>
                      <span className="text-[10px] font-semibold text-[#C41E3A] bg-rose-50 px-2 py-0.5 rounded-full">
                        In-Store Consult Driven
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {MOCK_DATA.recommendations.map((rec) => (
                        <div key={rec.id} className="bg-neutral-50 border border-neutral-200/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-[#C41E3A]/50 transition-all">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[9px] font-bold text-[#C41E3A] bg-rose-100/80 px-1.5 py-0.5 rounded">
                                {rec.match}
                              </span>
                              <Heart className="w-3 h-3 text-neutral-400 hover:text-rose-600 cursor-pointer" />
                            </div>
                            <p className="text-[10px] font-semibold text-neutral-400">{rec.brand}</p>
                            <p className="text-xs font-bold text-neutral-900 leading-tight line-clamp-2 mt-0.5">{rec.title}</p>
                          </div>
                          <div className="mt-2 flex items-center justify-between border-t border-neutral-200/60 pt-1.5">
                            <span className="text-xs font-extrabold text-neutral-900">₹{rec.price}</span>
                            <button className="bg-neutral-900 hover:bg-[#C41E3A] text-white text-[9px] font-bold px-2 py-1 rounded-lg transition-colors">
                              + Add
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Unified Purchase Timeline */}
                  <div className="tira-card space-y-2">
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                      <h4 className="font-bold text-xs text-neutral-900 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#C41E3A]" /> Unified Purchase Timeline
                      </h4>
                      <span className="text-[10px] text-neutral-500 font-medium">In-Store + App</span>
                    </div>

                    <div className="space-y-2">
                      {MOCK_DATA.timelinePurchases.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-2 rounded-xl bg-neutral-50 border border-neutral-100 text-xs">
                          <div className="flex items-center gap-2">
                            <div className={`p-1.5 rounded-lg ${item.channel === 'In-Store' ? 'bg-rose-100 text-[#C41E3A]' : 'bg-neutral-200 text-neutral-700'}`}>
                              {item.channel === 'In-Store' ? <Store className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <p className="font-bold text-neutral-900 text-xs leading-tight">{item.title}</p>
                              <p className="text-[10px] text-neutral-500">{item.date} · {item.store}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="font-extrabold text-neutral-900 text-xs">₹{item.price}</span>
                            <span className={`block text-[9px] font-semibold ${item.channel === 'In-Store' ? 'text-rose-700' : 'text-neutral-600'}`}>
                              {item.channel}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Comparison Stat Line */}
                  <div className="bg-neutral-950 border border-neutral-800 p-2.5 rounded-xl text-center">
                    <p className="text-[11px] font-semibold text-neutral-300">
                      <strong className="text-rose-400">Before:</strong> two disconnected profiles. <strong className="text-[#C9A961]">After:</strong> one customer, one history, everywhere.
                    </p>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* ================= TAB 2: CART-FULFILLMENT SYNC ================= */}
          {activeTab === 'fulfillment' && (
            <div className="space-y-3 animate-fade-in">

              {/* Before / After Mode Switcher */}
              <div className="bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 pl-2">Sync Engine:</span>
                <div className="flex bg-neutral-950 p-1 rounded-xl border border-neutral-800">
                  <button
                    onClick={() => { setFulfillmentMode('before'); setDeliverySimulated(false); }}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      fulfillmentMode === 'before'
                        ? 'bg-neutral-800 text-rose-400 shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    BEFORE (Opaque)
                  </button>
                  <button
                    onClick={() => { setFulfillmentMode('after'); setDeliverySimulated(false); }}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      fulfillmentMode === 'after'
                        ? 'bg-[#C41E3A] text-white shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    AFTER (Verified)
                  </button>
                </div>
              </div>

              {/* BEFORE STATE CONTENT */}
              {fulfillmentMode === 'before' ? (
                <div className="space-y-3">
                  
                  {/* Order Confirmation Screen */}
                  <div className="tira-card space-y-3">
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                      <div>
                        <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Order Confirmed #TR-8841</span>
                        <h4 className="font-bold text-sm text-neutral-900">Checkout Snapshot</h4>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-3 h-3 text-amber-700" />
                        <span className="text-[9px] font-semibold text-amber-800">100% Authentic</span>
                      </div>
                    </div>

                    {/* Cart Contents list */}
                    <div className="space-y-2 text-xs">
                      {MOCK_DATA.checkout.items.map((item) => (
                        <div key={item.id} className={`p-2 rounded-xl border flex items-center justify-between ${item.isGift ? 'bg-rose-50/80 border-rose-200 text-rose-950' : 'bg-neutral-50 border-neutral-200/80 text-neutral-900'}`}>
                          <div className="flex items-center gap-2">
                            {item.isGift ? <Gift className="w-4 h-4 text-[#C41E3A] shrink-0" /> : <ShoppingBag className="w-4 h-4 text-neutral-600 shrink-0" />}
                            <div>
                              <p className="font-bold text-xs leading-tight">{item.name}</p>
                              <p className="text-[10px] text-neutral-500">{item.brand}</p>
                            </div>
                          </div>
                          <span className="font-bold text-xs">{item.price === 0 ? 'FREE' : `₹${item.price}`}</span>
                        </div>
                      ))}
                    </div>

                    {/* Simulate Delivery Button */}
                    <button
                      onClick={() => setDeliverySimulated(true)}
                      className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
                      <span>Simulate Physical Delivery</span>
                    </button>
                  </div>

                  {/* Simulated Delivery Result */}
                  {deliverySimulated && (
                    <div className="tira-card border-rose-300 space-y-2.5 animate-fade-in bg-rose-50/30">
                      <div className="flex items-center justify-between border-b border-rose-200/70 pb-2">
                        <h4 className="font-bold text-xs text-rose-950 flex items-center gap-1.5">
                          <PackageX className="w-4 h-4 text-[#C41E3A]" /> Unboxing Received Package
                        </h4>
                        <span className="bg-[#C41E3A] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                          Gift Missing!
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex justify-between items-center">
                          <span>Fenty Beauty Foundation</span>
                          <span className="font-bold text-emerald-700">Received ✓</span>
                        </div>
                        <div className="p-2 rounded-lg bg-rose-100 border border-rose-300 text-rose-900 flex justify-between items-center font-bold">
                          <span className="flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5 text-[#C41E3A]" /> FREE GIFT: NARS Mini Lip Oil</span>
                          <span className="text-[#C41E3A] uppercase text-[10px]">MISSING (Not in Box)</span>
                        </div>
                      </div>

                      {/* Irony Warning Banner */}
                      <div className="bg-rose-950 text-rose-200 p-2.5 rounded-xl text-[11px] leading-snug space-y-1 border border-rose-800">
                        <div className="flex items-center gap-1.5 text-[#C9A961] font-bold text-xs">
                          <ShieldCheck className="w-3.5 h-3.5" /> 100% Authentic Promise vs Fulfillment Gap
                        </div>
                        <p className="text-neutral-300">
                          Authenticity is promised, but fulfillment accuracy isn't! The customer opened their box to find a missing gift with zero explanation.
                        </p>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                /* AFTER STATE CONTENT - VERIFIED RECONCILIATION */
                <div className="space-y-3">
                  
                  {/* Warehouse Mismatch Switch Control */}
                  <div className="bg-neutral-950 p-2.5 rounded-2xl border border-neutral-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-[#C41E3A]" /> Warehouse Pick Mismatch Simulation
                      </p>
                      <p className="text-[10px] text-neutral-400">Toggle missing item inside FC pick-list</p>
                    </div>

                    <button
                      onClick={() => setSimulateMismatch(!simulateMismatch)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        simulateMismatch ? 'bg-[#C41E3A]' : 'bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          simulateMismatch ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Fulfillment Verified Checkout Snapshot */}
                  <div className="tira-card space-y-3">
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Fulfillment Verified Engine
                          </span>
                        </div>
                        <h4 className="font-bold text-sm text-neutral-900 mt-1">Pre-Dispatch Reconciliation Check</h4>
                      </div>
                      <span className="text-[10px] font-semibold text-neutral-400">FC Mumbai</span>
                    </div>

                    {/* Pre-Dispatch Reconciliation Checklist */}
                    <div className="space-y-1.5 text-xs bg-neutral-50 p-2.5 rounded-xl border border-neutral-200/80">
                      <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold mb-1">Cart Snapshot vs Pick-List Audit</p>
                      {MOCK_DATA.reconciliationChecklist.map((chk, idx) => (
                        <div key={idx} className="flex items-center justify-between text-neutral-800 font-medium">
                          <span className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 font-bold" /> {chk.label}
                          </span>
                          <span className="text-[10px] text-neutral-400 font-mono">{chk.detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* Simulation Action Button */}
                    <button
                      onClick={() => setDeliverySimulated(true)}
                      className="w-full bg-[#C41E3A] hover:bg-rose-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      <PackageCheck className="w-4 h-4" />
                      <span>Execute Package Fulfillment</span>
                    </button>
                  </div>

                  {/* Simulated Result Box for Verified Engine */}
                  {deliverySimulated && (
                    <div className="animate-fade-in">
                      {simulateMismatch ? (
                        /* DISCREPANCY CAUGHT BEFORE DISPATCH */
                        <div className="bg-rose-950 border-2 border-[#C41E3A] p-3 rounded-2xl text-white space-y-2 shadow-xl">
                          <div className="flex items-start gap-2.5">
                            <AlertTriangle className="w-5 h-5 text-[#C41E3A] shrink-0 mt-0.5 animate-bounce" />
                            <div>
                              <h4 className="font-extrabold text-xs text-rose-200 uppercase tracking-wide">
                                Discrepancy Caught BEFORE Dispatch!
                              </h4>
                              <p className="text-xs text-neutral-200 mt-0.5">
                                Discrepancy detected — gift missing from pick-list, order held for correction at FC Mumbai before shipping out.
                              </p>
                            </div>
                          </div>

                          <div className="bg-neutral-900/90 p-2.5 rounded-xl text-[11px] border border-rose-900/60 text-neutral-300 space-y-1">
                            <p className="font-bold text-rose-400 flex items-center gap-1">
                              <RefreshCw className="w-3 h-3 animate-spin" /> Automated Fix Triggered
                            </p>
                            <p>FC Picker alert sent → NARS Mini Lip Oil attached to box → Seal re-verified. 0 customer disappointment.</p>
                          </div>
                        </div>
                      ) : (
                        /* MATCHES YOUR ORDER VERIFIED */
                        <div className="bg-emerald-950 border border-emerald-600/60 p-3 rounded-2xl text-white space-y-2 shadow-xl">
                          <div className="flex items-center justify-between border-b border-emerald-800/80 pb-1.5">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              <h4 className="font-bold text-xs text-emerald-200">100% Kit Fulfillment Match</h4>
                            </div>
                            <span className="bg-emerald-500 text-neutral-950 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                              Matches your order ✓
                            </span>
                          </div>

                          <p className="text-xs text-neutral-200">
                            Delivery received! Physical package contents matched your checkout digital snapshot item-for-item, including free gift.
                          </p>

                          <div className="flex items-center gap-2 pt-1">
                            <div className="flex items-center gap-1 bg-neutral-900 border border-[#C9A961]/40 px-2 py-0.5 rounded-full">
                              <ShieldCheck className="w-3 h-3 text-[#C9A961]" />
                              <span className="text-[9px] font-semibold text-[#C9A961]">100% Authentic Guarantee</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: RELIANCE ECOSYSTEM WALLET ================= */}
          {activeTab === 'wallet' && (
            <div className="space-y-3 animate-fade-in">
              
              {/* Reliance Rewards Golden Wallet Card */}
              <div className="tira-gold-card p-4 text-white relative overflow-hidden space-y-3">
                <div className="absolute right-0 top-0 w-32 h-32 bg-[#C9A961]/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-extrabold tracking-widest text-[#C9A961] uppercase">RELIANCE REWARDS</span>
                      <span className="bg-neutral-800 text-[#C9A961] text-[9px] font-bold px-1.5 py-0.2 rounded border border-[#C9A961]/30">
                        Ecosystem Wallet
                      </span>
                    </div>
                    <h3 className="font-serif-beauty text-base font-bold text-white mt-0.5">Unified Beauty Balance</h3>
                  </div>
                  <Wallet className="w-6 h-6 text-[#C9A961]" />
                </div>

                {/* Total Points Live Counter */}
                <div className="bg-neutral-950/80 p-3 rounded-2xl border border-[#C9A961]/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Total Redeemable Points</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-white tracking-tight">{liveWallet.grandTotal.toLocaleString()}</span>
                      <span className="text-xs text-[#C9A961] font-bold">pts</span>
                    </div>
                  </div>
                  
                  <div className="text-right border-l border-neutral-800 pl-3">
                    <span className="text-[10px] text-neutral-400 block">Tira Value</span>
                    <span className="text-base font-extrabold text-[#C9A961]">₹{Math.floor(liveWallet.grandTotal * 0.4).toLocaleString()}</span>
                  </div>
                </div>

                {/* Ecosystem Source Breakdown Pills */}
                <div className="grid grid-cols-3 gap-1.5 pt-1 text-center">
                  <div className="bg-neutral-900/90 border border-rose-900/50 p-2 rounded-xl">
                    <span className="text-[9px] text-rose-300 font-semibold block">Tira Beauty</span>
                    <span className="text-xs font-bold text-white">{liveWallet.tiraTotal} pts</span>
                  </div>
                  <div className="bg-neutral-900/90 border border-blue-900/50 p-2 rounded-xl">
                    <span className="text-[9px] text-blue-300 font-semibold block">Reliance Retail</span>
                    <span className="text-xs font-bold text-white">{liveWallet.retailTotal} pts</span>
                  </div>
                  <div className="bg-neutral-900/90 border border-sky-900/50 p-2 rounded-xl">
                    <span className="text-[9px] text-sky-300 font-semibold block">Jio Fiber/5G</span>
                    <span className="text-xs font-bold text-white">{liveWallet.jioTotal} pts</span>
                  </div>
                </div>
              </div>

              {/* Monthly Spend Simulation Sliders */}
              <div className="tira-card space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                  <h4 className="font-bold text-xs text-neutral-900 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-[#C41E3A]" /> Simulate This Month's Ecosystem Spend
                  </h4>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                    Live Recalculation
                  </span>
                </div>

                {/* Slider 1: Tira Spend */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-700 flex items-center gap-1">💄 Tira Beauty Spend</span>
                    <span className="text-[#C41E3A]">₹{tiraSpend.toLocaleString()} <span className="text-[10px] text-neutral-400 font-normal">(+{liveWallet.tiraBonus} pts)</span></span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15000"
                    step="500"
                    value={tiraSpend}
                    onChange={(e) => setTiraSpend(Number(e.target.value))}
                    className="w-full accent-[#C41E3A] cursor-pointer h-1.5 bg-neutral-200 rounded-lg"
                  />
                </div>

                {/* Slider 2: Reliance Retail Spend */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-700 flex items-center gap-1">🛒 Reliance Smart / Groceries</span>
                    <span className="text-blue-600">₹{retailSpend.toLocaleString()} <span className="text-[10px] text-neutral-400 font-normal">(+{liveWallet.retailBonus} pts)</span></span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="25000"
                    step="1000"
                    value={retailSpend}
                    onChange={(e) => setRetailSpend(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer h-1.5 bg-neutral-200 rounded-lg"
                  />
                </div>

                {/* Slider 3: Jio Spend */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-700 flex items-center gap-1">📱 Jio Mobile & Fiber Plan</span>
                    <span className="text-sky-600">₹{jioSpend.toLocaleString()} <span className="text-[10px] text-neutral-400 font-normal">(+{liveWallet.jioBonus} pts)</span></span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="100"
                    value={jioSpend}
                    onChange={(e) => setJioSpend(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer h-1.5 bg-neutral-200 rounded-lg"
                  />
                </div>
              </div>

              {/* Tira Points Redemption Section */}
              <div className="tira-card space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-neutral-900 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#C9A961]" /> Redeem Points on Tira Beauty
                  </h4>
                  <span className="text-[10px] text-neutral-500 font-medium">Cross-Ecosystem Value</span>
                </div>

                <div className="bg-neutral-900 text-white p-3 rounded-xl flex items-center justify-between border border-neutral-800">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wide block">Active Valuation</span>
                    <p className="text-xs font-extrabold text-[#C9A961]">
                      {liveWallet.grandTotal} pts = ₹{Math.floor(liveWallet.grandTotal * 0.4)} OFF next Tira order
                    </p>
                  </div>
                  <button className="bg-[#C41E3A] hover:bg-rose-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all shadow">
                    Redeem Now
                  </button>
                </div>

                {/* Redeem Voucher Tiers */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2 border border-neutral-200 rounded-xl bg-neutral-50 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-neutral-500">1,250 pts</span>
                      <p className="text-xs font-extrabold text-neutral-900">₹500 Tira Voucher</p>
                    </div>
                    <button className="mt-2 w-full bg-neutral-900 text-white text-[9px] font-bold py-1 rounded-lg">
                      Apply Voucher
                    </button>
                  </div>

                  <div className="p-2 border border-[#C9A961] rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-700">2,500 pts</span>
                      <p className="text-xs font-extrabold text-neutral-900">₹1,000 Tira Voucher</p>
                    </div>
                    <button className="mt-2 w-full bg-[#C41E3A] text-white text-[9px] font-bold py-1 rounded-lg">
                      Apply Voucher
                    </button>
                  </div>
                </div>
              </div>

              {/* Strategic Differentiation Callout Statement Card */}
              <div className="p-3.5 rounded-2xl bg-neutral-950 border-2 border-[#C9A961] text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#C9A961]/10 rounded-full blur-xl"></div>
                <p className="text-xs font-serif-beauty font-semibold text-rose-100 leading-relaxed italic">
                  "The only beauty wallet that grows from your groceries, your data plan, and your skincare — together."
                </p>
                <span className="text-[9px] text-[#C9A961] font-extrabold tracking-widest uppercase block mt-1.5">
                  Reliance Retail Competitive Advantage
                </span>
              </div>

            </div>
          )}

          {/* Bottom Home Indicator Bar */}
          <div className="w-32 h-1 bg-neutral-800 rounded-full mx-auto mt-4 mb-1"></div>

        </div>

        {/* Footer Notes & GitHub Repo Tag */}
        <footer className="mt-4 text-center text-neutral-500 text-xs space-y-1">
          <p className="font-semibold text-neutral-400">Tira Ecosystem Prototype · Client-Side State Only</p>
          <p className="text-[11px]">
            Target Repository: <a href="https://github.com/ChinmayPandey-devx/TIra.git" target="_blank" rel="noreferrer" className="text-[#C41E3A] hover:underline font-mono">ChinmayPandey-devx/TIra</a>
          </p>
        </footer>

      </main>
    </div>
  );
}
