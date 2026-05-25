// ===== supabase.js — قاعدة البيانات =====
// Supabase: قاعدة بيانات PostgreSQL مجانية
// سجّل على https://supabase.com ثم ضع بياناتك هنا

const SUPABASE_URL    = 'https://oarxoyijijewyocehngh.supabase.co; // ← من Settings > API
const SUPABASE_ANON   = 'sb_publishable_sEwmFXMGlP9ogRgt6bBeJA_elwgI9W0';                    // ← anon public key

// ===== طبقة API بسيطة بدون مكتبة خارجية =====
const DB = {

  async _req(method, path, body) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      method,
      headers: {
        'apikey': SUPABASE_ANON,
        'Authorization': `Bearer ${SUPABASE_ANON}`,
        'Content-Type': 'application/json',
        'Prefer': method === 'POST' ? 'return=representation' : 'return=representation'
      },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${res.status}`);
    }
    return res.status === 204 ? null : res.json();
  },

  // ── السيارات ──────────────────────────────
  cars: {
    getAll: ()              => DB._req('GET',    'cars?order=created_at.desc'),
    getById: (id)           => DB._req('GET',    `cars?id=eq.${id}`).then(r => r[0]),
    create: (data)          => DB._req('POST',   'cars', data).then(r => r[0]),
    update: (id, data)      => DB._req('PATCH',  `cars?id=eq.${id}`, data).then(r => r[0]),
    delete: (id)            => DB._req('DELETE', `cars?id=eq.${id}`),
    getAvailable: ()        => DB._req('GET',    'cars?status=eq.available&order=created_at.desc'),
    getByType: (type)       => DB._req('GET',    `cars?type=eq.${type}&order=price.asc`),
  },

  // ── الحجوزات ──────────────────────────────
  bookings: {
    getAll: ()              => DB._req('GET',    'bookings?order=created_at.desc'),
    getById: (id)           => DB._req('GET',    `bookings?id=eq.${id}`).then(r => r[0]),
    create: (data)          => DB._req('POST',   'bookings', data).then(r => r[0]),
    update: (id, data)      => DB._req('PATCH',  `bookings?id=eq.${id}`, data).then(r => r[0]),
    delete: (id)            => DB._req('DELETE', `bookings?id=eq.${id}`),
    getByStatus: (status)   => DB._req('GET',    `bookings?status=eq.${status}&order=created_at.desc`),
    getPending: ()          => DB._req('GET',    'bookings?status=eq.pending&order=created_at.desc'),
  },

  // ── الرسائل ───────────────────────────────
  messages: {
    getAll: ()              => DB._req('GET',    'messages?order=created_at.desc'),
    getById: (id)           => DB._req('GET',    `messages?id=eq.${id}`).then(r => r[0]),
    create: (data)          => DB._req('POST',   'messages', data).then(r => r[0]),
    update: (id, data)      => DB._req('PATCH',  `messages?id=eq.${id}`, data).then(r => r[0]),
    delete: (id)            => DB._req('DELETE', `messages?id=eq.${id}`),
    getUnread: ()           => DB._req('GET',    'messages?status=eq.unread&order=created_at.desc'),
    markRead: (id)          => DB._req('PATCH',  `messages?id=eq.${id}`, { status: 'read' }),
  },

  // ── الإعدادات ─────────────────────────────
  settings: {
    get: ()                 => DB._req('GET',    'settings?order=key.asc'),
    upsert: (key, value)    => DB._req('POST',   'settings', { key, value }),
  },

  // ── إحصائيات سريعة ───────────────────────
  async stats() {
    const [cars, bookings, messages] = await Promise.all([
      DB.cars.getAll(),
      DB.bookings.getAll(),
      DB.messages.getUnread(),
    ]);
    const confirmed = bookings.filter(b => b.status === 'confirmed');
    return {
      totalCars:       cars.length,
      availableCars:   cars.filter(c => c.status === 'available').length,
      totalBookings:   bookings.length,
      pendingBookings: bookings.filter(b => b.status === 'pending').length,
      totalRevenue:    confirmed.reduce((s, b) => s + (b.total_price || 0), 0),
      unreadMessages:  messages.length,
    };
  },
};

// ===== كشف إذا كانت Supabase مُعدَّة =====
DB.isConfigured = () =>
  SUPABASE_URL !== 'https://YOUR_PROJECT.supabase.co' &&
  SUPABASE_ANON !== 'YOUR_ANON_KEY';

// ===== fallback إلى localStorage إذا لم تُعدَّ Supabase =====
const LOCAL = {
  _k: { cars:'orc_cars', bookings:'orc_bookings', messages:'orc_messages' },
  _get: k  => JSON.parse(localStorage.getItem(k) || '[]'),
  _set: (k,v) => localStorage.setItem(k, JSON.stringify(v)),

  cars: {
    getAll: ()       => Promise.resolve(LOCAL._get(LOCAL._k.cars)),
    getById: (id)    => Promise.resolve(LOCAL._get(LOCAL._k.cars).find(c=>c.id===id)),
    create: (data)   => { const cars=LOCAL._get(LOCAL._k.cars); const n={...data,id:'car_'+Date.now(),created_at:new Date().toISOString()}; cars.push(n); LOCAL._set(LOCAL._k.cars,cars); return Promise.resolve(n); },
    update: (id,data)=> { const cars=LOCAL._get(LOCAL._k.cars); const i=cars.findIndex(c=>c.id===id); if(i>=0){cars[i]={...cars[i],...data};LOCAL._set(LOCAL._k.cars,cars);return Promise.resolve(cars[i]);} return Promise.resolve(null); },
    delete: (id)     => { LOCAL._set(LOCAL._k.cars,LOCAL._get(LOCAL._k.cars).filter(c=>c.id!==id)); return Promise.resolve(); },
    getAvailable: () => Promise.resolve(LOCAL._get(LOCAL._k.cars).filter(c=>c.status==='available')),
    getByType: (t)   => Promise.resolve(LOCAL._get(LOCAL._k.cars).filter(c=>c.type===t)),
  },
  bookings: {
    getAll: ()       => Promise.resolve(LOCAL._get(LOCAL._k.bookings).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))),
    getById: (id)    => Promise.resolve(LOCAL._get(LOCAL._k.bookings).find(b=>b.id===id)),
    create: (data)   => { const arr=LOCAL._get(LOCAL._k.bookings); const n={...data,id:'BOOK-'+Date.now(),created_at:new Date().toISOString()}; arr.push(n); LOCAL._set(LOCAL._k.bookings,arr); return Promise.resolve(n); },
    update: (id,data)=> { const arr=LOCAL._get(LOCAL._k.bookings); const i=arr.findIndex(b=>b.id===id); if(i>=0){arr[i]={...arr[i],...data};LOCAL._set(LOCAL._k.bookings,arr);return Promise.resolve(arr[i]);} return Promise.resolve(null); },
    delete: (id)     => { LOCAL._set(LOCAL._k.bookings,LOCAL._get(LOCAL._k.bookings).filter(b=>b.id!==id)); return Promise.resolve(); },
    getByStatus: (s) => Promise.resolve(LOCAL._get(LOCAL._k.bookings).filter(b=>b.status===s)),
    getPending: ()   => Promise.resolve(LOCAL._get(LOCAL._k.bookings).filter(b=>b.status==='pending')),
  },
  messages: {
    getAll: ()       => Promise.resolve(LOCAL._get(LOCAL._k.messages).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))),
    getById: (id)    => Promise.resolve(LOCAL._get(LOCAL._k.messages).find(m=>m.id===id)),
    create: (data)   => { const arr=LOCAL._get(LOCAL._k.messages); const n={...data,id:'msg_'+Date.now(),created_at:new Date().toISOString()}; arr.push(n); LOCAL._set(LOCAL._k.messages,arr); return Promise.resolve(n); },
    update: (id,data)=> { const arr=LOCAL._get(LOCAL._k.messages); const i=arr.findIndex(m=>m.id===id); if(i>=0){arr[i]={...arr[i],...data};LOCAL._set(LOCAL._k.messages,arr);return Promise.resolve(arr[i]);} return Promise.resolve(null); },
    delete: (id)     => { LOCAL._set(LOCAL._k.messages,LOCAL._get(LOCAL._k.messages).filter(m=>m.id!==id)); return Promise.resolve(); },
    getUnread: ()    => Promise.resolve(LOCAL._get(LOCAL._k.messages).filter(m=>m.status==='unread')),
    markRead: (id)   => LOCAL.messages.update(id,{status:'read'}),
  },
  settings: {
    get: ()          => Promise.resolve([]),
    upsert: ()       => Promise.resolve(),
  },
  async stats() {
    const [cars,bookings,messages] = await Promise.all([LOCAL.cars.getAll(),LOCAL.bookings.getAll(),LOCAL.messages.getUnread()]);
    const confirmed = bookings.filter(b=>b.status==='confirmed');
    return { totalCars:cars.length, availableCars:cars.filter(c=>c.status==='available').length, totalBookings:bookings.length, pendingBookings:bookings.filter(b=>b.status==='pending').length, totalRevenue:confirmed.reduce((s,b)=>s+(b.total_price||b.totalPrice||0),0), unreadMessages:messages.length };
  },
  isConfigured: () => true,
};

// استخدم Supabase إذا مُعدَّة، وإلا localStorage
window.API = DB.isConfigured() ? DB : LOCAL;
window.DB  = DB;   // للوصول المباشر عند الحاجة
window.LOCAL = LOCAL;

console.log(DB.isConfigured()
  ? '✅ Supabase متصلة'
  : '⚠️ وضع localStorage — أضف بيانات Supabase في supabase.js لحفظ البيانات على السيرفر');
