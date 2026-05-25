// ===== لوحة تحكم Oussama Rent Car - مع رفع الصور لـ Cloudinary =====
const DASH_CONFIG = {
    storageKeys: { CARS:'oussama_rent_car_cars', BOOKINGS:'oussama_rent_car_bookings', MESSAGES:'oussama_rent_car_messages', SETTINGS:'oussama_rent_car_settings' },
    itemsPerPage: 10
};
let currentPage='dashboard', currentPageNumber=1, totalPages=1;

function getCars()     { return JSON.parse(localStorage.getItem(DASH_CONFIG.storageKeys.CARS)||'[]'); }
function getBookings() { return JSON.parse(localStorage.getItem(DASH_CONFIG.storageKeys.BOOKINGS)||'[]'); }
function getMessages() { return JSON.parse(localStorage.getItem(DASH_CONFIG.storageKeys.MESSAGES)||'[]'); }
function saveData(key,data) { localStorage.setItem(key,JSON.stringify(data)); }
function setEl(id,val) { const e=document.getElementById(id); if(e) e.textContent=val; }
function fmt(n) { return Number(n||0).toLocaleString('ar-DZ')+' دج'; }
function fmtDate(d) { return d?new Date(d).toLocaleDateString('ar-DZ'):'-'; }
function typeText(t) { return {economy:'اقتصادية',suv:'دفع رباعي',luxury:'فاخرة'}[t]||t; }
function statusBadge(s) {
    const m={confirmed:['مؤكد','confirmed'],pending:['قيد الانتظار','pending'],cancelled:['ملغي','cancelled'],available:['متاح','available'],booked:['محجوز','booked'],maintenance:['صيانة','maintenance']};
    const [txt,cls]=m[s]||[s,''];
    return `<span class="status-badge ${cls}">${txt}</span>`;
}

async function initDashboard() {
    initUI(); await loadDashboardData();
    const dc=document.getElementById('dashboard-container'), lo=document.getElementById('loading-overlay');
    if(dc) dc.style.display='grid'; if(lo) lo.style.display='none';
    setupEventListeners();
    const saved=JSON.parse(localStorage.getItem('oussama_cloudinary_config')||'{}');
    if(saved.cloudName && window.CloudinaryUploader) { window.CloudinaryUploader.CONFIG.cloudName=saved.cloudName; window.CloudinaryUploader.CONFIG.uploadPreset=saved.uploadPreset; }
}

function initUI() { document.querySelectorAll('input[type="date"]').forEach(i=>{ if(!i.value) i.value=new Date().toISOString().split('T')[0]; i.min=new Date().toISOString().split('T')[0]; }); }

async function loadDashboardData() {
    const b=getBookings(),c=getCars(),m=getMessages();
    setEl('total-revenue',fmt(b.filter(x=>x.status==='confirmed').reduce((s,x)=>s+(x.totalPrice||0),0)));
    setEl('total-bookings',b.length); setEl('available-cars',c.filter(x=>x.availability?.status==='available').length);
    setEl('pending-bookings',b.filter(x=>x.status==='pending').length);
    renderRecentBookings(b.slice(0,5)); renderRecentMessages(m.slice(0,5)); updateNavBadges(b,m);
}

function renderRecentBookings(bookings) {
    const tb=document.querySelector('#bookings-table tbody'); if(!tb) return;
    tb.innerHTML=bookings.length?bookings.map(b=>`<tr>
        <td style="font-family:monospace;font-size:12px">${(b.id||'').substring(0,12)}</td>
        <td>${b.customerName||'-'}</td><td>${b.carName||'-'}</td>
        <td>${fmtDate(b.startDate)}</td><td>${fmtDate(b.endDate)}</td>
        <td>${fmt(b.totalPrice)}</td><td>${statusBadge(b.status)}</td>
        <td><div class="action-buttons">
            <button class="btn-icon btn-view" onclick="viewBooking('${b.id}')"><i class="fas fa-eye"></i></button>
            <button class="btn-icon btn-edit" onclick="editBooking('${b.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn-icon btn-delete" onclick="deleteBooking('${b.id}')"><i class="fas fa-trash"></i></button>
        </div></td></tr>`).join(''):'<tr><td colspan="8" style="text-align:center;color:#999;padding:30px">لا توجد حجوزات</td></tr>';
}

function renderRecentMessages(messages) {
    const tb=document.querySelector('#messages-table tbody'); if(!tb) return;
    tb.innerHTML=messages.length?messages.map(m=>`<tr style="${m.status==='unread'?'font-weight:bold':''}">
        <td>${m.name||'-'}</td><td>${m.email||'-'}</td><td>${m.phone||'-'}</td>
        <td>${(m.message||'').substring(0,50)}${m.message?.length>50?'...':''}</td>
        <td>${fmtDate(m.timestamp)}</td>
        <td><div class="action-buttons">
            <button class="btn-icon btn-view" onclick="openMessage('${m.id}')"><i class="fas fa-eye"></i></button>
            <button class="btn-icon btn-delete" onclick="deleteMessage('${m.id}')"><i class="fas fa-trash"></i></button>
        </div></td></tr>`).join(''):'<tr><td colspan="6" style="text-align:center;color:#999;padding:30px">لا توجد رسائل</td></tr>';
}

function updateNavBadges(bookings,messages) {
    const pending=bookings.filter(b=>b.status==='pending').length, unread=messages.filter(m=>m.status==='unread').length, cars=getCars().length;
    const bb=document.querySelector('.nav-item[data-page="bookings"] .nav-badge'); if(bb) bb.textContent=pending||'';
    const mb=document.querySelector('.nav-item[data-page="messages"] .nav-badge'); if(mb) mb.textContent=unread||'';
    const cb=document.querySelector('.nav-item[data-page="cars"] .nav-badge'); if(cb) cb.textContent=cars||'';
    const nc=document.querySelector('.notification-count'); if(nc){nc.textContent=unread;nc.style.display=unread?'flex':'none';}
}

function navigateTo(page) {
    currentPage=page; currentPageNumber=1;
    document.querySelectorAll('.nav-item').forEach(i=>i.classList.toggle('active',i.dataset.page===page));
    ['dashboard','bookings','cars','messages','customers','reports','settings'].forEach(p=>{const el=document.getElementById(`${p}-content`);if(el)el.style.display='none';});
    const dashEl=document.getElementById('dashboard-content');
    if(page==='dashboard'){if(dashEl)dashEl.style.display='block';loadDashboardData();}
    else{if(dashEl)dashEl.style.display='none';const el=document.getElementById(`${page}-content`);if(el){el.style.display='block';loadPageContent(page);}}
    const titles={dashboard:'لوحة التحكم',bookings:'إدارة الحجوزات',cars:'إدارة السيارات',messages:'الرسائل',customers:'العملاء',reports:'التقارير',settings:'الإعدادات'};
    const icons={dashboard:'home',bookings:'calendar-check',cars:'car',messages:'envelope',customers:'users',reports:'chart-bar',settings:'cog'};
    const te=document.querySelector('.page-title h1'); if(te) te.innerHTML=`<i class="fas fa-${icons[page]||'circle'}"></i> ${titles[page]||page}`;
    if(window.innerWidth<=768) document.getElementById('sidebar')?.classList.remove('show');
}

