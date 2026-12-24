import Link from "next/link";
import { Search, Store, MessageCircle, Palette, ShieldCheck, ArrowRight, GraduationCap, ShoppingBag } from "lucide-react";

const categories = ["All","Fashion","Electronics","Food & Drinks","Books","Beauty","Services","Room essentials"];
const samples = [
  {name:"Campus essentials bundle",category:"Stationery",price:"GH₵ 85",tag:"Student pick",emoji:"📚",tone:"mint"},
  {name:"Everyday tote bag",category:"Fashion",price:"GH₵ 65",tag:"New arrival",emoji:"👜",tone:"cream"},
  {name:"Wireless headphones",category:"Electronics",price:"GH₵ 180",tag:"Popular",emoji:"🎧",tone:"blue"},
  {name:"Fresh snack box",category:"Food & Drinks",price:"GH₵ 45",tag:"Campus favourite",emoji:"🥐",tone:"peach"}
];
export default function Home() {
 return <main>
  <div className="topline"><span>THE UNIVERSITY OF GHANA COMMUNITY MARKETPLACE</span><span>Legon, Accra · Ghana</span></div>
  <header className="header wrap">
   <Link className="brand" href="/"><span className="brandmark">UG</span><span>MARKET<span className="gold">HUB</span><small>UNIVERSITY OF GHANA</small></span></Link>
   <nav><a href="#discover">Explore</a><a href="#how">How it works</a><a href="#sell">Sell on UG Hub</a></nav>
   <div className="head-actions"><Link className="login" href="/login">Log in</Link><Link className="button small" href="/register">Join the hub <ArrowRight size={15}/></Link></div>
  </header>
  <section className="hero">
   <div className="wrap hero-grid">
    <div className="hero-copy"><div className="eyebrow"><span className="dot"/> MADE FOR THE UG COMMUNITY</div>
     <h1>Your campus.<br/><em>Your marketplace.</em></h1>
     <p>Discover student-owned businesses, find what you need around campus, and connect directly with the people behind the products.</p>
     <div className="hero-actions"><a className="button" href="#discover">Explore marketplace <ArrowRight size={17}/></a><Link className="textlink" href="/register">Open your shop <span>↗</span></Link></div>
     <div className="trust"><span><ShieldCheck size={16}/> Community-first marketplace</span><span><GraduationCap size={16}/> Students & alumni</span></div>
    </div>
    <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card card-back"><span>DISCOVER</span><b>Campus<br/>finds.</b><i>✳</i></div><div className="art-card card-front"><div className="art-label">THE UG EDITION</div><div className="product-emoji">🛍️</div><strong>Good finds.<br/>Good people.</strong><span className="art-price">RIGHT HERE ON CAMPUS</span></div><div className="floating-tag">✦ Student-owned shops</div></div>
   </div>
  </section>
  <section className="search-strip wrap"><div><b>What are you looking for?</b><span>Search the UG community marketplace</span></div><form action="#discover"><Search size={19}/><input placeholder="Search products, shops or services"/><button>Search</button></form></section>
  <section className="section wrap" id="discover">
   <div className="section-head"><div><div className="eyebrow">THE MARKETPLACE</div><h2>Find your next <em>favourite.</em></h2><p>Explore products and services from the UG community.</p></div><Link className="textlink" href="/register">Become a seller ↗</Link></div>
   <div className="chips">{categories.map((c,i)=><button className={i===0?"chip active":"chip"} key={c}>{c}</button>)}</div>
   <div className="product-grid">{samples.map((p)=><article className="product" key={p.name}><div className={`product-image ${p.tone}`}><span className="product-tag">{p.tag}</span><span className="product-emoji-large">{p.emoji}</span><button className="heart" aria-label="Save item">♡</button></div><div className="product-meta">{p.category}</div><h3>{p.name}</h3><div className="product-bottom"><b>{p.price}</b><Link href="/login" aria-label={`View ${p.name}`}>View item ↗</Link></div></article>)}</div>
   <p className="demo-note">Preview items are sample content. Live listings appear after you connect Supabase and add products.</p>
  </section>
  <section className="feature-band" id="how"><div className="wrap"><div className="eyebrow light">MORE THAN A MARKETPLACE</div><h2>Built for how the<br/><em>UG community moves.</em></h2><div className="features">
   <div><Store/><h3>Your own shop</h3><p>Create a storefront, upload products, set your prices and manage your listings.</p></div>
   <div><MessageCircle/><h3>Talk it out</h3><p>Message buyers and sellers, make offers and agree on a price directly.</p></div>
   <div><Palette/><h3>Make it stand out</h3><p>Create simple product promo graphics with your product name, price and shop identity.</p></div>
  </div></div></section>
  <section className="seller-cta wrap" id="sell"><div><div className="eyebrow">HAVE SOMETHING TO SELL?</div><h2>Turn your side hustle<br/>into a <em>campus shop.</em></h2><p>Set up your shop and reach students and alumni across the UG community.</p><Link className="button" href="/register">Start selling <ArrowRight size={17}/></Link></div><div className="cta-stamp"><ShoppingBag size={42}/><b>MADE FOR<br/>THE MAKERS.</b><span>UG MARKET HUB</span></div></section>
  <footer><div className="wrap footer-inner"><Link className="brand footer-brand" href="/"><span className="brandmark">UG</span><span>MARKET<span className="gold">HUB</span><small>UNIVERSITY OF GHANA</small></span></Link><span>© {new Date().getFullYear()} UG Market Hub · Community-powered commerce</span><span>Open source · MIT licence</span></div></footer>
 </main>;
}