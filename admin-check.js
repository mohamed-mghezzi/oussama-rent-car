// ===== admin-check.js =====
(function () {
  'use strict';

  // ── التحقق من الجلسة ──────────────────────────
  function checkAuth() {
    const ok      = localStorage.getItem('orc_admin') === 'true';
    const session = sessionStorage.getItem('orc_session');
    if (!ok || !session) { redirect(); return false; }
    const age = Date.now() - parseInt(sessionStorage.getItem('orc_time') || '0');
    if (age > 8 * 3600 * 1000) { logout(); return false; }
    return true;
  }

  function redirect() { window.location.href = 'login.html'; }

  function logout() {
    localStorage.removeItem('orc_admin');
    sessionStorage.clear();
    redirect();
  }

  // ── بيانات افتراضية لـ localStorage (عند غياب Supabase) ──
  async function seedLocalStorage() {
    const key = 'orc_cars';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    if (existing.length > 0) return;

    const cars = [
      { id:'car_1', name:'BMW X5 2024',           type:'suv',     price:25000, seats:7, fuel_type:'بنزين', transmission:'أوتوماتيك', year:2024, image:'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=600&q=80', description:'سيارة دفع رباعي فاخرة', features:['تكييف هواء','GPS','مقاعد جلد'], status:'available', featured:true,  created_at:new Date().toISOString() },
      { id:'car_2', name:'Mercedes C-Class 2024', type:'luxury',  price:22000, seats:5, fuel_type:'بنزين', transmission:'أوتوماتيك', year:2024, image:'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=600&q=80', description:'سيارة سيدان فاخرة',    features:['تكييف هواء','مقاعد جلد','شاشة لمس'], status:'available', featured:false, created_at:new Date().toISOString() },
      { id:'car_3', name:'Toyota Corolla 2023',   type:'economy', price:8500,  seats:5, fuel_type:'بنزين', transmission:'أوتوماتيك', year:2023, image:'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80', description:'سيارة اقتصادية موفرة', features:['تكييف هواء','راديو'],              status:'available', featured:false, created_at:new Date().toISOString() },
      { id:'car_4', name:'Range Rover Sport 2024',type:'suv',     price:35000, seats:5, fuel_type:'ديزل',  transmission:'أوتوماتيك', year:2024, image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80', description:'دفع رباعي رياضي فاخر', features:['تكييف هواء','فتحة سقف','مقاعد تدفئة'], status:'available', featured:true,  created_at:new Date().toISOString() },
      { id:'car_5', name:'Audi A6 2023',          type:'luxury',  price:28000, seats:5, fuel_type:'بنزين', transmission:'أوتوماتيك', year:2023, image:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=600&q=80', description:'جودة ألمانية فائقة',    features:['تكييف هواء','GPS','كاميرا 360°'],   status:'available', featured:false, created_at:new Date().toISOString() },
      { id:'car_6', name:'Hyundai Tucson 2024',   type:'suv',     price:12000, seats:5, fuel_type:'بنزين', transmission:'أوتوماتيك', year:2024, image:'https://images.unsplash.com/photo-1612825173281-9a193378527e?auto=format&fit=crop&w=600&q=80', description:'دفع رباعي عائلي عصري', features:['تكييف هواء','شاشة لمس','كاميرا'],   status:'available', featured:false, created_at:new Date().toISOString() },
    ];

    const today = new Date(), yesterday = new Date(today), nextWeek = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    nextWeek.setDate(today.getDate() + 7);
    const fmt = d => d.toISOString().split('T')[0];

    const bookings = [
      { id:'BOOK-001', customer_name:'محمد العمري',  customer_phone:'0551234567', customer_email:'',             car_id:'car_1', car_name:'BMW X5 2024',           start_date:fmt(yesterday), end_date:fmt(today),    days:1, total_price:25000,  status:'confirmed', payment_method:'cash',          notes:'',                     created_at:new Date().toISOString() },
      { id:'BOOK-002', customer_name:'سارة بوعزة',   customer_phone:'0661234567', customer_email:'sara@mail.com', car_id:'car_2', car_name:'Mercedes C-Class 2024', start_date:fmt(today),     end_date:fmt(nextWeek), days:7, total_price:154000, status:'pending',   payment_method:'bank_transfer', notes:'يريد التسليم في المطار', created_at:new Date().toISOString() },
      { id:'BOOK-003', customer_name:'خالد زواوي',   customer_phone:'0771234567', customer_email:'',             car_id:'car_4', car_name:'Range Rover Sport 2024', start_date:fmt(today),     end_date:fmt(nextWeek), days:7, total_price:245000, status:'pending',   payment_method:'cash',          notes:'مناسبة خاصة',          created_at:new Date().toISOString() },
    ];

    const messages = [
      { id:'msg_1', name:'أحمد بن علي',   phone:'0551111111', email:'',              message:'أريد الاستفسار عن أسعار SUV لمدة أسبوع',    status:'unread', created_at:new Date().toISOString() },
      { id:'msg_2', name:'فاطمة الزهراء', phone:'0661111111', email:'f@mail.com',    message:'هل تتوفر سيارات مع سائق؟ وما هي الأسعار؟',  status:'unread', created_at:new Date(Date.now()-3600000).toISOString() },
      { id:'msg_3', name:'عمر بن عمر',    phone:'0771111111', email:'',              message:'أريد حجز Range Rover لعطلة نهاية الأسبوع', status:'read',   created_at:new Date(Date.now()-86400000).toISOString() },
    ];

    localStorage.setItem('orc_cars',     JSON.stringify(cars));
    localStorage.setItem('orc_bookings', JSON.stringify(bookings));
    localStorage.setItem('orc_messages', JSON.stringify(messages));
  }

  // ── init ──────────────────────────────────────
  window.addEventListener('DOMContentLoaded', async function () {
    if (!checkAuth()) return;
    await seedLocalStorage();
  });

  window.AdminCheck = { logout, checkAuth };
})();