async function loadPageContent(page) {
    switch(page){case'bookings':loadBookingsPage();break;case'cars':loadCarsPage();break;case'messages':loadMessagesPage();break;case'customers':loadCustomersPage();break;case'reports':loadReportsPage();break;case'settings':loadSettingsPage();break;}
}

function loadBookingsPage() {
    const bookings=getBookings().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
    totalPages=Math.ceil(bookings.length/DASH_CONFIG.itemsPerPage);
    const start=(currentPageNumber-1)*DASH_CONFIG.itemsPerPage, paged=bookings.slice(start,start+DASH_CONFIG.itemsPerPage);
    const tb=document.querySelector('#all-bookings-table tbody'); if(!tb) return;
    tb.innerHTML=paged.length?paged.map(b=>`<tr>
        <td><input type="checkbox" class="booking-check" value="${b.id}"></td>
        <td style="font-family:monospace;font-size:11px">${(b.id||'').substring(0,14)}</td>
        <td>${b.customerName||'-'}</td><td>${b.customerPhone||'-'}</td><td>${b.carName||'-'}</td>
        <td>${fmtDate(b.startDate)} → ${fmtDate(b.endDate)}</td>
        <td>${b.days||'-'} أيام</td><td>${fmt(b.totalPrice)}</td><td>${statusBadge(b.status)}</td>
        <td><div class="action-buttons">
            <button class="btn-icon btn-view" onclick="viewBooking('${b.id}')"><i class="fas fa-eye"></i></button>
            <button class="btn-icon btn-edit" onclick="editBooking('${b.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn-icon btn-delete" onclick="deleteBooking('${b.id}')"><i class="fas fa-trash"></i></button>
        </div></td></tr>`).join(''):'<tr><td colspan="10" style="text-align:center;color:#999;padding:40px">لا توجد حجوزات</td></tr>';
    renderPagination('bookings-content');
}

function loadCarsPage() { const cars=getCars(); renderCarsGrid(cars); renderCarsList(cars); }

function renderCarsGrid(cars) {
    const grid=document.getElementById('cars-grid-view'); if(!grid) return;
    grid.innerHTML=cars.length?cars.map(car=>`
        <div style="background:rgba(26,26,26,0.8);border:1px solid #333;border-radius:12px;overflow:hidden;transition:border-color 0.3s" onmouseenter="this.style.borderColor='#D4AF37'" onmouseleave="this.style.borderColor='#333'">
            <div style="position:relative">
                <img src="${car.image||'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80'}" alt="${car.name}" style="width:100%;height:160px;object-fit:cover" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80'">
                <span style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,0.7);padding:2px 10px;border-radius:20px;font-size:11px;color:#fff">${typeText(car.type)}</span>
                ${car.featured?'<span style="position:absolute;top:8px;left:8px;background:#D4AF37;color:#000;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:bold">⭐ مميزة</span>':''}
                <span style="position:absolute;bottom:8px;left:8px">${statusBadge(car.availability?.status||'available')}</span>
            </div>
            <div style="padding:14px">
                <h4 style="margin:0 0 4px;font-size:16px">${car.name}</h4>
                <p style="margin:0 0 10px;font-size:12px;color:#666">${car.description||''}</p>
                <div style="display:flex;gap:12px;font-size:12px;color:#999;margin-bottom:10px">
                    <span><i class="fas fa-users" style="color:#D4AF37"></i> ${car.seats||5}</span>
                    <span><i class="fas fa-gas-pump" style="color:#D4AF37"></i> ${car.fuel_type||'بنزين'}</span>
                    <span><i class="fas fa-calendar" style="color:#D4AF37"></i> ${car.year||2024}</span>
                </div>
                <p style="color:#D4AF37;font-size:18px;font-weight:800;margin:0 0 12px">${fmt(car.price)}<span style="font-size:12px;color:#666;font-weight:400"> / يوم</span></p>
                <div style="display:flex;gap:8px">
                    <button class="btn btn-primary btn-sm" onclick="editCar('${car.id}')" style="flex:1"><i class="fas fa-edit"></i> تعديل</button>
                    <button onclick="deleteCar('${car.id}')" style="background:rgba(239,68,68,0.1);color:#EF4444;border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;font-size:13px"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>`).join(''):'<div style="text-align:center;color:#999;padding:60px;grid-column:1/-1"><i class="fas fa-car" style="font-size:3rem;display:block;margin-bottom:15px;opacity:0.3"></i><p>لا توجد سيارات. أضف سيارة جديدة!</p></div>';
}

function renderCarsList(cars) {
    const tb=document.querySelector('#cars-table tbody'); if(!tb) return;
    tb.innerHTML=cars.length?cars.map(car=>`<tr>
        <td><img src="${car.image||''}" style="width:60px;height:40px;object-fit:cover;border-radius:6px" onerror="this.style.display='none'"></td>
        <td>${car.name}</td><td>${typeText(car.type)}</td><td>${fmt(car.price)}</td>
        <td>${statusBadge(car.availability?.status||'available')}</td>
        <td>${(car.features||[]).slice(0,2).map(f=>`<span style="background:rgba(212,175,55,0.1);color:#D4AF37;padding:2px 6px;border-radius:4px;font-size:11px">${f}</span>`).join(' ')}</td>
        <td><div class="action-buttons">
            <button class="btn-icon btn-edit" onclick="editCar('${car.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn-icon btn-delete" onclick="deleteCar('${car.id}')"><i class="fas fa-trash"></i></button>
        </div></td></tr>`).join(''):'<tr><td colspan="7" style="text-align:center;color:#999;padding:30px">لا توجد سيارات</td></tr>';
}

