<template>
  <div class="project-detail">
    <header class="detail-header">
      <router-link to="/" class="back-link">
        ← Back to Portfolio
      </router-link>

      <div class="icons">
        <a
          href="https://github.com/AbdallaHawwas"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="@/assets/images/icon-github.svg" alt="GitHub" />
        </a>

        <a
          href="https://www.linkedin.com/in/abdullah-mustafa-hawwas-935667205/"
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="@/assets/images/icon-linkedin.svg" alt="LinkedIn" />
        </a>

        <a
          href="https://wa.me/201096913514"
          aria-label="WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="@/assets/images/icon-whatsapp.svg" alt="WhatsApp" />
        </a>
      </div>
    </header>

    <div v-if="loading" class="state-message">
      <p>Loading project...</p>
    </div>

    <div v-else-if="error" class="state-message">
      <h2>Project not found</h2>
      <p>{{ error }}</p>
      <router-link to="/" class="back-link">Return to Portfolio</router-link>
    </div>

    <article v-else-if="project" class="detail-content">
      <div
        v-if="project.image"
        class="hero-image"
        :style="{ backgroundImage: `url(${project.image})` }"
      ></div>

      <div class="detail-body">
        <span class="project-number">
          {{ String(project.id).padStart(2, "0") }}
        </span>

        <h1>{{ project.title }}</h1>

        <p class="description">{{ project.description }}</p>

        <ul class="technologies">
          <li v-for="tech in project.technologies" :key="tech">
            {{ tech }}
          </li>
        </ul>

        <div v-if="project.demo || project.github" class="project-links">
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
        </div>

        <ProjectGallery
          v-if="project.gallery?.length"
          :images="project.gallery"
          :project-title="project.title"
        />

        <section v-if="project.caseStudy" class="case-study">
          <h2>Case Study</h2>

          <div class="case-section">
            <h3>Overview</h3>
            <p>{{ project.caseStudy.overview }}</p>
          </div>

          <div class="case-section">
            <h3>Problem</h3>
            <p>{{ project.caseStudy.problem }}</p>
          </div>

          <div class="case-section">
            <h3>Solution</h3>
            <p>{{ project.caseStudy.solution }}</p>
          </div>

          <div v-if="project.caseStudy.outcomes?.length" class="case-section">
            <h3>Outcomes</h3>
            <ul>
              <li
                v-for="outcome in project.caseStudy.outcomes"
                :key="outcome"
              >
                {{ outcome }}
              </li>
            </ul>
          </div>
        </section>
      </div>
    </article>
  </div>
</template>

<script>
import { fetchProject } from "@/utils/projects";
import ProjectGallery from "@/components/ProjectGallery.vue";

export default {
  name: "ProjectDetailView",

  components: {
    ProjectGallery,
  },

  data() {
    return {
      project: null,
      loading: true,
      error: null,
    };
  },

  watch: {
    "$route.params.slug": {
      immediate: true,
      handler(slug) {
        this.loadProject(slug);
      },
    },
  },

  methods: {
    async loadProject(slug) {
      this.loading = true;
      this.error = null;
      this.project = null;

      try {
        this.project = await fetchProject(slug);
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.project-detail {
  min-height: 100vh;
  text-align: start;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 16px;
  max-width: 1110px;
  margin: 0 auto;
}

.back-link {
  color: inherit;
  text-decoration: none;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-size: 14px;
  border-bottom: 2px solid #4ee1a0;
  padding-bottom: 6px;
}

.back-link:hover {
  color: #4ee1a0;
}

.icons {
  display: flex;
  align-items: center;
  gap: 18px;
}

.icons img {
  width: 20px;
  height: 20px;
}

.state-message {
  max-width: 600px;
  margin: 80px auto;
  padding: 0 16px;
  text-align: center;
}

.hero-image {
  width: 100%;
  max-width: 1110px;
  height: 280px;
  margin: 0 auto;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.detail-content {
  max-width: 1110px;
  margin: 0 auto;
  padding: 40px 16px 80px;
}

.project-number {
  font-size: 13px;
  letter-spacing: 2px;
  font-weight: 700;
  opacity: 0.6;
}

.detail-body h1 {
  margin: 12px 0 20px;
  font-size: 36px;
  line-height: 1.2;
}

.description {
  max-width: 700px;
  line-height: 1.7;
  opacity: 0.85;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 24px 0;
  padding: 0;
  list-style: none;
}

.technologies li {
  font-size: 14px;
  opacity: 0.75;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  margin-bottom: 50px;
}

.project-links a {
  color: inherit;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}

.project-links a:hover {
  color: #4ee1a0;
}

.case-study {
  border-top: 1px solid #333;
  padding-top: 40px;
}

.case-study > h2 {
  margin: 0 0 30px;
  font-size: 32px;
}

.case-section {
  margin-bottom: 30px;
}

.case-section h3 {
  margin: 0 0 12px;
  font-size: 20px;
  color: #4ee1a0;
}

.case-section p {
  max-width: 700px;
  line-height: 1.7;
  opacity: 0.85;
}

.case-section ul {
  padding-left: 20px;
  max-width: 700px;
}

.case-section li {
  line-height: 1.7;
  opacity: 0.85;
  margin-bottom: 8px;
}

@media screen and (min-width: 700px) {
  .detail-header {
    padding: 30px;
  }

  .hero-image {
    height: 400px;
  }

  .detail-content {
    padding: 50px 30px 100px;
  }

  .detail-body h1 {
    font-size: 48px;
  }
}

@media screen and (min-width: 1200px) {
  .hero-image {
    height: 500px;
    border-radius: 0;
  }

  .detail-body h1 {
    font-size: 56px;
  }
}
</style>
