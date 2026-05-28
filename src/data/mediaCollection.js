const imageExtensions = [".jpg", ".jpeg", ".jfif", ".png", ".webp"];
const videoExtensions = [".mp4", ".webm"];

function getFileName(path) {
  return path.split("/").pop().toLowerCase();
}

function hasExtension(path, extensions) {
  const normalizedPath = path.toLowerCase();
  return extensions.some((extension) => normalizedPath.endsWith(extension));
}

function sortByFileName(a, b) {
  return getFileName(a.path).localeCompare(getFileName(b.path), "es", {
    numeric: true,
    sensitivity: "base",
  });
}

function fileNameStartsWith(file, name) {
  return getFileName(file.path).startsWith(name.toLowerCase());
}

function titleFromId(id) {
  return id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getFolderId(path, sectionName, rootItemId) {
  const relativePath = path.split(`/${sectionName}/`)[1];

  if (!relativePath) {
    return null;
  }

  if (!relativePath.includes("/")) {
    return rootItemId ?? null;
  }

  return relativePath.split("/")[0];
}

function getFilesByFolder(files, sectionName, rootItemId) {
  return Object.entries(files).reduce((folders, [path, src]) => {
    const id = getFolderId(path, sectionName, rootItemId);

    if (!id) {
      return folders;
    }

    return {
      ...folders,
      [id]: [...(folders[id] ?? []), { path, src }],
    };
  }, {});
}

export function buildMediaCollection({
  files,
  sectionName,
  placeholderCover,
  items,
  rootItem,
}) {
  const filesByFolder = getFilesByFolder(files, sectionName, rootItem?.id);
  const collectionItems =
    items ??
    [
      ...(rootItem && filesByFolder[rootItem.id] ? [rootItem] : []),
      ...Object.keys(filesByFolder)
        .filter((id) => id !== rootItem?.id)
        .map((id) => ({
          id,
          title: titleFromId(id),
        })),
    ];

  return collectionItems.map(
    ({
      id,
      title,
      storyOrder,
      coverFileName,
      excludeFromStories = [],
      finalStoryFileName,
      ...itemOptions
    }) => {
    const folderFiles = [...(filesByFolder[id] ?? [])].sort(sortByFileName);
    const images = folderFiles.filter((file) =>
      hasExtension(file.path, imageExtensions),
    );
    const videos = folderFiles.filter((file) =>
      hasExtension(file.path, videoExtensions),
    );
    const mp3Files = folderFiles.filter((file) =>
      file.path.toLowerCase().endsWith(".mp3"),
    );

    const cover =
      (coverFileName
        ? images.find((file) => fileNameStartsWith(file, coverFileName))?.src
        : null) ??
      images.find((file) => getFileName(file.path).startsWith("cover."))?.src ??
      images[0]?.src ??
      placeholderCover;

    const music =
      mp3Files.find((file) => getFileName(file.path) === "music.mp3")?.src ??
      mp3Files[0]?.src ??
      null;

    const storyImages = images.filter(
      (file) =>
        !excludeFromStories.some((excludedName) =>
          fileNameStartsWith(file, excludedName),
        ),
    );
    const finalImage = finalStoryFileName
      ? storyImages.find((file) => fileNameStartsWith(file, finalStoryFileName))
      : null;
    const orderedImages = finalImage
      ? [
          ...storyImages.filter((file) => file !== finalImage),
          finalImage,
        ]
      : storyImages;

    const imageStories = orderedImages.map((file) => ({
      type: "image",
      src: file.src,
    }));
    const videoStories = videos.map((file) => ({ type: "video", src: file.src }));
    const stories =
      storyOrder === "videos-first"
        ? [...videoStories, ...imageStories]
        : [...imageStories, ...videoStories];

    return {
      id,
      title,
      ...itemOptions,
      cover,
      music,
      stories:
        stories.length > 0 ? stories : [{ type: "image", src: placeholderCover }],
    };
    },
  );
}
