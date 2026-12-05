/* =====================================================================
   BUSINESS DETAILS: every value comes from the salon's Vagaro page
   (https://www.vagaro.com/hairloungbylizettalexis), checked 2026-12-05.
   Anything marked data-fill / data-link in the pages is filled from here.
   ===================================================================== */
const SITE = {
  name:       'The Hair Lounge By Lizett Alexis',
  short:      'Hair Lounge by Lizett Alexis',
  phone:      '(754) 900-9491',
  address:    '500 North Andrews Avenue, Suite 2',
  city:       'Fort Lauderdale, FL 33301',
  where:      'Inside Salon Lofts, Flagler Village',
  hours: [    // Vagaro "Business Hours"
    ['Sunday', 'Closed'],
    ['Monday', '9:00 AM – 5:00 PM'],
    ['Tuesday', '9:00 AM – 5:00 PM'],
    ['Wednesday', '10:00 AM – 5:00 PM'],
    ['Thursday', '12:00 PM – 8:00 PM'],
    ['Friday', '8:00 AM – 5:00 PM'],
    ['Saturday', '8:00 AM – 5:00 PM'],
  ],
  bookingUrl: 'https://www.vagaro.com/hairloungbylizettalexis/services',
  vagaroUrl:  'https://www.vagaro.com/hairloungbylizettalexis',
};

/* Full service menu, copied from Vagaro's Services tab (2026-12-05).
   [name, regular price, description, 10% off badge on Vagaro]
   Prices are the regular prices; Vagaro currently shows 10% off most of them.
   Descriptions are the salon's own wording, some shortened at a sentence end. */
