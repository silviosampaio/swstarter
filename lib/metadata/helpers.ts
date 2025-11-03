import { Metadata } from "next";

interface MetadataOptions {
  title: string;
  description: string;
  ogType?: "profile" | "video.movie" | "website";
}

export function createMetadata({
  title,
  description,
  ogType = "website",
}: MetadataOptions): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: ogType,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