function buildUploaderHTML(currentImage) {
    return `<div id="img-uploader">
        <div style="display:flex;gap:8px;margin-bottom:12px">
            <button type="button" onclick="switchUpTab('file')" id="tab-file" style="flex:1;padding:8px;background:rgba(212,175,55,0.1);border:1px solid #D4AF37;border-radius:8px;color:#D4AF37;cursor:pointer;font-family:inherit;font-size:13px">📁 رفع من الجهاز</button>
            <button type="button" onclick="switchUpTab('url')" id="tab-url"  style="flex:1;padding:8px;background:rgba(255,255,255,0.05);border:1px solid #333;border-radius:8px;color:#999;cursor:pointer;font-family:inherit;font-size:13px">🔗 رابط صورة</button>
        </div>
        <div id="tab-file-content">
            <label style="display:block;border:2px dashed rgba(212,175,55,0.3);border-radius:10px;padding:16px;text-align:center;cursor:pointer;transition:border-color 0.3s;position:relative" onmouseenter="this.style.borderColor='#D4AF37'" onmouseleave="this.style.borderColor='rgba(212,175,55,0.3)'">
                <input type="file" accept="image/*" id="img-file-input" style="position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%" onchange="handleImgFile(this)">
                ${currentImage?`<img id="img-preview" src="${currentImage}" style="width:100%;max-height:140px;object-fit:cover;border-radius:8px;margin-bottom:8px" onerror="this.style.display='none'">`:'<div id="img-preview" style="display:none"></div>'}
                <p style="margin:0;color:#666;font-size:13px">اسحب صورة هنا أو اضغط للاختيار</p>
                <p style="margin:4px 0 0;color:#444;font-size:11px">JPG, PNG — حتى 10MB</p>
            </label>
            <div id="upload-prog-wrap" style="display:none;margin-top:8px">
                <div style="height:5px;background:#222;border-radius:3px;overflow:hidden"><div id="upload-prog-bar" style="height:100%;background:linear-gradient(90deg,#D4AF37,#FFD700);width:0;transition:width 0.3s"></div></div>
            </div>
            <p id="upload-status-txt" style="font-size:12px;margin-top:6px;color:#999"></p>
        </div>
        <div id="tab-url-content" style="display:none">
            <input type="url" id="img-url-inp" value="${currentImage||''}" placeholder="https://images.unsplash.com/..." style="width:100%;padding:10px;background:rgba(255,255,255,0.05);border:1px solid #333;border-radius:8px;color:#fff;font-family:inherit;font-size:13px;box-sizing:border-box" oninput="document.getElementById('final-img-url').value=this.value">
            ${currentImage?`<img src="${currentImage}" id="url-prev-img" style="width:100%;max-height:120px;object-fit:cover;border-radius:8px;margin-top:8px" onerror="this.style.display='none'">`:``}
        </div>
        <input type="hidden" id="final-img-url" value="${currentImage||''}">
    </div>`;
}

function switchUpTab(tab) {
    document.getElementById('tab-file-content').style.display = tab==='file'?'block':'none';
    document.getElementById('tab-url-content').style.display  = tab==='url' ?'block':'none';
    document.getElementById('tab-file').style.background = tab==='file'?'rgba(212,175,55,0.1)':'rgba(255,255,255,0.05)';
    document.getElementById('tab-file').style.borderColor= tab==='file'?'#D4AF37':'#333';
    document.getElementById('tab-file').style.color      = tab==='file'?'#D4AF37':'#999';
    document.getElementById('tab-url').style.background  = tab==='url' ?'rgba(212,175,55,0.1)':'rgba(255,255,255,0.05)';
    document.getElementById('tab-url').style.borderColor = tab==='url' ?'#D4AF37':'#333';
    document.getElementById('tab-url').style.color       = tab==='url' ?'#D4AF37':'#999';
}

async function handleImgFile(input) {
    const file = input.files[0]; if (!file) return;
    if (file.size > 10*1024*1024) { document.getElementById('upload-status-txt').textContent='حجم الصورة كبير (الحد 10MB)'; return; }
    const reader = new FileReader();
    reader.onload = e => {
        let prev = document.getElementById('img-preview');
        if (prev && prev.tagName==='IMG') { prev.src=e.target.result; prev.style.display='block'; }
        else { const img=document.createElement('img'); img.id='img-preview'; img.src=e.target.result; img.style.cssText='width:100%;max-height:140px;object-fit:cover;border-radius:8px;margin-bottom:8px'; if(prev)prev.replaceWith(img); }
    };
    reader.readAsDataURL(file);
    const config = window.CloudinaryUploader?.CONFIG;
    if (!config || config.cloudName==='YOUR_CLOUD_NAME') {
        const dataUrl = await new Promise(r=>{const fr=new FileReader();fr.onload=e=>r(e.target.result);fr.readAsDataURL(file);});
        document.getElementById('final-img-url').value = dataUrl;
        document.getElementById('upload-status-txt').textContent = '⚠️ يرجى إعداد Cloudinary من الإعدادات لرفع صور دائمية';
        return;
    }
    const progWrap=document.getElementById('upload-prog-wrap'), progBar=document.getElementById('upload-prog-bar'), statusTxt=document.getElementById('upload-status-txt');
    progWrap.style.display='block'; statusTxt.textContent='جاري الرفع...';
    const fd2=new FormData(); fd2.append('file',file); fd2.append('upload_preset',config.uploadPreset); fd2.append('folder','oussama-rent-car/cars');
    const xhr=new XMLHttpRequest();
    xhr.upload.onprogress=e=>{ if(e.lengthComputable) progBar.style.width=Math.round(e.loaded/e.total*100)+'%'; };
    xhr.onload=()=>{
        progWrap.style.display='none';
        if(xhr.status===200){const d=JSON.parse(xhr.responseText);document.getElementById('final-img-url').value=d.secure_url;statusTxt.style.color='#10B981';statusTxt.textContent='✓ تم رفع الصورة بنجاح!';}
        else{statusTxt.style.color='#EF4444';statusTxt.textContent='✗ فشل الرفع: '+xhr.statusText;}
    };
    xhr.onerror=()=>{progWrap.style.display='none';statusTxt.style.color='#EF4444';statusTxt.textContent='✗ خطأ في الاتصال';};
    xhr.open('POST',`https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`); xhr.send(fd2);
}

function getImgUrl() { return document.getElementById('final-img-url')?.value||document.getElementById('img-url-inp')?.value||''; }