const MENU = [
  {id:'cuts', title:'Precision Cut & Finish', sub:'Cuts, blowouts and event styling', items:[
    ["Women's Haircut & Blow-Dry", 100, 'A customized cut designed to enhance your features, finished with a smooth, voluminous blowout for that fresh-from-the-salon glow.', 1],
    ["Women's wet or dry haircut", 50, 'A precision haircut tailored to your unique style. Please note that blow-drying is not included.', 1],
    ["Men's Haircut", 35, "A tailored gentleman's haircut that includes precise scissor work and a clean-up along the neckline for a polished look, with a refreshing wash and expert styling.", 1],
    ['Bang trim', 10, 'Reshapes your bangs and enhances the angles around your face.', 1],
    ['Girls Hair cut', 25, 'A refreshing wet haircut for children under 12, with a gentle wash followed by a precise scissor cut.', 1],
    ['Boys Haircut', 20, 'Stylish and comfortable haircuts for children under 12, with precision cutting with scissors and a relaxing shampoo.', 1],
    ["Women's Blow-Dry, short to medium hair", 40, 'Professional styling and finishing service using a blow dryer and professional styling brush.', 1],
    ["Women's Blow-Dry, medium to long hair", 50, '', 1],
    ['Updo for events', 75, 'Professional updo styling for any event, including weddings, bar mitzvahs, and black-tie occasions.', 1],
    ['Extension blow dry', 75, 'A seamless blend of your natural hair and extensions, with a polished, salon-quality finish.', 1],
    ['Sew in removal', 75, 'A careful and efficient way to take down sewn-in hair extensions, ensuring minimal damage to your natural hair.', 1],
    ['Tape in removal', 100, 'Gently takes out tape-in hair extensions without causing damage to your natural hair.', 0],
  ]},
  {id:'color', title:'Color and Gloss Bar', sub:'Roots, refreshes and gloss', items:[
    ['Root touch up single process color', 75, 'Seamlessly blends and covers up to five weeks of regrowth, ensuring a polished and fresh appearance.', 1],
    ['The Root-to-End Glow', 100, 'A comprehensive color refresh from root to tip: root touch-ups to adjust the shade and cover grays, followed by a gloss or toner that refreshes the overall vibrancy of your hair.', 1],
    ['The Liquid Shine Gloss', 55, 'Boost shine, tone unwanted hues, and revive dull hair with a customized gloss treatment.', 1],
  ]},
  {id:'blonding', title:'Blonding & Brightening Bar', sub:'Highlights and money pieces', items:[
    ['Full highlight', 250, 'Adds brightness and dimension by lightening sections of hair throughout the entire head, for a sun-kissed, multi-tonal look.', 1],
    ['Partial Highlight', 165, 'Dimension and brightness focused on specific sections for a natural, sun-kissed look. Perfect for those seeking a subtle change.', 1],
    ['Money piece', 150, 'A face-framing highlight designed to instantly brighten your look and enhance your features, for a bold yet blended, high-impact finish.', 1],
    ['Bleach and tone', 100, 'A professional lightener from the roots to achieve the desired lift, toned for a polished finish.', 1],
  ]},
  {id:'artistry', title:'Artistry Collection', sub:'Balayage, ombre, melts and vivids', items:[
    ['Full Balayage, long hair', 295, 'A natural, sun-kissed look with seamless highlights that enhance your hair’s depth and dimension.', 1],
    ['Partial Balayage, long hair', 225, 'Strategic highlights for a sun-kissed, low-maintenance style that blends beautifully with your base color.', 1],
    ['Full Balayage, short to medium hair', 245, 'A sun-kissed look that blends seamlessly into your natural color, with depth and dimension.', 1],
    ['Partial Balayage, short to medium hair', 175, 'Highlights specific sections while maintaining depth at the roots, for dimension and movement.', 1],
    ['Ombre', 200, 'Darker roots blended seamlessly into lighter ends for a stunning gradient effect.', 1],
    ['Color melt', 175, 'Shades blended from the roots to the midshaft. Ideal for transitioning old highlights while avoiding a two-tone appearance.', 1],
    ['Vivid colors', 150, 'A vibrant palette of fashion colors designed to make a bold statement.', 1],
    ['Raccoon color', 100, 'A bold, trendy design with striking pieces resembling raccoon tails, for playful color combinations.', 1],
  ]},
  {id:'smoothing', title:'Texture & Smoothing Treatments', sub:'Keratin, curl care and perms', items:[
    ['Global Keratin Treatment, short to medium hair', 150, 'Say goodbye to frizz and hello to smooth, manageable hair—even in Florida humidity. Softens texture, enhances shine, and cuts down styling time.', 1],
    ['Global Keratin Treatment, long hair', 200, 'Say goodbye to frizz and hello to smooth, manageable hair—even in Florida humidity. Softens texture, enhances shine, and cuts down styling time.', 1],
    ['Keratin Complex Treatment, long hair', 225, 'A customizable smoothing service that relaxes frizz and softens texture while maintaining natural body and movement.', 1],
    ['Keratin Complex curl enhancing treatment', 200, 'Enhances and defines your natural curls while eliminating frizz and unwanted bulk. Smooths the hair cuticle without straightening.', 1],
    ['Perm', 175, 'Long-lasting curls or waves for volume and texture.', 1],
  ]},
  {id:'extensions', title:'Luxury Length Lounge', sub:'Extensions, installs and move-ups', items:[
    ['Tape in Install, 2 packs', 375, 'Natural-looking length and volume with ultra-thin, medical-grade adhesive strips that lay flat against the scalp. Includes two packs of hair; if more is needed, it is priced at consultation.', 1],
    ['Butterfly Weft Install', 150, 'Seamless length, volume, and movement with a lightweight, flexible feel, customized to your head shape and hair density. Hair priced at consultation.', 1],
    ['Butterfly weft move up', 150, 'Keeps a beaded install looking natural. Schedule a move up every 6 to 8 weeks.', 1],
    ['Re-tape', 125, 'Installation and removal of hair tape, with thorough cleansing of the hair area. Priced per pack.', 1],
    ['Sew in move up', 150, 'Refresh and reposition your sew-in for comfort and a natural look.', 1],
    ['Hair feathers', 15, 'Vibrant hair feathers that add a playful and unique touch to your look.', 1],
    ['The Sparkle Strand', 2, 'Subtle, eye-catching shimmer strands that add a touch of magic and light-catching glow to your hair.', 1],
  ]},
  {id:'correction', title:'Color correction', sub:'Corrections and transformations', items:[
    ['Color correction Experience', 150, 'A strategic, multi-step process tailored to your hair’s history, condition, and goals, using Malibu C, K18 and L’Oréal Professionnel Metal Detox. Often completed over multiple sessions.', 1],
  ]},
  {id:'bundles', title:'Bundle packages', sub:'Color, cut and blowout together', items:[
    ['The signature glow-up', 185, 'Single process color and gloss for rich, uniform color from root to tip, with a precision cut and a luxurious blowout.', 0],
    ['Sunkissed Blend Bundle', 265, 'Partial Highlight, Gloss, Cut, and Blow Dry, designed to enhance your hair’s natural beauty.', 0],
    ['Liquid shine gloss and a blowout', 105, 'Liquid Shine Gloss with a luxurious blowout, perfect for weekends, getaways, or elevating your everyday style.', 0],
  ]},
  {id:'express', title:'Luxury express service', sub:'Quick color and smoothing', items:[
    ['10 min color', 75, 'Quick, efficient color for a busy lifestyle: vibrant, salon-quality color in just ten minutes.', 1],
    ['Grey blending gloss', 75, 'Seamlessly integrates shades of grey for a natural, elegant look, with a stylish transition as hair grows out.', 1],
    ['Express keratin', 100, 'Smooths and reduces frizz in a fraction of the time of a traditional keratin treatment.', 1],
  ]},
  {id:'addons', title:'Add-ons', sub:'Treatments and finishing touches', items:[
    ['K18', 25, '', 1],
    ['Shine Boost Gloss', 35, 'Enhance any service with a radiant finish.', 1],
    ['Base break', 55, 'A seamless transition between color applications in your highlight service.', 1],
    ['Scalp Detox Treatment', 25, 'Cleanses and revitalizes the scalp, removing buildup and impurities.', 1],
    ['Redken Acid Control treatment', 10, 'A five-minute conditioning treatment for texture and shine, ideal after any color service.', 1],
    ['Flat Iron / Curl Finish Upgrade', 15, 'Sleekness or beautiful curls, added to any blowout.', 1],
    ['Shampoo', 10, '', 1],
    ['Long and or thick hair', 25, 'For extremely long or extra thick hair, to cover the extra product and time.', 1],
  ]},
];

/* ---------- Shared page wiring (all pages) ---------- */
const LINKS = {
  book: SITE.bookingUrl,
  vagaro: SITE.vagaroUrl,
  tel: 'tel:' + SITE.phone.replace(/[^\d+]/g, ''),
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SITE.address + ', ' + SITE.city),
};
const money = n => '$' + n;

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-fill]').forEach(el => { el.textContent = SITE[el.dataset.fill] || ''; });
  document.querySelectorAll('[data-link]').forEach(el => {
    el.href = LINKS[el.dataset.link];
    if (/^https?:/.test(el.href) && !el.href.startsWith(location.origin)) { el.target = '_blank'; el.rel = 'noopener'; }
  });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  const hoursEl = document.getElementById('hours');
  if (hoursEl) {
    const today = new Date().getDay();
    hoursEl.innerHTML = SITE.hours.map(([d, t], i) => `<tr${i === today ? ' class="today"' : ''}><th scope="row">${d}</th><td>${t}</td></tr>`).join('');
  }

  const menu = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (menu && nav) {
    const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; };
    menu.onclick = () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
  }
});
