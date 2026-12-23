import Image, { type ImageProps } from "next/image";
import { getImagePath } from "@/utils/getImagePath";

export default function ResponsiveImage({
  src,
  alt,
  ...props
}: ImageProps) {
  return (
    <Image
      {...props}
      src={
        typeof src === "string"
          ? getImagePath(src)
          : src
      }
      alt={alt}
    />
  );
}