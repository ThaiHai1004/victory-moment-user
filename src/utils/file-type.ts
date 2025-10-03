// extract from mime-db https://github.com/jshttp/mime-db/blob/master/db.json
export type UploadFileStatus = "error" | "done" | "uploading" | "removed";

export type UploadFile = {
  uid: string;
  size?: number;
  name?: string;
  url?: string;
  status?: UploadFileStatus;
  percent?: number;
  thumbnailUrl?: string;
  type?: string;
  file?: File;
  download_url?: string;
};

// we only get supported extensions
export type MimeType = {
  extensions: string[];
  iconName: string;
};

export const SUPPORT_MIME_TYPES: Record<string, MimeType> = {
  "image/gif": {
    iconName: "image",
    extensions: ["gif"],
  },
  "image/jpeg": {
    iconName: "image",
    extensions: ["jpeg", "jpg", "jpe"],
  },
  "image/png": {
    iconName: "image",
    extensions: ["png"],
  },
  "image/svg+xml": {
    iconName: "image",
    extensions: ["svg", "svgz"],
  },
  "application/msword": {
    iconName: "description",
    extensions: ["doc", "dot"],
  },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
    iconName: "description",
    extensions: ["docx"],
  },
  "text/plain": {
    iconName: "text_snippet",
    extensions: ["txt", "text", "conf", "def", "list", "log", "in", "ini"],
  },
  "text/csv": {
    iconName: "description",
    extensions: ["csv"],
  },
  "application/vnd.ms-excel": {
    iconName: "description",
    extensions: ["xls", "xlm", "xla", "xlc", "xlt", "xlw"],
  },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
    iconName: "description",
    extensions: ["xlsx"],
  },
  "application/vnd.ms-powerpoint": {
    iconName: "slideshow",
    extensions: ["ppt", "pps", "pot"],
  },
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
    iconName: "slideshow",
    extensions: ["pptx"],
  },
  "application/vnd.apple.pages": {
    iconName: "slideshow",
    extensions: ["pages"],
  },
  "application/vnd.apple.numbers": {
    iconName: "description",
    extensions: ["numbers"],
  },
  "application/vnd.apple.keynote": {
    iconName: "description",
    extensions: ["key"],
  },
  "application/zip": {
    iconName: "archive",
    extensions: ["zip"],
  },
  "application/vnd.rar": {
    iconName: "archive",
    extensions: ["rar"],
  },
  "application/gzip": {
    iconName: "archive",
    extensions: ["gz"],
  },
  "application/x-7z-compressed": {
    iconName: "archive",
    extensions: ["7z"],
  },
  "audio/mp3": {
    iconName: "audiotrack",
    extensions: ["mp3"],
  },
  "audio/mp4": {
    iconName: "audiotrack",
    extensions: ["m4a", "mp4a"],
  },
  "audio/wav": {
    iconName: "audiotrack",
    extensions: ["wav"],
  },
  "audio/wave": {
    iconName: "audiotrack",
    extensions: ["wav"],
  },
  "audio/webm": {
    iconName: "audiotrack",
    extensions: ["weba"],
  },
  "video/mp4": {
    iconName: "movie",
    extensions: ["mp4", "mp4v", "mpg4"],
  },
  "video/mpeg": {
    iconName: "movie",
    extensions: ["mpeg", "mpg", "mpe", "m1v", "m2v"],
  },
};

export const IMAGE_DEFAULT_ACCEPT = "image/jpeg, image/png, .svg";
export const FILE_TYPE_PHOTO = "photo";
export const FILE_TYPE_VIDEO = "video";
export const FILE_TYPE_FILE = "file";

export type FileType = typeof FILE_TYPE_PHOTO | typeof FILE_TYPE_VIDEO | typeof FILE_TYPE_FILE;

export const FILE_EXTENSION_PNG = "png";
export const FILE_EXTENSION_JPG = "jpg";
export const FILE_EXTENSION_JPEG = "jpeg";
export const FILE_EXTENSION_GIF = "gif";
export const FILE_EXTENSION_DOC = "doc";
export const FILE_EXTENSION_DOCX = "docx";
export const FILE_EXTENSION_XLS = "xls";
export const FILE_EXTENSION_XLSX = "xlsx";
export const FILE_EXTENSION_PPT = "ppt";
export const FILE_EXTENSION_PDF = "pdf";
export const FILE_EXTENSION_PPTX = "pptx";
export const FILE_EXTENSION_CAD = "cad";
export const FILE_EXTENSION_PAGES = "pages";
export const FILE_EXTENSION_NUMBERS = "numbers";
export const FILE_EXTENSION_KEY = "key";
export const FILE_EXTENSION_ZIP = "zip";
export const FILE_EXTENSION_RAR = "rar";
export const FILE_EXTENSION_MP4 = "mp4";

