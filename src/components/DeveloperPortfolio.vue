<template>
  <div class="portfolio">
    <div class="container">
      <!-- Header -->
      <header>
        <div class="header-content">
          <h3 class="company">Abdullah Hawwas</h3>

          <div class="icons">
            <a
              href="https://github.com/AbdallaHawwas"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="../assets/images/icon-github.svg"
                alt="GitHub"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/abdullah-mustafa-hawwas-935667205/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="../assets/images/icon-linkedin.svg"
                alt="LinkedIn"
              />
            </a>

            <a
              href="https://wa.me/201096913514"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="../assets/images/icon-whatsapp.svg"
                alt="WhatsApp"
              />
            </a>
          </div>
        </div>
      </header>

      <!-- Background Decorations -->
      <div class="background">
        <img
          src="../assets/images/pattern-circle.svg"
          alt=""
          class="pattern-circle"
        />

        <div>
          <img
            src="../assets/images/pattern-rings.svg"
            alt=""
            class="pattern-rings"
          />

          <img
            src="../assets/images/pattern-rings.svg"
            alt=""
            class="pattern-rings"
          />

          <img
            src="../assets/images/pattern-rings.svg"
            alt=""
            class="pattern-rings"
          />
        </div>
      </div>

      <!-- Hero -->
      <section class="hero">
        <div class="image-profile">
          <img
            src="../assets/images/pattern-circle.svg"
            alt=""
            class="pattern-circle-desktop"
          />
        </div>

        <div class="hero-text">
          <span class="eyebrow">LARAVEL · VUE.JS · REST APIs</span>

          <h1>
            Hi, I'm
            <span>Abdullah Hawwas</span>.
            <br />
            I build scalable web applications and business systems.
          </h1>

          <p>
            I'm a Full-Stack Developer based in Egypt, specializing in
            Laravel, Vue.js, REST APIs, SaaS applications, and custom
            business systems. I turn complex business requirements into
            reliable, maintainable web solutions.
          </p>

          <a href="#contact" class="primary-button">
            Contact Me
          </a>
        </div>
      </section>

      <hr />

      <!-- Skills -->
      <section class="stack">
        <div class="section-heading">
          <span>01</span>
          <h2>Technical Expertise</h2>
        </div>

        <ul>
          <li>
            <h3>PHP & Laravel</h3>
            <p>Backend Development</p>
          </li>

          <li>
            <h3>Vue.js</h3>
            <p>Frontend Development</p>
          </li>

          <li>
            <h3>REST APIs</h3>
            <p>API Architecture</p>
          </li>

          <li>
            <h3>MySQL</h3>
            <p>Database Design</p>
          </li>

          <li>
            <h3>JavaScript</h3>
            <p>Modern Web Applications</p>
          </li>

          <li>
            <h3>WordPress</h3>
            <p>Custom Development</p>
          </li>
        </ul>
      </section>

      <hr class="hr-projects" />

      <!-- Projects -->
      <section class="projects">
        <div class="inline">
          <div>
            <span class="section-number">02</span>
            <h2>Featured Projects</h2>
          </div>

          <a href="#contact" class="text-button">
            Contact Me
          </a>
        </div>

        <p class="projects-intro">
          A selection of business applications, SaaS platforms,
          APIs, and web systems built with Laravel, Vue.js and modern
          web technologies.
        </p>

        <ul>
          <!-- Project 01 -->
          <li
            v-for="project in projects"
            :key="project.id"
            class="project-card"
          >
            <div
              class="thumbnail-project"
              :id="`tp${project.id}`"
              :style="{
                backgroundImage: `url(${project.image})`
              }"
            ></div>

            <div class="overlay">
              <div class="learn-more-overlay">
                <a
                  v-if="project.demo"
                  :href="project.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-button"
                >
                  View Project
                </a>

                <a
                  v-if="project.github"
                  :href="project.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-button"
                >
                  View Code
                </a>

                <button
                  type="button"
                  class="project-button"
                  @click="openCaseStudy(project)"
                >
                  Case Study
                </button>
              </div>
            </div>

            <div class="project-content">
              <span class="project-number">
                {{ String(project.id).padStart(2, "0") }}
              </span>

              <h3>{{ project.title }}</h3>

              <p class="project-description">
                {{ project.description }}
              </p>

              <ul class="project-technologies">
                <li
                  v-for="technology in project.technologies"
                  :key="technology"
                >
                  {{ technology }}
                </li>
              </ul>

              <div class="learn-more">
                <a
                  v-if="project.demo"
                  :href="project.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </a>

                <a
                  v-if="project.github"
                  :href="project.github"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Code
                </a>

                <button
                  type="button"
                  @click="openCaseStudy(project)"
                >
                  Case Study
                </button>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </div>

    <!-- Contact -->
    <section id="contact" class="contact">
      <div class="contact-text">
        <div>
          <span class="section-number">03</span>

          <h2>Let's work together</h2>

          <p>
            Have a business idea, existing application, or technical
            challenge? I'd love to hear about it and discuss how I can
            help turn it into a reliable web solution.
          </p>

          <div class="contact-services">
            <span>Laravel Development</span>
            <span>Vue.js Applications</span>
            <span>REST APIs</span>
            <span>SaaS Development</span>
            <span>Business Systems</span>
          </div>
        </div>

        <ContactForm />
      </div>

      <hr class="hr-bottom" />
    </section>

    <!-- Footer -->
    <footer>
      <div>
        <h3>Abdullah Hawwas</h3>

        <div class="icons">
          <a
            href="https://github.com/AbdallaHawwas"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="../assets/images/icon-github.svg"
              alt="GitHub"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/abdullah-mustafa-hawwas-935667205/"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="../assets/images/icon-linkedin.svg"
              alt="LinkedIn"
            />
          </a>

          <a
            href="https://wa.me/201096913514"
            aria-label="WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="../assets/images/icon-whatsapp.svg"
              alt="WhatsApp"
            />
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import ContactForm from "./ContactForm.vue";

