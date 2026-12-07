import { Link } from "react-router-dom";
import Page from "./Page.jsx";
import { ACCOUNT_DELETION, COMPANY, EMAIL } from "../site.js";

export default function Terms() {
  return (
    <Page
      title={`Terms — ${COMPANY}`}
    >
      <h1>Terms of use</h1>
      <p className="lede">These terms apply when you create an account or use Rewards Hub, published by {COMPANY}. The <Link to="/privacy">privacy policy</Link> explains the data the app handles.</p>

      <h2>The account is yours to close</h2>
      <p>You must give accurate account information and keep the sign-in to yourself. You can stop using the app at any time. You can delete the account by following the <a href={ACCOUNT_DELETION}>Rewards Hub account deletion page</a>. We may suspend an account that is used to break the law or to disrupt the service.</p>

      <h2>What Rewards Hub is</h2>
      <p>Rewards Hub is a member app for shop points and stamp cards. Points and stamp cards are shop rewards. They are not a deposit, a wallet, or cash held by {COMPANY}.</p>

      <h2>Your content</h2>
      <p>You keep ownership of the records you enter. You give {COMPANY} permission to store and display that content so the app can function for you, and to delete it when you delete the account or when these terms end.</p>

      <h2>Acceptable use</h2>
      <p>Do not use Rewards Hub to post an unlawful review, to access another person’s account, or to probe or overload the service.</p>

      <h2>The service can change</h2>
      <p>Apps are provided as available. Features can change between versions. To the extent the law allows, {COMPANY} is not liable for lost profits or lost records beyond the amount you paid for the app in the three months before the claim. If you paid nothing, that cap is zero. This does not limit liability that the law of the Philippines does not allow us to limit.</p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of the Republic of the Philippines. Notices and questions go to {COMPANY}, L1 B15, Triumph, Diamond Crest Village, San Manuel, San Jose del Monte, Bulacan, or to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </Page>
  );
}
