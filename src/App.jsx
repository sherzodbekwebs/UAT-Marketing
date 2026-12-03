import { useEffect, useState } from 'react';
import { links } from './content.js';

const leaflets = [
  { slug: 'tent-110-3', title: 'Тентованный полуприцеп', detail: '110 м³ · 3 оси', pages: 2, category: 'ТЕНТОВЫЙ ПОЛУПРИЦЕП' },
  { slug: 'tent-110-4', title: 'Тентованный полуприцеп', detail: '110 м³ · 4 оси', pages: 2, category: 'ТЕНТОВЫЙ ПОЛУПРИЦЕП' },
  { slug: 'tent-92m3-3axle', title: 'Тентованный полуприцеп', detail: '92 м³ · UAT SCG 9226', pages: 2, category: 'ТЕНТОВЫЙ ПОЛУПРИЦЕП' },
  { slug: 'dump-semitrailer', title: 'Полуприцеп-самосвал', detail: '25–27 м³', pages: 2, category: 'САМОСВАЛ' },
  { slug: 'cl-16-dump-trailer', title: 'Прицеп-самосвал CL 16', detail: '16 м³ · 20 т', pages: 2, category: 'САМОСВАЛ' },
  { slug: 'grain-35', title: 'Полуприцеп-зерновоз', detail: '35 м³', pages: 2, category: 'ЗЕРНОВОЗ' },
  { slug: 'container-carrier-3axle', title: 'Полуприцеп-контейнеровоз', detail: '3 оси', pages: 2, category: 'КОНТЕЙНЕРОВОЗ' },
  { slug: 'container-carrier-7', title: 'Полуприцеп-контейнеровоз', detail: '30,6 т · 20/40 футов', pages: 2, category: 'КОНТЕЙНЕРОВОЗ' },
  { slug: 'flatbed-container-carrier', title: 'Бортовой полуприцеп-контейнеровоз', detail: '26,9 т', pages: 2, category: 'КОНТЕЙНЕРОВОЗ' },
  { slug: 'x200-chassis', title: 'Шасси JAC X200', detail: '147 л. с.', pages: 3, category: 'JAC X200' },
  { slug: 'x200-bort', title: 'Бортовой JAC X200', detail: '147 л. с.', pages: 3, category: 'JAC X200' },
  { slug: 'x200-furgon', title: 'Фургон JAC X200', detail: '147 л. с.', pages: 3, category: 'JAC X200' },
  { slug: 'x200-tent', title: 'Тентованный JAC X200', detail: '147 л. с.', pages: 3, category: 'JAC X200' },
].map((item) => ({
  ...item,
  pdf: `/catalogs/${item.slug}.pdf`,
  cover: `/catalog-previews/${item.slug}.jpg`,
}));

const quickLinks = [
  { title: 'Каталог продукции', detail: 'Онлайн-каталог', href: links.catalog, icon: 'catalog' },
  { title: 'Instagram', detail: '@uzautotrailer_official', href: links.instagram, icon: 'instagram' },
  { title: 'Официальный сайт', detail: 'uzautotrailer.uz', href: links.website, icon: 'website' },
  { title: 'Telegram-бот', detail: '@uatproductsbot', href: links.bot, icon: 'telegram' },
];

