import { Link } from "react-router-dom";
import Page from "./Page.jsx";
import { COMPANY, DELETE_MAIL, EMAIL } from "../site.js";

export default function AccountDeletion() {
  return (
    <Page
      title={`Delete your account — ${COMPANY}`}
    >
      <h1>Delete your account</h1>
      <p className="lede">Use this page to ask {COMPANY} to delete your Rewards Hub account. You do not need to reinstall the app or sign in on this website.</p>

      <h2>How to request deletion</h2>
      <ol className="steps">
        <li>Send an email to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> from the email address on the account, if you still have access to it.</li>
        <li>Use the subject line <strong>Delete my account</strong>.</li>
        <li>In the message, name Rewards Hub and the email address on the account. If you used a display name, include that too.</li>
        <li>We confirm by reply, then delete the account. You can also use the button below. It opens your email app with the subject and a short form already filled in.</li>
      </ol>
      <div className="actions">
        <a className="button" href={DELETE_MAIL}>Email a deletion request</a>
        <Link className="button quiet" to="/privacy">Read the privacy policy</Link>
      </div>

      <h2>If the app is still installed</h2>
      <p>If Rewards Hub is still installed, open Settings, then Account, then Delete account. Email still works if you cannot sign in.</p>

      <h2>What we delete</h2>
      <ul>
        <li>The login for that app (email and authentication record).</li>
        <li>The profile name tied to that login.</li>
        <li>The mobile number, address, membership code, points, stamp cards, and reviews tied to that login.</li>
      </ul>

      <h2>What we may keep, and for how long</h2>
      <ul>
        <li>Security logs that do not identify the deleted profile, for up to 12 months, to investigate abuse.</li>
        <li>Records a shop must keep for tax or accounting, where the law requires it. Those records are not used to restore the deleted login or to contact you.</li>
      </ul>
      <div className="note warn">
        <p>We complete a deletion request within 30 days of a clear email that names the Rewards Hub account. Deleting an account is permanent.</p>
      </div>

      <h2>If you cannot use the account email</h2>
      <p>Write from another address and include any detail that shows the account is yours, such as the approximate date you registered and the name on the profile. We may ask a short follow-up question before deleting, so we do not remove someone else’s account.</p>
    </Page>
  );
}
