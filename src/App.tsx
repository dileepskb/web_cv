import "./App.css";
import ExpBox from "./components/ExpBox/ExpBox";
import ImageScroll from "./components/ImageScroll/ImageScroll";
import Sidebar from "./components/Sidebar/Sidebar";

function App() {
  return (
    <>
      <div id="about">
        <main className="main">
          <div className="container gutter-top">
            <div className="row sticky-parent">
              <Sidebar />

              <div className="col-12 col-md-12 col-xl-9">
                <div className="inner-menu">
                  <ul className="nav">
                    <li className="nav__item">
                      <a className="active" href="#about">
                        About
                      </a>
                    </li>
                    {/* <li className="nav__item">
                        <a href="resume.html">Resume</a>
                      </li> */}
                    <li className="nav__item">
                      <a href="#objective">Objective</a>
                    </li>
                    <li className="nav__item">
                      <a href="#career">Career Summary</a>
                    </li>
                    <li className="nav__item">
                      <a href="#experience">Experience</a>
                    </li>
                    <li className="nav__item">
                      <a href="#portfolio">Portfolio</a>
                    </li>
                    {/* <li className="nav__item">
                        <a href="blog.html">Blog</a>
                      </li> */}
                    <li className="nav__item">
                      <a href="contact.html">Contact</a>
                    </li>
                  </ul>
                </div>
                <div className="box shadow pb-0">
                  {/* <div className="circle-menu">
                    <div className="hamburger">
                      <div className="line"></div>
                      <div className="line"></div>
                      <div className="line"></div>
                    </div>
                  </div> */}
                  {/* <div className="inner-menu js-menu">
                    <ul className="nav">
                      <li className="nav__item">
                        <a className="active" href="about.html">
                          About
                        </a>
                      </li>
                      <li className="nav__item">
                        <a href="resume.html">Resume</a>
                      </li>
                      <li className="nav__item">
                        <a href="portfolio.html">Portfolio</a>
                      </li>
                      <li className="nav__item">
                        <a href="blog.html">Blog</a>
                      </li>
                      <li className="nav__item">
                        <a href="contact.html">Contact</a>
                      </li>
                    </ul>
                  </div> */}

                  <div className="pb-0 pb-sm-2">
                    <h2 className="title title--h1  title--center first-title title__separate">
                      About Me
                    </h2>
                    <p>
                      I am a Senior Frontend Developer with 9 years of web
                      development experience and 6+ years specializing in
                      React.js and Next.js. Proven expertise in building
                      scalable, high-performance, and SEO-optimized user
                      interfaces. Experienced in leading frontend teams,
                      designing reusable component systems, and collaborating
                      with cross-functional teams to deliver production-ready
                      applications.
                    </p>
                  </div>

                  <div className="box-inner pb-0">
                    <h2 className="title title--h3 title--center">What I'm Doing</h2>
                    <div className="row">
                      <div className="col-12 col-lg-6">
                        <div className="case-item box box__second">
                          <img
                            className="case-item__icon"
                            src="/icons/icon-design.svg"
                            alt=""
                          />
                          <div>
                            <h3 className="title title--h5">UI Developer</h3>
                            <p className="case-item__caption">
                              UI Developer focused on responsive design,
                              reusable components, and high-quality user
                              interface implementation. <br />
                              Using HTML, CSS
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-lg-6">
                        <div className="case-item box box__second">
                          <img
                            className="case-item__icon"
                            src="/icons/icon-dev.svg"
                            alt=""
                          />
                          <div>
                            <h3 className="title title--h5">
                              Frontend Developer
                            </h3>
                            <p className="case-item__caption">
                              Frontend Developer skilled in React.js, Next.js,
                              and TypeScript, focused on building scalable,
                              responsive, and high-performance web applications.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-lg-6">
                        <div className="case-item box box__second">
                          <img
                            className="case-item__icon"
                            src="/icons/icon-photo.svg"
                            alt=""
                          />
                          <div>
                            <h3 className="title title--h5">
                              Backend Developer
                            </h3>
                            <p className="case-item__caption">
                              Backend Developer with strong API and database
                              expertise, supporting modern frontend applications
                              with reliable, secure, and high-performance
                              backend services.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-lg-6">
                        <div className="case-item box box__second">
                          <img
                            className="case-item__icon"
                            src="/icons/icon-app.svg"
                            alt=""
                          />
                          <div>
                            <h3 className="title title--h5">Mobile Apps</h3>
                            <p className="case-item__caption">
                              Mobile App Developer experienced in building React
                              Native applications with real-time features, API
                              integration, and scalable architecture.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-danger-subtle p-4">
                  <div className="pb-0 pb-sm-2 " id="objective">
                    <h2 className="title title--h1 title--center first-title title__separate ">
                      Objective
                    </h2>
                    <p className="">
                      As a modern front-end developer, my role is to build the
                      visual and interactive elements of websites and
                      applications that users engage with. By utilizing web
                      languages like ReactJS, Redux, Material UI, TypeScript,
                      HTML, CSS, Bootstrap, and JavaScript, I create seamless
                      and engaging user experiences. My aim is to work in a
                      well-managed organization that provides opportunities for
                      personal and professional growth. I am seeking a
                      fulfilling career that allows me to utilize my skills,
                      gain valuable experience, and make meaningful
                      contributions to the growth of the company.
                    </p>
                  </div>
                </div>
                <div className="bg-white p-4">
                  <div className="pb-0 pb-sm-2" id="career">
                    <h2 className="title title--h1 title--center first-title title__separate">
                      Career Summary
                    </h2>
                    <div className="careerbox">
                    <div
                     className="row "
                    >
                      <div className="col-sm-6 ">
                         <ul className="career_item">
                        <li><span>Total Experience: 9 Years (IT Industry)</span></li>
                        <li><span>Frontend (React.js, Next.js): 6+ Years</span></li>
                        <li><span>Team Leadership: 3 Years</span></li>
                        <li><span>Full Stack Exposure (Node.js): 4 Years</span></li>
                        <li><span>CMS & PHP Background: Early Career</span></li>
                      </ul>
                      </div>
                      <div className="col-sm-6">
                        <ul className="career_item">
                        <li><span>Total Experience: 9 Years (IT Industry)</span></li>
                        <li><span>Frontend (React.js, Next.js): 6+ Years</span></li>
                        <li><span>Team Leadership: 3 Years</span></li>
                        <li><span>Full Stack Exposure (Node.js): 4 Years</span></li>
                        <li><span>CMS & PHP Background: Early Career</span></li>
                      </ul>
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" p-4" style={{
                  background:"#dfdeef"
                }}>
                   <div className="pb-0 pb-sm-2" id="experience">
                    <h2 className=" title--center title--h1 first-title title__separate ">
                      Experience
                    </h2>
                    <ExpBox />
                    <ExpBox />
                    <ExpBox />
                  </div>
                </div>
                <div>
                 
                  <div className="box-inner box-inner--white" id="portfolio">
                    <h2 className="title title--h1  title--center first-title title__separate">Portfolio</h2>
                    <div className="row">
                      <div className="col-12 col-lg-6">
                        <ImageScroll src="/portfolio/pic_1.jpg" />
                      </div>
                      <div className="col-12 col-lg-6">
                        <ImageScroll src="/portfolio/pic_2.jpg" />
                      </div>
                      <div className="col-12 col-lg-6">
                        <ImageScroll src="/portfolio/pic_3.jpg" />
                      </div>
                      <div className="col-12 col-lg-6">
                        <ImageScroll src="/portfolio/pic_4.jpg" />
                      </div>
                      <div className="col-12 col-lg-6">
                        <ImageScroll src="/portfolio/pic_5.jpg" />
                      </div>
                      <div className="col-12 col-lg-6">
                        <ImageScroll src="/portfolio/pic_6.jpg" />
                      </div>
                    </div>
                  </div>
                  {/* <div className="box-inner box-inner--white">
                    <h2 className="title title--h3">Testimonials</h2>

                    <div className="swiper-container js-carousel-review">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide review-item">
                          <svg
                            className="avatar avatar--80"
                            viewBox="0 0 84 84"
                          >
                            <g className="avatar__hexagon">
                              <image
                                xlinkHref="/user/avatar-2.jpg"
                                height="100%"
                                width="100%"
                              />
                            </g>
                          </svg>
                          <h4 className="title title--h5">Daniel Lewis</h4>
                          <p className="review-item__caption">
                            Felecia was hired to create a corporate identity. We
                            were very pleased with the work done.
                          </p>
                        </div>

                        <div className="swiper-slide review-item">
                          <svg
                            className="avatar avatar--80"
                            viewBox="0 0 84 84"
                          >
                            <g className="avatar__hexagon">
                              <image
                                xlinkHref="/user/avatar-3.jpg"
                                height="100%"
                                width="100%"
                              />
                            </g>
                          </svg>
                          <h4 className="title title--h5">Jessica Miller</h4>
                          <p className="review-item__caption">
                            thanks to the skill of Felecia, we have a design
                            that we can be proud of.
                          </p>
                        </div>

                        <div className="swiper-slide review-item">
                          <svg
                            className="avatar avatar--80"
                            viewBox="0 0 84 84"
                          >
                            <g className="avatar__hexagon">
                              <image
                                xlinkHref="/user/avatar-4.jpg"
                                height="100%"
                                width="100%"
                              />
                            </g>
                          </svg>
                          <h4 className="title title--h5">Tanya Ruiz</h4>
                          <p className="review-item__caption">
                            Felecia was hired to create a corporate identity. We
                            were very pleased with the work done.
                          </p>
                        </div>

                        <div className="swiper-slide review-item">
                          <svg
                            className="avatar avatar--80"
                            viewBox="0 0 84 84"
                          >
                            <g className="avatar__hexagon">
                              <image
                                xlinkHref="/user/avatar-5.jpg"
                                height="100%"
                                width="100%"
                              />
                            </g>
                          </svg>
                          <h4 className="title title--h5">Thomas Castro</h4>
                          <p className="review-item__caption">
                            thanks to the skill of Felecia, we have a design
                            that we can be proud of.
                          </p>
                        </div>
                      </div>

                      <div className="swiper-pagination"></div>
                    </div>
                  </div> */}

                  {/* <div className="box-inner box-inner--rounded">
                    <h2 className="title title--h3">Clients</h2>

                    <div className="swiper-container js-carousel-clients">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <a href="#">
                            <img src="icons/logo-partner.svg" alt="Logo" />
                          </a>
                        </div>

                        <div className="swiper-slide">
                          <a href="#">
                            <img src="icons/logo-partner.svg" alt="Logo" />
                          </a>
                        </div>

                        <div className="swiper-slide">
                          <a href="#">
                            <img src="icons/logo-partner.svg" alt="Logo" />
                          </a>
                        </div>

                        <div className="swiper-slide">
                          <a href="#">
                            <img src="icons/logo-partner.svg" alt="Logo" />
                          </a>
                        </div>

                        <div className="swiper-slide">
                          <a href="#">
                            <img src="icons/logo-partner.svg" alt="Logo" />
                          </a>
                        </div>

                        <div className="swiper-slide">
                          <a href="#">
                            <img src="icons/logo-partner.svg" alt="Logo" />
                          </a>
                        </div>
                      </div>

                      <div className="swiper-pagination"></div>
                    </div>
                  </div> */}
                </div>

                <footer className="footer">© 2026 Dileep Kumar</footer>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
