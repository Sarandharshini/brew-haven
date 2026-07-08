export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#4B2E2B]/90 backdrop-blur-md text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-3xl font-bold">
          ☕ Brew Haven
        </h1>

        <ul className="flex gap-8 font-medium">
  <li>
    <a href="#home" className="hover:text-yellow-300 transition">
      Home
    </a>
  </li>

  <li>
    <a href="#about" className="hover:text-yellow-300 transition">
      About
    </a>
  </li>

  <li>
    <a href="#menu" className="hover:text-yellow-300 transition">
      Menu
    </a>
  </li>

  <li>
    <a href="#gallery" className="hover:text-yellow-300 transition">
      Gallery
    </a>
  </li>

  <li>
    <a href="#contact" className="hover:text-yellow-300 transition">
      Contact
    </a>
  </li>
</ul>

      </div>
    </nav>
  );
}