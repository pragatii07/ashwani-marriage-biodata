
import "./styles/navbar.css";
import "./styles/hero.css";
import React from "react";
import "./style.css";

const personalDetails = [
  {
    label: "Date of Birth",
    value: "02 July 1994",
  },
  {
    label: "Birth Time",
    value: "5:15",
  },
  {
    label: "Birth Place",
    value: "Jhansi, Uttar Pradesh",
  },
  {
    label: "Gotra",
    value: "Tihaiya",
  },
  
    {
  label: "Height",
  value: "6 ft 1 inch",
},
{
  label: "Manglik",
  value: "Yes",

  },
];

const familyDetails = [
 {
  label: "Father",
  value: "Shudheer Shrivastava, Retired Teacher",
},
{
  label: "Mother",
  value: "Mrs. Geeta Shrivastava, Housewife",
},
{
  label: "Brother",
  value: "Avneesh Shrivastava, Self-Owned Business",
},
{
  label: "Sister",
  value: "Pragati Shrivastava, Software Engineer",
},
  {
    label: "Family Location",
    value: "Bhander distt-Datia,MP",
  },
];

const hobbies = [
  "Family & Friends",
  "Travel",
  "Music",
  "Social Activities",
];

const partnerPreferences = [
  {
    title: "Education",
    value: "Well educated and understanding",
  },
  {
    title: "Nature",
    value: "Caring, respectful and family-oriented",
  },
  {
    title: "Values",
    value: "Strong family values and mutual respect",
  },
  {
    title: "Other",
    value: "Open to a suitable family-oriented match",
  },
];

