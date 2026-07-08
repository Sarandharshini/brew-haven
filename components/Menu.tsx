import Image from "next/image";
const coffeeMenu = [
  {
    name: "Espresso",
    price: "₹120",
    image: "/images/espresso.jpg",
  },
  {
    name: "Cappuccino",
    price: "₹180",
    image: "/images/cappuccino.jpg",
  },
  {
    name: "Latte",
    price: "₹170",
    image: "/images/latte.jpg",
  },
  {
    name: "Mocha",
    price: "₹200",
    image: "/images/mocha.jpg",
  },
  {
    name: "Americano",
    price: "₹150",
    image: "/images/americano.jpg",
  },
  {
    name: "Cold Coffee",
    price: "₹220",
    image: "/images/coldcoffee.jpg",
  },
];

export default function Menu() {
  return (
    <section
  id="menu"
    className="py-20 bg-[#F8F5F2]">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#4B2E2B] mb-4">
          Our Coffee Menu
        </h2>

        <p className="text-center text-gray-600 mb-12">
  Freshly brewed with love and passion.
</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {coffeeMenu.map((coffee, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:-translate-y-3 hover:scale-105 transition-all duration-300"
            >
              <Image
  src={coffee.image}
  alt={coffee.name}
  width={300}
  height={200}
  className="w-full h-48 object-cover rounded-xl mb-4"
/>

              <h3 className="text-2xl font-bold text-[#3B2416] tracking-wide">
  {coffee.name}
</h3>

              <p className="text-[#8B5E3C] text-2xl font-bold mt-2">
                {coffee.price}
              </p>

              <button className="mt-5 bg-[#6F4E37] text-white px-6 py-2 rounded-full hover:bg-[#5A3E2B] transition-all duration-300">
                Order
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}