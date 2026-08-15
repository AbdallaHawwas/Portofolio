<template>
  <section class="gallery">
    <h2>Gallery</h2>

    <ul class="gallery-grid">
      <li v-for="(image, index) in images" :key="index">
        <button
          type="button"
          class="gallery-thumb"
          :aria-label="`View ${image.alt || `image ${index + 1}`}`"
          @click="openViewer(index)"
        >
          <img
            :src="image.src"
            :alt="image.alt || `Screenshot ${index + 1}`"
          />
        </button>
      </li>
    </ul>

    <Teleport to="body">
      <div
        v-if="viewerOpen"
        class="viewer"
        role="dialog"
        aria-modal="true"
        :aria-label="viewerLabel"
        @click.self="closeViewer"
      >
        <button
          type="button"
          class="viewer-close"
          aria-label="Close gallery"
          @click="closeViewer"
        >
          ×
        </button>

        <button
          type="button"
          class="viewer-nav viewer-prev"
          aria-label="Previous image"
          @click="showPrevious"
        >
          ‹
        </button>

        <div class="viewer-content">
          <img
            :src="activeImage.src"
            :alt="activeImage.alt || `Screenshot ${activeIndex + 1}`"
          />

          <p class="viewer-caption">
            {{ activeImage.alt || `Screenshot ${activeIndex + 1}` }}
          </p>

          <p class="viewer-counter">
            {{ activeIndex + 1 }} / {{ images.length }}
          </p>
        </div>

        <button
          type="button"
          class="viewer-nav viewer-next"
          aria-label="Next image"
          @click="showNext"
        >
          ›
        </button>
      </div>
    </Teleport>
  </section>
</template>

<script>
export default {
  name: "ProjectGallery",

  props: {
    images: {
      type: Array,
      required: true,
    },
    projectTitle: {
      type: String,
      default: "",
    },
  },

  data() {
    return {
      viewerOpen: false,
      activeIndex: 0,
    };
  },

  computed: {
    activeImage() {
      return this.images[this.activeIndex] || {};
    },

    viewerLabel() {
      return this.projectTitle
        ? `${this.projectTitle} gallery`
        : "Project gallery";
    },
  },

  watch: {
    viewerOpen(isOpen) {
      document.body.style.overflow = isOpen ? "hidden" : "";

      if (isOpen) {
        window.addEventListener("keydown", this.handleKeydown);
      } else {
        window.removeEventListener("keydown", this.handleKeydown);
      }
    },
  },

  beforeUnmount() {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", this.handleKeydown);
  },

  methods: {
    openViewer(index) {
      this.activeIndex = index;
      this.viewerOpen = true;
    },

    closeViewer() {
      this.viewerOpen = false;
    },

    showPrevious() {
      this.activeIndex =
        (this.activeIndex - 1 + this.images.length) % this.images.length;
    },

    showNext() {
      this.activeIndex = (this.activeIndex + 1) % this.images.length;
    },

    handleKeydown(event) {
      if (!this.viewerOpen) {
        return;
      }

      if (event.key === "Escape") {
        this.closeViewer();
      } else if (event.key === "ArrowLeft") {
        this.showPrevious();
      } else if (event.key === "ArrowRight") {
        this.showNext();
      }
    },
  },
};
</script>

<style scoped>
.gallery {
  margin-bottom: 50px;
}

.gallery > h2 {
  margin: 0 0 24px;
  font-size: 32px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.gallery-thumb {
  display: block;
  width: 100%;
  height: 140px;
  padding: 0;
  border: 1px solid #333;
  background: #1a1a1a;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.gallery-thumb:hover {
  border-color: #4ee1a0;
  transform: translateY(-2px);
}

.gallery-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
}

.viewer {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 16px;
  background: rgba(0, 0, 0, 0.92);
}

.viewer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1100px;
  max-height: calc(100vh - 120px);
}

.viewer-content img {
  display: block;
  max-width: 100%;
  max-height: calc(100vh - 220px);
  width: auto;
  height: auto;
  object-fit: contain;
}

.viewer-caption {
  margin: 16px 0 4px;
  max-width: 700px;
  text-align: center;
  color: #d9d9d9;
  font-size: 14px;
  line-height: 1.5;
}

.viewer-counter {
  margin: 0;
  color: #4ee1a0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
}

.viewer-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 44px;
  height: 44px;
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 36px;
  line-height: 1;
  cursor: pointer;
}

.viewer-close:hover {
  color: #4ee1a0;
}

.viewer-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border: 2px solid #4ee1a0;
  border-radius: 50%;
  background: rgba(21, 21, 21, 0.8);
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.viewer-nav:hover {
  background: #4ee1a0;
  color: #151515;
}

.viewer-prev {
  left: 16px;
}

.viewer-next {
  right: 16px;
}

@media screen and (min-width: 700px) {
  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .gallery-thumb {
    height: 160px;
  }

  .viewer-prev {
    left: 24px;
  }

  .viewer-next {
    right: 24px;
  }
}

@media screen and (min-width: 1200px) {
  .gallery-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .gallery-thumb {
    height: 180px;
  }
}
</style>
