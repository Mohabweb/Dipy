export const BRAND = {
  name: 'Dipy Burger',
  nameAr: 'ديبي برجر',
  tagline: 'MORE THAN JUST GRILL.',
  taglineAr: 'مش مجرد جريل.',
  bio: '100% Homemade burger, crispy chicken, dipped in our signature sauces.',
  bioAr: 'برجر بيتي ١٠٠٪، دجاج مقرمش، ومغطس في صوصاتنا المميزة.',
  location: {
    en: 'First of Al-Bustan St, Gamal Abd El-Nasir Rd, Sidi Bishr Bahary, Alexandria',
    ar: 'أول شارع البستان، طريق جمال عبد الناصر، سيدي بشر بحري، الإسكندرية',
    shortEn: 'Sidi Bishr Bahary, Alexandria',
    shortAr: 'سيدي بشر بحري، الإسكندرية',
    mapsUrl: 'https://maps.app.goo.gl/rqiGTx4JTiPaUuFv8?g_st=ac',
    mapsEmbedQuery: 'Dipy+Burger+Sidi+Bishr+Bahary+Alexandria+Egypt'
  },
  phones: {
    landlineDisplay: '0221235750',
    landlineHref: 'tel:+20221235750',
    mobileDisplay: '01018005862',
    mobileHref: 'tel:+201018005862',
    whatsappUrl: 'https://wa.me/201018005862'
  },
  links: {
    talabat: 'https://www.talabat.com/egypt/restaurant/746196/dipy-sidi-besher-bahary?aid=9982',
    facebook: 'https://www.facebook.com/Dipyburger',
    instagram: 'https://www.instagram.com/dipyburger/'
  },
  // TODO: Confirm exact daily opening/closing hours with the Dipy Burger team
  hours: {
    isPlaceholder: true,
    en: 'Open daily · Call to confirm hours',
    ar: 'مفتوح يومياً · اتصل لتأكيد المواعيد'
  },
  currency: {
    en: 'LE',
    ar: 'ج.م'
  }
} as const;
