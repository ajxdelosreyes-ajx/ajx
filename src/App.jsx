import { useEffect } from "react";
import { Link, NavLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import AccountDeletion from "./pages/AccountDeletion.jsx";
import Home from "./pages/Home.jsx";
import Privacy from "./pages/Privacy.jsx";
import Support from "./pages/Support.jsx";
import Terms from "./pages/Terms.jsx";
import { COMPANY } from "./site.js";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/support", label: "Support" },
];

function Shell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <a className="skip" href="#content">Skip to content</a>
      <header className="mast">
        <div className="wrap mast-inner">
          <NavLink className="mark" to="/" end>
            <span className="mark-name">AJX</span>
            <span className="mark-role">Information Technology Solutions</span>
          </NavLink>
          <nav aria-label="Primary">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="foot">
        <div className="wrap foot-inner">
          <span>{COMPANY}</span>
          <nav aria-label="Legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/account-deletion">Delete account</Link>
            <Link to="/terms">Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="account-deletion" element={<AccountDeletion />} />
        <Route path="support" element={<Support />} />
        <Route path="terms" element={<Terms />} />
      </Route>
    </Routes>
  );
}