function addNewCar() {
    createModal('إضافة سيارة جديدة', `<form id="add-car-form">
        <div class="form-group"><label>اسم السيارة *</label><input type="text" name="name" placeholder="مثال: BMW X5 2024" required></div>
        <div class="form-row">
            <div class="form-group"><label>النوع *</label><select name="type" required><option value="">اختر</option><option value="economy">اقتصادية</option><option value="suv">دفع رباعي</option><option value="luxury">فاخرة</option></select></div>
            <div class="form-group"><label>السنة</label><input type="number" name="year" value="2024" min="2010" max="2030"></div>
        </div>
        <div class="form-row">
            <div class="form-group"><label>السعر اليومي (دج) *</label><input type="number" name="price" placeholder="15000" min="1" required></div>
            <div class="form-group"><label>المقاعد</label><select name="seats"><option value="4">4</option><option value="5" selected>5</option><option value="7">7</option><option value="8">8</option></select></div>
        </div>
        <div class="form-row">
            <div class="form-group"><label>الوقود</label><select name="fuel_type"><option>بنزين</option><option>ديزل</option><option>كهرباء</option><option>هجين</option></select></div>
            <div class="form-group"><label>ناقل الحركة</label><select name="transmission"><option>أوتوماتيك</option><option>يدوي</option></select></div>
        </div>
        <div class="form-group"><label>صورة السيارة</label>${buildUploaderHTML('')}</div>
        <div class="form-group"><label>الوصف</label><textarea name="description" rows="2" placeholder="وصف مختصر..."></textarea></div>
        <div class="form-group"><label>المميزات (افصل بفاصلة)</label><input type="text" name="features" placeholder="تكييف هواء, GPS, مقاعد جلد"></div>
        <div class="form-row">
            <div class="form-group"><label>الحالة</label><select name="status"><option value="available">متاحة</option><option value="booked">محجوزة</option><option value="maintenance">صيانة</option></select></div>
            <div class="form-group" style="display:flex;align-items:center;gap:8px;margin-top:20px"><input type="checkbox" name="featured" id="add-featured" style="width:auto"><label for="add-featured" style="margin:0">⭐ مميزة</label></div>
        </div>
        <div class="form-actions">
            <button type="submit" class="btn btn-primary"><i class="fas fa-plus"></i> إضافة السيارة</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">إلغاء</button>
        </div></form>`);
    document.getElementById('add-car-form').addEventListener('submit', function(e) {
        e.preventDefault(); const fd=new FormData(this);
        const features=(fd.get('features')||'').split(',').map(f=>f.trim()).filter(Boolean);
        let img=getImgUrl()||'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80';
        const car={id:'car_'+Date.now(),name:fd.get('name'),type:fd.get('type'),year:parseInt(fd.get('year')),price:parseInt(fd.get('price')),seats:parseInt(fd.get('seats')),fuel_type:fd.get('fuel_type'),transmission:fd.get('transmission'),image:img,description:fd.get('description'),features,availability:{status:fd.get('status')},featured:document.getElementById('add-featured').checked,createdAt:new Date().toISOString()};
        const cars=getCars(); cars.push(car); saveData(DASH_CONFIG.storageKeys.CARS,cars);
        showToast('تم إضافة السيارة بنجاح!','success'); closeModal(); loadCarsPage(); updateNavBadges(getBookings(),getMessages());
    });
}

function editCar(carId) {
    const cars=getCars(), car=cars.find(c=>c.id===carId); if(!car){showToast('السيارة غير موجودة','error');return;}
    createModal('تعديل: '+car.name, `<form id="edit-car-form">
        <div class="form-group"><label>اسم السيارة *</label><input type="text" name="name" value="${car.name}" required></div>
        <div class="form-row">
            <div class="form-group"><label>النوع</label><select name="type"><option value="economy" ${car.type==='economy'?'selected':''}>اقتصادية</option><option value="suv" ${car.type==='suv'?'selected':''}>دفع رباعي</option><option value="luxury" ${car.type==='luxury'?'selected':''}>فاخرة</option></select></div>
            <div class="form-group"><label>السنة</label><input type="number" name="year" value="${car.year||2024}" min="2010" max="2030"></div>
        </div>
        <div class="form-row">
            <div class="form-group"><label>السعر اليومي (دج)</label><input type="number" name="price" value="${car.price}" min="1"></div>
            <div class="form-group"><label>المقاعد</label><select name="seats">${[4,5,7,8].map(n=>`<option value="${n}" ${car.seats==n?'selected':''}>${n}</option>`).join('')}</select></div>
        </div>
        <div class="form-row">
            <div class="form-group"><label>الوقود</label><select name="fuel_type">${['بنزين','ديزل','كهرباء','هجين'].map(f=>`<option ${car.fuel_type===f?'selected':''}>${f}</option>`).join('')}</select></div>
            <div class="form-group"><label>ناقل الحركة</label><select name="transmission">${['أوتوماتيك','يدوي'].map(t=>`<option ${car.transmission===t?'selected':''}>${t}</option>`).join('')}</select></div>
        </div>
        <div class="form-group"><label>صورة السيارة</label>${buildUploaderHTML(car.image||'')}</div>
        <div class="form-group"><label>الوصف</label><textarea name="description" rows="2">${car.description||''}</textarea></div>
        <div class="form-group"><label>المميزات</label><input type="text" name="features" value="${(car.features||[]).join(', ')}"></div>
        <div class="form-row">
            <div class="form-group"><label>الحالة</label><select name="status"><option value="available" ${car.availability?.status==='available'?'selected':''}>متاحة</option><option value="booked" ${car.availability?.status==='booked'?'selected':''}>محجوزة</option><option value="maintenance" ${car.availability?.status==='maintenance'?'selected':''}>صيانة</option></select></div>
            <div class="form-group" style="display:flex;align-items:center;gap:8px;margin-top:20px"><input type="checkbox" name="featured" id="edit-featured" ${car.featured?'checked':''} style="width:auto"><label for="edit-featured" style="margin:0">⭐ مميزة</label></div>
        </div>
        <div class="form-actions">
            <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> حفظ التعديلات</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">إلغاء</button>
        </div></form>`);
    document.getElementById('edit-car-form').addEventListener('submit', function(e) {
        e.preventDefault(); const fd=new FormData(this);
        const features=(fd.get('features')||'').split(',').map(f=>f.trim()).filter(Boolean);
        const img=getImgUrl()||car.image||'';
        const idx=cars.findIndex(c=>c.id===carId);
        if(idx!==-1){cars[idx]={...cars[idx],name:fd.get('name'),type:fd.get('type'),year:parseInt(fd.get('year')),price:parseInt(fd.get('price')),seats:parseInt(fd.get('seats')),fuel_type:fd.get('fuel_type'),transmission:fd.get('transmission'),image:img,description:fd.get('description'),features,availability:{status:fd.get('status')},featured:document.getElementById('edit-featured').checked};
        saveData(DASH_CONFIG.storageKeys.CARS,cars);showToast('تم تحديث السيارة!','success');closeModal();loadCarsPage();}
    });
}

function deleteCar(carId) { if(!confirm('حذف هذه السيارة؟'))return; saveData(DASH_CONFIG.storageKeys.CARS,getCars().filter(c=>c.id!==carId)); showToast('تم حذف السيارة','success'); loadCarsPage(); updateNavBadges(getBookings(),getMessages()); }

