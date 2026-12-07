import { Link } from "react-router-dom";
import Page from "./Page.jsx";
import { COMPANY, EMAIL, PHONE, SUPPORT_MAIL, WHATSAPP } from "../site.js";

export default function Support() {
  return (
    <Page
      title={`Support — ${COMPANY}`}
    >
      <h1>Support</h1>
      <p className="lede">For help with an app from {COMPANY}, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or message <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">{PHONE}</a> on WhatsApp. Include the app name, the account email, and what you were trying to do.</p>

      <h2>What to include</h2>
      <ul>
        <li>The app name, Rewards Hub.</li>
        <li>Android version and a short description of what happened.</li>
        <li>Whether you need a password reset, a data question, or <Link to="/account-deletion">account deletion</Link>.</li>
      </ul>

      <div className="actions">
        <a className="button" href={SUPPORT_MAIL}>Email support</a>
        <a className="button quiet" href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE}</a>
        <Link className="button quiet" to="/account-deletion">Delete an account</Link>
      </div>

      <div className="note">
        <p>We aim to reply within 3 business days. A deletion request is completed within 30 days, as described on the account deletion page. This page does not ask you to sign in.</p>
      </div>
    </Page>
  );
}
