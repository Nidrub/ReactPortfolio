import React, { useRef, useState } from "react";
import "./NavigationBar.css";
function NavigationBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  // Handle menu toggle
  const handleToggle = () => setMenuOpen((prev) => !prev);

  // Handle smooth scroll
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    setMenuOpen(false); // close the menu always

    if (targetId.startsWith("#")) {
      e.preventDefault();
      if (targetId === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const target = document.querySelector(targetId) as HTMLElement | null;
        if (target && headerRef.current) {
          const headerHeight = headerRef.current.offsetHeight - 3;
          const topPos = target.offsetTop - headerHeight;
          window.scrollTo({ top: topPos, behavior: "smooth" });
        }
      }
    }
  };

  return (
    <header ref={headerRef}>
      <div className="header-container">
        <div id="logo">
          <h1>RR</h1>
        </div>
        <button
          className={`hamburger-icon ${menuOpen ? "open" : ""}`}
          aria-label="Toggle Menu"
          onClick={handleToggle}
        >
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </button>

        <div id="navigation" ref={navRef} className={menuOpen ? "active" : ""}>
          <nav>
            <ul id="navbar">
              <li>
                <a
                  href="#"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleNavClick(e, "#")
                  }
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleNavClick(e, "#about")
                  }
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleNavClick(e, "#projects")
                  }
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleNavClick(e, "#contact")
                  }
                >
                  Contact Me
                </a>
              </li>
            </ul>
          </nav>
          <nav id="nav-social">
            <li>
              <a
                href="https://www.linkedin.com/in/ruben-rodriguez1/"
                target="_blank"
                rel="noreferrer"
              >
                <i className="devicon-linkedin-plain"></i>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Nidrub"
                target="_blank"
                rel="noreferrer"
              >
                <i className="devicon-github-original"></i>
              </a>
            </li>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default NavigationBar;
