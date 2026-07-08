export default function Footer() {
  return (
    <footer className="bg-[#4B2E2B] text-white py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold">
          ☕ Brew Haven
        </h2>

        <p className="mt-3 text-gray-300">
          Serving freshly brewed coffee, delicious treats, and cozy moments every day.
        </p>

        <p className="text-gray-300">
  📍 Chennai, Tamil Nadu
</p>

<p className="text-gray-300 mt-2">
  📞 +91 98765 43210
</p>

<p className="text-gray-300 mt-2">
  📧 info@brewhaven.com
</p>

        <div className="flex justify-center gap-8 mt-6 text-3xl">
          <span>📘</span>
          <span>📸</span>
          <span>🐦</span>
        </div>

        <hr className="my-6 border-gray-500" />

        <p className="text-sm text-gray-300">
          © 2026 Brew Haven. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}