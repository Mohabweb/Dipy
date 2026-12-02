import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WaveDivider } from './components/WaveDivider';
import { Footer } from './components/Footer';
import { useTranslation } from './i18n/useTranslation';
import { MenuSection } from './components/MenuSection';
import { StorySection } from './components/StorySection';
import { SauceSection } from './components/SauceSection';
import { FindUsSection } from './components/FindUsSection';
import { CartDrawer, type CartLine } from './components/CartDrawer';
import { MobileOrderBar } from './components/MobileOrderBar';
import menu from './data/menu.json';
import { useState } from 'react';

export function App() {
  const { t } = useTranslation();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const add = (item: (typeof menu)[number]) => setCart((current) => { const found=current.find((line)=>line.item.id===item.id); return found ? current.map((line)=>line.item.id===item.id?{...line,quantity:line.quantity+1}:line) : [...current,{item,quantity:1}]; });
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
        <FindUsSection />
      </main>

      <WaveDivider topColor="transparent" bottomColor="var(--color-deep-red)" />
      <Footer />
      <CartDrawer lines={cart} open={cartOpen} onClose={()=>setCartOpen(false)} onChange={change} />
      <MobileOrderBar count={count} onOpen={()=>setCartOpen(true)} />
    </div>
  );
}
