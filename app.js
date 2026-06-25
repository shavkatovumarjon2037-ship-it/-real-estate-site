// ---- DATA ----
const properties = [
  {
    id: 1, type: 'apartment', badge: 'Продажа', badgeClass: '',
    price: '8 200 000', priceUnit: '₽',
    title: '3-комнатная квартира, Москва',
    location: 'ЦАО, м. Таганская',
    rooms: 3, area: 78, floor: '7/12',
    img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    desc: 'Просторная трёхкомнатная квартира в сталинском доме. Высокие потолки 3,2м, паркет, большая кухня 14м². Свежий косметический ремонт. Документы готовы.'
  },
  {
    id: 2, type: 'apartment', badge: 'Новостройка', badgeClass: 'new',
    price: '5 400 000', priceUnit: '₽',
    title: '1-комнатная квартира ЖК «Парковый»',
    location: 'ЮЗАО, м. Теплый Стан',
    rooms: 1, area: 42, floor: '14/24',
    img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
    desc: 'Современная квартира в новом ЖК с отделкой. Панорамные окна, подземный паркинг, консьерж. Сдача ключей — Q1 2025. Ипотека от 5,9%.'
  },
  {
    id: 3, type: 'house', badge: 'Продажа', badgeClass: '',
    price: '18 500 000', priceUnit: '₽',
    title: 'Коттедж 220 м², Подмосковье',
    location: 'Одинцово р-н, 25 км от МКАД',
    rooms: 5, area: 220, floor: '2 этажа',
    img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80',
    desc: 'Уютный коттедж в охраняемом посёлке. Участок 12 соток, газ, центральные коммуникации. Баня, терраса, гараж на 2 машины. Сосновый лес рядом.'
  },
  {
    id: 4, type: 'apartment', badge: 'Аренда', badgeClass: 'rent',
    price: '65 000', priceUnit: '₽/мес',
    title: '2-комнатная квартира, аренда',
    location: 'САО, м. Динамо',
    rooms: 2, area: 58, floor: '5/9',
    img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
    desc: 'Светлая квартира с евроремонтом. Полностью меблирована и оснащена техникой. Парковочное место. Коммунальные услуги включены.'
  },
  {
    id: 5, type: 'commercial', badge: 'Аренда', badgeClass: 'rent',
    price: '120 000', priceUnit: '₽/мес',
    title: 'Офисное помещение 95 м²',
    location: 'ЦАО, м. Павелецкая',
    rooms: 4, area: 95, floor: '3/8',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
    desc: 'Офис класса B+ в деловом центре. Открытый план, серверная, переговорная комната. Свежий ремонт, СКУД, 24/7 охрана. Паркинг 5 мест.'
  },
  {
    id: 6, type: 'apartment', badge: 'Новостройка', badgeClass: 'new',
    price: '12 700 000', priceUnit: '₽',
    title: '2-комнатная, ЖК «Sky Line»',
    location: 'СВАО, м. Алтуфьево',
    rooms: 2, area: 64, floor: '18/30',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
    desc: 'Квартира с чистовой отделкой и видом на Москву. Застройщик — топ-5 надёжных. Закрытый двор, фитнес и детский сад в комплексе.'
  },
  {
    id: 7, type: 'house', badge: 'Продажа', badgeClass: '',
    price: '9 900 000', priceUnit: '₽',
    title: 'Таунхаус 145 м², 3 уровня',
    location: 'Люберецкий р-н, 8 км от МКАД',
    rooms: 4, area: 145, floor: '3 уровня',
    img: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80',
    desc: 'Современный таунхаус в жилом квартале. Автономное отопление, 2 санузла, терраса 20м². Готов к заселению. Хорошая транспортная доступность.'
  },
  {
    id: 8, type: 'commercial', badge: 'Продажа', badgeClass: '',
    price: '34 000 000', priceUnit: '₽',
    title: 'Торговое помещение, стрит-ритейл',
    location: 'ЦАО, м. Арбатская',
    rooms: 1, area: 210, floor: '1/6',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    desc: 'Отличное место для магазина или ресторана. Высокий пешеходный трафик, 2 входа, витринные окна. Долгосрочные арендаторы в здании.'
  },
  {
    id: 9, type: 'apartment', badge: 'Продажа', badgeClass: '',
    price: '4 150 000', priceUnit: '₽',
    title: 'Студия, 32 м², Зеленоград',
    location: 'Зеленоград, к. 1539',
    rooms: 1, area: 32, floor: '9/17',
    img: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600&q=80',
    desc: 'Компактная уютная студия с ремонтом и мебелью. Отличный вариант для первой квартиры или инвестиции. Сдаётся под ключ. Ипотека одобрена.'
  }
];

