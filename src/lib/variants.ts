export type ProductVariant = {
  name: string;
  subtitle: string;
  description: string;
  accentColor: string;
  imageSequence: {
    baseUrl: string;
    frameCount: number;
    fileType: string;
  };
};

export const variants: ProductVariant[] = [
  {
    name: "Flow",
    subtitle: "Wireless Noise Cancelling Headphones",
    description: "Premium noise-cancelling headphones delivering detailed sound quality, industry-leading noise cancellation, and an optimized design for all-day listening comfort.",
    accentColor: "hsl(0, 0%, 100%)",
    imageSequence: {
      baseUrl: "https://gganyhfscnqnzfunjxmh.supabase.co/storage/v1/object/public/Headphone/ezgif-frame-",
      frameCount: 200,
      fileType: "jpg",
    },
  },
  {
    name: "Flow – Silver Edition",
    subtitle: "Premium Wireless Headphones",
    description: "A luxurious silver edition inspired by the WH-1000XM5, combining advanced audio technology with a refined, modern design aesthetic.",
    accentColor: "hsl(0, 0%, 85%)",
    imageSequence: {
      baseUrl: "https://gganyhfscnqnzfunjxmh.supabase.co/storage/v1/object/public/VT%20Flow/ezgif-frame-",
      frameCount: 200,
      fileType: "jpg",
    },
  },
  {
    name: "Flow – Midnight Blue",
    subtitle: "Noise Cancelling Headphones",
    description: "A bold midnight blue edition that delivers immersive sound, superior noise cancellation, and a premium feel for everyday use.",
    accentColor: "hsl(220, 40%, 70%)",
     imageSequence: {
      baseUrl: "https://gganyhfscnqnzfunjxmh.supabase.co/storage/v1/object/public/VT%20Flow/ezgif-frame-",
      frameCount: 200,
      fileType: "jpg",
    },
  },
];
