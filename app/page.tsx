
"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signup, setSignup] = useState(false);
  const [message, setMessage] = useState("");

  const courses = [
    { icon: "💻", title: "Web Development", desc: "Master website development from beginner to advanced.", level: "Beginner to Advanced", color: "purple" },
    { icon: "📈", title: "Digital Marketing", desc: "Learn marketing strategies and grow any business.", level: "All Levels", color: "green" },
    { icon: "🎨", title: "Graphic Designing", desc: "Create stunning designs and build creative skills.", level: "Beginner Friendly", color: "pink" },
    { icon: "🤖", title: "AI & Technology", desc: "Explore artificial intelligence and modern technology.", level: "All Levels", color: "blue" },
    { icon: "🎬", title: "Video Editing", desc: "Learn professional video editing and content creation.", level: "Practical Learning", color: "orange" },
    { icon: "🚀", title: "Business Skills", desc: "Develop business knowledge and entrepreneurial skills.", level: "All Levels", color: "purple" },
  ];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Login system will be connected soon. Your account is not created yet.");
  }

  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#home">
          <span className="logoIcon">B</span>
          <span>THE BEAST <b>SKILL</b></span>
        </a>

        <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`navLinks ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="mobileLogin" onClick={() => { setLoginOpen(true); setMenuOpen(false); }}>
            Login / Sign Up
          </button>
        </div>

        <button className="loginBtn" onClick={() => { setSignup(false); setMessage(""); setLoginOpen(true); }}>
          Login <span>↗</span>
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="glow glowOne"></div>
        <div className="glow glowTwo"></div>

        <div className="heroContent">
          <div className="heroBadge">
            <span className="liveDot"></span>
            YOUR FUTURE STARTS HERE
          </div>

          <h1>
            UNLOCK YOUR
            <span className="gradientText"> TRUE POTENTIAL.</span>
            <br />
            MASTER THE
            <span className="greenText"> SKILL.</span>
          </h1>

          <p className="heroDesc">
            Learn powerful skills, explore new opportunities and build
            the future you deserve. Your journey to success starts with
            The Beast Skill.
          </p>

          <div className="heroActions">
            <a href="#courses" className="primaryBtn">Explore Courses ↗</a>
            <button className="secondaryBtn" onClick={() => { setSignup(true); setMessage(""); setLoginOpen(true); }}>
              Join Now →
            </button>
          </div>

          <div className="heroFeatures">
            <span>✦ Practical Learning</span>
            <span>✦ Career Skills</span>
            <span>✦ Learn Anywhere</span>
          </div>
        </div>

        <div className="heroVisual">
          <div className="visualCard">
            <div className="visualTop">
              <span className="visualDot"></span>
              <span>BEAST MODE ACTIVATED</span>
            </div>
            <div className="visualLogo">B<span>.</span></div>
            <h2>LEVEL UP<br />YOUR SKILLS.</h2>
            <p>LEARN. CREATE. DOMINATE.</p>
            <div className="visualLine"></div>
            <div className="visualBottom">
              <span>THE BEAST SKILL</span>
              <span>EST. 2026</span>
            </div>
          </div>
          <div className="floatTag">⚡ UNLEASH YOUR POTENTIAL</div>
        </div>
      </section>

      <section className="courses section" id="courses">
        <div className="sectionHeading">
          <p className="eyebrow">LEARN SOMETHING POWERFUL</p>
          <h2>Explore Our <span>Courses.</span></h2>
          <p>Choose your path. Build real skills. Create your future.</p>
        </div>

        <div className="courseGrid">
          {courses.map((course) => (
            <div className="courseCard" key={course.title}>
              <div className={`courseIcon ${course.color}`}>{course.icon}</div>
              <span className="courseLevel">{course.level}</span>
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
              <button
                className="courseLink"
                onClick={() => {
                  window.location.href =
                    "mailto:thebeastskillpvt@gmail.com?subject=" +
                    encodeURIComponent("Course Enquiry: " + course.title);
                }}
              >
                Explore Course <span>↗</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div className="aboutBox">
          <p className="eyebrow">ABOUT THE BEAST SKILL</p>
          <h2>Don't Just Dream.<br /><span>Build Your Future.</span></h2>
          <p>
            The Beast Skill is a modern learning platform focused on
            practical knowledge, digital skills and personal growth.
            We believe everyone deserves an opportunity to learn,
            improve and achieve more.
          </p>
          <a href="#courses" className="primaryBtn">Start Learning ↗</a>
        </div>
        <div className="aboutGraphic">
          <div className="bigB">B<span>.</span></div>
          <p>THINK BIGGER. LEARN BETTER.</p>
        </div>
      </section>

      <section className="cta section">
        <p className="eyebrow">YOUR JOURNEY STARTS NOW</p>
        <h2>READY TO ENTER<br /><span>BEAST MODE?</span></h2>
        <p>Take the first step towards learning something extraordinary.</p>
        <button className="primaryBtn" onClick={() => { setSignup(true); setMessage(""); setLoginOpen(true); }}>
          Join The Beast Skill ↗
        </button>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">WE ARE HERE TO HELP</p>
        <h2>Let's Talk. <span>We're Listening.</span></h2>
        <p>Have a question? Need support? Our team is ready to help.</p>
        <a className="emailBox" href="mailto:thebeastskillpvt@gmail.com">
          <span>✉</span>
          <span>
            <small>EMAIL SUPPORT</small>
            thebeastskillpvt@gmail.com
          </span>
          <b>↗</b>
        </a>
      </section>

      <footer className="footer">
        <div className="footerTop">
          <a className="logo" href="#home">
            <span className="logoIcon">B</span>
            <span>THE BEAST <b>SKILL</b></span>
          </a>
          <p>LEARN. CREATE. DOMINATE.</p>
        </div>
        <div className="footerBottom">
          <p>© 2026 The Beast Skill. All rights reserved.</p>
          <a href="mailto:thebeastskillpvt@gmail.com">Support Email</a>
        </div>
      </footer>

      {loginOpen && (
        <div className="modalOverlay" onClick={() => setLoginOpen(false)}>
          <div className="loginModal" onClick={(e) => e.stopPropagation()}>
            <button className="closeBtn" onClick={() => setLoginOpen(false)}>✕</button>

            <div className="modalLogo">B<span>.</span></div>
            <p className="eyebrow">WELCOME TO THE BEAST SKILL</p>
            <h2>{signup ? "Create Account" : "Welcome Back!"}</h2>
            <p className="modalDesc">
              {signup ? "Start your learning journey today." : "Login to continue your journey."}
            </p>

            <div className="authTabs">
              <button className={!signup ? "activeTab" : ""} onClick={() => { setSignup(false); setMessage(""); }}>
                Login
              </button>
              <button className={signup ? "activeTab" : ""} onClick={() => { setSignup(true); setMessage(""); }}>
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {signup && (
                <label>
                  Full Name
                  <input type="text" placeholder="Enter your name" required />
                </label>
              )}
              <label>
                Email Address
                <input type="email" placeholder="Enter your email" required />
              </label>
              <label>
                Password
                <input type="password" placeholder="Enter your password" minLength={6} required />
              </label>
              <button className="submitBtn" type="submit">
                {signup ? "Create Account →" : "Login →"}
              </button>
            </form>

            {message && <p className="formMessage">{message}</p>}

            <p className="modalFooter">
              Need help? <a href="mailto:thebeastskillpvt@gmail.com">Contact Support</a>
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        * { box-sizing: border-box; }
        main { background: #080810; color: #fff; min-height: 100vh; font-family: Arial, sans-serif; overflow: hidden; }
        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; cursor: pointer; }
        .navbar { height: 82px; display: flex; align-items: center; justify-content: space-between; padding: 0 8%; background: rgba(13,12,25,.94); border-bottom: 1px solid #29233d; position: sticky; top: 0; z-index: 20; backdrop-filter: blur(15px); }
        .logo { display: flex; align-items: center; gap: 11px; font-size: 17px; font-weight: 900; letter-spacing: 1px; }
        .logo b { color: #a855f7; }
        .logoIcon { width: 39px; height: 39px; display: grid; place-items: center; border-radius: 11px; background: linear-gradient(135deg,#a855f7,#5b21b6); font-size: 25px; font-weight: 900; box-shadow: 0 0 22px #a855f755; }
        .navLinks { display: flex; gap: 32px; align-items: center; }
        .navLinks a { color: #c5bfd5; font-size: 14px; transition: .3s; }
        .navLinks a:hover { color: #a855f7; }
        .loginBtn,.mobileLogin { border: 1px solid #a855f7; background: #a855f7; color: white; padding: 12px 22px; border-radius: 8px; font-weight: bold; }
        .loginBtn span { margin-left: 8px; }
        .menuBtn,.mobileLogin { display: none; }
        .hero { min-height: 610px; padding: 90px 9%; display: grid; grid-template-columns: 1.2fr .8fr; align-items: center; position: relative; background: radial-gradient(ellipse at 80% 50%,#281348 0%,transparent 48%),#080810; }
        .heroContent { position: relative; z-index: 2; }
        .heroBadge { display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px; border: 1px solid #6941a0; border-radius: 30px; background: #a855f715; color: #d8b4fe; font-size: 11px; letter-spacing: 2px; }
        .liveDot { width: 8px; height: 8px; border-radius: 50%; background: #a3e635; box-shadow: 0 0 12px #a3e635; }
        .hero h1 { font-size: clamp(38px,5.5vw,69px); line-height: 1.12; letter-spacing: -2px; margin: 27px 0; font-weight: 900; }
        .gradientText { background: linear-gradient(90deg,#c084fc,#8b5cf6); -webkit-background-clip: text; color: transparent; }
        .greenText { color: #a3e635; }
        .heroDesc { color: #a7a3b5; max-width: 540px; line-height: 1.9; font-size: 15px; }
        .heroActions { display: flex; gap: 15px; margin-top: 33px; flex-wrap: wrap; }
        .primaryBtn { display: inline-block; background: linear-gradient(110deg,#a855f7,#7c3aed); color: white; border: 0; border-radius: 9px; padding: 16px 24px; font-weight: bold; box-shadow: 0 8px 30px #9333ea40; transition: .3s; }
        .primaryBtn:hover { transform: translateY(-4px); box-shadow: 0 12px 35px #9333ea75; }
        .secondaryBtn { border: 1px solid #65517c; color: white; background: #ffffff08; border-radius: 9px; padding: 15px 23px; }
        .heroFeatures { display: flex; flex-wrap: wrap; gap: 22px; margin-top: 35px; color: #aaa3bc; font-size: 12px; }
        .heroFeatures span:first-child { color: #c4a2fa; }
        .heroVisual { position: relative; display: flex; justify-content: center; align-items: center; min-height: 400px; }
        .visualCard { width: 310px; min-height: 350px; padding: 25px; border: 1px solid #8352bb; border-radius: 22px; background: linear-gradient(145deg,#23143d,#100d1e 70%); box-shadow: 0 0 65px #9333ea30; transform: rotate(3deg); }
        .visualTop { color: #c4a2fa; font-size: 10px; letter-spacing: 2px; display: flex; gap: 10px; align-items: center; }
        .visualDot { width: 7px; height: 7px; background: #a3e635; border-radius: 50%; }
        .visualLogo { font-size: 115px; font-weight: 900; line-height: 1.3; text-align: center; color: white; text-shadow: 0 0 35px #a855f7; }
        .visualLogo span,.bigB span { color: #a3e635; }
        .visualCard h2 { font-size: 32px; line-height: 1.2; text-align: center; margin: 0; }
        .visualCard p { text-align: center; font-size: 10px; letter-spacing: 4px; color: #b78ce9; margin: 18px 0; }
        .visualLine { height: 2px; background: linear-gradient(90deg,transparent,#a855f7,transparent); }
        .visualBottom { display: flex; justify-content: space-between; margin-top: 20px; font-size: 9px; color: #b9b1cb; letter-spacing: 1px; }
        .floatTag { position: absolute; bottom: 28px; right: 0; background: #19122a; border: 1px solid #68439a; border-radius: 8px; padding: 13px 17px; color: #d8b4fe; font-size: 11px; }
        .glow { position: absolute; border-radius: 50%; filter: blur(100px); opacity: .18; pointer-events: none; }
        .glowOne { width: 250px; height: 250px; background: #9333ea; top: 0; right: 20%; }
        .glowTwo { width: 200px; height: 200px; background: #65a30d; bottom: 0; left: 5%; }
        .section { padding: 90px 9%; }
        .sectionHeading { text-align: center; margin-bottom: 50px; }
        .eyebrow { color: #b879f7; font-size: 11px; font-weight: bold; letter-spacing: 3px; }
        .sectionHeading h2,.contact h2 { font-size: 42px; margin: 16px 0; }
        .sectionHeading h2 span,.contact h2 span { color: #a855f7; }
        .sectionHeading > p:last-child,.contact > p:not(.eyebrow) { color: #aaa5b6; font-size: 14px; line-height: 1.8; }
        .courseGrid { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; }
        .courseCard { position: relative; padding: 27px; border: 1px solid #30253f; border-radius: 16px; background: linear-gradient(145deg,#171326,#0e0d18); transition: .3s; }
        .courseCard:hover { transform: translateY(-7px); border-color: #a855f7; box-shadow: 0 12px 35px #9333ea20; }
        .courseIcon { width: 57px; height: 57px; display: grid; place-items: center; font-size: 28px; border-radius: 14px; margin-bottom: 23px; }
        .purple { background: #a855f728; }
        .green { background: #84cc1620; }
        .pink { background: #ec489920; }
        .blue { background: #3b82f620; }
        .orange { background: #f9731620; }
        .courseLevel { color: #a8a0b6; font-size: 10px; border: 1px solid #40334f; padding: 7px 10px; border-radius: 30px; }
        .courseCard h3 { font-size: 20px; margin: 22px 0 12px; }
        .courseCard p { color: #a9a4b5; font-size: 13px; line-height: 1.8; min-height: 47px; }
        .courseLink { display: flex; justify-content: space-between; width: 100%; border: 0; border-top: 1px solid #342842; padding-top: 18px; margin-top: 20px; background: none; color: #c084fc; font-weight: bold; text-align: left; }
        .about { display: grid; grid-template-columns: 1.2fr .8fr; gap: 60px; align-items: center; background: #100d1c; }
        .aboutBox h2 { font-size: 43px; line-height: 1.25; margin: 20px 0; }
        .aboutBox h2 span { color: #a855f7; }
        .aboutBox > p:not(.eyebrow) { color: #aaa5b6; font-size: 14px; line-height: 2; max-width: 570px; margin-bottom: 30px; }
        .aboutGraphic { border: 1px solid #5b3185; border-radius: 22px; min-height: 290px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle,#35145b,#151020 70%); }
        .bigB { font-size: 160px; font-weight: 900; line-height: 1; text-shadow: 0 0 40px #a855f780; }
        .aboutGraphic p { font-size: 11px; letter-spacing: 4px; color: #c4a2fa; }
        .cta { text-align: center; background: radial-gradient(ellipse at center,#291341,#080810 70%); }
        .cta h2 { font-size: clamp(38px,6vw,58px); line-height: 1.2; margin: 20px 0; }
        .cta h2 span { color: #a3e635; }
        .cta > p:not(.eyebrow) { color: #aaa5b6; margin-bottom: 30px; }
        .contact { text-align: center; }
        .emailBox { display: flex; align-items: center; justify-content: space-between; gap: 15px; max-width: 440px; margin: 35px auto 0; padding: 20px; border: 1px solid #5b3185; border-radius: 13px; background: #171126; text-align: left; }
        .emailBox > span:first-child { font-size: 25px; color: #c084fc; }
        .emailBox small { display: block; color: #a855f7; font-size: 10px; margin-bottom: 7px; letter-spacing: 2px; }
        .emailBox b { color: #a3e635; }
        .footer { background: #0e0b17; border-top: 1px solid #30253f; padding: 35px 9%; }
        .footerTop,.footerBottom { display: flex; justify-content: space-between; align-items: center; gap: 20px; }
        .footerTop p { color: #b879f7; font-size: 11px; letter-spacing: 2px; }
        .footerBottom { border-top: 1px solid #30253f; margin-top: 25px; padding-top: 20px; color: #9992a8; font-size: 12px; }
        .footerBottom a { color: #c084fc; }
        .modalOverlay { position: fixed; inset: 0; z-index: 100; background: #000000cf; backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; padding: 15px; overflow-y: auto; }
        .loginModal { width: 100%; max-width: 430px; position: relative; border: 1px solid #67428f; border-radius: 20px; padding: 35px; background: linear-gradient(145deg,#1d1530,#0c0b15); box-shadow: 0 0 65px #9333ea35; text-align: center; margin: auto; }
        .closeBtn { position: absolute; top: 17px; right: 17px; border: 1px solid #443451; border-radius: 8px; padding: 8px 11px; background: #ffffff08; color: white; }
        .modalLogo { font-size: 50px; font-weight: 900; text-shadow: 0 0 25px #a855f7; }
        .modalLogo span { color: #a3e635; }
        .loginModal h2 { font-size: 29px; margin: 12px 0; }
        .modalDesc { color: #aaa5b6; font-size: 13px; }
        .authTabs { display: flex; padding: 5px; border-radius: 9px; background: #090812; margin: 25px 0; }
        .authTabs button { flex: 1; padding: 12px; border: 0; background: none; color: #aaa5b6; border-radius: 7px; }
        .authTabs .activeTab { background: #8b3ed0; color: white; }
        .loginModal form { text-align: left; }
        .loginModal label { display: block; font-size: 12px; color: #d6cce5; margin-bottom: 17px; }
        .loginModal input { width: 100%; display: block; margin-top: 9px; padding: 14px; border: 1px solid #443451; border-radius: 8px; outline: none; background: #0d0b16; color: white; }
        .loginModal input:focus { border-color: #a855f7; }
        .submitBtn { width: 100%; border: 0; border-radius: 8px; padding: 15px; color: white; background: linear-gradient(100deg,#a855f7,#6d28d9); font-weight: bold; margin-top: 5px; }
        .formMessage { color: #c4a2fa; 
