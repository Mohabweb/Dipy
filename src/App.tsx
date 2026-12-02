import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WaveDivider } from './components/WaveDivider';
import { Footer } from './components/Footer';
import { useTranslation } from './i18n/useTranslation';
import { MenuSection } from './components/MenuSection';
import { StorySection } from './components/StorySection';
import { SauceSection } from './components/SauceSection';
import { FindUsSection } from './components/FindUsSection';
import { GallerySection } from './components/GallerySection';
import { CartDrawer, type CartLine } from './components/CartDrawer';
import { MobileOrderBar } from './components/MobileOrderBar';
import menu from './data/menu.json';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

export function App() {
  const { t } = useTranslation();
  const [cart, setCart] = useState<CartLine[]>(() => { try { return JSON.parse(localStorage.getItem('dipy-cart') || '[]'); } catch { return []; } });
  const [cartOpen, setCartOpen] = useState(false);
  const [notes, setNotes] = useState(() => localStorage.getItem('dipy-order-notes') || '');
  useEffect(() => { localStorage.setItem('dipy-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('dipy-order-notes', notes); }, [notes]);
  const add = (item: (typeof menu)[number], source?: HTMLElement) => {
    const finish = () => { setCart((current) => { const found=current.find((line)=>line.item.id===item.id); return found ? current.map((line)=>line.item.id===item.id?{...line,quantity:line.quantity+1}:line) : [...current,{item,quantity:1}]; }); const target=document.querySelector('.nav-cart-btn, .mobile-order-bar'); target?.classList.add('cart-arrival'); window.setTimeout(()=>target?.classList.remove('cart-arrival'),520); if(source){const r=source.getBoundingClientRect();const feedback=document.createElement('span');feedback.className='cart-plus-one';feedback.textContent='+1';feedback.style.left=`${r.left+r.width/2}px`;feedback.style.top=`${r.top}px`;document.body.appendChild(feedback);window.setTimeout(()=>feedback.remove(),650);} };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = document.querySelector('.nav-cart-btn, .mobile-order-bar') as HTMLElement | null;
    if (!source || !target || reduce) { finish(); return; }
    const rect = source.getBoundingClientRect(); const end = target.getBoundingClientRect(); const img = document.createElement('div'); img.className='cart-flight'; img.textContent='🍔'; img.style.left=`${rect.left + rect.width/2 - 20}px`; img.style.top=`${rect.top + rect.height/2 - 20}px`; document.body.appendChild(img);
    const dx=end.left+end.width/2-(rect.left+rect.width/2); const dy=end.top+end.height/2-(rect.top+rect.height/2);
    const tl=gsap.timeline({onComplete:()=>{img.remove(); finish();}}); tl.to(img,{duration:.36,x:dx*.52,y:dy*.52-110,rotation:12,scale:.78,ease:'power2.out'}).to(img,{duration:.38,x:dx,y:dy,rotation:24,scale:.2,opacity:0,ease:'power2.in'});
  };
  const change = (id:string, delta:number) => setCart((current)=>current.flatMap((line)=>line.item.id===id ? (line.quantity+delta>0?[{...line,quantity:line.quantity+delta}]:[]) : [line]));
  const count = cart.reduce((sum,line)=>sum+line.quantity,0);

  return (
    <div className="app-shell bg-halftone">
      <a className="skip-link" href="#main-content">
        {t.common.skipToContent}
      </a>

      <WaveDivider topColor="transparent" bottomColor="var(--color-red)" flip />

      <Navbar cartCount={count} onOpenCart={() => setCartOpen(true)} />

      <main id="main-content">
        <Hero />

        <StorySection />
        <MenuSection onAdd={add} />
        <SauceSection />
        <GallerySection />
        <FindUsSection />
      </main>

      <WaveDivider topColor="transparent" bottomColor="var(--color-deep-red)" />
      <Footer />
      <CartDrawer lines={cart} open={cartOpen} onClose={()=>setCartOpen(false)} onChange={change} notes={notes} onNotesChange={setNotes} />
      <MobileOrderBar count={count} onOpen={()=>setCartOpen(true)} />
    </div>
  );
}
