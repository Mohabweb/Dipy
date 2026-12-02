import { Flame, Sparkles } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';
import './StorySection.css';

export function StorySection() {
  const { lang } = useTranslation();
  return <section id="story" className="story-section section-pad"><div className="container story-grid"><div><span className="eyebrow">{lang === 'ar' ? 'حكاية ديبي' : 'THE DIPY STORY'}</span><h2 className="display-title">{lang === 'ar' ? 'مش مجرد جريل.' : 'MORE THAN JUST GRILL.'}</h2><p>{lang === 'ar' ? 'بدأنا من مطبخ صغير وحلم كبير: برجر بيتي ١٠٠٪، مشوي على الفحم، وكل لقمة فيها شخصية ديبي.' : 'We started with a tiny kitchen and a big idea: 100% homemade burgers, charcoal grilled, with a personality in every bite.'}</p><a className="story-link" href="#menu">{lang === 'ar' ? 'شوف المنيو' : 'See the menu'} <Sparkles size={17}/></a></div><div className="story-stamp"><Flame size={44}/><strong>100%</strong><span>{lang === 'ar' ? 'بيتي' : 'HOMEMADE'}</span><em>{lang === 'ar' ? 'على الفحم' : 'CHARCOAL GRILLED'}</em></div></div></section>;
}
