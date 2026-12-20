const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

export function cloudinaryImage(
  publicId: string,
  width = 1400
) {
  if (!CLOUD_NAME) {
    throw new Error("Cloudinary cloud name is missing");
  }

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_${width}/${publicId}`;
}