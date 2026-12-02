import { Copy, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useTranslation } from '../i18n/useTranslation';
import './CartDrawer.css';

export type CartLine = { item: { id:string; name:string; nameAr:string; price:number }; quantity:number };

export function CartDrawer({ lines, open, onClose, onChange, notes, onNotesChange }: { lines: CartLine[]; open:boolean; onClose:()=>void; onChange:(id:string,delta:number)=>void; notes:string; onNotesChange:(value:string)=>void }) {
  const {lang}=useTranslation();
  const total=lines.reduce((sum,line)=>sum+line.item.price*line.quantity,0);
  const summary=lines.map(l=>`${lang==='ar'?l.item.nameAr:l.item.name} x${l.quantity} — ${l.item.price*l.quantity} ${lang==='ar'?'ج.م':'LE'}`).join('\n');
  const cleanSummary=`${lang==='ar'?'طلب ديبي':'Dipy order'}\n${summary}\n${lang==='ar'?'الإجمالي':'Total'}: ${total} ${lang==='ar'?'ج.م':'LE'}${notes.trim()?`\n${lang==='ar'?'ملاحظات':'Notes'}: ${notes.trim()}`:''}`;
  const copySummary=async()=>{await navigator.clipboard?.writeText(cleanSummary);};
  if(!open)return null;
  return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="cart-head"><h2><ShoppingBag size={22}/> {lang==='ar'?'السلة':'YOUR ORDER'}</h2><button onClick={onClose}><X/></button></div>{lines.length===0?<div className="cart-empty"><span>🍔</span><p>{lang==='ar'?'السلة فاضية. اختار حاجة ديبي!':'Your basket is empty. Add something delicious!'}</p></div>:<><div className="cart-lines">{lines.map(line=><div className="cart-line" key={line.item.id}><div><strong>{lang==='ar'?line.item.nameAr:line.item.name}</strong><span>{line.item.price} {lang==='ar'?'ج.م':'LE'}</span></div><div className="cart-controls"><button onClick={()=>onChange(line.item.id,-1)}>{line.quantity===1?<Trash2 size={14}/>:<Minus size={14}/>}</button><b>{line.quantity}</b><button onClick={()=>onChange(line.item.id,1)}><Plus size={14}/></button></div></div>)}</div><label className="cart-notes"><span>{lang==='ar'?'ملاحظات الطلب':'Order notes'}</span><textarea value={notes} onChange={e=>onNotesChange(e.target.value)} placeholder={lang==='ar'?'مثال: بدون مخلل':'Example: no pickles'} /></label><div className="cart-total"><span>{lang==='ar'?'الإجمالي':'Total'}</span><strong>{total} {lang==='ar'?'ج.م':'LE'}</strong></div><p className="cart-disclaimer">{lang==='ar'?'يتم تأكيد السعر النهائي عبر الهاتف أو طلبات.':'Final price confirmed by phone/Talabat.'}</p><div className="cart-checkout"><a className="btn-pill btn-pill--red" href={BRAND.phones.landlineHref}><Phone size={16}/>{lang==='ar'?`اتصل للطلب ${BRAND.phones.landlineDisplay}`:`Call to order ${BRAND.phones.landlineDisplay}`}</a><a className="btn-pill btn-pill--orange" href={BRAND.links.talabat} target="_blank" rel="noreferrer">{lang==='ar'?'اطلب من طلبات':'Order on Talabat'}</a><button className="btn-pill btn-pill--cream" onClick={copySummary}><Copy size={16}/>{lang==='ar'?'نسخ ملخص الطلب':'Copy order summary'}</button></div></>}</aside></div>
}