function Icon({ name, size = 19 }) {
  if (name === 'instagram') return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs><linearGradient id="ig-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stopColor="#FFDC80"/><stop offset=".38" stopColor="#F77737"/><stop offset=".68" stopColor="#E1306C"/><stop offset="1" stopColor="#833AB4"/></linearGradient></defs>
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#ig-gradient)" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="url(#ig-gradient)" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="#E1306C"/>
  </svg>;
  if (name === 'telegram') return <svg width={size + 2} height={size + 2} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#229ED9"/><path d="m5.1 11.5 12.4-4.8c.6-.2 1.1.2.9.9l-2.1 10c-.2.7-.7.9-1.3.5l-3.4-2.5-1.7 1.7c-.2.2-.4.4-.8.4l.2-3.5 6.5-5.9c.3-.3-.1-.4-.5-.2l-8 5-3.4-1.1c-.7-.2-.7-.7.2-1.1Z" fill="white"/>
  </svg>;
  const paths = {
    catalog: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8M8 11h7" /></>,
    website: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    arrow: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Modal({ leaflet, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="pdf-modal" role="dialog" aria-modal="true" aria-label={`Буклет: ${leaflet.title}`}>
      <header className="modal-header">
        <div className="modal-title"><span>{leaflet.category}</span><strong>{leaflet.title}</strong><small>{leaflet.detail}</small></div>
        <div className="modal-actions">
          <a href={leaflet.pdf} target="_blank" rel="noreferrer" className="modal-open-link">Открыть в отдельном окне <Icon name="arrow" size={14} /></a>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть"><Icon name="close" size={18} /></button>
        </div>
      </header>
      <iframe className="pdf-viewer" src={`${leaflet.pdf}#view=FitH`} title={leaflet.title} />
    </section>
  </div>;
}

function App() {
  const [selectedLeaflet, setSelectedLeaflet] = useState(null);

  return <div className="page-shell">
    <header className="topbar">
      <a href="#top" className="brand" aria-label="Главная страница UzAuto TRAILER">
        <img src="/images/uat-logo.png" alt="UzAuto TRAILER" />
        <span>КАТАЛОГ<br />ПРОДУКЦИИ</span>
      </a>
      <a href={links.website} target="_blank" rel="noreferrer" className="header-website">Официальный сайт <Icon name="arrow" size={14} /></a>
    </header>

    <main id="top" className="main-content">
      <section className="intro">
        <div>
          <span className="eyebrow"><i /> UZAUTO TRAILER</span>
          <h1>Каталог продукции</h1>
          <p>Выберите буклет: посмотрите первую страницу или откройте полный PDF.</p>
        </div>
        <a className="catalog-cta" href={links.catalog} target="_blank" rel="noreferrer">Онлайн-каталог <Icon name="arrow" size={15} /></a>
      </section>

      <nav className="quick-links" aria-label="Официальные ссылки">
        {quickLinks.map((item) => <a className={`quick-link quick-${item.icon}`} href={item.href} key={item.title} target="_blank" rel="noreferrer">
          <span className="quick-icon"><Icon name={item.icon} size={20} /></span>
          <span className="quick-link-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>
          <span className="quick-arrow"><Icon name="arrow" size={14} /></span>
        </a>)}
      </nav>

      <section className="leaflets-section" aria-label="Буклеты продукции">
        <div className="leaflets-heading"><h2>Буклеты продукции</h2><span>{leaflets.length} шт.</span></div>
        <div className="leaflet-grid">
          {leaflets.map((leaflet, index) => <button className="leaflet-card" type="button" key={leaflet.slug} onClick={() => setSelectedLeaflet(leaflet)} aria-label={`${leaflet.title}, открыть буклет`}>
            <span className="leaflet-cover"><img src={leaflet.cover} alt={`Первая страница буклета «${leaflet.title}»`} loading={index > 7 ? 'lazy' : 'eager'} /><span className="cover-hint">Смотреть <Icon name="arrow" size={14} /></span></span>
            <span className="leaflet-details"><span className="leaflet-category">{leaflet.category}</span><strong>{leaflet.title}</strong><span className="leaflet-meta">{leaflet.detail}<i />{leaflet.pages} стр.</span></span>
          </button>)}
        </div>
      </section>
    </main>

    <footer className="footer"><span>UzAuto TRAILER</span><span>Официальная информация о продукции</span></footer>
    {selectedLeaflet && <Modal leaflet={selectedLeaflet} onClose={() => setSelectedLeaflet(null)} />}
  </div>;
}

export default App;