export default {
  name: "DeveloperPortfolio",

  components: {
    ContactForm,
  },

  data() {
    return {
      msg: [],
      validEmail: {},

      /*
       * Keep these URLs empty until the real
       * project/demo/repository URLs are available.
       */
      projects: [
        {
          id: 1,
          title: "Vehicle Rental & Booking Platform",
          description:
            "A business-focused rental and booking platform designed around complex booking workflows and application management.",
          technologies: [
            "Laravel",
            "Vue.js",
            "MySQL",
            "REST API",
          ],
          image:
            "../assets/images/thumbnail-project-1-small.webp",
          demo: "",
          github: "",
        },

        {
          id: 2,
          title: "Power Bank Rental Platform",
          description:
            "A rental platform for managing power bank rental operations, users, transactions, and business workflows.",
          technologies: [
            "Laravel",
            "Vue.js",
            "REST API",
            "MySQL",
          ],
          image:
            "../assets/images/thumbnail-project-2-small.webp",
          demo: "",
          github: "",
        },

        {
          id: 3,
          title: "E-Commerce Platform",
          description:
            "An online commerce solution focused on products, customers, orders, and the operational side of an online store.",
          technologies: [
            "Laravel",
            "Vue.js",
            "MySQL",
            "REST API",
          ],
          image:
            "../assets/images/thumbnail-project-3-small.webp",
          demo: "",
          github: "",
        },

        {
          id: 4,
          title: "Educational Management System",
          description:
            "A management system for educational and academy workflows with structured users, roles, permissions, and administration.",
          technologies: [
            "Laravel",
            "Vue.js",
            "MySQL",
            "RBAC",
          ],
          image:
            "../assets/images/thumbnail-project-4-small.webp",
          demo: "",
          github: "",
        },

        {
          id: 5,
          title: "Warehouse & Inventory API",
          description:
            "A backend-focused inventory and warehouse API designed for structured data management and integration with frontend applications.",
          technologies: [
            "Laravel",
            "REST API",
            "MySQL",
            "Authentication",
          ],
          image:
            "../assets/images/thumbnail-project-5-small.webp",
          demo: "",
          github: "",
        },

        {
          id: 6,
          title: "Business & Marketplace Platform",
          description:
            "A business-oriented web platform focused on managing users, products or services, and core operational workflows.",
          technologies: [
            "Laravel",
            "Vue.js",
            "MySQL",
            "JavaScript",
          ],
          image:
            "../assets/images/thumbnail-project-6-small.webp",
          demo: "",
          github: "",
        },
      ],
    };
  },

  methods: {
    validateAll() {
      this.validateEmail();
    },

    validateEmail() {
      /*
       * Kept for compatibility with the existing component.
       */
      if (/^\w+([-]?\w+)*@\w+([-]?\w+)*(\.\w{2,3})+$/.test(
          this.email
        )
      ) {
        this.validEmail = true;
      } else {
        this.validEmail = false;
      }
    },

    openCaseStudy(project) {
      /*
       * Temporary behavior.
       *
       * Later we can replace this with:
       * - Vue Router route
       * - Project modal
       * - Dedicated Case Study page
       */
      console.log("Opening case study:", project.title);
    },
  },
};
</script>

