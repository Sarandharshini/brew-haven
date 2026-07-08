export default function Contact() {
  return (
    <section
  id="contact"
    className="py-20 bg-[#F8F5F2]">
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#4B2E2B] mb-4">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mb-12">
  Freshly brewed with love and passion.
</p>

        <p className="text-center text-gray-600 mb-10">
          We'd love to hear from you. Send us a message!
        </p>

        <form className="bg-white shadow-lg rounded-xl p-8">

          <div className="mb-6">
            <label className="block mb-2 font-medium text-[#4B2E2B]">
              Name
            </label>

           <input
  type="text"
  placeholder="Enter your name"
  className="w-full border rounded-lg p-3 text-[#4B2E2B] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
/> 
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium text-[#4B2E2B]">
              Email
            </label>

           <input
  type="email"
  placeholder="Enter your email"
  className="w-full border rounded-lg p-3 text-[#4B2E2B] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
/> 
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium text-[#4B2E2B]">
              Message
            </label>

          <textarea
  rows={5}
  placeholder="Write your message..."
  className="w-full border rounded-lg p-3 text-[#4B2E2B] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
/>  
          </div>

          <button
            className="w-full bg-[#6F4E37] text-white py-3 rounded-lg hover:bg-[#5A3E2B] transition"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}