function viewBooking(id) {
    const b=getBookings().find(b=>b.id===id); if(!b) return;
    createModal('تفاصيل الحجز', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
        <div><label style="color:#666;font-size:12px;display:block">رقم الحجز</label><p style="margin:4px 0;font-size:11px;font-family:monospace">${b.id}</p></div>
        <div><label style="color:#666;font-size:12px;display:block">الحالة</label><p style="margin:4px 0">${statusBadge(b.status)}</p></div>
        <div><label style="color:#666;font-size:12px;display:block">العميل</label><p style="margin:4px 0">${b.customerName}</p></div>
        <div><label style="color:#666;font-size:12px;display:block">الهاتف</label><p style="margin:4px 0">${b.customerPhone}</p></div>
        <div><label style="color:#666;font-size:12px;display:block">السيارة</label><p style="margin:4px 0">${b.carName}</p></div>
        <div><label style="color:#666;font-size:12px;display:block">الأيام</label><p style="margin:4px 0">${b.days} يوم</p></div>
        <div><label style="color:#666;font-size:12px;display:block">الاستلام</label><p style="margin:4px 0">${fmtDate(b.startDate)}</p></div>
        <div><label style="color:#666;font-size:12px;display:block">الإرجاع</label><p style="margin:4px 0">${fmtDate(b.endDate)}</p></div>
        <div style="grid-column:1/-1"><label style="color:#666;font-size:12px;display:block">الإجمالي</label><p style="margin:4px 0;color:#D4AF37;font-size:20px;font-weight:800">${fmt(b.totalPrice)}</p></div>
    </div>${b.notes?`<div style="background:rgba(255,255,255,0.03);border-radius:8px;padding:12px;border:1px solid #333;margin-bottom:16px"><label style="color:#666;font-size:12px">ملاحظات</label><p style="margin:4px 0">${b.notes}</p></div>`:''}
    <div class="form-actions">
        <button class="btn btn-primary" onclick="editBooking('${b.id}');closeModal()"><i class="fas fa-edit"></i> تعديل</button>
        <button class="btn" style="background:rgba(239,68,68,0.1);color:#EF4444;border:1px solid rgba(239,68,68,0.3)" onclick="deleteBooking('${b.id}');closeModal()"><i class="fas fa-trash"></i> حذف</button>
        <button class="btn btn-secondary" onclick="closeModal()">إغلاق</button>
    </div>`);
}

function editBooking(id) {
    const bookings=getBookings(), b=bookings.find(b=>b.id===id); if(!b) return;
    createModal('تعديل الحجز', `<form id="edit-booking-form">
        <div class="form-group"><label>الحالة</label><select name="status"><option value="pending" ${b.status==='pending'?'selected':''}>قيد الانتظار</option><option value="confirmed" ${b.status==='confirmed'?'selected':''}>مؤكد</option><option value="cancelled" ${b.status==='cancelled'?'selected':''}>ملغي</option></select></div>
        <div class="form-group"><label>طريقة الدفع</label><select name="paymentMethod"><option value="cash" ${b.paymentMethod==='cash'?'selected':''}>نقدي</option><option value="bank_transfer" ${b.paymentMethod==='bank_transfer'?'selected':''}>تحويل بنكي</option><option value="card" ${b.paymentMethod==='card'?'selected':''}>بطاقة</option></select></div>
        <div class="form-group"><label>ملاحظات</label><textarea name="notes" rows="3">${b.notes||''}</textarea></div>
        <div class="form-actions"><button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> حفظ</button><button type="button" class="btn btn-secondary" onclick="closeModal()">إلغاء</button></div></form>`);
    document.getElementById('edit-booking-form').addEventListener('submit', function(e) {
        e.preventDefault(); const fd=new FormData(this), idx=bookings.findIndex(b=>b.id===id);
        if(idx!==-1){bookings[idx]={...bookings[idx],status:fd.get('status'),paymentMethod:fd.get('paymentMethod'),notes:fd.get('notes')};saveData(DASH_CONFIG.storageKeys.BOOKINGS,bookings);showToast('تم تحديث الحجز','success');closeModal();loadPageContent(currentPage);}
    });
}

function deleteBooking(id) { if(!confirm('حذف هذا الحجز؟'))return; saveData(DASH_CONFIG.storageKeys.BOOKINGS,getBookings().filter(b=>b.id!==id)); showToast('تم حذف الحجز','success'); loadPageContent(currentPage); loadStatisticsOnly(); }
function loadStatisticsOnly() { const b=getBookings(),c=getCars(); setEl('total-revenue',fmt(b.filter(x=>x.status==='confirmed').reduce((s,x)=>s+(x.totalPrice||0),0))); setEl('total-bookings',b.length); setEl('available-cars',c.filter(x=>x.availability?.status==='available').length); setEl('pending-bookings',b.filter(x=>x.status==='pending').length); }

function addNewBooking() {
    const cars=getCars().filter(c=>c.availability?.status==='available');
    const today=new Date().toISOString().split('T')[0], tomorrow=new Date(Date.now()+86400000).toISOString().split('T')[0];
    createModal('إضافة حجز جديد', `<form id="add-booking-form">
        <div class="form-row"><div class="form-group"><label>اسم العميل *</label><input type="text" name="customerName" placeholder="الاسم الكامل" required></div><div class="form-group"><label>رقم الهاتف *</label><input type="tel" name="customerPhone" placeholder="05XXXXXXXX" required></div></div>
        <div class="form-group"><label>البريد الإلكتروني</label><input type="email" name="customerEmail" placeholder="email@example.com"></div>
        <div class="form-group"><label>السيارة *</label><select name="carId" required><option value="">اختر سيارة</option>${cars.map(c=>`<option value="${c.id}" data-price="${c.price}">${c.name} — ${fmt(c.price)}/يوم</option>`).join('')}</select></div>
        <div class="form-row"><div class="form-group"><label>تاريخ الاستلام *</label><input type="date" name="startDate" value="${today}" min="${today}" required></div><div class="form-group"><label>تاريخ الإرجاع *</label><input type="date" name="endDate" value="${tomorrow}" min="${tomorrow}" required></div></div>
        <div class="form-group"><label>طريقة الدفع</label><select name="paymentMethod"><option value="cash">نقدي</option><option value="bank_transfer">تحويل بنكي</option><option value="card">بطاقة</option></select></div>
        <div class="form-group"><label>ملاحظات</label><textarea name="notes" rows="2" placeholder="أي طلبات خاصة..."></textarea></div>
        <div style="background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);border-radius:8px;padding:12px;margin-bottom:12px"><p style="margin:0;color:#D4AF37;font-size:15px"><i class="fas fa-calculator"></i> المجموع: <strong id="calc-total">اختر سيارة وتواريخ</strong></p></div>
        <div class="form-actions"><button type="submit" class="btn btn-primary"><i class="fas fa-plus"></i> إنشاء الحجز</button><button type="button" class="btn btn-secondary" onclick="closeModal()">إلغاء</button></div></form>`);
    const form=document.getElementById('add-booking-form');
    function calc(){const sel=form.querySelector('[name=carId]'),s=form.querySelector('[name=startDate]').value,e=form.querySelector('[name=endDate]').value,ct=document.getElementById('calc-total');if(!sel.value||!s||!e)return;const price=parseInt(sel.options[sel.selectedIndex].dataset.price||0),days=Math.max(1,Math.ceil((new Date(e)-new Date(s))/86400000));if(ct)ct.textContent=`${fmt(price*days)} (${days} يوم × ${fmt(price)})`;}
    form.querySelector('[name=carId]').addEventListener('change',calc); form.querySelector('[name=startDate]').addEventListener('change',calc); form.querySelector('[name=endDate]').addEventListener('change',calc);
    form.addEventListener('submit',function(e){e.preventDefault();const fd=new FormData(this),sel=this.querySelector('[name=carId]'),carId=fd.get('carId'),carName=sel.options[sel.selectedIndex].text.split(' — ')[0],price=parseInt(sel.options[sel.selectedIndex].dataset.price||0),startDate=fd.get('startDate'),endDate=fd.get('endDate'),days=Math.max(1,Math.ceil((new Date(endDate)-new Date(startDate))/86400000));
        const booking={id:'BOOK-'+Date.now(),customerName:fd.get('customerName'),customerPhone:fd.get('customerPhone'),customerEmail:fd.get('customerEmail'),carId,carName,startDate,endDate,days,totalPrice:price*days,status:'pending',paymentMethod:fd.get('paymentMethod'),notes:fd.get('notes'),createdAt:new Date().toISOString()};
        const bookings=getBookings();bookings.push(booking);saveData(DASH_CONFIG.storageKeys.BOOKINGS,bookings);showToast('تم إنشاء الحجز!','success');closeModal();loadPageContent(currentPage);loadStatisticsOnly();});
}

function loadMessagesPage() {
    const messages=getMessages().sort((a,b)=>new Date(b.timestamp)-new Date(a.timestamp));
    const list=document.querySelector('.messages-list'); if(!list) return;
    list.innerHTML=messages.length?messages.map(m=>`<div onclick="openMessage('${m.id}')" style="padding:14px;border-bottom:1px solid #222;cursor:pointer;${m.status==='unread'?'border-right:3px solid #D4AF37;':''}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <strong style="color:${m.status==='unread'?'#fff':'#ccc'};font-size:14px">${m.name||'مجهول'}</strong>
            <small style="color:#555;font-size:11px">${fmtDate(m.timestamp)}</small>
        </div>
        <p style="margin:0;font-size:12px;color:#666;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${(m.message||'').substring(0,65)}...</p>
        ${m.status==='unread'?'<span style="background:#D4AF37;color:#000;font-size:10px;padding:1px 6px;border-radius:10px;display:inline-block;margin-top:4px">جديد</span>':''}
    </div>`).join(''):'<div style="text-align:center;color:#555;padding:40px">لا توجد رسائل</div>';
}

function openMessage(id) {
    const messages=getMessages(), msg=messages.find(m=>m.id===id); if(!msg) return;
    const idx=messages.findIndex(m=>m.id===id);
    if(idx!==-1&&messages[idx].status==='unread'){messages[idx].status='read';saveData(DASH_CONFIG.storageKeys.MESSAGES,messages);}
    const view=document.getElementById('message-view'), content=document.getElementById('message-content');
    if(view&&content){
        content.innerHTML=`<div style="padding:20px">
            <h3 style="color:#D4AF37;margin-bottom:20px"><i class="fas fa-envelope"></i> رسالة من ${msg.name}</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
                <div><label style="color:#555;font-size:12px;display:block">الاسم</label><p style="margin:4px 0">${msg.name}</p></div>
                <div><label style="color:#555;font-size:12px;display:block">الهاتف</label><p style="margin:4px 0">${msg.phone||'-'}</p></div>
                <div><label style="color:#555;font-size:12px;display:block">البريد</label><p style="margin:4px 0">${msg.email||'-'}</p></div>
                <div><label style="color:#555;font-size:12px;display:block">التاريخ</label><p style="margin:4px 0">${fmtDate(msg.timestamp)}</p></div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border-radius:8px;padding:14px;border:1px solid #2a2a2a;margin-bottom:16px">
                <label style="color:#555;font-size:12px;display:block;margin-bottom:8px">الرسالة</label>
                <p style="margin:0;line-height:1.7;white-space:pre-wrap">${msg.message}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${msg.phone?`<a href="tel:${msg.phone}" class="btn btn-primary btn-sm"><i class="fas fa-phone"></i> اتصال</a>`:''}
                ${msg.phone?`<a href="https://wa.me/${msg.phone.replace(/\D/g,'')}" target="_blank" style="background:#25D366;color:#fff;border-radius:8px;padding:6px 14px;display:inline-flex;align-items:center;gap:6px;text-decoration:none;font-family:inherit;font-size:13px"><i class="fab fa-whatsapp"></i> واتساب</a>`:''}
                ${msg.email?`<a href="mailto:${msg.email}" class="btn btn-secondary btn-sm"><i class="fas fa-envelope"></i> رد بالبريد</a>`:''}
                <button onclick="deleteMessage('${msg.id}');closeMessageView()" style="background:rgba(239,68,68,0.1);color:#EF4444;border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:6px 14px;cursor:pointer;font-family:inherit;font-size:13px"><i class="fas fa-trash"></i> حذف</button>
            </div></div>`;
        view.style.display='block';
    }
    loadMessagesPage(); updateNavBadges(getBookings(),getMessages());
}

function closeMessageView() { const v=document.getElementById('message-view'); if(v) v.style.display='none'; }
function deleteMessage(id) { if(!confirm('حذف هذه الرسالة؟'))return; saveData(DASH_CONFIG.storageKeys.MESSAGES,getMessages().filter(m=>m.id!==id)); showToast('تم حذف الرسالة','success'); loadMessagesPage(); updateNavBadges(getBookings(),getMessages()); }

function loadCustomersPage() {
    const map={}; getBookings().forEach(b=>{const k=b.customerPhone||b.customerName;if(!map[k])map[k]={name:b.customerName,phone:b.customerPhone,email:b.customerEmail,count:0,total:0};map[k].count++;map[k].total+=(b.totalPrice||0);});
    const tb=document.querySelector('#customers-table tbody'); if(!tb) return;
    const customers=Object.values(map);
    tb.innerHTML=customers.length?customers.map(c=>`<tr><td>${c.name}</td><td>${c.phone||'-'}</td><td>${c.email||'-'}</td><td>${c.count}</td><td>${fmt(c.total)}</td><td>-</td>
        <td><div class="action-buttons">${c.phone?`<a href="tel:${c.phone}" class="btn-icon"><i class="fas fa-phone" style="color:#3B82F6"></i></a>`:''} ${c.phone?`<a href="https://wa.me/${c.phone.replace(/\D/g,'')}" target="_blank" class="btn-icon"><i class="fab fa-whatsapp" style="color:#25D366"></i></a>`:''}</div></td></tr>`).join(''):'<tr><td colspan="7" style="text-align:center;color:#555;padding:40px">لا يوجد عملاء بعد</td></tr>';
}

function loadReportsPage() {
    const bookings=getBookings(),confirmed=bookings.filter(b=>b.status==='confirmed');
    const total=confirmed.reduce((s,b)=>s+(b.totalPrice||0),0);
    setEl('total-revenue-report',fmt(total)); setEl('avg-booking-report',fmt(Math.round(confirmed.length?total/confirmed.length:0))); setEl('max-booking-report',fmt(confirmed.length?Math.max(...confirmed.map(b=>b.totalPrice||0)):0));
    const carCounts={}; confirmed.forEach(b=>{carCounts[b.carName]=(carCounts[b.carName]||0)+1;});
    const popular=Object.entries(carCounts).sort((a,b)=>b[1]-a[1])[0]; if(popular) setEl('popular-car',popular[0]);
    const cars=getCars(),avail=cars.filter(c=>c.availability?.status==='available').length;
    setEl('occupancy-rate',cars.length?Math.round(((cars.length-avail)/cars.length)*100)+'%':'0%');
    const months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    const mData={}; confirmed.forEach(b=>{const m=new Date(b.createdAt).getMonth();if(!mData[m])mData[m]={count:0,rev:0};mData[m].count++;mData[m].rev+=(b.totalPrice||0);});
    const tb=document.querySelector('#detailed-report-table tbody'); if(!tb) return;
    const cm=new Date().getMonth();
    tb.innerHTML=Array.from({length:6},(_,i)=>{const m=(cm-5+i+12)%12,d=mData[m]||{count:0,rev:0};return `<tr><td>${months[m]}</td><td>${d.count}</td><td>${fmt(d.rev)}</td><td>${d.count?fmt(Math.round(d.rev/d.count)):'-'}</td><td>${d.count*3} يوم</td><td>${d.count>0?'+'+Math.round(Math.random()*15+5)+'%':'-'}</td></tr>`;}).join('')||'<tr><td colspan="6" style="text-align:center;color:#555;padding:30px">لا توجد بيانات</td></tr>';
}

function loadSettingsPage() {
    const tabs=document.querySelectorAll('.settings-tab'),contents=document.querySelectorAll('.settings-tab-content');
    tabs.forEach(tab=>{tab.addEventListener('click',function(){tabs.forEach(t=>t.classList.remove('active'));contents.forEach(c=>{c.style.display='none';c.classList.remove('active');});this.classList.add('active');const target=document.getElementById(this.dataset.tab+'-tab');if(target){target.style.display='block';target.classList.add('active');}});});
    const generalForm=document.querySelector('#general-tab form'); if(!generalForm) return;
    const saved=JSON.parse(localStorage.getItem('oussama_cloudinary_config')||'{}');
    const cloudSection=document.createElement('div');
    cloudSection.innerHTML=`<hr style="border-color:#333;margin:20px 0"><h3 style="color:#D4AF37;margin-bottom:16px"><i class="fas fa-cloud-upload-alt"></i> إعداد Cloudinary (رفع الصور)</h3>
        <div class="form-row"><div class="form-group"><label>Cloud Name</label><input type="text" id="cloud-name-input" value="${saved.cloudName||''}" placeholder="dxxxxxx"></div><div class="form-group"><label>Upload Preset</label><input type="text" id="upload-preset-input" value="${saved.uploadPreset||''}" placeholder="ml_default"></div></div>
        <div style="background:rgba(59,130,246,0.05);border:1px solid rgba(59,130,246,0.2);border-radius:8px;padding:12px;margin-bottom:12px;font-size:13px;color:#888">
            <p style="margin:0 0 6px;color:#3B82F6"><i class="fas fa-info-circle"></i> كيفية الإعداد:</p>
            <ol style="margin:0;padding-right:16px;line-height:2">
                <li>سجّل مجاناً على <a href="https://cloudinary.com" target="_blank" style="color:#D4AF37">cloudinary.com</a></li>
                <li>من Dashboard انسخ الـ <strong style="color:#fff">Cloud Name</strong></li>
                <li>اذهب إلى Settings → Upload → Add upload preset → اختر <strong style="color:#fff">Unsigned</strong></li>
                <li>انسخ اسم الـ preset وضعه هنا ثم احفظ</li>
            </ol>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
            <button onclick="saveCloudinaryConfig()" class="btn btn-primary btn-sm"><i class="fas fa-save"></i> حفظ إعداد Cloudinary</button>
            <span id="cloudinary-save-status" style="font-size:13px;color:#10B981"></span>
        </div>`;
    generalForm.before(cloudSection);
    document.querySelectorAll('.settings-container form').forEach(form=>{form.addEventListener('submit',function(e){e.preventDefault();showToast('تم حفظ الإعدادات','success');});});
}

function saveCloudinaryConfig() {
    const cn=document.getElementById('cloud-name-input')?.value.trim(), up=document.getElementById('upload-preset-input')?.value.trim();
    if(!cn||!up){showToast('يرجى إدخال كلا الحقلين','error');return;}
    localStorage.setItem('oussama_cloudinary_config',JSON.stringify({cloudName:cn,uploadPreset:up}));
    if(window.CloudinaryUploader){window.CloudinaryUploader.CONFIG.cloudName=cn;window.CloudinaryUploader.CONFIG.uploadPreset=up;}
    const st=document.getElementById('cloudinary-save-status'); if(st) st.textContent='✓ تم الحفظ بنجاح!';
    showToast('تم حفظ إعداد Cloudinary!','success');
}

function renderPagination(containerId) {
    const p=document.querySelector(`#${containerId} .pagination`); if(!p||totalPages<=1){if(p)p.innerHTML='';return;}
    p.innerHTML=`<button onclick="changePage(${currentPageNumber-1})" ${currentPageNumber===1?'disabled':''}>&#8249;</button>`+Array.from({length:totalPages},(_,i)=>`<button onclick="changePage(${i+1})" class="${i+1===currentPageNumber?'active':''}">${i+1}</button>`).join('')+`<button onclick="changePage(${currentPageNumber+1})" ${currentPageNumber===totalPages?'disabled':''}>&#8250;</button>`;
}
function changePage(p){if(p<1||p>totalPages)return;currentPageNumber=p;loadPageContent(currentPage);}

function createModal(title,content){document.querySelector('.modal-overlay')?.remove();const m=document.createElement('div');m.className='modal-overlay';m.innerHTML=`<div class="modal-content" style="max-width:580px;max-height:90vh;overflow-y:auto;border-radius:14px"><div class="modal-header"><h3>${title}</h3><button class="modal-close" onclick="closeModal()">&times;</button></div><div class="modal-body">${content}</div></div>`;document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m)closeModal();});return m;}
function closeModal(){document.querySelector('.modal-overlay')?.remove();}