let shown = 6;
let activeFilter = 'all';

// ---- RENDER CATALOG ----
function renderCatalog(filter = 'all') {
  const grid = document.getElementById('catalogGrid');
  const filtered = filter === 'all'
    ? properties
    : filter === 'new'
      ? properties.filter(p => p.badgeClass === 'new')
      : properties.filter(p => p.type === filter);

  grid.innerHTML = filtered.slice(0, shown).map(p => cardHTML(p)).join('');
  document.getElementById('loadMoreBtn').style.display = filtered.length > shown ? 'inline-flex' : 'none';
}

function cardHTML(p) {
  return `
    <div class="property-card" onclick="openModal(${p.id})">
      <div class="card-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <span class="card-badge ${p.badgeClass}">${p.badge}</span>
        <div class="card-fav" onclick="toggleFav(event, this)">♡</div>
      </div>
      <div class="card-body">
        <div class="card-price">${p.price} <span>${p.priceUnit}</span></div>
        <div class="card-title">${p.title}</div>
        <div class="card-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${p.location}
        </div>
        <div class="card-meta">
          <div class="card-meta-item"><strong>${p.rooms}</strong><span>${typeof p.rooms === 'number' ? 'комн.' : ''}</span></div>
          <div class="card-meta-item"><strong>${p.area}</strong><span>м²</span></div>
          <div class="card-meta-item"><strong>${p.floor}</strong><span>этаж</span></div>
        </div>
      </div>
    </div>`;
}

function loadMore() {
  shown += 3;
  renderCatalog(activeFilter);
}

function toggleFav(e, el) {
  e.stopPropagation();
  el.classList.toggle('active');
  el.textContent = el.classList.contains('active') ? '♥' : '♡';
}

// ---- MODAL ----
function openModal(id) {
  const p = properties.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalContent').innerHTML = `
    <img src="${p.img}" alt="${p.title}" style="width:100%;height:240px;object-fit:cover;border-radius:8px;margin-bottom:20px" />
    <span style="background:var(--blue);color:#fff;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:700">${p.badge}</span>
    <h2 style="font-size:22px;font-weight:800;margin:12px 0 4px">${p.price} ${p.priceUnit}</h2>
    <h3 style="font-size:16px;font-weight:600;margin-bottom:8px">${p.title}</h3>
    <p style="color:#64748B;margin-bottom:16px;font-size:14px">📍 ${p.location}</p>
    <div style="display:flex;gap:16px;margin-bottom:20px">
      <div style="text-align:center;background:#F8FAFC;padding:12px 20px;border-radius:8px;flex:1"><strong style="display:block;font-size:18px">${p.rooms}</strong><span style="font-size:12px;color:#64748B">Комнат</span></div>
      <div style="text-align:center;background:#F8FAFC;padding:12px 20px;border-radius:8px;flex:1"><strong style="display:block;font-size:18px">${p.area}</strong><span style="font-size:12px;color:#64748B">м²</span></div>
      <div style="text-align:center;background:#F8FAFC;padding:12px 20px;border-radius:8px;flex:1"><strong style="display:block;font-size:18px">${p.floor}</strong><span style="font-size:12px;color:#64748B">Этаж</span></div>
    </div>
    <p style="color:#374151;line-height:1.7;margin-bottom:24px">${p.desc}</p>
    <a href="#contact" onclick="closeModal()" class="btn btn--primary btn--full">Узнать подробнее</a>
  `;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ---- FILTERS ----
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    shown = 6;
    renderCatalog(activeFilter);
  });
});

// ---- SEARCH TABS ----
document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
  });
});

// ---- FORM ----
function submitForm(e) {
  e.preventDefault();
  document.getElementById('formSuccess').style.display = 'block';
  e.target.querySelectorAll('input,select,textarea').forEach(el => el.disabled = true);
  e.target.querySelector('.btn').disabled = true;
}

// ---- SCROLL TO CATALOG ----
function scrollToCatalog() {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// ---- HEADER SCROLL ----
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('stickyCta').classList.toggle('visible', window.scrollY > 600);
});

// ---- BURGER ----
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});

// ---- INIT ----
renderCatalog();
