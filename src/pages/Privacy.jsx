import { Link } from "react-router-dom";
import Page from "./Page.jsx";
import { COMPANY, EMAIL, PHONE, WHATSAPP } from "../site.js";

export default function Privacy() {
  return (
    <Page
      title={`Privacy policy — ${COMPANY}`}
    >
      <h1>Privacy policy</h1>
      <p className="lede">Effective 7 December 2026. This policy covers Rewards Hub (<code>com.rewardshub.customer</code>), published by {COMPANY}.</p>

      <h2>Who we are</h2>
      <p>{COMPANY} is a sole proprietorship in San Jose del Monte, Bulacan, Philippines. The business address is L1 B15, Triumph, Diamond Crest Village, San Manuel, San Jose del Monte, Bulacan. For privacy requests, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or message <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">{PHONE}</a> on WhatsApp.</p>

      <h2>Data we collect</h2>
      <p>We collect only what the app needs to run the feature you use. We do not sell personal information. We do not use it for third-party advertising, and Rewards Hub does not use the Android advertising ID for ads.</p>
      <ul>
        <li><strong>Account.</strong> Name, email address, Philippine mobile number, address, and a user id created when you register or sign in. Password is stored by the authentication service as a credential, not as plain text in the app.</li>
        <li><strong>Loyalty records.</strong> Points, stamp cards, and reviews you write about a shop.</li>
        <li><strong>App activity.</strong> The membership and redemption activity needed to show your own balances and perks.</li>
      </ul>
      <p>Rewards Hub does not ask for your camera, photos, contacts, location, or microphone. We do not collect data from children.</p>

      <h2>Why we use it</h2>
      <p>We use this data to create and keep your account, show your points and stamp cards, let a shop recognize your membership, publish a review you choose to write, and answer a support or deletion request. The purpose is app functionality. We do not use the data to track you across other companies’ apps.</p>

      <h2>Who else processes it</h2>
      <p>Account and loyalty data is sent over HTTPS to Supabase, which stores it so the app can sign you in and keep your records. We do not sell data to data brokers, and we do not share it with advertisers.</p>
      <p>We may disclose information if the law requires it, or to protect the service against abuse. A security log of that kind is not used to rebuild a deleted profile for product features.</p>

      <h2>How long we keep it</h2>
      <p>We keep account data and the records tied to it while the account exists. When you delete the account, we delete the login and the personal records tied to it. Security logs that do not identify the deleted profile may be kept for up to 12 months. We may keep a record we are required to keep by law, such as a tax or accounting record a shop must retain, without using it to restore the deleted login.</p>

      <h2>Deletion and other requests</h2>
      <p>You can ask us to delete your account without opening the app. The steps, what is removed, and what may remain are on the <Link to="/account-deletion">account deletion page</Link>. You can also email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> to ask for a copy of the account data we hold, or to correct a name or email on the account.</p>

      <h2>Children</h2>
      <p>Rewards Hub is not directed at children under 13, and we do not knowingly create accounts for them. If you believe a child has given us personal information, email us and we will delete it.</p>

      <h2>Security</h2>
      <p>Data is encrypted in transit (HTTPS). Access to production data is limited to operating Rewards Hub. No method of storage is perfect; if we learn of a breach that affects your account, we will notify you where the law requires it.</p>

      <h2>Changes</h2>
      <p>If this policy changes in a way that matters, we will update the date at the top of this page. The version dated 7 December 2026 is the one to use in Google Play Console for apps that link here.</p>
    </Page>
  );
}
