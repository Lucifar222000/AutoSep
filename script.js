// ── Car Data ──────────────────────────────────────────────────
const carData = [
  {
    id: 1,
    title: "Honda Civic Oriel 2022",
    make: "Honda",
    price: "PKR 6,850,000",
    priceNum: 6850000,
    priceUSD: 24500,
    location: "Lahore",
    year: 2022,
    mileage: "15,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    color: "Pearl White",
    condition: "Used",
    badge: "Featured",
    badgeType: "accent",
    description: "Excellent condition Honda Civic Oriel with full service history. Single owner, never been in an accident. All original parts. Comfortable, fuel-efficient, and packed with modern features including a touchscreen infotainment system, sunroof, and leather seats.",
    seller: { name: "Asad Mir", phone: "0312-4567890", joined: "Jan 2024", verified: true },
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 2,
    title: "Toyota Camry Hybrid 2023",
    make: "Toyota",
    price: "PKR 9,750,000",
    priceNum: 9750000,
    priceUSD: 35000,
    location: "Karachi",
    year: 2023,
    mileage: "12,000 km",
    fuel: "Hybrid",
    transmission: "Automatic",
    color: "Midnight Black",
    condition: "Used",
    badge: "Premium",
    badgeType: "surface",
    description: "Nearly new Toyota Camry Hybrid in flawless condition. This luxury sedan delivers exceptional fuel efficiency and a premium cabin experience. Features include adaptive cruise control, lane assist, heated seats, and panoramic moonroof.",
    seller: { name: "Sara Khan", phone: "0321-9876543", joined: "Mar 2023", verified: true },
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 3,
    title: "Tesla Model 3 Performance",
    make: "Tesla",
    price: "PKR 11,700,000",
    priceNum: 11700000,
    priceUSD: 42000,
    location: "Islamabad",
    year: 2023,
    mileage: "5,000 km",
    fuel: "Electric",
    transmission: "Automatic",
    color: "Deep Blue",
    condition: "Used",
    badge: "EV",
    badgeType: "green",
    description: "Supercar-fast electric vehicle with 0-100 in under 3.5 seconds. Full Autopilot, 15\" touchscreen, glass roof, and over-the-air updates keep it current. Includes premium sound system and advanced driver assistance. Charging adapter included.",
    seller: { name: "Zain Ahmed", phone: "0333-1122334", joined: "Nov 2023", verified: true },
    images: [
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1554744512-d6c603f27c54?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 4,
    title: "Toyota Corolla GLi 2021",
    make: "Toyota",
    price: "PKR 5,150,000",
    priceNum: 5150000,
    priceUSD: 18500,
    location: "Lahore",
    year: 2021,
    mileage: "30,000 km",
    fuel: "Petrol",
    transmission: "Manual",
    color: "Silky Silver",
    condition: "Used",
    badge: null,
    badgeType: null,
    description: "Reliable Toyota Corolla with full maintenance history. Great daily driver with excellent fuel economy. Equipped with power windows, central locking, and factory fitted alloy wheels. Well maintained, no accidents, no modifications.",
    seller: { name: "Bilal Raza", phone: "0345-6677889", joined: "Jun 2022", verified: false },
    images: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1625047509252-ab38fb5c7343?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 5,
    title: "Suzuki Swift 2023",
    make: "Suzuki",
    price: "PKR 2,730,000",
    priceNum: 2730000,
    priceUSD: 9800,
    location: "Karachi",
    year: 2023,
    mileage: "8,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    color: "Burning Red",
    condition: "Used",
    badge: "Hot Deal",
    badgeType: "accent",
    description: "Fun-to-drive Suzuki Swift in eye-catching red. Perfect city car with tight turning radius and great fuel efficiency. Features keyless entry, reverse camera, and infotainment system with Apple CarPlay. Nearly new condition.",
    seller: { name: "Hina Tariq", phone: "0300-5544332", joined: "Feb 2024", verified: true },
    images: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 6,
    title: "Honda BR-V 2022",
    make: "Honda",
    price: "PKR 6,130,000",
    priceNum: 6130000,
    priceUSD: 22000,
    location: "Islamabad",
    year: 2022,
    mileage: "20,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    color: "Lunar Silver",
    condition: "Used",
    badge: null,
    badgeType: null,
    description: "Practical 7-seater Honda BR-V perfect for families. Third row folds flat for extra cargo space. Features Honda Sensing suite, touchscreen audio, rear camera, and folding side mirrors. Comprehensive insurance transferable.",
    seller: { name: "Omar Sheikh", phone: "0311-2233445", joined: "Sep 2022", verified: true },
    images: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1619361789741-e9b49cf6c5b1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1491824132073-f78891d18de9?auto=format&fit=crop&q=80&w=800"
    ]
  }
];

