export interface CloudinaryOptions {
  width?: number;
  quality?: "auto" | "auto:good" | "auto:eco" | "auto:low";
}

const CLOUDINARY_UPLOAD_RE =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:([^/]+)\/)?(v\d+\/.+)$/;

/**
 * Injects Cloudinary automatic format (`f_auto`), automatic quality (`q_auto`),
 * and optional responsive width (`w_<width>,c_limit`) into a Cloudinary URL.
 */
export function optimizeCloudinary(
  url: string,
  options: CloudinaryOptions = {},
): string {
  const match = url.match(CLOUDINARY_UPLOAD_RE);
  if (!match) return url;

  const [, prefix, existingTransforms, assetPath] = match;
  const quality = options.quality ?? "auto";

  const extraParts: string[] = [];
  if (!existingTransforms?.includes("f_auto")) {
    extraParts.push("f_auto");
  }
  if (!existingTransforms?.includes("q_auto")) {
    extraParts.push(`q_${quality}`);
  }
  if (options.width && !existingTransforms?.includes("w_")) {
    extraParts.push(`w_${options.width}`, "c_limit");
  }

  if (!existingTransforms) {
    return `${prefix}${extraParts.join(",")}/${assetPath}`;
  }

  if (extraParts.length === 0) {
    return url;
  }

  return `${prefix}${existingTransforms},${extraParts.join(",")}/${assetPath}`;
}

/**
 * Returns a tiny, pre-blurred Cloudinary image URL suitable for decorative
 * backdrop layers without downloading full-resolution originals twice.
 */
export function blurredCloudinary(url: string): string {
  const match = url.match(CLOUDINARY_UPLOAD_RE);
  if (!match) return url;

  const [, prefix, , assetPath] = match;
  return `${prefix}w_60,e_blur:800,f_auto,q_auto:low/${assetPath}`;
}
