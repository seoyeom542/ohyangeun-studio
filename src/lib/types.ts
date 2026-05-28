export type AspectRatio = "1:1" | "4:5";

export type Episode = {
  id: string;
  title: string;
  description: string | null;
  cover_url: string | null;
  aspect_ratio: AspectRatio;
  created_at: string;
  updated_at: string;
};

export type Cut = {
  id: string;
  episode_id: string;
  order: number;
  image_url: string | null;
  prompt: string | null;
  created_at: string;
};
