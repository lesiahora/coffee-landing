import './App.css'

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container header__inner">
          <div className="brand">
            <img className="brand__icon" src="/images/coffeeCupIcon.png" alt="" />
            <span className="brand__name">Brewline Coffee Co</span>
          </div>
          <nav className="nav">
            <a href="/menu.html">Menu</a>
            <a href="#about">About</a>
            <a href="#gallery">Gallery</a>
            <a href="#contacts">Contact</a>
          </nav>
          <a className="btn btn--ghost" href="#contacts">
            Book a table
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="container hero__grid">
            <div className="hero__content">
              <h1>
                Fresh Coffee
                <br />
                &amp; Pastries
                <br />
                Every Day
              </h1>
              <p className="lead">
                Signature drinks, fresh pastries and a cozy space for meetings, work.
              </p>
              <div className="hero__actions">
                <a className="btn" href="#menu">
                  Look at the menu
                </a>
                <a className="btn btn--light" href="#about">
                  Learn more
                </a>
              </div>
              <div className="hero__meta">
                <div>
                  <strong>4.9</strong>
                  <span>guest rating</span>
                </div>
                <div>
                  <strong>50+</strong>
                  <span>varieties of coffee</span>
                </div>
                <div>
                  <strong>08:00–22:00</strong>
                  <span>every day</span>
                </div>
              </div>
            </div>
            <div className="hero__media" aria-hidden="true">
              <img src="/images/mainPage.png" alt="" />
            </div>
          </div>
        </section>

        <section className="section" id="menu">
          <div className="container">
            <div className="menu-features">
              <article>
                <div className="menu-features__icon">
                  <img src="/images/coffeeCup.png" alt="" />
                </div>
                <h3>Specialty Coffee</h3>
                <p>Partner roasters. 100% Arabica. Precise extraction.</p>
              </article>
              <article>
                <div className="menu-features__icon">
                  <img src="/images/bakery.png" alt="" />
                </div>
                <h3>Morning Bakery</h3>
                <p>Croissants, danishes, tarts and focaccia baked in‑house.</p>
              </article>
              <article>
                <div className="menu-features__icon">
                  <img src="/images/breakfast.png" alt="" />
                </div>
                <h3>All‑day Breakfast</h3>
                <p>Start your morning — classics served until closing.</p>
              </article>
              <article>
                <div className="menu-features__icon">
                  <img src="/images/location.png" alt="" />
                </div>
                <h3>Fast Pickup</h3>
                <p>Order ahead; be on your way in 15 minutes.</p>
              </article>
            </div>

            <div className="menu-highlight__head">
              <h2>Menu Highlights</h2>
              <p>Full menu available in‑store and online.</p>
            </div>

            <div className="menu-highlight__grid">
              <article className="menu-highlight__card">
                <a href="/menu.html" aria-label="Open menu">
                  <img
                    src="/images/espressoCreations.png"
                    alt=""
                  />
                  <div className="menu-highlight__label">
                    Espresso
                    <br />
                    Creations
                  </div>
                </a>
              </article>
              <article className="menu-highlight__card">
                <a href="/menu.html" aria-label="Open menu">
                  <img
                    src="/images/signatureCupcake.png"
                    alt=""
                  />
                  <div className="menu-highlight__label">
                    Fresh
                    <br />
                    Pastry
                  </div>
                </a>
              </article>
              <article className="menu-highlight__card">
                <a href="/menu.html" aria-label="Open menu">
                  <img
                    src="/images/brunchToats.png"
                    alt=""
                  />
                  <div className="menu-highlight__label">
                    Brunch
                    <br />
                    Toasts
                  </div>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--alt" id="about">
          <div className="container about">
            <div className="about__text">
              <h2>About us</h2>
              <p>
                Brewline Coffee Co is a barista team that likes to talk about
                coffee and share this mood. We roast the grain small
                in batches and choose the drink to your taste.
              </p>
              <ul>
                <li>Own roasting and quality control.</li>
                <li>Fresh pastries every morning.</li>
                <li>Comfortable places for work and meetings.</li>
              </ul>
            </div>
            <div className="about__stats">
              <div>
                <strong>7</strong>
                <span>years in coffee culture</span>
              </div>
              <div>
                <strong>18</strong>
                <span>baristas in the team</span>
              </div>
              <div>
                <strong>1200+</strong>
                <span>guests per week</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="gallery">
          <div className="container">
            <div className="section__head">
              <h2>Gallery</h2>
              <p>Photos of the atmosphere, drinks, and our team.</p>
            </div>
            <div className="gallery">
              <img
                src="/images/gallery1.png"
                alt=""
              />
              <img
                src="/images/gallery2.png"
                alt=""
              />
              <img
                src="/images/gallery3.png"
                alt=""
              />
              <img
                src="/images/gallery4.png"
                alt=""
              />
              <img
                src="/images/gallery5.png"
                alt=""
              />
              <img
                src="/images/gallery6.png"
                alt=""
              />
               <img
                src="/images/gallery7.png"
                alt=""
              />
               <img
                src="/images/gallery8.png"
                alt=""
              />
               <img
                src="/images/gallery9.png"
                alt=""
              />
               <img
                src="/images/gallery10.png"
                alt=""
              />
            </div>
          </div>
        </section>

        <section className="section section--alt" id="contacts">
          <div className="container contacts">
            <div className="contacts__info">
              <h2>Contact</h2>
              <p>
                Book a table or come for a coffee by the way. We are always
                welcome guests.
              </p>
              <div className="contacts__list">
                <div>
                  <span>Address</span>
                  <strong>16 Shota Rustaveli Street, Kyiv, 02000</strong>
                </div>
                <div>
                  <span>Phone</span>
                  <strong>+380 44 123 45 67</strong>
                </div>
                <div>
                  <span>Email</span>
                  <strong>hi@brewlinecoffee.ua</strong>
                </div>
                <div>
                  <span>Working Hours</span>
                  <strong>08:00–22:00, daily</strong>
                </div>
              </div>
            </div>
            <form className="contacts__form">
              <h3>Leave a Request</h3>
              <label>
                Name
                <input type="text" placeholder="Your Name" />
              </label>
              <label>
                Phone
                <input type="tel" placeholder="+380 (__) ___-__-__" />
              </label>
              <label>
                Message
                <textarea placeholder="Your wishes or visit time" rows={4} />
              </label>
              <button className="btn" type="button">
                Send
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2026 Brewline Coffee Co. All rights reserved.</span>
          <div className="footer__links">
            <a href="#hero">Up</a>
            <a href="#menu">Menu</a>
            <a href="#contacts">Contacts</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