<style scoped>
/* ================================
   Base
================================ */

.portfolio {
  overflow-x: hidden;
  max-width: 100%;
}

.container {
  position: relative;
  overflow-x: hidden;
}

.background {
  overflow: hidden;
  pointer-events: none;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
a {
  cursor: pointer;
}

ul {
  padding: 0;
  list-style: none;
}

/* ================================
   Background
================================ */

.pattern-circle {
  position: absolute;
  top: 254px;
  right: -60px;
}

.pattern-circle-desktop {
  display: none;
}

.pattern-rings {
  position: absolute;
  width: 530px;
  height: 129px;
}

.pattern-rings:nth-child(1) {
  top: 124px;
  left: -350px;
}

.pattern-rings:nth-child(2) {
  top: 1700px;
  right: -350px;
}

.pattern-rings:nth-child(3) {
  bottom: 140px;
  left: -350px;
}

/* ================================
   Header
================================ */

header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  max-width: 100%;
  display: flex;
  justify-content: center;
  z-index: 10;
}

.header-content {
  width: 100%;
  padding: 20px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.company {
  margin: 0;
  font-size: 20px;
}

.icons {
  display: flex;
  align-items: center;
  gap: 18px;
}

.icons img {
  width: 20px;
  height: 20px;
  transition: opacity 0.2s ease;
}

.icons a:hover img {
  opacity: 0.65;
}

/* ================================
   Hero
================================ */

.image-profile {
  width: 174px;
  height: 383px;
  background-image: url("../assets/images/image-profile-mobile.webp");
  background-size: cover;
  background-repeat: no-repeat;
  margin: auto;
}

.hero {
  position: relative;
}

.hero-text {
  padding: 40px 16px 0;
  position: relative;
  z-index: 2;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 16px;
  font-size: 12px;
  letter-spacing: 2px;
  font-weight: 700;
}

.hero-text h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.1;
}

.hero-text h1 span {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}

.hero-text p {
  max-width: 600px;
  margin: 24px 0;
  line-height: 1.7;
}

.primary-button,
.text-button,
.project-button,
.learn-more a,
.learn-more button {
  border: 0;
  background: none;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}

.primary-button {
  display: inline-block;
  margin-top: 10px;
}

/* ================================
   Sections
================================ */

hr {
  margin: 80px 16px;
}

