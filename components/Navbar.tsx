import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Welcome", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Map", href: "/map" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <>
      <style>{`
        .site-nav {
          position: fixed;
          top: 0;
          right: 50%;
          transform: translateX(50%);
          margin-right: calc(-240px);
          z-index: 500;
          display: flex;
          gap: 0;
        }
        @media (max-width: 480px) {
          .site-nav {
            right: 0;
            margin-right: 0;
            transform: none;
          }
        }
        .site-nav-link {
          background: #0d0d0d;
          border: 2px solid #f2efe8;
          border-top: none;
          border-right: none;
          padding: 8px 14px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 8px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #f2efe8;
          text-decoration: none;
          transition: color 0.2s, border-color 0.2s;
          cursor: pointer;
        }
        .site-nav-link:last-child {
          border-right: none;
        }
        .site-nav-link:hover,
        .site-nav-link.active {
          color: #cc0000;
          border-color: #cc0000;
        }
      `}</style>
      <nav className="site-nav">
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={`site-nav-link ${location.pathname === item.href ? "active" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
