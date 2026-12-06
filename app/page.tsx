'use client';
import { useEffect, useRef, useState } from 'react';
import { Carousel, NavDropdown, PageMotion, WhyMarquee, FeatureArt, ParallaxArtwork, HeroArtwork } from './interactions';

const links = {
  download: 'https://family.co',
  Developers: [['Documentation', 'https://docs.family.co'], ['ConnectKit', 'https://family.co/connectkit'], ['GitHub', 'https://github.com/family']],
  Resources: [['Audit Report', 'https://family.co'], ['Changelog', 'https://family.co'], ['Blog', '#articles'], ['FAQs', 'https://family.co'], ['Press Kit', 'https://family.co']],
  Company: [['Contact', 'mailto:hello@family.co'], ['X (Twitter)', 'https://x.com/family'], ['Legal', 'https://family.co']],
};
function Icon({ name, className = '' }: { name: string; className?: string }) { return <img className={`icon ${className}`} src={`/icons/${name}.svg`} alt="" aria-hidden="true" />; }
function Artwork({ name, className = '', eager = false }: { name: string; className?: string; eager?: boolean }) { return <img className={className} src={`/images/${name}.png`} alt={name} loading={eager ? 'eager' : 'lazy'} />; }
function Button({ children = 'Check More', href = '#features', dark = false, outline = false, secondary = false }: { children?: React.ReactNode; href?: string; dark?: boolean; outline?: boolean; secondary?: boolean }) { return <a className={`button ${dark ? 'button-dark' : ''} ${outline ? 'button-outline' : ''} ${secondary ? 'button-demo' : ''}`} href={href}>{children}</a>; }
function Download({ dark = false }: { dark?: boolean }) { return <Button href={links.download} dark={dark}><span className="button-label">Download on Appstore</span><Icon name="appstore-svg" /></Button>; }
const features = [
  { title: 'Send & Receive', image: 'Send & Receive', text: 'Flawless essentials. Easily send tokens and collectibles with the fewest taps, or share your wallet address by simply scanning a personalized QR code to receive new assets.' },
  { title: 'Decentralized Swaps', image: 'Decentralized Swaps', text: 'Trade thousands of tokens with minimal fees, 24/7. Family ensures optimal prices from various exchanges so you can acquire the tokens you want, whenever you want them.' },
  { title: 'Full NFT Support', image: 'Full NFT Support', text: 'Experience NFTs in their intended format with our full rich media support. Interact with everything, including video, audio, images, and interactive content. The best collectors manage their collections in Family.' },
  { title: 'Maximum Privacy', image: 'Maximum Privacy', text: 'Explore web3 on your own terms, with no compromises on privacy or revealing more than you’re comfortable with. Family works with or without an email or phone number, letting you choose the experience that’s right for you.' },
  { title: 'Self-Custody', image: 'Self-Custody', text: 'Family is committed to delivering robust security with flexibility to suit your preferences. The self-custodial wallet prioritizes your control, giving you direct access to your private keys and sensitive data at all times.' },
  { title: 'WalletConnect Enabled', image: 'WalletConnect Enabled', text: 'Easily access decentralized apps with WalletConnect in Family. Simply pair your wallet with the built-in scanner, and enjoy seamless connectivity to a range of powerful applications across web3.' },
];
const articles = [
  { title: 'The Feature-Rich Crypto Wallet', image: 'The Feature-Rich Crypto Wallet', date: 'November 11, 2024', text: 'Avara, the parent company behind Aave Labs and Lens, introduces Family—a secure, beautifully designed crypto wallet.' },
  { title: 'Your Favorite Crypto Wallet', image: 'Your Favorite Crypto Wallet', date: 'December 31, 2024', text: 'Family is a fully self-custodial Ethereum wallet designed to make crypto easy for everyone. It offers features you’ll love.' },
  { title: 'Everything You Need to Known About The Merge', image: 'Everything You Need to Known About The Merge', date: 'September 15, 2022', text: 'An informative piece discussing Ethereum’s transition from Proof of Work to Proof of Stake, known as “The Merge”.' },
];
const testimonials = [
  { quote: 'Navigate the crypto world with ease, whether you’re a beginner or a pro.', name: 'Winata S.', handle: '@madamewinatas', initials: 'WS' },
  { quote: 'Your assets, your control. Experience top-tier security at every step.', name: 'Hanna', handle: '@montana', initials: 'H' },
  { quote: 'I was intimidated by crypto at first, but Family’s wallet turned it into something fun and approachable.', name: 'Gregor', handle: '@gregs', initials: 'G' },
];
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setMenuOpen(false); };
    const keyboard = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuToggle.current?.focus(); } };
    const viewport = window.matchMedia('(min-width: 768px)');
    const resized = () => { if (viewport.matches) setMenuOpen(false); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', keyboard);
    viewport.addEventListener('change', resized);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', keyboard); viewport.removeEventListener('change', resized); };
  }, [menuOpen]);
  return <>
    <PageMotion />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header data-intro="navbar" ref={header} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setMenuOpen(false); }} className="site-header container flex items-center justify-between">
      <a href="#" aria-label="Family homepage"><img className="logo" src="/icons/Family-Logo.svg" alt="Family" /></a>
      <nav className="desktop-nav flex items-center gap-8" aria-label="Main navigation">
        {(['Developers', 'Resources'] as const).map(group => <NavDropdown label={group} key={group}>{links[group].map(([label, href]) => <a key={label} href={href}>{label}</a>)}</NavDropdown>)}
        <a href="https://x.com/family">X (Twitter)</a>
      </nav>
      <div className="header-download"><Download dark /></div>
      <button ref={menuToggle} className="mobile-toggle" data-open={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name="mobile ic" /></button>
      <nav inert={!menuOpen} data-open={menuOpen} id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">{(['Developers', 'Resources', 'Company'] as const).map(group => <div key={group}><strong>{group}</strong>{links[group].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div>)}</nav>
    </header>
    <main id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-copy"><h1 data-intro="headline" id="hero-title">Your Trusted Partner for<br className="desktop-break" /> Secure and Simple Crypto</h1><p data-intro="body">Manage, trade, and secure your digital assets effortlessly with Family&apos;s user-friendly iOS wallet.</p><div data-intro="buttons" className="hero-actions flex flex-wrap gap-4"><Download /><a className="button button-demo" href="#features"><span className="button-label">Check Our Demo</span><Icon name="play-ic" /></a></div></div>
        <HeroArtwork />
      </section>
      <section className="why" aria-labelledby="why-title"><div className="why-copy"><h2 id="why-title">Why Choose<br />Family?</h2><p>Your crypto journey should feel simple from the start. With Family, you can send, swap, and explore with confidence, while keeping your assets in your hands.</p></div><WhyMarquee /><Artwork name="overview illustration" className="why-art" /></section>
      <section id="features" className="features container section-space" aria-labelledby="features-title"><h2 id="features-title" className="section-title">Send, receive, swap.<br />All in one place.</h2><div className="feature-grid">{features.map((f,i) => <article className={`feature feature-${i}`} key={f.title}><FeatureArt name={f.image} /><div className="feature-copy"><h3>{f.title}</h3><p>{f.text}</p></div></article>)}</div></section>
      <section id="nfts" className="spotlight container section-space"><div className="spotlight-copy"><h2>The best way to <br />experience NFTs</h2><p>View NFTs in their ideal intended format. Full rich media support no matter the type, from video and audio, to images and interactive.</p><div className="media-tags flex flex-wrap gap-4">{[['Images','image-ic'],['3D Models','box-ic'],['Interactive Models','steerwheel-ic'],['Video','video-ic'],['Audio','music-ic'],['AR Models','tv-ic']].map(([label,icon])=><span key={label}><Icon name={icon} />{label}</span>)}</div><Button href="https://family.co" /></div><ParallaxArtwork name="The best way to experience NFTs" /></section>
      <section id="wallets" className="spotlight wallets container section-space"><ParallaxArtwork name="Watch the wallets you care about" /><div className="spotlight-copy"><h2>Watch the wallets <br />you care about</h2><p>Keep up to date with unlimited wallets in view-only mode by entering an address or ENS name, and get real-time notifications on any new activity.</p><div className="wallet-tags flex flex-wrap gap-2">{['Watch Any Wallet', 'Rich Notifications', 'Fully Customizable'].map(label=><span key={label}><Icon name="checkicon-ic" />{label}</span>)}</div><Button href="https://family.co" /></div></section>
      <section className="pocket container section-space"><div className="banner-copy"><h2>Always with you.</h2><p>Pocket is Family&apos;s optional self-custody account service. It lets you manage your wallets with just an email/phone and passkey. No more complexity.</p><Button href="https://family.co" /></div><Artwork name="Always with you." className="pocket-art" /></section>
      <section id="articles" className="articles section-space" aria-labelledby="articles-title"><h2 id="articles-title" className="section-title container">Explore, Learn, and Grow <br />with Family</h2><Carousel id="article-track" label="Articles">{articles.map((a,i)=><article className="article-card" key={`${a.title}-${i}`}><Artwork name={a.image} /><div className="article-copy"><h3>{a.title}</h3><time>{a.date}</time><p>{a.text}</p><Button href="https://family.co">Read More</Button></div></article>)}</Carousel></section>
      <section id="reviews" className="testimonials section-space" aria-labelledby="testimonials-title">
        <h2 id="testimonials-title" className="section-title container">Become the Part of Family</h2>
        <div className="review-marquee" role="region" aria-label="Family reviews">
          <div className="review-marquee-track">
            {[0, 1].map(group => <div className="review-marquee-group" key={group} aria-hidden={group === 1 ? true : undefined} inert={group === 1}>
              {[...testimonials, ...testimonials].map((t, i) => <figure className={`testimonial-card ${group === 1 || i >= testimonials.length ? 'marquee-copy' : ''}`} key={`${t.name}-${i}`} aria-hidden={i >= testimonials.length ? true : undefined} inert={i >= testimonials.length}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><span className="avatar" aria-hidden="true">{t.initials}</span><div><strong>{t.name}</strong><span>{t.handle}</span></div><a href="https://x.com/family" aria-label={`View ${t.name}'s testimonial on X`}><Icon name="x-ic" /></a></figcaption>
              </figure>)}
            </div>)}
          </div>
        </div>
      </section>
      <section className="final-cta container section-space"><div className="banner-copy"><h2>Try It and Have <br />Incredible Fun!</h2><p>Family is a beautiful self-custody Ethereum wallet designed to make crypto easy for everyone.</p><Download /></div><Artwork name="Try It and Have Incredible Fun!" className="final-art" /></section>
    </main>
    <footer className="site-footer container"><div className="footer-brand"><a href="#" aria-label="Family homepage"><img className="logo" src="/icons/Family-Logo.svg" alt="Family" /></a><div className="socials flex gap-4">{[['x-ic','https://x.com/family','X'],['github-ic','https://github.com/family','GitHub'],['email-ic','mailto:hello@family.co','Email']].map(([icon,href,label])=><a key={label} href={href} aria-label={label}><Icon name={icon} /></a>)}</div></div>{(['Developers','Resources','Company'] as const).map(group=><div className="footer-column" key={group}><h4>{group}</h4>{links[group].map(([label,href])=><a href={href} key={label}>{label}</a>)}</div>)}</footer>
  </>;
}
