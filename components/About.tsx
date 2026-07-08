import Image from "next/image";

export default function About() {
  return (
    <section
    id="about"
    className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">

        {/* Left Side - Image */}
        <div className="md:w-1/2">
          <Image
            src="/images/about.jpg"
            alt="Coffee Shop"
            width={500}
            height={400}
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Right Side - Text */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#4B2E2B] mb-4">
            About Brew Haven
          </h2>

          <p className="text-center text-gray-600 mb-12">
  Freshly brewed with love and passion.
</p>

          <p className="mt-6 text-gray-600 leading-8">
            Welcome to Brew Haven! We believe every cup of coffee should bring
            comfort and happiness. Our coffee is made from carefully selected
            beans and served in a warm, relaxing atmosphere.
          </p>

          <button className="mt-8 bg-[#6F4E37] text-white px-6 py-3 rounded-lg hover:bg-[#5A3E2B] transition">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}