function App() {
  return (
    <div className="biodata">

      {/* ================= NAVBAR ================= */}

<nav className="navbar">

  <div className="nav-container">

    {/* LOGO */}

    <a href="#home" className="logo">

      <span className="logo-mark">✦</span>

      <span className="logo-text">
        Ashwani Shrivastav
      </span>

    </a>


    {/* NAVIGATION */}

    <div className="nav-links">

      <a href="#about">
        <span>About</span>
      </a>

      <a href="#personal">
        <span>Details</span>
      </a>

      <a href="#education">
        <span>Education</span>
      </a>

      <a href="#family">
        <span>Family</span>
      </a>

      <a href="#preferences">
        <span>Preferences</span>
      </a>

      <a href="#contact">
        <span>Contact</span>
      </a>

    </div>

  </div>

</nav>

     {/* ================= HERO ================= */}

<section id="home" className="hero">

  {/* Decorative background elements */}
  <div className="hero-orb hero-orb-one"></div>
  <div className="hero-orb hero-orb-two"></div>

  <div className="hero-left">

    <div className="hero-content">

      <div className="hero-eyebrow">
        <span className="eyebrow-line"></span>
        <span>Marriage Biodata</span>
        <span className="eyebrow-line"></span>
      </div>

      <p className="hero-small-text">
        A PROFILE WITH
        <span> VALUES & PURPOSE</span>
      </p>

      <h1>
        Ashwani
        <br />
        <span>Shrivastav</span>
      </h1>

      <div className="hero-divider">
        <span></span>
        <i>✦</i>
        <span></span>
      </div>

      <p className="designation">
        A Simple, Responsible & Family-Oriented Person
      </p>

      <p className="hero-description">
        Welcome to my profile. Here you can discover my
        personal, educational, professional and family
        background — presented with simplicity and sincerity.
      </p>

      <div className="hero-details">

        <div className="hero-detail">
          <div className="detail-icon">♢</div>

          <div>
            <span>Born</span>
            <strong>02 July 1994</strong>
          </div>
        </div>

        <div className="hero-detail">
          <div className="detail-icon">⌖</div>

          <div>
            <span>From</span>
            <strong>Jhansi, Uttar Pradesh</strong>
          </div>
        </div>

        <div className="hero-detail">
          <div className="detail-icon">✦</div>

          <div>
            <span>Gotra</span>
            <strong>Tihaiya</strong>
          </div>
        </div>

      </div>

      <div className="hero-buttons">

        <a
          href="#personal"
          className="primary-button"
        >
          <span>View Profile</span>
          <b>→</b>
        </a>

        <a
          href="#contact"
          className="secondary-button"
        >
          <span>Contact Family</span>
          <b>↗</b>
        </a>

      </div>

    </div>

  </div>


  {/* ================= HERO PHOTO ================= */}

  <div className="hero-right">

    <div className="photo-label photo-label-top">
      <span>✦</span>
      PROFILE
    </div>

    <div className="photo-frame">

      <div className="photo-inner">

        <img
  src="/images/ashwanii.jpeg"
  alt="Ashwani Shrivastav"
  className="profile-photo"
/>

        <div className="photo-overlay"></div>

        <div className="photo-caption">
          <span>ASHWANI SHRIVASTAV</span>
          <small>1994 • JHANSI</small>
        </div>

      </div>

    </div>

    <div className="photo-decoration"></div>

    <div className="photo-label photo-label-bottom">
      <span>EST.</span>
      <strong>1994</strong>
    </div>

  </div>

</section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="section about-section"
      >

        <div className="section-title">

          <p className="section-label">
            GET TO KNOW HIM
          </p>

          <h2>
            About Him
          </h2>

          <div className="title-line"></div>

        </div>

        <div className="about-content">

          <p>
            Ashwani Shrivastav is a responsible, caring
            and family-oriented person who values
            relationships, mutual respect and family
            traditions.
          </p>

          <p>
            He believes in maintaining a balance between
            personal relationships, professional
            responsibilities and family values.
          </p>

          <p>
            He is looking forward to finding a life partner
            with whom he can build a happy, respectful and
            meaningful relationship.
          </p>

        </div>

      </section>


      {/* ================= PERSONAL DETAILS ================= */}

      <section
        id="personal"
        className="section personal-section"
      >

        <div className="section-title">

          <p className="section-label">
            PERSONAL INFORMATION
          </p>

          <h2>
            Personal Details
          </h2>

          <div className="title-line"></div>

        </div>

        <div className="details-grid">

          {personalDetails.map((detail) => (

            <div
              className="detail-card"
              key={detail.label}
            >

              <span>
                {detail.label}
              </span>

              <h3>
                {detail.value}
              </h3>

            </div>

          ))}

        </div>

      </section>


     {/* ================= EDUCATION ================= */}

<section
  id="education"
  className="section education-section"
>

  <div className="section-title">

    <p className="section-label">
      EDUCATION & CAREER
    </p>

    <h2>
      Education & Profession
    </h2>

    <div className="title-line"></div>

  </div>

  <div className="education-content">

    {/* ================= EDUCATION CARD ================= */}

<div className="education-card">

  <span>
    EDUCATION
  </span>

  <h3>
    Bachelor of Science
  </h3>

  <p>
    Jiwaji University, Gwalior
  </p>

  <small>
    Diploma in Aviation
  </small>

  <small>
    Certificate in Fashion Designing
  </small>

  <small>
    YouTube Content & Digital Media
  </small>

  <small>
    Business & Entrepreneurship
  </small>

</div>

    {/* ================= PROFESSION CARD ================= */}

    <div className="career-card">

      <span>
        PROFESSION
      </span>

      <h3>
        Ramani Ice Cream
      </h3>

      <p>
        Sales Officer in Top N Town division
      </p>

      <small>
        Current Company
      </small>

      <small>
        Previous Company: Zydus
      </small>

      <small>
        Current Package: ₹3 LPA
      </small>

    </div>

  </div>

</section>

      {/* ================= FAMILY ================= */}

      <section
        id="family"
        className="section family-section"
      >

        <div className="section-title">

          <p className="section-label">
            FAMILY BACKGROUND
          </p>

          <h2>
            Family Details
          </h2>

          <div className="title-line"></div>

        </div>

        <div className="family-grid">

          {familyDetails.map((member) => (

            <div
              className="family-card"
              key={member.label}
            >

              <div className="family-icon">
                {member.label.charAt(0)}
              </div>

              <div>

                <span>
                  {member.label}
                </span>

                <h3>
                  {member.value}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= HOBBIES ================= */}

      <section className="section hobbies-section">

        <div className="section-title">

          <p className="section-label">
            PERSONAL INTERESTS
          </p>

          <h2>
            Hobbies & Interests
          </h2>

          <div className="title-line"></div>

        </div>

        <div className="hobbies-list">

          {hobbies.map((hobby) => (

            <div
              className="hobby-card"
              key={hobby}
            >

              <span>
                ✦
              </span>

              <p>
                {hobby}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* ================= PARTNER PREFERENCES ================= */}

      <section
        id="preferences"
        className="section preferences-section"
      >

        <div className="section-title">

          <p className="section-label">
            LOOKING FOR
          </p>

          <h2>
            Partner Preferences
          </h2>

          <div className="title-line"></div>

          <p className="section-subtitle">
            Looking for a kind-hearted, understanding and
            family-oriented life partner.
          </p>

        </div>

        <div className="preferences-grid">

          {partnerPreferences.map((item) => (

            <div
              className="preference-card"
              key={item.title}
            >

              <span>
                {item.title}
              </span>

              <h3>
                {item.value}
              </h3>

            </div>

          ))}

        </div>

      </section>


      {/* ================= PHOTO GALLERY ================= */}

      <section className="section gallery-section">

        <div className="section-title">

          <p className="section-label">
            MOMENTS
          </p>

          <h2>
            Photo Gallery
          </h2>

          <div className="title-line"></div>

        </div>

        <div className="gallery-grid">

          <div className="gallery-item large">
            <img
              src="/images/ashwani1.jpeg"
              alt="Ashwani"
            />
          </div>

          <div className="gallery-item">
            <img
              src="/images/ashwani 2.jpeg"
              alt="Ashwani"
            />
          </div>

          <div className="gallery-item">
            <img
              src="/images/ashwani3.jpeg"
              alt="Ashwani"
            />
          </div>

          <div className="gallery-item">
            <img
              src="/images/ashwani5.jpeg"
              alt="Ashwani"
            />
          </div>

        </div>

      </section>


      {/* ================= HOROSCOPE ================= */}

      <section className="section horoscope-section">

        <div className="horoscope-box">

          <div>

            <p className="section-label">
              ASTROLOGY
            </p>

            <h2>
              Horoscope / Kundli
            </h2>

            <p>
              Birth details and horoscope information can
              be added here.
            </p>

            <div className="birth-details">

              <span>
                <strong>Birth Date:</strong>
                02 July 1994
              </span>

              <span>
                <strong>Birth Time:</strong>
                5:15
              </span>

              <span>
                <strong>Birth Place:</strong>
                Jhansi, Uttar Pradesh
              </span>

              <span>
                <strong>Gotra:</strong>
                Tihaiya
              </span>

            </div>

          </div>

          <a
            href="/Ashwani-Kundli.pdf"
            target="_blank"
            rel="noreferrer"
            className="kundli-button"
          >
            View Kundli →
          </a>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section contact-section"
      >

        <div className="section-title">

          <p className="section-label">
            GET IN TOUCH
          </p>

          <h2>
            Contact
          </h2>

          <div className="title-line"></div>

        </div>

        <div className="contact-content">

          <div className="contact-info">

            <h3>
              Interested in knowing more?
            </h3>

            <p>
              For further details or to connect with the
              family, please use the contact information
              below.
            </p>

            <div className="contact-card">

              <span>
                CONTACT PERSON
              </span>

              <h3>
                Family contact
              </h3>

            </div>

            <div className="contact-card">

              <span>
                PHONE
              </span>

              <h3>
                7828619504
              </h3>

            </div>

            <a
              href="https://wa.me/"
              className="whatsapp-button"
            >
              Contact on WhatsApp →
            </a>

          </div>

          <div className="contact-message">

            <p>
              “Marriage is not just about finding the right
              person, but about building the right relationship
              together.”
            </p>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-content">

          <h3>
            Ashwani Shrivastav
          </h3>

          <p>
            Marriage Biodata
          </p>

          <div className="footer-line"></div>

          <p className="copyright">
            © {new Date().getFullYear()} Ashwani Shrivastav.
            All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;