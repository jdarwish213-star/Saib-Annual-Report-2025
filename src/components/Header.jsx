
import { useEffect, useState } from "react";

import logo from "../assests/images/logo.png";
import arrowMenu from "../assests/images/arrow-menu.png";
import downloadIcon from "../assests/icons/icon-download.svg";
import menuIcon from "../assests/icons/icon-menu.svg";
import closeIcon from "../assests/icons/close.svg";

const menuItems = [
  "Overview",
  "Leadership",
  "Strategic Review",
  "Business Review",
  "Sustainability Review",
  "Financial Statments",
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const tab = menuOpen ? 0 : -1;

  return (
    <>
      {/* NORMAL HEADER */}
      <header className="header">
        <div className="header__inner">

          <button className="header__lang" type="button">
            <span>العربية</span>
            <img
              src={downloadIcon}
              alt=""
              className="header__lang-icon"
            />
          </button>

          <a href="/" className="header__logo">
            <img src={logo} alt="The Saudi Investment Bank" />
          </a>

          <button
            className="header__menu"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open menu"
          >
            <img
              src={menuIcon}
              alt=""
              className="header__menu-icon"
            />
            <span>Menu</span>
          </button>

        </div>
      </header>

      {/* FULL MENU PANEL */}
      <div
        className={`menu-panel ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >

        {/* WHITE NAVBAR */}
        <div className="menu-panel__top">
          <div className="header__inner">

            <button
              className="header__lang"
              type="button"
              tabIndex={tab}
            >
              <span>العربية</span>
              <img
                src={downloadIcon}
                alt=""
                className="header__lang-icon"
              />
            </button>

            <a href="/" className="header__logo" tabIndex={tab}>
              <img src={logo} alt="The Saudi Investment Bank" />
            </a>

            <button
              className="header__menu menu-panel__close"
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              tabIndex={tab}
            >
              <img
                src={closeIcon}
                alt=""
                className="menu-panel__close-icon"
              />
            </button>

          </div>
        </div>

        {/* ANIMATED ARROW */}
        <img
          src={arrowMenu}
          alt=""
          className="menu-panel__arrow"
        />

        {/* MENU LINKS */}
        <nav className="menu-panel__nav">
          {menuItems.map((item) => {
            const isOverview = item.toLowerCase() === "overview";

            return (
              <a
                key={item}
                href={isOverview ? "/" : "#"}
                className="menu-panel__link"
                tabIndex={tab}
                onClick={(e) => {
                  if (!isOverview) {
                    e.preventDefault();
                  }

                  setMenuOpen(false);
                }}
              >
                {item}
              </a>
            );
          })}
        </nav>

      </div>
    </>
  );
}
