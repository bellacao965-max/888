// script.js - handles YouTube random, search (optional API), embed, and AI demo
const cfg = window.__DEWA_CONFIG || {};
const videoIds = ["dQw4w9WgXcQ","kXYiU_JCYtU","3JZ_D3ELwOQ","lY2yjAdbvdQ","IcrbM1l_BoI","fLexgOxsZu0","5qap5aO4i9A"];
const ytFrame = document.getElementById('ytFrame');
const playlist = document.getElementById('playlist');
const ytResults = document.getElementById('ytResults');

// init playlist dropdown
(function init() {
  const sel = document.getElementById('playlist');
  if(sel) {
    videoIds.forEach(id=>{const o=document.createElement('option');o.value=id;o.textContent=id;sel.appendChild(o)});
    sel.addEventListener('change', ()=> setYt(sel.value));
  }
})();

document.getElementById('randBtn').addEventListener('click', ()=>{
  const id = videoIds[Math.floor(Math.random()*videoIds.length)];
  setYt(id);
});

function setYt(id){ ytFrame.src = 'https://www.youtube.com/embed/'+id; }

// YouTube search: if API key set, fetch via Data API; otherwise open search page and show sample suggestions
document.getElementById('ytSearchBtn').addEventListener('click', async ()=>{
  const q = document.getElementById('ytQuery').value.trim();
  if(!q) return alert('Masukkan kata pencarian');
  ytResults.innerHTML = '<em>Mencari…</em>';
  if(cfg.YT_API_KEY) {
    try{
      const resp = await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q='+encodeURIComponent(q)+'&key='+cfg.YT_API_KEY);
      const j = await resp.json();
      if(j.items && j.items.length){
        ytResults.innerHTML = '';
        j.items.forEach(it=>{
          const vid = it.id.videoId;
          const title = it.snippet.title;
          const div = document.createElement('div'); div.className='yt-result';
          div.innerHTML = '<a href="#" data-id="'+vid+'">'+escapeHtml(title)+'</a>';
          div.querySelector('a').addEventListener('click', (e)=>{ e.preventDefault(); setYt(vid); });
          ytResults.appendChild(div);
        });
        return;
      }
    }catch(err){ console.error(err); }
  }
  // fallback: open YouTube search and show simple suggestions
  window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q), '_blank');
  ytResults.innerHTML = '<div class="yt-result">Hasil ditampilkan di YouTube (tab baru).</div>';
});

// embed handler
document.getElementById('showEmbed').addEventListener('click', ()=>{
  const v = document.getElementById('embedInput').value.trim();
  if(!v){ alert('Masukkan URL atau embed code'); return; }
  if(v.startsWith('<iframe') || v.includes('instagram') || v.includes('<blockquote')) {
    document.getElementById('embedOut').innerHTML = v;
    return;
  }
  if(v.includes('tiktok.com')) {
    const iframe = '<iframe src="'+v+'" style="width:100%;height:500px;border:0;"></iframe>';
    document.getElementById('embedOut').innerHTML = iframe;
    return;
  }
  if(v.includes('instagram.com')) {
    window.open(v,'_blank'); return;
  }
  document.getElementById('embedOut').innerHTML = '<a href="'+v+'" target="_blank">'+v+'</a>';
});

// AI demo offline or via PROXY_URL
document.getElementById('aiBtn').addEventListener('click', ()=>{
  const m = document.getElementById('aiInput').value.trim(); if(!m){ document.getElementById('aiOut').innerText='Silakan ketik pertanyaan.'; return; }
  // simple "smarter" heuristics
  const low = m.toLowerCase();
  if(low.includes('lagu')||low.includes('musik')) return document.getElementById('aiOut').innerText='Coba tombol Random Lagu di atas untuk rekomendasi.';
  if(low.includes('rekomend')||low.includes('saran')) return document.getElementById('aiOut').innerText='Coba ketik genre atau suasana (mis. lofi santai, upbeat).' ;
  if(low.includes('siapa')) return document.getElementById('aiOut').innerText='Dewa Inspirasi — sumber ide & hiburan.';
  // fallback response
  document.getElementById('aiOut').innerText = 'Demo AI: ' + m + '\n(Tip: untuk AI nyata, set PROXY_URL in config.js)';
});

document.getElementById('aiRealBtn').addEventListener('click', async ()=>{
  const m = document.getElementById('aiInput').value.trim(); if(!m){ document.getElementById('aiOut').innerText='Silakan ketik pertanyaan.'; return; }
  if(!cfg.PROXY_URL){ return alert('PROXY_URL belum di-set. Lihat file config.js untuk instruksi.'); }
  try{
    document.getElementById('aiOut').innerText = 'Menghubungi server...';
    const res = await fetch(cfg.PROXY_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({message:m})});
    const j = await res.json();
    document.getElementById('aiOut').innerText = j.reply || JSON.stringify(j);
  }catch(err){ document.getElementById('aiOut').innerText = 'Error menghubungi server: '+err.message; }
});

function escapeHtml(s){ return (s+'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
