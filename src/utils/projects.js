const images = require.context(
  "../assets/images",
  true,
  /\.(webp|jpe?g|png)$/i
);

export function resolveProjectImage(filename) {
  if (!filename) {
    return "";
  }

  try {
    return images(`./${filename}`);
  } catch {
    return "";
  }
}

function normalizeProject(raw) {
  let resolvedImages = [];

  if (raw.images?.length) {
    resolvedImages = raw.images
      .map((image) => ({
        ...image,
        src: resolveProjectImage(image.src),
      }))
      .filter((image) => image.src);
  } else if (raw.image) {
    const src = resolveProjectImage(raw.image);

    if (src) {
      resolvedImages = [{ src, main: true, alt: raw.title }];
    }
  }

  const mainImage =
    resolvedImages.find((image) => image.main) || resolvedImages[0];

  return {
    ...raw,
    image: mainImage?.src || "",
    gallery: resolvedImages.filter((image) => !image.main),
    images: resolvedImages,
  };
}

export async function fetchProject(slug) {
  const res = await fetch(`${process.env.BASE_URL}projects/${slug}.json`);
  if (!res.ok) {
    throw new Error(`Project not found: ${slug}`);
  }

  const project = await res.json();
  return normalizeProject(project);
}

export async function fetchAllProjects() {
  const res = await fetch(`${process.env.BASE_URL}projects/index.json`);
  if (!res.ok) {
    throw new Error("Failed to load projects");
  }

  const slugs = await res.json();
  return Promise.all(slugs.map((slug) => fetchProject(slug)));
}
