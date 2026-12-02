import { Phone, ShoppingBag } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useTranslation } from '../i18n/useTranslation';
export function MobileOrderBar({ count, onOpen }: { count:number; onOpen:()=>void }) { const {lang}=useTranslation(); return <div className="mobile-order-bar"><a href={BRAND.phones.landlineHref}><Phone size={17}/><span>{lang==='ar'?'اتصل':'Call'}</span></a><button onClick={onOpen}><ShoppingBag size={18}/><span>{lang==='ar'?'السلة':'Basket'}</span><b>{count}</b></button><a href={BRAND.links.talabat} target="_blank" rel="noreferrer"><span>{lang==='ar'?'طلبات':'Talabat'}</span></a></div> }