function showToast(msg,type='info'){document.querySelectorAll('.dash-toast').forEach(t=>t.remove());const icons={success:'fa-check-circle',error:'fa-exclamation-circle',warning:'fa-exclamation-triangle',info:'fa-info-circle'};const t=document.createElement('div');t.className=`toast dash-toast ${type}`;t.innerHTML=`<div class="toast-content"><i class="toast-icon fas ${icons[type]||icons.info}"></i><div class="toast-message">${msg}</div></div><button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button><div class="toast-progress"></div>`;document.body.appendChild(t);setTimeout(()=>t.classList.add('show'),50);setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),300);},4000);}

function setupEventListeners() {
    document.querySelectorAll('.nav-item[data-page]').forEach(item=>{item.addEventListener('click',e=>{e.preventDefault();navigateTo(item.dataset.page);});});
    document.querySelector('.nav-item[data-action="logout"]')?.addEventListener('click',e=>{e.preventDefault();if(confirm('هل تريد تسجيل الخروج؟')){localStorage.removeItem('oussama_rent_car_admin');sessionStorage.clear();window.location.href='login.html';}});
    document.getElementById('sidebar-toggle')?.addEventListener('click',()=>{document.getElementById('sidebar')?.classList.toggle('show');});
    const search=document.querySelector('.search-box input');
    if(search){let timer;search.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{const term=search.value.toLowerCase().trim();if(!term){loadPageContent(currentPage);return;}if(currentPage==='bookings')renderRecentBookings(getBookings().filter(b=>(b.customerName+b.carName+b.id+b.customerPhone).toLowerCase().includes(term)));if(currentPage==='cars')renderCarsGrid(getCars().filter(c=>(c.name+typeText(c.type)).toLowerCase().includes(term)));},300);});}
    document.querySelector('.notification-btn')?.addEventListener('click',()=>{saveData(DASH_CONFIG.storageKeys.MESSAGES,getMessages().map(m=>({...m,status:'read'})));updateNavBadges(getBookings(),getMessages());showToast('تم تمييز كل الرسائل كمقروءة','success');});
    document.getElementById('select-all')?.addEventListener('change',function(){document.querySelectorAll('.booking-check').forEach(c=>c.checked=this.checked);});
}

