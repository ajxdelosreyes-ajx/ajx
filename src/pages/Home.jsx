import { useEffect } from "react";
import { ACCOUNT_DELETION, COMPANY, EMAIL, PHONE, PRODUCT_HOME, WHATSAPP } from "../site.js";

export default function Home() {
  useEffect(() => {
    document.title = COMPANY;
  }, []);

  return (
    <main className="home" id="content" tabIndex={-1}>
      <div className="wrap">
        <p className="place">San Jose del Monte, Bulacan</p>
        <h1>{COMPANY}</h1>
        <p className="lead">We publish Rewards Hub for shops and their members. The business is a sole proprietorship based in San Jose del Monte.</p>

        <section className="block" aria-labelledby="products-heading">
          <h2 id="products-heading">Products</h2>
          <div className="cards">
            <article className="card">
              <div className="card-title">
                <h3>Rewards Hub</h3>
                <a className="icon-link" href={PRODUCT_HOME} aria-label="Open the Rewards Hub website">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 3h6v6" />
                    <path d="M10 14 21 3" />
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </a>
              </div>
              <p>A member app for shop points and stamp cards. A person creates an account, shows a membership code for the shop to scan, and redeems a perk at that shop. Points are shop rewards. They are not cash.</p>
              <a className="more" href={ACCOUNT_DELETION}>Delete a Rewards Hub account</a>
            </article>
          </div>
        </section>

        <section className="block" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <div className="cards contact">
            <article className="card">
              <h3>Visit</h3>
              <address>
                L1 B15, Triumph
                <br />
                Diamond Crest Village
                <br />
                San Manuel, San Jose del Monte
                <br />
                Bulacan, Philippines
              </address>
            </article>
            <article className="card">
              <h3>WhatsApp</h3>
              <a className="button" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{PHONE}</a>
            </article>
            <article className="card">
              <h3>Email</h3>
              <a className="button" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