.section-heading,
.inline > div {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-heading span,
.section-number {
  font-size: 13px;
  letter-spacing: 2px;
  font-weight: 700;
  opacity: 0.6;
}

.stack {
  margin: 0 16px;
}

.stack h2,
.projects h2,
.contact h2 {
  margin: 0;
}

.stack > ul {
  display: flex;
  flex-wrap: wrap;
  margin-top: 35px;
}

.stack > ul > li {
  width: 50%;
  margin-bottom: 30px;
}

.stack h3 {
  margin-bottom: 8px;
}

.stack p {
  margin: 0;
  opacity: 0.7;
}

/* ================================
   Projects
================================ */

.projects {
  text-align: start;
  margin: 0 16px;
}

.projects-intro {
  max-width: 700px;
  margin: 24px 0 45px;
  line-height: 1.7;
  opacity: 0.75;
}

.inline {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.projects > ul {
  margin-top: 40px;
}

.project-card {
  position: relative;
  margin-bottom: 60px;
}

.thumbnail-project {
  width: 100%;
  height: 253px;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}

.project-content {
  position: relative;
  padding-top: 18px;
}

.project-number {
  font-size: 12px;
  letter-spacing: 2px;
  opacity: 0.5;
}

.project-content h3 {
  margin: 8px 0;
  font-size: 24px;
}

.project-description {
  max-width: 600px;
  line-height: 1.6;
  opacity: 0.75;
}

.project-technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 16px 0;
}

.project-technologies li {
  font-size: 14px;
  opacity: 0.75;
}

.learn-more {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  margin-top: 20px;
}

.overlay {
  display: none;
}

/* ================================
   Contact
================================ */

.contact {
  background-color: #242424;
  padding: 70px 16px;
  position: relative;
}

.contact-text {
  max-width: 1100px;
  margin: auto;
}

.contact-text > div {
  margin-bottom: 40px;
}

.contact h2 {
  margin-top: 10px;
  font-size: 36px;
}

.contact p {
  line-height: 1.7;
  max-width: 550px;
  opacity: 0.8;
}

.contact-services {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin-top: 25px;
}

.contact-services span {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* ================================
   Footer
================================ */

footer {
  background-color: #242424;
  width: 100%;
  padding: 30px 16px 50px;
}

footer > div {
  max-width: 1110px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

footer h3 {
  margin: 0;
}

/* ================================
   Tablet
================================ */

@media screen and (min-width: 700px) {
  .container {
    margin: 30px;
  }

  header {
    width: 100%;
    max-width: 100%;
  }

  .header-content {
    padding: 0;
  }

  .icons {
    gap: 25px;
  }

  .image-profile {
    width: 322px;
    height: 600px;
    background-image: url("../assets/images/image-profile-tablet.webp");
    position: absolute;
    top: 0;
    right: 0;
    z-index: 0;
  }

  .hero {
    width: 75%;
    padding-top: 150px;
  }

  .hero-text {
    padding: 0;
  }

  .hero-text h1 {
    font-size: 55px;
  }

  .stack > ul > li {
    width: 50%;
  }

  .projects > ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .project-card {
    width: 48%;
  }

  .contact {
    display: flex;
    justify-content: center;
  }
}

/* ================================
   Desktop
================================ */

@media screen and (min-width: 1200px) {
  .container {
    width: 1110px;
    margin-left: auto;
    margin-right: auto;
  }

  .header-content {
    max-width: 100%;
  }

  .hero {
    width: 100%;
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-between;
    padding-top: 0;
    margin-top: -30px;
  }

  .image-profile {
    width: 445px;
    height: 720px;
    background-image: url("../assets/images/image-profile-desktop.webp");
    position: relative;
    margin: 0;
  }

  .hero-text {
    width: 600px;
    margin-top: 130px;
  }

  .hero-text h1 {
    max-width: 100%;
    font-size: 68px;
  }

  .hero-text p {
    font-size: 18px;
  }

  .pattern-circle {
    display: none;
  }

  .pattern-circle-desktop {
    display: block;
    margin-top: 530px;
    margin-left: -60px;
  }

  .pattern-rings:nth-child(1) {
    top: 124px;
    left: -150px;
  }

  .projects > ul > li {
    width: 530px;
    margin-bottom: 70px;
  }

  .thumbnail-project {
    height: 400px;
  }

  .learn-more {
    display: none;
  }

  .overlay {
    position: absolute;
    margin-top: -400px;
    width: 530px;
    height: 400px;
    background-color: #000;
    opacity: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: opacity 0.25s ease;
  }

  .learn-more-overlay {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
  }

  .project-card:hover .overlay {
    opacity: 0.85;
  }

  .contact {
    padding: 100px 30px;
  }

  .contact-text {
    width: 1110px;
    max-width: 1110px;
    display: flex;
    justify-content: space-between;
    gap: 100px;
  }

  .contact-text > div {
    width: 445px;
  }

  .contact h2 {
    font-size: 48px;
  }

  footer {
    padding: 40px 30px 60px;
  }
}
</style>