// ===== script_update.js — مزامنة السيارات =====
(function () {
  document.addEventListener('DOMContentLoaded', async function () {
    let tries = 0;
    const waitFor = setInterval(async () => {
      tries++;
      if (tries > 30) clearInterval(waitFor);
      if (typeof carManager === 'undefined' || typeof window.API === 'undefined') return;
      clearInterval(waitFor);
      carManager.loadCars = async function () {
        try {
          const apiCars = await window.API.cars.getAll();
          if (apiCars && apiCars.length > 0) {
            cars = apiCars.map(c => ({ id:c.id, name:c.name, type:c.type, price:c.price, seats:c.seats||5, fuel_type:c.fuel_type||'بنزين', transmission:c.transmission||'أوتوماتيك', image_url:c.image||c.image_url||'', description:c.description||'', features:c.features||[], status:c.status||c.availability?.status||'available', featured:c.featured||false }));
            this.renderCars(); _fillCarSelect(apiCars); return;
          }
        } catch(e) { console.warn('API unavailable:', e.message); }
        cars = [...this.sampleCars]; this.renderCars(); _fillCarSelect(this.sampleCars);
      };
      carManager.loadCars();
    }, 200);
  });

  function _fillCarSelect(list) {
    const sel = document.getElementById('c-car'); if (!sel) return;
    const first = sel.options[0]; sel.innerHTML = ''; sel.appendChild(first);
    list.forEach(c => { const o = document.createElement('option'); o.value=c.id; o.textContent=c.name+(c.price?` — ${Number(c.price).toLocaleString('ar-DZ')} دج/يوم`:''); sel.appendChild(o); });
  }

  const s = document.createElement('style');
  s.textContent = `.car-card{cursor:pointer}.car-type.economy{background:rgba(16,185,129,.1);color:#10B981}.car-type.suv{background:rgba(59,130,246,.1);color:#3B82F6}.car-type.luxury{background:rgba(212,175,55,.1);color:#D4AF37}.booking-car-info{display:flex;align-items:center;gap:14px;background:rgba(212,175,55,.05);border:1px solid rgba(212,175,55,.15);border-radius:12px;padding:12px;margin-bottom:18px}.booking-car-image{width:80px;height:55px;object-fit:cover;border-radius:8px}.specs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}.spec-item{background:rgba(255,255,255,.03);border:1px solid #2a2a2a;border-radius:8px;padding:10px;display:flex;align-items:center;gap:8px}.spec-icon{color:#D4AF37;font-size:16px;width:20px;text-align:center}.spec-label{display:block;font-size:10px;color:#555}.spec-value{font-size:13px;font-weight:600}.features-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:7px}.feature-item{display:flex;align-items:center;gap:6px;font-size:13px}.feature-item i{color:#10B981}.confirmation-message{text-align:center;padding:24px}.confirmation-icon{font-size:56px;color:#10B981;margin-bottom:12px}.confirmation-details{background:rgba(255,255,255,.03);border:1px solid #2a2a2a;border-radius:10px;padding:14px;margin:14px 0;text-align:right}.confirmation-details p{margin:6px 0;font-size:14px}`;
  document.head.appendChild(s);
})();
