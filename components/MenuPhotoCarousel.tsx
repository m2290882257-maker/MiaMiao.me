import Image from "next/image";

const menuPhotos = [
  {
    src: "/photos/home-reel/28.jpg",
    position: "center 52%",
  },
  {
    src: "/photos/home-reel/02.jpg",
    position: "52% 64%",
  },
] as const;

export function MenuPhotoCarousel() {
  return (
    <div
      className="menuFeatureArt menuPhotoCarousel"
      role="img"
      aria-label="Two photographs from Mia's visual notebook"
    >
      {menuPhotos.map((photo) => (
        <Image
          className="menuPhotoCarouselImage"
          src={photo.src}
          alt=""
          fill
          sizes="(max-width: 760px) 0px, 300px"
          style={{ objectPosition: photo.position }}
          key={photo.src}
        />
      ))}
      <span className="menuPhotoCarouselShade" aria-hidden="true" />
    </div>
  );
}
