export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category?: string;
  event?: string;
}

/**
 * Gallery items shown on /gallery.
 * Structured with `category` and `event` fields so images can be grouped
 * into section-wise / event-wise sections once the full collection is added.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    src: "/gallery/1.webp",
    alt: "Growthora team celebration on the rooftop with cake",
    title: "Team Celebration",
    category: "Celebrations",
    event: "Team Milestone",
  },
  {
    id: "gallery-2",
    src: "/gallery/2.webp",
    alt: "Growthora office team group selfie on terrace",
    title: "Office Team Gathering",
    category: "Team Moments",
    event: "Office Culture",
  },
  {
    id: "gallery-3",
    src: "/gallery/3.webp",
    alt: "Growthora advisory team group photo in office hall",
    title: "All-Hands Team Photo",
    category: "Team Moments",
    event: "Team Meet",
  },
  {
    id: "gallery-4",
    src: "/gallery/4.webp",
    alt: "Growthora team members celebrating with gifts in office",
    title: "Festive Gift Exchange",
    category: "Celebrations",
    event: "Office Celebration",
  },
  {
    id: "gallery-5",
    src: "/gallery/5.webp",
    alt: "Growthora team members standing together in workspace",
    title: "Workspace Moments",
    category: "Team Moments",
    event: "Office Culture",
  },
];
