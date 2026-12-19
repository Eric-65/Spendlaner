import { useState } from 'react';
import Nav from '../components/Nav.jsx';
import Footer from '../components/Footer.jsx';
import Button from '../components/Button.jsx';
import SectionLabel from '../components/SectionLabel.jsx';
import Counter from '../components/Counter.jsx';
import ImageFrame from '../components/ImageFrame.jsx';
import Accordion from '../components/Accordion.jsx';
import Avatars from '../components/Avatars.jsx';
import SlotLabel from '../components/SlotLabel.jsx';
import Picture from '../components/Picture.jsx';
import { imageSlots } from '../lib/imageSlots.js';
import Tag from '../components/Tag.jsx';
import { Segmented } from '../components/Toggle.jsx';
import Starfield from '../components/marketing/Starfield.jsx';
import {
  avatars,
  builtOn,
  faqs,
  features,
  services,
  steps,
} from '../components/marketing/content.js';
import s from './Home.module.css';

const DOCS_URL = '#docs'; // TODO: real docs URL

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <BuiltOn />
        <HowItWorks />
        <Features />
        <Services />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className={`${s.hero} tone-dark`} aria-labelledby="hero-title">
      {imageSlots['hero-aurora'].ready ? (
        <Picture
          slot="hero-aurora"
          alt=""
          priority
          sizes="(max-aspect-ratio: 2/1) 200vh, 100vw"
          className={s.heroPhoto}
          imgClassName={s.heroPhotoImg}
        />
      ) : (
        <>
          <div className={s.arc} aria-hidden="true" />
          <SlotLabel slot="hero-aurora" className={s.heroSlot} />
        </>
      )}
      <Starfield className={s.stars} density={0.00008} />
      <div className={s.scrim} aria-hidden="true" />
      <div className={`container ${s.heroInner}`}>
        <p className={s.wordmark} aria-hidden="true">
          Spendlaner
        </p>
        <h1 id="hero-title" className={s.heroTitle}>
          Spending lanes for AI agents on Stellar.
        </h1>
        <p className={s.heroSub}>
          Set what each agent may pay, where, and how much. Anything above your limit waits for your
          tap.
        </p>
        <div className={s.ctaRow}>
          <Button to="/app/connect" arrow>
            Open the dashboard
          </Button>
          <Button href={DOCS_URL} variant="ghost">
            Read the docs
          </Button>
        </div>
        <Avatars people={avatars} label="Built on OpenZeppelin smart accounts and x402" />
      </div>
    </section>
  );
}

function BuiltOn() {
  return (
    <section className="section tone-light" aria-labelledby="built-title">
      <div className="container">
        <SectionLabel>Built on</SectionLabel>
        <h2 id="built-title" className={s.h2}>
          Open tools, not a closed platform.
        </h2>
        <ul className={s.logoGrid}>
          {builtOn.map((b) => (
            <li key={b.name} className={s.logoTile}>
              <span className={s.logoName}>{b.name}</span>
              <span className={s.logoNote}>{b.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  const collage = [
    {
      slot: 'how-1',
      hue: 20,
      alt: 'A smiling woman in a red beanie in front of a colourful pop-art wall',
    },
    { slot: 'how-2', hue: 200, alt: 'An open laptop glowing with vivid colour' },
    { slot: 'how-3', hue: 300, alt: 'A hand tapping a phone screen' },
    {
      slot: 'how-4',
      hue: 120,
      alt: 'Three people working together at a sunny table with a laptop',
    },
  ];
  return (
    <section id="how" className="section tone-white" aria-labelledby="how-title">
      <div className="container">
        <SectionLabel>How it works</SectionLabel>
        <h2 id="how-title" className={s.h2}>
          Three steps from a loose key to a safe lane.
        </h2>
        <div className={s.collage}>
          {collage.map((c) => (
            <ImageFrame key={c.slot} slot={c.slot} hue={c.hue} alt={c.alt} />
          ))}
        </div>
        <ol className={s.steps}>
          {steps.map((st, i) => (
            <li key={st.title} className={s.step}>
              <Counter value={i + 1} total={steps.length} />
              <h3 className={s.h3}>{st.title}</h3>
              <p className="muted">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="section tone-black" aria-labelledby="features-title">
      <div className="container">
        <SectionLabel>Features</SectionLabel>
        <h2 id="features-title" className={s.h2}>
          What a lane can do
          <Counter value={features.length} />
        </h2>
        <ul className={s.featureGrid}>
          {features.map((f) => (
            <li key={f.title} className={s.feature}>
              <ImageFrame slot={f.slot} hue={f.hue} alt={f.alt} />
              <div className={s.featureBody}>
                <h3 className={s.h3}>{f.title}</h3>
                <p className="muted">{f.stat}</p>
                <div className={s.tags}>
                  {f.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section tone-light" aria-labelledby="rules-title">
      <div className={`container ${s.servicesWrap}`}>
        <div>
          <SectionLabel>Rules</SectionLabel>
          <h2 id="rules-title" className={s.h2}>
            Every rule your agents need.
          </h2>
        </div>
        <Accordion items={services} icon="plus" size="lg" />
      </div>
    </section>
  );
}

function Pricing() {
  const [period, setPeriod] = useState('monthly');
  const yearly = period === 'yearly';
  return (
    <section id="pricing" className="section tone-white" aria-labelledby="pricing-title">
      <div className="container">
        <SectionLabel>Pricing</SectionLabel>
        <div className={s.pricingHead}>
          <h2 id="pricing-title" className={s.h2}>
            Two ways to start
          </h2>
          <Segmented
            label="Billing period"
            value={period}
            onChange={setPeriod}
            options={[
              { value: 'monthly', label: 'Monthly' },
              { value: 'yearly', label: 'Yearly' },
            ]}
          />
        </div>
        <div className={s.plans}>
          <article className={`${s.plan} tone-light`}>
            <h3 className={s.h3}>Free on testnet</h3>
            <p className={s.price}>
              0 <span>USDC</span>
            </p>
            <ul className={s.planList}>
              <li>Unlimited agents and lanes on testnet</li>
              <li>Approval lane with passkeys</li>
              <li>SDK, MCP server and REST sidecar</li>
            </ul>
            <Button to="/app/connect" arrow>
              Start on testnet
            </Button>
          </article>
          <article className={`${s.plan} tone-dark`}>
            <h3 className={s.h3}>Pro for teams</h3>
            {/* TODO: placeholder price, not decided */}
            <p className={s.price}>
              {yearly ? '490' : '49'} <span>USDC / {yearly ? 'year' : 'month'}</span>
            </p>
            <ul className={s.planList}>
              <li>Crew budgets across many agents</li>
              <li>Alerts by email and webhook</li>
              <li>Longer spend history and CSV export</li>
            </ul>
            <Button href="mailto:hello@spendlaner.example" arrow>
              Join the waitlist
            </Button>
            <p className={s.planNote}>Placeholder pricing. Mainnet plans come after the audit.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section tone-light" aria-labelledby="faq-title">
      <div className={`container ${s.servicesWrap}`}>
        <div>
          <SectionLabel>Questions</SectionLabel>
          <h2 id="faq-title" className={s.h2}>
            Good questions
            <Counter value={faqs.length} />
          </h2>
        </div>
        <Accordion items={faqs} numbered />
      </div>
    </section>
  );
}
