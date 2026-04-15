export default function HeroSection() {
  return (
    <section className="w-full  py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-semibold mb-4">
          Latest Blogs
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-sm sm:text-base mb-8 leading-relaxed">
          Stay updated with our latest insights,trends,and practical knowledge designed to help you grow in today's fast-chnaging digital world.
        </p>

        {/* Input + Button */}
        <div className="relative inline-block w-full sm:w-auto">

          {/* Shadow box */}
          <div className="absolute top-2 left-2 w-full h-full border-2 border-black -z-10"></div>

          {/* Form */}
          <form className="flex flex-col sm:flex-row">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 w-full sm:w-80 border-2 border-black outline-none text-sm"
            />

            <button
              type="submit"
              className="px-6 py-3 border-2 border-black bg-white font-medium hover:bg-black hover:text-white transition"
            >
              Subscribe
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}