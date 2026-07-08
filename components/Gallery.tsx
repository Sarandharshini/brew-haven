import Image from "next/image";

const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section
  id="gallery"
    className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#4B2E2B] mb-4">
          Our Gallery
        </h2>

        <p className="text-center text-gray-600 mb-12">
  Freshly brewed with love and passion.
</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-md"
            >
              <Image
                src={image}
                alt={`Gallery Image ${index + 1}`}
                width={400}
                height={300}
                className="w-full h-64 object-cover hover:scale-110 transition duration-300"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}