// ── Nav HTML ─────────────────────────────────────────────────
function buildNav(activePage) {
  const pages = [
    { label: 'Home', href: 'Index.html' },
    { label: 'Used Cars', href: 'Index.html#used' },
    { label: 'New Cars', href: 'Index.html#new' },
    { label: 'Reviews', href: 'Index.html#reviews' },
  ];

  const links = pages.map(p => {
    const isActive = p.label === activePage ? 'active' : '';
    return `<li><a href="${p.href}" class="nav-link ${isActive}">${p.label}</a></li>`;
  }).join('');

  return `
    <nav class="nav" id="siteNav">
      <a href="Index.html" class="nav-brand">
        <div class="nav-logo-circle">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 17H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13l4 4v6a2 2 0 0 1-2 2h-2"/>
            <circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>
          </svg>
        </div>
        AutoSphere
      </a>

      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>

      <ul class="nav-links" id="navLinks">${links}</ul>

      <div class="nav-actions" id="navActions">
        <a href="login.html" class="btn btn-ghost btn-sm">Login</a>
        <a href="Post.html" class="btn btn-accent btn-sm">+ Post Ad</a>
      </div>
    </nav>
  `;
}

function initNav(activePage) {
  const placeholder = document.getElementById('nav-placeholder');
  if (placeholder) placeholder.outerHTML = buildNav(activePage);

  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const actions = document.getElementById('navActions');

  if (toggle) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      actions.classList.toggle('open');
    });
  }
}

// ── Footer HTML ───────────────────────────────────────────────
function buildFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="Index.html" class="nav-brand" style="margin-bottom:14px;display:inline-flex;">
              <div class="nav-logo-circle">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 17H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13l4 4v6a2 2 0 0 1-2 2h-2"/>
                  <circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>
                </svg>
              </div>
              AutoSphere
            </a>
            <p style="color:var(--text-dim);font-size:0.85rem;max-width:260px;margin-top:10px;">Pakistan's most trusted marketplace for buying and selling cars — verified listings, real prices.</p>
          </div>
          <div>
            <p class="footer-title">Browse</p>
            <ul class="footer-links">
              <li><a href="Index.html">All Listings</a></li>
              <li><a href="Index.html">Used Cars</a></li>
              <li><a href="Index.html">New Cars</a></li>
              <li><a href="Index.html">Reviews</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-title">Account</p>
            <ul class="footer-links">
              <li><a href="login.html">Login</a></li>
              <li><a href="Post.html">Post an Ad</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-title">Contact</p>
            <ul class="footer-links">
              <li><a href="mailto:support@autosphere.pk">support@autosphere.pk</a></li>
              <li><a href="#">Karachi, Pakistan</a></li>
              <li><a href="#">0311-AUTO-PKR</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy">&copy; 2026 AutoSphere. All rights reserved.</p>
          <div class="flex gap-3">
            <a href="#" style="color:var(--text-dim);font-size:0.8rem;">Privacy</a>
            <a href="#" style="color:var(--text-dim);font-size:0.8rem;">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function initFooter() {
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.outerHTML = buildFooter();
}

// ── Shared utils ──────────────────────────────────────────────
function formatPrice(pkr) {
  if (pkr >= 10000000) return `PKR ${(pkr / 10000000).toFixed(1)} Cr`;
  if (pkr >= 100000)   return `PKR ${(pkr / 100000).toFixed(1)} L`;
  return `PKR ${pkr.toLocaleString()}`;
}

function getCarById(id) {
  return carData.find(c => c.id === parseInt(id));
}

// Persist user-posted ads (sessionStorage so they last the session)
function getSavedAds() {
  try { return JSON.parse(sessionStorage.getItem('as_ads') || '[]'); } catch { return []; }
}
function saveAd(ad) {
  const ads = getSavedAds();
  ads.unshift(ad);
  sessionStorage.setItem('as_ads', JSON.stringify(ads));
}
function getAllListings() {
  return [...getSavedAds(), ...carData];
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof currentPage !== 'undefined') initNav(currentPage);
  initFooter();
});
