import { useEffect, useRef, useState } from 'react';
import './honeyNuts.css';

const CONFIG = { whatsapp: '', email: '', instagram: '', phoneDisplay: '', address: '' };
const IMG = {
  hero: '/honey-nuts-hero.png', story1: '/images/story-1.jpg', story2: '/images/story-2.jpg',
  classic: '/images/classic-nuts.jpg', honey: '/images/honey-nuts.jpg',
  g1: '/images/gallery-1.jpg', g2: '/images/gallery-2.jpg', g3: '/images/gallery-3.jpg',
  g4: '/images/gallery-4.jpg', g5: '/images/gallery-5.jpg', almonds: '/images/almonds.jpg',
  cashews: '/images/cashews.jpg', walnuts: '/images/walnuts.jpg', pumpkin: '/images/pumpkin-seeds.jpg',
  sunflower: '/images/sunflower-seeds.jpg', sesame: '/images/sesame-seeds.jpg',
  raisins: '/images/black-raisins.jpg', honeyIng: '/images/honey.jpg',
};
const ING = [
  ['almonds', 'Almonds'], ['cashews', 'Cashews'], ['walnuts', 'Walnuts'],
  ['pumpkin', 'Pumpkin Seeds'], ['sunflower', 'Sunflower Seeds'], ['sesame', 'Sesame Seeds'],
  ['raisins', 'Black Raisins'], ['honeyIng', 'Honey'],
];

export default function HoneyNutsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const say = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 4000);
  };
  const handleEnquiry = (event, message) => {
    event.preventDefault();
    if (CONFIG.whatsapp) {
      window.open(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    } else if (CONFIG.email) {
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Honey Nuts enquiry')}&body=${encodeURIComponent(message)}`;
    } else {
      say('Contact details coming soon. Add your WhatsApp number in CONFIG.');
    }
  };

  useEffect(() => {
    const page = document.querySelector('.honey-nuts-page');
    if (!page) return undefined;
    page.querySelectorAll('.ph[data-img]').forEach((slot) => {
      if (slot.querySelector('img')) return;
      const url = IMG[slot.dataset.img];
      if (!url) return;
      const image = new Image();
      image.alt = slot.dataset.alt || '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.onload = () => {
        slot.querySelector('span')?.remove();
        slot.prepend(image);
      };
      image.src = url;
    });
    const revealItems = [...page.querySelectorAll('.rv')];
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      }), { threshold: 0.12 });
      revealItems.forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }
    revealItems.forEach((element) => element.classList.add('in'));
    return undefined;
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="honey-nuts-page">

<header>
 <div className="wrap nav">
  <a className="logo" href="#top">WesternSpiera<small>Honey Nuts</small></a>
  <nav aria-label="Main">
   <ul id="menu" className={menuOpen ? "open" : ""} onClick={closeMenu}>
    <li><a href="#story">Our story</a></li><li><a href="#products">Products</a></li><li><a href="#ingredients">Ingredients</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#bulk">Bulk orders</a></li><li><a href="#faq">FAQ</a></li>
   </ul>
  </nav>
  <button className="burger" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={toggleMenu} aria-controls="menu"><i></i><i></i><i></i></button>
 </div>
</header>

<main id="top">
<section className="hero" aria-labelledby="h1">
 <div className="wrap">
  <div>
   <span className="tag"><b>&#10022;</b> A Little Goodness in Every Cup</span>
   <h1 id="h1">Small Cup. Big Nutrition.</h1>
   <p>Discover the delicious combination of nuts, seeds, raisins and golden honey.</p>
   <div className="cta">
    <a className="btn btn-honey" href="#products">Explore Our Products</a>
    <a className="btn btn-line" href="#" onClick={(event) => handleEnquiry(event, "I'd like to order Honey Nuts.")}>Order / Enquire Now</a>
   </div>
  </div>
  <div className="ph hero-image">
   <img src="/honey-nuts-hero.png" alt="Honey dripping over mixed nuts, seeds and black raisins in a snack cup" />
  </div>
 </div>
</section>

<section className="story beige" id="story">
 <div className="wrap">
  <div className="rv">
   <h2>A Simple Blend of Goodness</h2>
   <p className="lead">WesternSpiera Honey Nuts brings together a carefully selected combination of nuts, seeds and raisins in a convenient snack cup. Choose your favourite version, with or without honey.</p>
  </div>
  <div className="imgs rv">
   <div className="ph g"><img src="/honey-nuts-story-cup.png" alt="Snack cup filled with nuts, seeds and raisins" /></div>
   <div className="ph"><img src="/honey-nuts-story-pour.png" alt="Golden honey poured over a snack cup of mixed nuts" /></div>
  </div>
 </div>
</section>

