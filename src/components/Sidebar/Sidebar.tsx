import { useEffect, useRef, useState } from "react";

export default function Sidebar(){
   const sidebarRef = useRef<HTMLDivElement>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sidebarRef.current) return;

      const shouldStick = window.scrollY >= 150;

      if (shouldStick && !isStuck) {
        // capture width BEFORE sticking
        setWidth(sidebarRef.current.offsetWidth);
      }

      if (!shouldStick) {
        setWidth(null);
      }

      setIsStuck(shouldStick);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isStuck]);
    return(
        <aside className="col-12 col-md-12 col-xl-3">
                <div
                ref={sidebarRef}

                style={isStuck && width ? { width } : undefined}
                className={`sidebar box shadow pb-0 sticky-column ${
          isStuck ? "is_stuck" : ""
        }`}
                >
                  <div className="pb-3">
                    <div className="avatar avatar--180">
                      <img
                        src="/aphoto.jpg"
                        height="100%"
                        width="100%"
                        className="img-thumbnail rounded"
                      />
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="title title--h3 sidebar__user-name">
                      <span className="weight--500">Dileep</span> Kumar
                    </h3>
                    <div className="badge badge--light">
                      React Frontend Developer
                    </div>

                    <div className="social">
                      <a
                        className="social__link"
                        target="_blank"
                        href="https://github.com/dileepskb/"
                      >
                        <i className="fa fa-github"></i>
                      </a>
                      <a
                        className="social__link"
                        target="_blank"
                        href="https://www.linkedin.com/in/dileepskb350/"
                      >
                        <i className="fa fa-linkedin"></i>
                      </a>
                      <a
                        className="social__link"
                        target="_blank"
                        href="https://www.facebook.com/dileepskb350"
                      >
                        <i className="fa fa-facebook"></i>
                      </a>
                      <a
                        className="social__link"
                        target="_blank"
                        href="https://www.instagram.com/dileepskb350/"
                      >
                        <i className="fa fa-instagram"></i>
                      </a>
                    </div>
                  </div>

                  <div className="sidebar__info box-inner box-inner--rounded">
                    <ul className="contacts-block">
                      <li
                        className="contacts-block__item"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Birthday"
                      >
                        <i className="font-icon icon-calendar"></i>19 Oct, 2024
                      </li>
                      <li
                        className="contacts-block__item"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Address"
                      >
                        <i className="font-icon icon-location"></i>Gurgaon,
                        India
                      </li>
                      <li
                        className="contacts-block__item"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="E-mail"
                      >
                        <a href="mailto:example@mail.com">
                          <i className="font-icon icon-envelope"></i>
                          dileepskb350@mail.com
                        </a>
                      </li>
                      <li
                        className="contacts-block__item"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Phone"
                      >
                        <i className="font-icon icon-phone"></i>+91 7668366582
                      </li>
                    </ul>

                    <a className="btn" href="#">
                      <i className="font-icon icon-download"></i> Download CV
                    </a>
                  </div>
                </div>
              </aside>
    )
}