export type FileExtension =
  | typeof FILE_EXTENSION_DOC
  | typeof FILE_EXTENSION_DOCX
  | typeof FILE_EXTENSION_GIF
  | typeof FILE_EXTENSION_JPG
  | typeof FILE_EXTENSION_JPEG
  | typeof FILE_EXTENSION_PNG
  | typeof FILE_EXTENSION_PPT
  | typeof FILE_EXTENSION_PPTX
  | typeof FILE_EXTENSION_PDF
  | typeof FILE_EXTENSION_CAD
  | typeof FILE_EXTENSION_PAGES
  | typeof FILE_EXTENSION_NUMBERS
  | typeof FILE_EXTENSION_KEY
  | typeof FILE_EXTENSION_ZIP
  | typeof FILE_EXTENSION_RAR
  | typeof FILE_EXTENSION_MP4
  | typeof FILE_EXTENSION_XLS
  | typeof FILE_EXTENSION_XLSX;

export const FILE_EXTENSIONS = [
  FILE_EXTENSION_DOC,
  FILE_EXTENSION_DOCX,
  FILE_EXTENSION_GIF,
  FILE_EXTENSION_JPG,
  FILE_EXTENSION_JPEG,
  FILE_EXTENSION_PNG,
  FILE_EXTENSION_PPT,
  FILE_EXTENSION_PPTX,
  FILE_EXTENSION_PDF,
  FILE_EXTENSION_CAD,
  FILE_EXTENSION_PAGES,
  FILE_EXTENSION_NUMBERS,
  FILE_EXTENSION_KEY,
  FILE_EXTENSION_ZIP,
  FILE_EXTENSION_RAR,
  FILE_EXTENSION_MP4,
  FILE_EXTENSION_XLS,
  FILE_EXTENSION_XLSX,
];

const FILE_ICON_IMAGE = "file-image";
const FILE_ICON_FILE = "file";

export const FILE_ICON_NAMES: Record<FileExtension, string> = {
  [FILE_EXTENSION_PDF]: "file-pdf",
  [FILE_EXTENSION_DOC]: "file-word",
  [FILE_EXTENSION_DOCX]: "file-word",
  [FILE_EXTENSION_XLS]: "file-excel",
  [FILE_EXTENSION_XLSX]: "file-excel",
  [FILE_EXTENSION_PPT]: "file-powerpoint",
  [FILE_EXTENSION_PPTX]: "file-powerpoint",
  [FILE_EXTENSION_ZIP]: "file-archive",
  [FILE_EXTENSION_RAR]: "file-archive",
  [FILE_EXTENSION_GIF]: FILE_ICON_IMAGE,
  [FILE_EXTENSION_JPG]: FILE_ICON_IMAGE,
  [FILE_EXTENSION_JPEG]: FILE_ICON_IMAGE,
  [FILE_EXTENSION_PNG]: FILE_ICON_IMAGE,
  [FILE_EXTENSION_CAD]: FILE_ICON_FILE,
  [FILE_EXTENSION_PAGES]: FILE_ICON_FILE,
  [FILE_EXTENSION_NUMBERS]: FILE_ICON_FILE,
  [FILE_EXTENSION_MP4]: FILE_ICON_FILE,
  [FILE_EXTENSION_KEY]: FILE_ICON_FILE,
};

export function parseFileType(extension: string): FileType {
  const type = extension.replace(/\/.*/g, "");

  switch (type) {
    case FILE_TYPE_PHOTO:
    case "image":
      return FILE_TYPE_PHOTO;
    case FILE_TYPE_VIDEO:
      return FILE_TYPE_VIDEO;
    default:
      return FILE_TYPE_FILE;
  }
}

export function isMimeTypeVideo(type: string): boolean {
  return type.startsWith("video/");
}

export function isMimeTypeImage(type: string): boolean {
  return type.startsWith("image/");
}

export function isMimeTypeAudio(type: string): boolean {
  return type.startsWith("audio/");
}

export function isMimeTypeText(type: string): boolean {
  return type.startsWith("text/");
}

export const isKnownExtension = (key: string): boolean => {
  return FILE_EXTENSIONS.includes(key);
};

export const getFileNameFromURL = (url: string | null | undefined): string | null =>
  !url ? null : new URL(url).pathname.split("/").pop() ?? null;

export const urlToUploadFile = (url: string | null | undefined): UploadFile | null =>
  !url
    ? null
    : {
        uid: url,
        url: url,
        name: getFileNameFromURL(url) ?? "",
      };

export function getFilename(url: string) {
  if (url) {
    const m = url.toString().match(/.*\/(.+?)\?/);

    if (m && m.length > 1) {
      return decodeURIComponent(m[1]);
    }
  }

  return "";
}
