import { pageTemplates } from "@/content/page-templates";

const homeProjectNumbers = [10, 14, 15, 13, 7, 6] as const;
const homeProjectTones = ["ink", "paper", "signal", "ice", "violet", "sun"] as const;

const homeProjects = homeProjectNumbers.map((displayNumber, position) => {
  const workIndex = pageTemplates.work.items.length - displayNumber;
  const workItem = pageTemplates.work.items[workIndex];

  if (!workItem?.media) {
    throw new Error(`Home project ${displayNumber} is missing its Work media.`);
  }

  return {
    index: String(displayNumber).padStart(2, "0"),
    type: workItem.eyebrow,
    title: workItem.title,
    summary: workItem.detail,
    tone: homeProjectTones[position],
    status: workItem.meta ?? "Project",
    media: workItem.media,
    href: `/work#item-${workIndex + 1}`,
  };
});

export const siteContent = {
  identity: {
    name: "Mia Miao",
  },
  hero: {
    eyebrow: "DESIGNER & CREATIVE TECHNOLOGIST",
    backgroundWord: "HOME",
    lines: ["I craft digital", "experiences", "for humans."],
    cta: "Explore work",
  },
  marquee: [
    "DIGITAL EXPERIENCES",
    "INTERACTION DESIGN",
    "CREATIVE DEVELOPMENT",
    "MOTION SYSTEMS",
    "HUMAN-CENTRED PRODUCTS",
  ],
  projects: homeProjects,
  now: {
    listening: {
      label: "Now listening",
      title: "Everything in its right place",
      detail: "Radiohead / Kid A",
    },
    next: {
      label: "Up next",
      title: "A week of walking and looking",
      detail: "Kyoto / Spring 2027",
    },
    photo: {
      label: "Photo of the week",
      title: "Blue hour, after rain",
      detail: "Shanghai / 18:42",
    },
  },
  photos: [
    { src: "/photos/home-reel/01.jpg", caption: "Harbor birds", alt: "Seagulls flying over a harbor in warm evening light" },
    { src: "/photos/home-reel/02.jpg", caption: "Seaside joy", alt: "A smiling portrait beside a pale shoreline" },
    { src: "/photos/home-reel/03.jpg", caption: "Graduation day", alt: "Friends celebrating together in graduation gowns" },
    { src: "/photos/home-reel/04.jpg", caption: "Story wall", alt: "A wall filled with handwritten notes and sketches" },
    { src: "/photos/home-reel/05.jpg", caption: "Printed memories", alt: "An eclectic display of books, prints and collected objects" },
    { src: "/photos/home-reel/06.jpg", caption: "Caps off", alt: "Graduates posing together on a lawn" },
    { src: "/photos/home-reel/07.jpg", caption: "Midnight dive", alt: "A watch and phone marking midnight beside an underwater game" },
    { src: "/photos/home-reel/08.jpg", caption: "Blue snow", alt: "Snow-covered rocks in cool blue light" },
    { src: "/photos/home-reel/09.jpg", caption: "Plank road", alt: "Mountain trail signs along a forest plank road" },
    { src: "/photos/home-reel/10.jpg", caption: "First light", alt: "Silhouettes watching sunrise from a mountain deck" },
    { src: "/photos/home-reel/11.jpg", caption: "Wooden song", alt: "A musician playing guitar in a warm wooden room" },
    { src: "/photos/home-reel/12.jpg", caption: "Distant layers", alt: "Misty mountain ridges fading into the distance" },
    { src: "/photos/home-reel/13.jpg", caption: "Downlink", alt: "A traveler standing beside a snowy cableway sign" },
    { src: "/photos/home-reel/14.jpg", caption: "Quiet guard", alt: "A black dog resting in sunlight by a doorway" },
    { src: "/photos/home-reel/15.jpg", caption: "Kitchen window", alt: "A restaurant kitchen seen through a reflective window" },
    { src: "/photos/home-reel/16.jpg", caption: "Harbor breeze", alt: "A portrait by the water with birds and a city beyond" },
    { src: "/photos/home-reel/17.jpg", caption: "Sunset route", alt: "Reeds and roadside signs passing in sunset light" },
    { src: "/photos/home-reel/18.jpg", caption: "Volunteer day", alt: "A volunteer handbook and event pass arranged on a bag" },
    { src: "/photos/home-reel/19.jpg", caption: "Mirror day", alt: "Two friends taking a playful mirror photograph" },
    { src: "/photos/home-reel/20.jpg", caption: "Blue lanes", alt: "Swimmers racing through bright blue pool lanes" },
    { src: "/photos/home-reel/21.jpg", caption: "Final whistle", alt: "A volleyball final ending under arena lights and confetti" },
    { src: "/photos/home-reel/22.jpg", caption: "Reach higher", alt: "A climber reaching for the next hold on a colorful wall" },
    { src: "/photos/home-reel/23.jpg", caption: "Green windows", alt: "Green residential walls framed by trees and parked cars" },
    { src: "/photos/home-reel/24.jpg", caption: "Dollhouse", alt: "A portrait surrounded by antique dolls and dark floral decor" },
    { src: "/photos/home-reel/25.jpg", caption: "Developer day", alt: "A bright green developer conference pass and keepsakes" },
    { src: "/photos/home-reel/26.jpg", caption: "Old lane", alt: "A child running through a quiet historic lane" },
    { src: "/photos/home-reel/27.jpg", caption: "Open hills", alt: "A traveler opening her arms toward rolling green hills" },
    { src: "/photos/home-reel/28.jpg", caption: "Beach evening", alt: "People gathering by the water beneath a beach sign at sunset" },
  ],
  footer: {
    location: "Shanghai, China",
    coordinates: "31.2304° N / 121.4737° E",
  },
} as const;

