// ===== cloudinary-uploader.js =====
// غيّر القيم بعد إنشاء حساب Cloudinary
const CLOUDINARY_CONFIG = {
  cloudName:    'df7b4xs5q',
  uploadPreset: 'oussama_cars_upload'
};

// تحميل الإعداد المحفوظ
(function () {
  const saved = JSON.parse(localStorage.getItem('orc_cloudinary') || '{}');
  if (saved.cloudName)    CLOUDINARY_CONFIG.cloudName    = saved.cloudName;
  if (saved.uploadPreset) CLOUDINARY_CONFIG.uploadPreset = saved.uploadPreset;
})();

// ── رفع صورة ──────────────────────────────────
async function cloudinaryUpload(file, onProgress) {
  if (CLOUDINARY_CONFIG.cloudName === 'YOUR_CLOUD_NAME')
    throw new Error('يرجى إعداد Cloudinary من الإعدادات أولاً');
  if (file.size > 10 * 1024 * 1024)
    throw new Error('حجم الصورة أكبر من 10MB');

  const fd = new FormData();
  fd.append('file', file);
  fd.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  fd.append('folder', 'oussama-rent-car/cars');

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = e => {
      if (e.lengthComputable && onProgress)
        onProgress(Math.round(e.loaded / e.total * 100));
    };
    xhr.onload = () => {
      if (xhr.status === 200) {
        const d = JSON.parse(xhr.responseText);
        resolve({ url: d.secure_url, publicId: d.public_id });
      } else reject(new Error('فشل الرفع: ' + xhr.statusText));
    };
    xhr.onerror = () => reject(new Error('خطأ في الاتصال'));
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`);
    xhr.send(fd);
  });
}

// ── بناء HTML الرافع ──────────────────────────
function buildUploaderHTML(currentImage) {
  const img = currentImage ? `<img id="up-preview" src="${currentImage}" style="width:100%;max-height:150px;object-fit:cover;border-radius:8px;margin-bottom:8px" onerror="this.style.display='none'">` : `<div id="up-preview" style="display:none"></div>`;
  return `<div id="up-root">
    <div style="display:flex;gap:8px;margin-bottom:10px">
      <button type="button" onclick="upTab('file')" id="up-tab-file" style="flex:1;padding:7px;background:rgba(212,175,55,.1);border:1px solid #D4AF37;border-radius:8px;color:#D4AF37;cursor:pointer;font-family:inherit;font-size:13px">📁 رفع من الجهاز</button>
      <button type="button" onclick="upTab('url')"  id="up-tab-url"  style="flex:1;padding:7px;background:rgba(255,255,255,.05);border:1px solid #333;border-radius:8px;color:#999;cursor:pointer;font-family:inherit;font-size:13px">🔗 رابط خارجي</button>
    </div>
    <div id="up-file-sec">
      <label style="display:block;border:2px dashed rgba(212,175,55,.3);border-radius:10px;padding:14px;text-align:center;cursor:pointer;position:relative" onmouseenter="this.style.borderColor='#D4AF37'" onmouseleave="this.style.borderColor='rgba(212,175,55,.3)'">
        <input type="file" accept="image/*" id="up-file" style="position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%" onchange="upHandleFile(this)">
        ${img}
        <p id="up-ph" style="margin:0;color:#555;font-size:13px">اسحب صورة أو اضغط للاختيار</p>
        <p style="margin:3px 0 0;color:#444;font-size:11px">JPG · PNG · WebP — حتى 10MB</p>
      </label>
      <div id="up-bar-wrap" style="display:none;margin-top:8px"><div style="height:5px;background:#1a1a1a;border-radius:3px;overflow:hidden"><div id="up-bar" style="height:100%;background:linear-gradient(90deg,#D4AF37,#FFD700);width:0;transition:width .25s"></div></div></div>
      <p id="up-status" style="font-size:12px;margin-top:5px;color:#666"></p>
    </div>
    <div id="up-url-sec" style="display:none">
      <input type="url" id="up-url-inp" value="${currentImage||''}" placeholder="https://images.unsplash.com/..."
        style="width:100%;padding:10px;background:rgba(255,255,255,.05);border:1px solid #333;border-radius:8px;color:#fff;font-family:inherit;font-size:13px;box-sizing:border-box"
        oninput="document.getElementById('up-final').value=this.value">
      ${currentImage?`<img src="${currentImage}" style="width:100%;max-height:120px;object-fit:cover;border-radius:8px;margin-top:8px" onerror="this.style.display='none'">`:``}
    </div>
    <input type="hidden" id="up-final" value="${currentImage||''}">
  </div>`;
}

function upTab(t) {
  document.getElementById('up-file-sec').style.display = t==='file'?'block':'none';
  document.getElementById('up-url-sec').style.display  = t==='url' ?'block':'none';
  const sf=document.getElementById('up-tab-file'), su=document.getElementById('up-tab-url');
  sf.style.background=t==='file'?'rgba(212,175,55,.1)':'rgba(255,255,255,.05)'; sf.style.borderColor=t==='file'?'#D4AF37':'#333'; sf.style.color=t==='file'?'#D4AF37':'#999';
  su.style.background=t==='url' ?'rgba(212,175,55,.1)':'rgba(255,255,255,.05)'; su.style.borderColor=t==='url' ?'#D4AF37':'#333'; su.style.color=t==='url' ?'#D4AF37':'#999';
}

async function upHandleFile(input) {
  const file = input.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    let p = document.getElementById('up-preview');
    if (p?.tagName==='IMG') { p.src=e.target.result; p.style.display='block'; }
    else { const img=document.createElement('img'); img.id='up-preview'; img.src=e.target.result; img.style.cssText='width:100%;max-height:150px;object-fit:cover;border-radius:8px;margin-bottom:8px'; if(p) p.replaceWith(img); }
    document.getElementById('up-ph').style.opacity='.4';
  };
  reader.readAsDataURL(file);

  if (CLOUDINARY_CONFIG.cloudName==='YOUR_CLOUD_NAME') {
    const url = await new Promise(r=>{const fr=new FileReader();fr.onload=e=>r(e.target.result);fr.readAsDataURL(file);});
    document.getElementById('up-final').value = url;
    document.getElementById('up-status').textContent = '⚠️ لم تُعدَّ Cloudinary — الصورة مؤقتة فقط';
    return;
  }

  document.getElementById('up-bar-wrap').style.display = 'block';
  document.getElementById('up-status').textContent = 'جاري الرفع...';
  try {
    const r = await cloudinaryUpload(file, p => document.getElementById('up-bar').style.width=p+'%');
    document.getElementById('up-final').value = r.url;
    document.getElementById('up-bar-wrap').style.display = 'none';
    document.getElementById('up-status').style.color='#10B981';
    document.getElementById('up-status').textContent = '✓ تم الرفع بنجاح!';
  } catch(err) {
    document.getElementById('up-bar-wrap').style.display = 'none';
    document.getElementById('up-status').style.color='#EF4444';
    document.getElementById('up-status').textContent = '✗ '+err.message;
  }
}

function getUploadedUrl() {
  return document.getElementById('up-final')?.value || document.getElementById('up-url-inp')?.value || '';
}

window.CloudinaryUploader = { CLOUDINARY_CONFIG, cloudinaryUpload, buildUploaderHTML, upTab, upHandleFile, getUploadedUrl };
