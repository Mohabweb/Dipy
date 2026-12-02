import { ShoppingBag } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';
export function MobileOrderBar({ count, onOpen }: { count:number; onOpen:()=>void }) { const {lang}=useTranslation(); return <button className="mobile-order-bar" onClick={onOpen}><ShoppingBag size={18}/><span>{lang==='ar'?'افتح السلة':'Open basket'}</span><b>{count}</b></button> }