<section id="products">
 <div className="wrap">
  <div className="sechead rv"><h2>Our Product Collection</h2><p>Same nuts, seeds and black raisins. You choose whether honey comes with them.</p></div>
  <div className="grid2">
   <article className="card classic rv">
    <div className="ph g"><img src="/honey-nuts-classic.png" alt="Classic Nuts cup with mixed nuts and seeds, without honey" /></div>
    <div className="b">
     <span className="pill">No added honey</span>
     <h3>Classic Nuts</h3>
     <p>A delicious combination of chopped almonds, cashews, walnuts, pumpkin seeds, sunflower seeds, sesame seeds and black raisins.</p>
     <ul><li>No added honey</li><li>Approximately 25g serving</li><li>Crunchy mixed nuts and seeds</li></ul>
     <a className="btn btn-dark" href="#" onClick={(event) => handleEnquiry(event, "I'd like to enquire about Classic Nuts.")}>Enquire about Classic Nuts</a>
    </div>
   </article>
   <article className="card honey rv">
    <div className="ph"><img src="/honey-nuts-product.png" alt="Honey Nuts cup with mixed nuts, seeds and golden honey" /></div>
    <div className="b">
     <span className="pill">With golden honey</span>
     <h3>Honey Nuts</h3>
     <p>The same delicious combination of nuts, seeds and black raisins, finished with golden honey.</p>
     <ul><li>Honey added to the mixture</li><li>Approximately 25&ndash;26g serving</li><li>Naturally sweet taste</li></ul>
     <a className="btn btn-honey" href="#" onClick={(event) => handleEnquiry(event, "I'd like to enquire about Honey Nuts.")}>Enquire about Honey Nuts</a>
    </div>
   </article>
  </div>
 </div>
</section>

<section className="green" id="ingredients">
 <div className="wrap">
  <div className="sechead rv"><h2>Real Ingredients. Simple Enjoyment.</h2></div>
  <div className="ings">{ING.map(([key, name], index) => <article className="ing rv" key={key}><div className={`ph ${index % 2 ? "" : "g"}`} data-img={key !== 'almonds' && key !== 'cashews' ? key : undefined} data-alt={name}>
   {key === 'almonds' ? <img src="/honey-nuts-almonds.png" alt="Almonds" /> : null}
   {key === 'cashews' ? <img src="/honey-nuts-cashews.png" alt="Cashews" /> : null}
   {key === 'walnuts' ? <img src="/honey-nuts-walnuts.png" alt="Walnuts" /> : null}
   {key === 'pumpkin' ? <img src="/honey-nuts-pumpkin-seeds.png" alt="Pumpkin seeds" /> : null}
   {key === 'sunflower' ? <img src="/honey-nuts-sunflower-seeds.png" alt="Sunflower seeds" /> : null}
   {key === 'sesame' ? <img src="/honey-nuts-sesame-seeds.png" alt="Sesame seeds" /> : null}
   {key === 'raisins' ? <img src="/honey-nuts-raisins.png" alt="Black and golden raisins" /> : null}
   {key === 'honeyIng' ? <img src="/honey-nuts-ingredient-honey.png" alt="Golden honey" /> : null}
   {!['almonds', 'cashews', 'walnuts', 'pumpkin', 'sunflower', 'sesame', 'raisins', 'honeyIng'].includes(key) ? <span>Photo: {name}</span> : null}
  </div><h3>{name}</h3></article>)}</div>
 </div>
</section>

<section id="why">
 <div className="wrap">
  <div className="sechead rv"><h2>Why Choose WesternSpiera Honey Nuts?</h2></div>
  <div className="why rv">
   <div><span className="ico"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.5 12h-11z"/><path d="M4 8h16M9 4h6"/></svg></span><p>Convenient snack portions</p></div>
   <div><span className="ico"><svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="4"/><circle cx="16" cy="9" r="4"/><circle cx="12" cy="16" r="4"/></svg></span><p>A combination of nuts and seeds</p></div>
   <div><span className="ico"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="8" height="12" rx="2"/><rect x="13" y="6" width="8" height="12" rx="2"/></svg></span><p>Two delicious product options</p></div>
   <div><span className="ico"><svg viewBox="0 0 24 24"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg></span><p>Carefully packed</p></div>
   <div><span className="ico"><svg viewBox="0 0 24 24"><path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19l8-8"/></svg></span><p>Simple, ingredient-focused snack</p></div>
  </div>
 </div>
</section>