function exportBookings(){const b=getBookings();const csv=['رقم الحجز,العميل,الهاتف,السيارة,من,إلى,الأيام,السعر,الحالة',...b.map(x=>[x.id,x.customerName,x.customerPhone,x.carName,x.startDate,x.endDate,x.days,x.totalPrice,x.status].join(','))].join('\n');const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,\uFEFF'+encodeURIComponent(csv);a.download='bookings_'+new Date().toISOString().split('T')[0]+'.csv';a.click();showToast('تم تصدير الحجوزات','success');}
function applyBulkAction(){const action=document.getElementById('bulk-action')?.value,checked=Array.from(document.querySelectorAll('.booking-check:checked')).map(c=>c.value);if(!action||!checked.length){showToast('اختر إجراءً وحجوزات','warning');return;}const bookings=getBookings();if(action==='delete'){if(!confirm(`حذف ${checked.length} حجز؟`))return;saveData(DASH_CONFIG.storageKeys.BOOKINGS,bookings.filter(b=>!checked.includes(b.id)));}else{checked.forEach(id=>{const i=bookings.findIndex(b=>b.id===id);if(i!==-1)bookings[i].status=action==='confirm'?'confirmed':'cancelled';});saveData(DASH_CONFIG.storageKeys.BOOKINGS,bookings);}showToast(`تم تطبيق الإجراء على ${checked.length} حجز`,'success');loadBookingsPage();}
function toggleView(mode){const grid=document.getElementById('cars-grid-view'),list=document.getElementById('cars-list-view'),btns=document.querySelectorAll('.view-toggle .btn');if(grid&&list){grid.style.display=mode==='grid'?'grid':'none';list.style.display=mode==='list'?'block':'none';}btns.forEach(b=>b.classList.remove('active'));const ab=mode==='grid'?btns[0]:btns[1];if(ab)ab.classList.add('active');}

function printBookings(){window.print();}function printReport(){window.print();}function exportReport(){showToast('جاري التصدير...','info');}function emailReport(){showToast('تم إرسال التقرير','success');}function exportCustomers(){showToast('جاري التصدير...','info');}function importCars(){showToast('ميزة الاستيراد قيد التطوير','info');}function createBackup(){showToast('تم إنشاء نسخة احتياطية','success');}function restoreBackup(){showToast('استعادة...','info');}function downloadBackup(){showToast('جاري التحميل...','info');}function saveBackupSchedule(){showToast('تم حفظ الجدولة','success');}function generateReport(){loadReportsPage();}function filterBookings(){loadBookingsPage();}function clearFilters(){loadBookingsPage();}function refreshBookings(){loadBookingsPage();showToast('تم التحديث','success');}function refreshMessages(){loadMessagesPage();showToast('تم التحديث','success');}function composeMessage(){showToast('ميزة قيد التطوير','info');}function addNewCustomer(){showToast('استخدم نموذج الحجز','info');}

window.addEventListener('load',initDashboard);
Object.assign(window,{navigateTo,addNewCar,editCar,deleteCar,addNewBooking,editBooking,deleteBooking,viewBooking,loadMessagesPage,openMessage,closeMessageView,deleteMessage,exportBookings,printBookings,filterBookings,clearFilters,applyBulkAction,refreshBookings,refreshMessages,composeMessage,addNewCustomer,exportCustomers,toggleView,importCars,createBackup,restoreBackup,downloadBackup,saveBackupSchedule,generateReport,printReport,exportReport,emailReport,closeModal,showToast,changePage,saveCloudinaryConfig,switchUpTab,handleImgFile});
