import { Link } from "react-router-dom";
import classes from "../styles/Home.module.css";
import WaveBackground from "../components/ui/WaveBackground";

const Home = () => {
    return (
        <>
            <style>
                {`
          /* =========================================
             PAGE-SPECIFIC GLOBAL STYLES
             ========================================= */
          
          .products-page-container {
            background-color: #050505; /* Deep black background */
            color: #ffffff;
            min-height: 100vh;
            position: relative;
            overflow-x: hidden;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }

          .products-page-container .custom-text-muted {
            color: #a3a3a3 !important;
          }

          /* =========================================
             2. COMPONENT STYLES
             ========================================= */

          section {
            position: relative;
            z-index: 2;
          }
          
          .hero, .products {
            background: transparent !important;
            background-color: transparent !important;
            box-shadow: none !important;
          }

          .section-spaced {
             padding: 10px 0;
          }

          .text-gradient {
            background: linear-gradient(135deg, #ffffff 0%, #a855f7 50%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-fill-color: transparent;
          }

          .card-glass-dark {
            background: rgba(255, 255, 255, 0.03); 
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(24px); 
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .card-glass-dark:hover {
            border-color: rgba(168, 85, 247, 0.4); 
            box-shadow: 0 0 40px rgba(168, 85, 247, 0.15); 
            transform: translateY(-4px);
          }

          .btn-theme-dark {
            color: #fff;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 10px 30px;
            border-radius: 30px;
            text-decoration: none;
            display: inline-block;
            font-weight: 600;
            transition: all 0.3s ease;
          }

          .btn-theme-dark:hover {
            background: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%);
            border-color: transparent;
            color: #fff;
            box-shadow: 0 0 30px rgba(168, 85, 247, 0.3);
          }

          .bg-glow-blob {
            position: fixed;
            width: 800px;
            height: 800px;
            border-radius: 50%;
            filter: blur(150px);
            opacity: 0.2;
            z-index: 0;
            pointer-events: none;
          }

          .blob-purple { background-color: #a855f7; top: -300px; left: -200px; }
          .blob-blue { background-color: #3b82f6; bottom: -300px; right: -200px; }

          /* INDUSTRY ICON COLORS */
          .icon-theme-purple { color: #a855f7; }
          .icon-theme-blue { color: #3b82f6; }

          /* TECH STACK BRAND COLORS */
          .icon-react { color: #61DAFB; }  /* React Cyan */
          .icon-node { color: #339933; }   /* Node Green */
          .icon-mongo { color: #47A248; }  /* MongoDB Green */
          .icon-aws { color: #FF9900; }    /* AWS Orange */
          
          /* GRADIENTS FOR PYTHON & GOOGLE (Kept for Tech Stack) */
          .icon-python {
            background: linear-gradient(
              135deg,
              #3776AB 50%,
              #FFD43B 50%
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .icon-google {
            background: conic-gradient(
              #4285F4 0deg 90deg,
              #EA4335 90deg 180deg,
              #FBBC05 180deg 270deg,
              #34A853 270deg 360deg
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          /* =========================================
             CUSTOM BOOTSTRAP REPLACEMENTS
             ========================================= */

          /* Container */
          .custom-container {
            width: 100%;
            padding-right: 15px;
            padding-left: 15px;
            margin-right: auto;
            margin-left: auto;
          }

          @media (min-width: 576px) {
            .custom-container { max-width: 540px; }
          }

          @media (min-width: 768px) {
            .custom-container { max-width: 720px; }
          }

          @media (min-width: 992px) {
            .custom-container { max-width: 960px; }
          }

          @media (min-width: 1200px) {
            .custom-container { max-width: 1140px; }
          }

          @media (min-width: 1400px) {
            .custom-container { max-width: 1320px; }
          }

          /* Row and Columns */
          .custom-row {
            display: flex;
            flex-wrap: wrap;
            margin-right: -15px;
            margin-left: -15px;
          }

          .custom-row-center {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            margin-right: -15px;
            margin-left: -15px;
          }

          .custom-col {
            position: relative;
            width: 100%;
            padding-right: 15px;
            padding-left: 15px;
          }

          /* Gap utilities */
          .custom-g-4 {
            margin-right: -1rem;
            margin-left: -1rem;
          }

          .custom-g-4 > * {
            padding-right: 1rem;
            padding-left: 1rem;
            margin-bottom: 1.5rem;
          }

          .custom-g-5 {
            margin-right: -1.5rem;
            margin-left: -1.5rem;
          }

          .custom-g-5 > * {
            padding-right: 1.5rem;
            padding-left: 1.5rem;
            margin-bottom: 3rem;
          }

          /* Column widths */
          @media (min-width: 768px) {
            .custom-col-md-6 { flex: 0 0 50%; max-width: 50%; }
            .custom-col-md-4 { flex: 0 0 33.333333%; max-width: 33.333333%; }
          }

          @media (min-width: 992px) {
            .custom-col-lg-4 { flex: 0 0 33.333333%; max-width: 33.333333%; }
            .custom-col-lg-9-custom { flex: 0 0 75%; max-width: 75%; }
          }

          /* Row cols */
          .custom-row-cols-2 > * { flex: 0 0 50%; max-width: 50%; }

          @media (min-width: 768px) {
            .custom-row-cols-md-3 > * { flex: 0 0 33.333333%; max-width: 33.333333%; }
          }

          @media (min-width: 992px) {
            .custom-row-cols-lg-6 > * { flex: 0 0 16.666667%; max-width: 16.666667%; }
          }

          /* Text utilities */
          .custom-text-center { text-align: center; }
          .custom-text-uppercase { text-transform: uppercase; }
          .custom-fw-bold { font-weight: 700; }

          /* Display utilities */
          .custom-d-block { display: block; }
          .custom-d-flex { display: flex; }
          .custom-flex-column { flex-direction: column; }
          .custom-justify-content-center { justify-content: center; }
          .custom-align-items-center { align-items: center; }

          /* Spacing utilities */
          .custom-mb-0 { margin-bottom: 0; }
          .custom-mb-2 { margin-bottom: 0.5rem; }
          .custom-mb-3 { margin-bottom: 1rem; }
          .custom-mb-4 { margin-bottom: 1.5rem; }
          .custom-mb-5 { margin-bottom: 3rem; }
          .custom-mt-auto { margin-top: auto; }
          .custom-p-4 { padding: 1.5rem; }
          .custom-p-5 { padding: 3rem; }
          .custom-py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
          .custom-py-4 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
          .custom-px-3 { padding-left: 1rem; padding-right: 1rem; }
          .custom-pb-5 { padding-bottom: 3rem; }

          @media (min-width: 992px) {
            .custom-px-lg-5 { padding-left: 3rem; padding-right: 3rem; }
          }

          /* Typography */
          .custom-display-5 { 
            font-size: 3rem; 
            font-weight: 300; 
            line-height: 1.2; 
          }

          .custom-display-6 { 
            font-size: 2.5rem; 
            font-weight: 300; 
            line-height: 1.2; 
          }

          .custom-h2 { font-size: 2rem; font-weight: 500; }
          .custom-h4 { font-size: 1.5rem; font-weight: 500; }
          .custom-h6 { font-size: 1rem; font-weight: 500; }

          .custom-fs-1 { font-size: 2.5rem; }
          .custom-fs-5 { font-size: 1.25rem; }

          /* Card */
          .custom-card { 
            position: relative; 
            display: flex; 
            flex-direction: column; 
            min-width: 0; 
            word-wrap: break-word; 
            background-color: #20202036; 
            background-clip: border-box; 
            border: 1px solid rgba(129, 129, 129, 0.48); 
            border-radius: 0.25rem; 
          }

          .custom-card-body { 
            flex: 1 1 auto; 
            padding: 1rem; 
          }

          .custom-h-100 { height: 100%; }

          /* Badge */
          .custom-badge {
            display: inline-block;
            padding: 0.35em 0.65em;
            font-size: 0.75em;
            font-weight: 700;
            line-height: 1;
            color: #fff;
            text-align: center;
            white-space: nowrap;
            vertical-align: baseline;
            border-radius: 0.25rem;
          }

          /* Border radius */
          .custom-rounded-pill { border-radius: 50rem; }
          .custom-rounded-4 { border-radius: 0.375rem; }
          .custom-rounded-5 { border-radius: 0.5rem; }

          /* Opacity */
          .custom-opacity-75 { opacity: 0.75; }

          /* Stretched link */
          .custom-stretched-link::after {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            z-index: 1;
            content: "";
          }

          /* Responsive typography adjustments */
          @media (max-width: 768px) {
            .custom-display-5 { font-size: 2.5rem; }
            .custom-display-6 { font-size: 2rem; }
            .custom-fs-1 { font-size: 2rem; }
          }

          /* Existing custom classes */
          .heading-xl {
            font-size: 4.5rem;
            font-weight: 700;
            line-height: 1.1;
            margin-bottom: 1.5rem;
          }

          .lead-text {
            font-size: 1.25rem;
            font-weight: 300;
            margin-bottom: 0;
          }

          .muted-text {
            color: #6c757d;
            opacity: 0.75;
          }

          @media (max-width: 768px) {
            .heading-xl { font-size: 3rem; }
          }
        `}
            </style>
            {/* Hero Section */}
            <section
                className={classes.hero}
                style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "100vh",
                }}
            >
                {/* Wave Background */}
                <WaveBackground />

                <div
                    className={classes.heroContainer}
                    style={{
                        position: "relative",
                        zIndex: 1,
                        textAlign: "center",
                        paddingTop: "100px",
                        marginInline: "auto",
                    }}
                >
                    <h1
                        style={{
                            fontSize: "3rem",
                            marginBottom: "20px",
                            color: "#fff",
                        }}
                    >
                        Where Innovation Meets Intelligent Technology
                    </h1>
                    <p
                        style={{
                            fontSize: "1.2rem",
                            maxWidth: "700px",
                            margin: "0 auto 30px",
                            color: "#fff",
                        }}
                    >
                        Minimal solutions. Maximum impact. Omnexia builds the
                        architecture of tomorrow. As India's fastest growing
                        tech startup, we're revolutionizing how businesses
                        leverage technology.
                    </p>
                    <Link to="/about" className={classes.btn}>
                        Discover Our Vision
                    </Link>
                    <Link
                        to="/career"
                        className={`${classes.btn} ${classes.btnPrimary}`}
                        style={{ marginLeft: "10px" }}
                    >
                        Join Our Team
                    </Link>
                </div>
            </section>

            {/* SAAS Features Section */}
            <section className={classes.saasFeatures}>
                <div className={classes.container}>
                    <div className={classes.sectionTitle}>
                        ENTERPRISE SOLUTIONS
                    </div>
                    <h2>Powerful SAAS Platform Features</h2>
                    <p>
                        Our comprehensive SAAS platform offers everything your
                        business needs to thrive in the digital age.
                    </p>

                    <div className={classes.featuresGrid}>
                        <div className={classes.featureCard}>
                            <div className={classes.featureIcon}>
                                <i className="fas fa-cloud"></i>
                            </div>
                            <h3>Cloud Infrastructure</h3>
                            <p>
                                Scalable, secure cloud infrastructure that grows
                                with your business, ensuring maximum uptime and
                                performance.
                            </p>
                        </div>
                        <div className={classes.featureCard}>
                            <div className={classes.featureIcon}>
                                <i className="fas fa-shield-alt"></i>
                            </div>
                            <h3>Enterprise Security</h3>
                            <p>
                                Military-grade security protocols to protect
                                your data and ensure compliance with industry
                                regulations.
                            </p>
                        </div>
                        <div className={classes.featureCard}>
                            <div className={classes.featureIcon}>
                                <i className="fas fa-chart-bar"></i>
                            </div>
                            <h3>Advanced Analytics</h3>
                            <p>
                                Real-time analytics and reporting tools to help
                                you make data-driven decisions and optimize
                                performance.
                            </p>
                        </div>
                        <div className={classes.featureCard}>
                            <div className={classes.featureIcon}>
                                <i className="fas fa-robot"></i>
                            </div>
                            <h3>AI Automation</h3>
                            <p>
                                Intelligent automation powered by AI to
                                streamline workflows and reduce manual tasks
                                across your organization.
                            </p>
                        </div>
                        <div className={classes.featureCard}>
                            <div className={classes.featureIcon}>
                                <i className="fas fa-mobile-alt"></i>
                            </div>
                            <h3>Mobile Optimization</h3>
                            <p>
                                Fully responsive design that works seamlessly
                                across all devices, ensuring productivity on the
                                go.
                            </p>
                        </div>
                        <div className={classes.featureCard}>
                            <div className={classes.featureIcon}>
                                <i className="fas fa-sync"></i>
                            </div>
                            <h3>Continuous Updates</h3>
                            <p>
                                Regular feature updates and improvements based
                                on user feedback and emerging technologies.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className={classes.about}>
                <div className={classes.container}>
                    <div className={classes.sectionTitle}>
                        WHY CHOOSE OMNEXIA
                    </div>
                    <h2>Transforming Businesses Through Innovation</h2>
                    <div className={classes.aboutContent}>
                        <div className={classes.aboutText}>
                            <p>
                                At Omnexia Technology, we don't just provide
                                services - we architect digital transformations
                                that redefine how businesses operate in the
                                modern world.
                            </p>
                            <p>
                                Founded by visionary entrepreneur Hariom Singh,
                                Omnexia has grown from a startup to a leading
                                technology partner for businesses across
                                industries.
                            </p>
                            <p>
                                As one of India's fastest growing technology
                                startups, we've achieved remarkable milestones
                                in a short span of time.
                            </p>
                            <Link to="/services" className={classes.btn}>
                                Explore Our Services
                            </Link>
                        </div>
                        <div className={classes.aboutImage}>
                            <div style={{ textAlign: "center" }}>
                                <i
                                    className="fas fa-lightbulb"
                                    style={{
                                        fontSize: "4rem",
                                        marginBottom: "20px",
                                    }}
                                ></i>
                                <p>Innovation at the Core</p>
                            </div>
                        </div>
                    </div>

                    <div className={classes.stats}>
                        <div className={classes.statCard}>
                            <div className={classes.statNumber}>100+</div>
                            <div className={classes.statLabel}>
                                Projects Completed
                            </div>
                        </div>
                        <div className={classes.statCard}>
                            <div className={classes.statNumber}>75+</div>
                            <div className={classes.statLabel}>
                                Happy Clients
                            </div>
                        </div>
                        <div className={classes.statCard}>
                            <div className={classes.statNumber}>5+</div>
                            <div className={classes.statLabel}>
                                Years Experience
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founder Section */}
            <section className={classes.founder}>
                <div className={classes.container}>
                    <div className={classes.sectionTitle}>MEET OUR FOUNDER</div>
                    <h2>Hariom Singh</h2>
                    <div className={classes.founderContent}>
                        <div className={classes.founderImage}>
                            <img
                                src="images/founder.jpg"
                                alt="Hariom Singh - Founder of Omnexia Technology"
                            />
                        </div>
                        <div className={classes.founderText}>
                            <p>
                                Hariom Singh is the founder and CEO of Omnexia
                                Technology, dedicated to building smart, secure,
                                and future-ready software solutions for India.
                            </p>
                            <p>
                                His journey began with a powerful idea: India
                                should not depend on foreign software for its
                                growth. Omnexia aims to develop world-class
                                digital solutions made in India, for India.
                            </p>
                            <div className={classes.founderQuote}>
                                <p>
                                    "Our mission is to build next-generation
                                    Indian software that empowers businesses,
                                    supports innovation, and strengthens India's
                                    digital independence."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technology Stack Section */}
            <section className={classes.techStack}>
                <div className={classes.container}>
                    <div className={classes.sectionTitle}>
                        OUR TECHNOLOGY STACK
                    </div>
                    <h2>Built With Cutting-Edge Technologies</h2>
                    <p>
                        We leverage the latest technologies to build robust,
                        scalable, and future-proof solutions for our clients.
                    </p>

                    {/* <div className={classes.techGrid}>
                        <div className={classes.techItem}>
                            <div className={classes.techIcon}>
                                <i className="fab fa-react"></i>
                            </div>
                            <h4>React</h4>
                        </div>
                        <div className={classes.techItem}>
                            <div className={classes.techIcon}>
                                <i className="fab fa-node-js"></i>
                            </div>
                            <h4>Node.js</h4>
                        </div>
                        <div className={classes.techItem}>
                            <div className={classes.techIcon}>
                                <i className="fab fa-python"></i>
                            </div>
                            <h4>Python</h4>
                        </div>
                        <div className={classes.techItem}>
                            <div className={classes.techIcon}>
                                <i className="fas fa-database"></i>
                            </div>
                            <h4>MongoDB</h4>
                        </div>
                        <div className={classes.techItem}>
                            <div className={classes.techIcon}>
                                <i className="fab fa-aws"></i>
                            </div>
                            <h4>AWS</h4>
                        </div>
                        <div className={classes.techItem}>
                            <div className={classes.techIcon}>
                                <i className="fab fa-google"></i>
                            </div>
                            <h4>Google Cloud</h4>
                        </div>
                    </div> */}
                    <div className="custom-row custom-row-cols-2 custom-row-cols-md-3 custom-row-cols-lg-6 custom-g-4 custom-text-center custom-px-lg-5">
                        <div className="custom-col">
                            <div className="custom-p-4 card-glass-dark custom-rounded-4 custom-h-100 custom-d-flex custom-flex-column custom-justify-content-center custom-align-items-center">
                                {/* React Icon Color */}
                                <i className="fab fa-react custom-fs-1 icon-react custom-mb-3"></i>
                                <h4 className="custom-h6 custom-fw-bold custom-mb-0 text-white">
                                    React
                                </h4>
                            </div>
                        </div>
                        <div className="custom-col">
                            <div className="custom-p-4 card-glass-dark custom-rounded-4 custom-h-100 custom-d-flex custom-flex-column custom-justify-content-center custom-align-items-center">
                                {/* Node.js Icon Color */}
                                <i className="fab fa-node-js custom-fs-1 icon-node custom-mb-3"></i>
                                <h4 className="custom-h6 custom-fw-bold custom-mb-0 text-white">
                                    Node.js
                                </h4>
                            </div>
                        </div>
                        <div className="custom-col">
                            <div className="custom-p-4 card-glass-dark custom-rounded-4 custom-h-100 custom-d-flex custom-flex-column custom-justify-content-center custom-align-items-center">
                                {/* Python Icon Color */}
                                <i className="fab fa-python custom-fs-1 icon-python custom-mb-3"></i>
                                <h4 className="custom-h6 custom-fw-bold custom-mb-0 text-white">
                                    Python
                                </h4>
                            </div>
                        </div>
                        <div className="custom-col">
                            <div className="custom-p-4 card-glass-dark custom-rounded-4 custom-h-100 custom-d-flex custom-flex-column custom-justify-content-center custom-align-items-center">
                                {/* MongoDB Icon Color */}
                                <i className="fas fa-database custom-fs-1 icon-mongo custom-mb-3"></i>
                                <h4 className="custom-h6 custom-fw-bold custom-mb-0 text-white">
                                    MongoDB
                                </h4>
                            </div>
                        </div>
                        <div className="custom-col">
                            <div className="custom-p-4 card-glass-dark custom-rounded-4 custom-h-100 custom-d-flex custom-flex-column custom-justify-content-center custom-align-items-center">
                                {/* AWS Icon Color */}
                                <i className="fab fa-aws custom-fs-1 icon-aws custom-mb-3"></i>
                                <h4 className="custom-h6 custom-fw-bold custom-mb-0 text-white">
                                    AWS
                                </h4>
                            </div>
                        </div>
                        <div className="custom-col">
                            <div className="custom-p-4 card-glass-dark custom-rounded-4 custom-h-100 custom-d-flex custom-flex-column custom-justify-content-center custom-align-items-center">
                                {/* Google Cloud Icon Color */}
                                <i className="fab fa-google custom-fs-1 icon-google custom-mb-3"></i>
                                <h4 className="custom-h6 custom-fw-bold custom-mb-0 text-white">
                                    Google Cloud
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
