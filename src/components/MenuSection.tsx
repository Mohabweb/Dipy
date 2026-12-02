import { useMemo, useState } from 'react';
import { ArrowRight, Flame, Plus, Search, X } from 'lucide-react';
import menu from '../data/menu.json';
import { useTranslation } from '../i18n/useTranslation';
import { TiltedCard } from './reactbits/TiltedCard';
import './MenuSection.css';

type Item = (typeof menu)[number];
const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420"%3E%3Crect width="600" height="420" fill="%23C40807"/%3E%3Ccircle cx="480" cy="80" r="130" fill="%23F47B20" opacity=".8"/%3E%3Ctext x="36" y="250" fill="%23FFF1DC" font-size="62" font-family="Arial" font-weight="900"%3EDIPY%3C/text%3E%3Ctext x="38" y="300" fill="%23FFF1DC" font-size="28" font-family="Arial"%3ECHARCOAL GRILLED%3C/text%3E%3C/svg%3E';

export function MenuSection({ onAdd }: { onAdd: (item: Item, source?: HTMLElement) => void }) {
  const { lang } = useTranslation();
  const [category, setCategory] = useState<'all' | 'beef' | 'chicken'>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Item | null>(null);
  const visible = useMemo(() => menu.filter((item) => (category === 'all' || item.category === category) && (item.name.toLowerCase().includes(query.toLowerCase()) || item.nameAr.includes(query))), [category, query]);
  const label = (item: Item) => lang === 'ar' ? item.nameAr : item.name;
  const desc = (item: Item) => lang === 'ar' ? item.descriptionAr : item.descriptionEn;
  return <section id="menu" className="menu-section section-pad">
    <div className="container">
      <div className="section-heading"><div><span className="eyebrow">{lang === 'ar' ? 'اختار غمستك' : 'PICK YOUR DIP'}</span><h2 className="display-title">{lang === 'ar' ? 'المنيو' : 'THE MENU'}</h2></div><p>{lang === 'ar' ? 'كل برجر مشوي على الفحم ومصمم للغمسة.' : 'Every burger is charcoal grilled and built for the dip.'}</p></div>
      <div className="menu-toolbar"><div className="menu-tabs" role="tablist">{(['all','beef','chicken'] as const).map((tab) => <button key={tab} className={category === tab ? 'is-active' : ''} onClick={() => setCategory(tab)}>{tab === 'all' ? (lang === 'ar' ? 'الكل' : 'ALL') : tab === 'beef' ? (lang === 'ar' ? 'لحوم' : 'BEEF') : (lang === 'ar' ? 'فراخ' : 'CHICKEN')}</button>)}</div><label className="menu-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === 'ar' ? 'ابحث في المنيو' : 'Search the menu'} /></label></div>
      <div className="menu-grid">{visible.map((item) => <TiltedCard key={item.id}><article className="menu-card"><div className="menu-card__media"><img src={item.hasRealPhoto ? (item.id === 'dip-in-dipy' ? '/images/dip-in-dipy-thumb.webp' : '/images/tenders-basket.webp') : item.image} onError={(e) => { e.currentTarget.src = placeholder; }} alt={label(item)} loading="lazy"/><span className="menu-card__tag">{item.tags.includes('spicy') ? <><Flame size={13}/> {lang === 'ar' ? 'حار' : 'SPICY'}</> : item.category.toUpperCase()}</span></div><div className="menu-card__body"><div><h3>{label(item)}</h3><p>{desc(item) || (lang === 'ar' ? 'اختيار ديبي المميز.' : 'A Dipy signature favourite.')}</p></div><strong>{item.price} <small>{lang === 'ar' ? 'ج.م' : 'LE'}</small></strong></div><div className="menu-card__actions"><button className="btn-pill btn-pill--red" onClick={(event) => onAdd(item, event.currentTarget)}><Plus size={16}/>{lang === 'ar' ? 'أضف للسلة' : 'Add to cart'}</button><button className="menu-more" onClick={() => setSelected(item)}>{lang === 'ar' ? 'التفاصيل' : 'Details'} <ArrowRight size={15}/></button></div></article></TiltedCard>)}</div>
    </div>
    {selected && <div className="drawer-backdrop" onClick={() => setSelected(null)}><aside className="item-drawer" onClick={(e) => e.stopPropagation()}><button className="drawer-close" onClick={() => setSelected(null)} aria-label="Close"><X/></button><img src={selected.hasRealPhoto ? (selected.id === 'dip-in-dipy' ? '/images/dip-in-dipy-thumb.webp' : '/images/tenders-basket.webp') : selected.image} onError={(e) => { e.currentTarget.src = placeholder; }} alt={label(selected)} /><span className="eyebrow">{selected.category}</span><h2 className="display-title">{label(selected)}</h2><p>{desc(selected)}</p><div className="drawer-price">{selected.price} <small>{lang === 'ar' ? 'ج.م' : 'LE'}</small></div><button className="btn-pill btn-pill--red" onClick={(event) => { onAdd(selected, event.currentTarget); setSelected(null); }}><Plus size={17}/>{lang === 'ar' ? 'أضف للسلة' : 'Add to cart'}</button></aside></div>}
  </section>;
}
