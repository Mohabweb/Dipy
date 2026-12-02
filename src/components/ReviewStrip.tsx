import { ExternalLink, Star } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useTranslation } from '../i18n/useTranslation';
import './ReviewStrip.css';

const reviews = [
  { en: '“Ahla mat3am burger fe Alex.”', ar: '«أحلى مطعم برجر في إسكندرية.»', metaEn: 'Google review · Joudy Hanfy', metaAr: 'مراجعة على جوجل · Joudy Hanfy' },
  { en: '“Good Restaurant.”', ar: '«مطعم جيد.»', metaEn: 'Google review · Hitham Sallam', metaAr: 'مراجعة على جوجل · Hitham Sallam' }
];

export function ReviewStrip() { const {lang}=useTranslation(); return <section className="review-strip" aria-label={lang==='ar'?'آراء العملاء على جوجل':'Google customer reviews'}><div className="review-strip__head"><div><span className="eyebrow">{lang==='ar'?'قالوا عننا':'THEY SAID IT'}</span><h2 className="display-title">{lang==='ar'?'أحلى كلام.':'GOOD WORDS.'}</h2></div><a href={BRAND.location.mapsUrl} target="_blank" rel="noreferrer">{lang==='ar'?'شوف كل المراجعات':'See all Google reviews'} <ExternalLink size={15}/></a></div><div className="review-marquee"><div className="review-track">{[...reviews,...reviews].map((review,index)=><article className="review-card" key={`${review.en}-${index}`}><div className="review-stars">{[0,1,2,3,4].map((star)=><Star key={star} size={15} fill="currentColor"/> )}</div><p>{lang==='ar'?review.ar:review.en}</p><small>{lang==='ar'?review.metaAr:review.metaEn}</small></article>)}</div></div></section> }