<section className="beige" id="gallery">
 <div className="wrap">
  <div className="sechead rv"><h2>From Cup to Crunch</h2></div>
  <div className="gal rv">
   <div className="ph w g"><img src="/honey-nuts-gallery-mixed-nuts.png" alt="Close-up of almonds, cashews and walnuts" /></div>
   <div className="ph t"><img src="/honey-nuts-gallery-honey-pour.png" alt="Golden honey being poured into a glass jar" /></div>
   <div className="ph"><img src="/honey-nuts-gallery-cups.png" alt="Two transparent cups filled with mixed nuts and seeds" /></div>
   <div className="ph g gallery-ingredients-image"><img src="/honey-nuts-gallery-ingredients.png" alt="Nuts, seeds, raisins and honey arranged on a wooden surface" /></div>
   <div className="ph w"><img src="/honey-nuts-gallery-variants.png" alt="Classic Nuts and Honey Nuts cups displayed together" /></div>
  </div>
 </div>
</section>

<section className="green bulk" id="bulk">
 <div className="wrap">
  <h2 className="rv">Bring WesternSpiera Honey Nuts to Your Store</h2>
  <p className="lead rv">Interested in stocking our products at your shop, caf&eacute;, fitness centre or retail outlet? Contact us for wholesale and bulk order enquiries.</p>
  <div className="cta rv">
   <a className="btn btn-honey" href="#" onClick={(event) => handleEnquiry(event, "Hello, I own a shop and would like to stock Honey Nuts.")}>Shop owner enquiry</a>
   <a className="btn btn-line" href="#" onClick={(event) => handleEnquiry(event, "Hello, I'd like to place a bulk order for Honey Nuts.")}>Bulk order enquiry</a>
   <a className="btn btn-wa" href="#" onClick={(event) => handleEnquiry(event, "Hello WesternSpiera, I have an enquiry about Honey Nuts.")}>WhatsApp enquiry</a>
  </div>
 </div>
</section>

<section id="faq">
 <div className="wrap">
  <div className="sechead rv"><h2>Frequently Asked Questions</h2></div>
  <div className="faq rv">
   <details><summary>What are Honey Nuts?</summary><p>Honey Nuts are WesternSpiera snack cups filled with a blend of chopped nuts, seeds and black raisins, available with or without honey.</p></details>
   <details><summary>What ingredients are included?</summary><p>Almonds, cashews, walnuts, pumpkin seeds, sunflower seeds, sesame seeds and black raisins. The Honey Nuts version also has golden honey.</p></details>
   <details><summary>What is the difference between Classic Nuts and Honey Nuts?</summary><p>Classic Nuts has no added honey and a crunchy texture. Honey Nuts has the same mixture finished with golden honey for a naturally sweet taste.</p></details>
   <details><summary>What is the approximate serving weight?</summary><p>Classic Nuts is approximately 25g. Honey Nuts is approximately 25&ndash;26g.</p></details>
   <details><summary>Can shops place bulk orders?</summary><p>Yes. Shops, caf&eacute;s, fitness centres and retail outlets can send a wholesale or bulk enquiry through the buttons above.</p></details>
   <details><summary>How can I contact WesternSpiera?</summary><p>Use any enquiry button on this page to message us on WhatsApp, or write to us using the email in the footer.</p></details>
  </div>
 </div>
</section>
</main>

<footer>
 <div className="wrap">
  <div><a className="logo" href="#top">WesternSpiera</a><p style={{ marginTop: 8, maxWidth: "34ch" }}>Honey Nuts. Small cups of nuts, seeds and raisins, with or without honey.</p></div>
  <div><h3>Products</h3><ul><li><a href="#products">Classic Nuts</a></li><li><a href="#products">Honey Nuts</a></li><li><a href="#ingredients">Ingredients</a></li><li><a href="#bulk">Bulk orders</a></li></ul></div>
  <div><h3>Contact</h3><ul>
   <li><a href="#" onClick={(event) => handleEnquiry(event, "Hello WesternSpiera!")}>WhatsApp: <span data-slot="phone">+91 88383 47032</span></a></li>
   <li><a data-slot="mail" href="#" onClick={(event) => { event.preventDefault(); say("Email address coming soon."); }}>support@westernspiera.com</a></li>
  </ul></div>
  <p className="copy">&copy; <span id="yr">2026</span> WesternSpiera. All rights reserved.</p>
 </div>
</footer>

<div className="sticky"><a className="btn btn-honey" href="#" onClick={(event) => handleEnquiry(event, "I'd like to order Honey Nuts.")}>Order / Enquire</a><a className="btn btn-dark" href="#products">Products</a></div>
<a className="fab" href="#" onClick={(event) => handleEnquiry(event, "Hello WesternSpiera, I have an enquiry about Honey Nuts.")} aria-label="Enquire on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.2.1.3 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.400.3.200.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.1.5.200.5.300.1.200.1.800-.1 1.400z"/></svg></a>
<div className={`toast ${toast ? "on" : ""}`} role="status">{toast}</div>



    </div>
  );
}
