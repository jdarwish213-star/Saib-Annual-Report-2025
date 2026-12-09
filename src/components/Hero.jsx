
import { useEffect, useRef } from "react";

import heroBg from "../assests/images/hero.png";
import arrowUp from "../assests/icons/top-arrow.svg";
import arrowLeft from "../assests/icons/left-arrow.svg";
import arrowRight from "../assests/icons/right-arrow.svg";

import partners from "../assests/icons/parteners.svg";
import globe from "../assests/icons/globe.svg";
import facebook from "../assests/icons/facebook.svg";
import instagram from "../assests/icons/instgram.svg";
import xIcon from "../assests/icons/x.svg";
import linkedin from "../assests/icons/Linkend.svg";
import youtube from "../assests/icons/youtube.svg";
import arrowOverview from "../assests/images/arrow-overview.png";

const socials = [
  { icon: partners, label: "Partners", href: "#" },
  { icon: globe, label: "Website", href: "#" },
  { icon: facebook, label: "Facebook", href: "#" },
  { icon: instagram, label: "Instagram", href: "#" },
  { icon: xIcon, label: "X", href: "#" },
  { icon: linkedin, label: "LinkedIn", href: "#" },
  { icon: youtube, label: "YouTube", href: "#" },
];

const Hero = () => {
  const heroRef = useRef(null);
  const socialRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;

      // نهاية قسم Hero بالنسبة للشاشة
      const heroBottom = hero.getBoundingClientRect().bottom;

      // الشريط الأصفر فقط يتحرك مع نهاية Hero
      const bar = socialRef.current;

      if (bar) {
        const barBottom = 333 + bar.offsetHeight;
        const barShift = Math.min(0, heroBottom - barBottom);

        bar.style.transform = `translateY(${barShift}px)`;
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <section
        ref={heroRef}
        className="hero"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
       <div className="hero__overview-arrow-track">
  <img
    src={arrowOverview}
    alt=""
    className="hero__overview-arrow"
  />
</div>

        <div className="hero__content">
          <h1 className="hero__title">Overview</h1>
          <button className="hero__btn">
            Download PDF
          </button>
        </div>

        {/* Social bar */}
        <aside ref={socialRef} className="social">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="social__item"
              aria-label={s.label}
            >
              <img src={s.icon} alt="" />
            </a>
          ))}
        </aside>
      </section>

      {/* Fixed arrows - خارج قسم Hero */}
      <div className="hero__arrows">
        <button
          className="hero__arrow hero__arrow--up"
          aria-label="Up"
           onClick={() => window.scrollTo({
    top: 0,
    behavior: "smooth"
  })}
        >
          <img src={arrowUp} alt="" />
        </button>

        <button
          className="hero__arrow hero__arrow--left"
          aria-label="Previous"
        >
          <img src={arrowLeft} alt="" />
        </button>

        <button
          className="hero__arrow hero__arrow--right"
          aria-label="Next"
        >
          <img src={arrowRight} alt="" />
        </button>
      </div>
    </>
  );
};

export default Hero;
