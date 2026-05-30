// ===== Place ↔ Day + Google Maps mapping =====
const PLACE_TO_DAY = {
  'bongeunsa':1, 'coex':1, 'apgujeong-rodeo':1, 'gangnam-underground':1,
  'gyeongbokgung':2, 'folk-museum':2, 'samcheongdong':2, 'bukchon':2, 'insadong':2,
  'myeongdong':3, 'myeongdong-cathedral':3, 'namsan-park':3, 'n-seoul-tower':3, 'love-locks':3,
  'gwangjang':4, 'ikseondong':4, 'ddp':4, 'ddp-roses':4, 'dongdaemun-night':4,
  'itaewon':5, 'haebangchon':5, 'war-memorial':5, 'hangang':5, 'rainbow-fountain':5,
  'garosugil':6, 'apgujeong-mall':6, 'cheongdam':6, 'olive-young':6
};
const PLACE_TO_MAP = {
  'bongeunsa':            '봉은사 Bongeunsa Seoul',
  'coex':                 'Starfield Library COEX Mall Seoul',
  'apgujeong-rodeo':      '압구정 로데오거리 Apgujeong Rodeo',
  'gangnam-underground':  '강남역 지하상가 Gangnam Station Underground',
  'gyeongbokgung':        '경복궁 Gyeongbokgung Palace',
  'folk-museum':          '국립민속박물관 National Folk Museum Korea',
  'samcheongdong':        '삼청동 카페거리 Samcheongdong cafe street',
  'bukchon':              '북촌한옥마을 Bukchon Hanok Village',
  'insadong':             '인사동 Insadong',
  'myeongdong':           '명동 Myeongdong shopping street',
  'myeongdong-cathedral': '명동성당 Myeongdong Cathedral',
  'namsan-park':          '남산공원 Namsan Park Seoul',
  'n-seoul-tower':        'N서울타워 N Seoul Tower',
  'love-locks':           '남산타워 사랑의 자물쇠 N Seoul Tower love locks',
  'gwangjang':            '광장시장 Gwangjang Market',
  'ikseondong':           '익선동 한옥거리 Ikseondong Hanok Street',
  'ddp':                  'DDP 동대문디자인플라자 Dongdaemun Design Plaza',
  'ddp-roses':            'DDP LED Rose Garden 동대문',
  'dongdaemun-night':     '동대문 시장 Dongdaemun Market night',
  'itaewon':              '이태원 Itaewon Seoul',
  'haebangchon':          '해방촌 Haebangchon Seoul',
  'war-memorial':         '전쟁기념관 War Memorial of Korea',
  'hangang':              '반포한강공원 Banpo Hangang Park',
  'rainbow-fountain':     '반포대교 달빛무지개분수 Banpo Bridge Moonlight Rainbow Fountain',
  'garosugil':            '신사동 가로수길 Sinsa Garosu-gil',
  'apgujeong-mall':       '현대백화점 압구정본점 Hyundai Department Store Apgujeong',
  'cheongdam':            '청담동 명품거리 Cheongdam-dong luxury street',
  'olive-young':          '올리브영 강남 Olive Young Gangnam'
};

const mapsURL = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Inject "回到行程" + Google Maps link into each .place card
document.querySelectorAll('.place').forEach(p => {
  const day = PLACE_TO_DAY[p.id];
  const map = PLACE_TO_MAP[p.id];
  const body = p.querySelector('.place-body');
  const imgWrap = p.querySelector('.place-img');
  if (!body) return;

  // Google Maps badge — overlay on image (top-right)
  if (map && imgWrap) {
    const mapA = document.createElement('a');
    mapA.className = 'map-badge';
    mapA.href = mapsURL(map);
    mapA.target = '_blank';
    mapA.rel = 'noopener';
    mapA.title = 'Google Maps 開啟此景點';
    mapA.innerHTML = `<span class="map-pin">📍</span><span>Google Maps</span>`;
    imgWrap.appendChild(mapA);
  }

  // Back-to-day button
  if (day) {
    const a = document.createElement('a');
    a.className = 'back-to-day';
    a.href = `#day-${day}`;
    a.innerHTML = `<span class="arrow">↩</span><span>回到 Day ${day} 行程</span>`;
    body.appendChild(a);
  }
});

// Inject Google Maps + back button into each .food card
document.querySelectorAll('.food').forEach(f => {
  const day = parseInt(f.dataset.day || '0', 10);
  const map = f.dataset.map;
  const text = f.querySelector('.food-text');
  const imgWrap = f.querySelector('.food-img');
  if (!text) return;

  // Google Maps badge
  if (map && imgWrap) {
    const mapA = document.createElement('a');
    mapA.className = 'map-badge';
    mapA.href = mapsURL(map);
    mapA.target = '_blank';
    mapA.rel = 'noopener';
    mapA.title = 'Google Maps 開啟此美食';
    mapA.innerHTML = `<span class="map-pin">📍</span><span>Google Maps</span>`;
    imgWrap.appendChild(mapA);
  }

  // Back-to-day button
  if (day) {
    const a = document.createElement('a');
    a.className = 'back-to-day back-to-day-food';
    a.href = `#day-${day}`;
    a.innerHTML = `<span class="arrow">↩</span><span>回到 Day ${day} 行程</span>`;
    text.appendChild(a);
  }
});

// Image fallback — show emoji on a colored gradient when an image fails to load
document.querySelectorAll('.spot img, .food img, .place img').forEach(img => {
  const handle = () => {
    const card = img.closest('.spot, .food');
    const box  = img.parentElement;
    if (!card || !box) return;
    box.classList.add('img-fail');
    img.style.display = 'none';
    const emoji = card.dataset.emoji || '✺';
    const ph = document.createElement('div');
    ph.className = 'img-fallback';
    ph.textContent = emoji;
    box.appendChild(ph);
  };
  if (img.complete && img.naturalWidth === 0) handle();
  img.addEventListener('error', handle);
});

// Fade-in observer
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.day, .place, .food, .tip, .stat, .family-card')
  .forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    io.observe(el);
  });

// Activate on view
const style = document.createElement('style');
style.textContent = `
  .in-view {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

// Nav scroll style
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)';
  else nav.style.boxShadow = 'none';
});
