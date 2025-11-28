"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Typing-style animated text for the main heading
const TypingText = ({ text }: { text: string }) => {
  const letters = text.split("");

  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.04,
          },
        },
      }}
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col items-center justify-center px-6 py-10">
      {/* HERO SECTION */}
      <section className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-10">
        {/* LEFT TEXT */}
        <div className="flex-1">
          {/* Welcome message */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-xs md:text-sm tracking-[0.25em] text-purple-300 uppercase mb-1"
          >
            Welcome to GadgetHub
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-sm tracking-widest text-gray-300 uppercase"
          >
            Premium Gadgets Store
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold mt-3 leading-tight"
          >
            {/* Typing text on first line */}
            <TypingText text="Discover Cutting-Edge" />
            <br />
            <span className="text-purple-400">
              Smartphones, Cameras & Audio
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-gray-400 text-lg mt-6 max-w-lg"
          >
            Explore the finest gadgets — from flagship smartphones to
            professional cameras, studio-grade headphones, and more.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-8 px-8 py-3 bg-purple-500 hover:bg-purple-600 rounded-full text-lg font-semibold shadow-lg"
          >
            Shop Now
          </motion.button>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-full max-w-md md:max-w-lg aspect-[4/5]">
            <Image
              src="https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw24d67d2b/LS_JBL_Tour_One_M3-Smart-Tx_Product-Image_Hero_Black_Friends.png?sw=320&sh=320"
              alt="Hero Gadget"
              fill
              className="object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </motion.div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="max-w-7xl w-full mt-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-bold mb-10 text-center"
        >
          Explore Our Categories
        </motion.h2>

        <div className="flex flex-col gap-20">
          {[
            {
              title: "Smartphones",
              img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-pro-model-unselect-gallery-1-202509?wid=5120&hei=2880&fmt=webp&qlt=90&.v=dU9qRExIQUlQTzVKeDd1V1dtUE1MUWFRQXQ2R0JQTk5udUZxTkR3ZVlpS1ZKNzlseDJva0h5NlRjOVNob0hSVjBoUVhuTWlrY2hIK090ZGZZbk9HeEJWb1BiTjRORlc1Y1lKU3JWempySklRNmNHZmh4VCt0eWNpdXFKdGlmMVRmbW94YnYxc1YvNXZ4emJGL0IxNFp3&traceId=1",
            },
            {
              title: "Cameras & Lenses",
              img: "https://www.nikon.co.in/media/wysiwyg/hp/tiles/asia/d-tile-apac-nikon-experience-nikon-cameras-lenses-accessories.jpg",
              small: true,
            },
            {
              title: "Headphones & Speakers",
              img: "https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwa6c67e23/pdp/JBL_Flip_6_Lifestyle_01_904x560px.png?sw=2034&sh=1260",
              small: true,
            },
            {
              title: "Power Banks & Accessories",
              img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/apple-watch-bands-202509_GEO_IN?wid=2880&hei=960&fmt=png-alpha&.v=NWM3OURXckVQZ0J2TXRzdVRNM1J6MnNleGxWNmZCTHc4TmUvekpaT0kwV3R0bzIvUUhRdTVVT2NNVkt5Zzl3MFM0TjRWdzF2UjRGVEY0c3dBQVZ6VGNDV3RaSVhmdVdBVGk2K1JCMVMxRzQ",
              small: true, // accessories also smaller
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full"
            >
              <div
                className={`relative w-full overflow-hidden rounded-3xl shadow-xl ${
                  item.small
                    ? "h-[220px] md:h-[300px]"
                    : "h-[350px] md:h-[500px]"
                }`}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
                className="text-2xl md:text-3xl font-semibold mt-6"
              >
                {item.title}
              </motion.h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-7xl w-full mt-28 mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-bold text-center mb-14"
        >
          Why Shop With Us?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Premium Quality",
              desc: "Only top-tier smartphones, cameras, audio gear and accessories.",
              icon: "✨",
            },
            {
              title: "Ultra Fast Delivery",
              desc: "Get your gadgets in 24–48 hours with tracked shipping.",
              icon: "⚡",
            },
            {
              title: "1-Year Warranty",
              desc: "Every product is covered with free replacement and repair.",
              icon: "🛡️",
            },
            {
              title: "Best Brands",
              desc: "Apple, Sony, Canon, Nikon, Samsung, JBL and more.",
              icon: "🏆",
            },
            {
              title: "Secure Payments",
              desc: "100% secure checkout with encryption protection.",
              icon: "🔒",
            },
            {
              title: "Customer Support",
              desc: "24/7 support for all your questions.",
              icon: "💬",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.05,
              }}
              className="bg-[#0d0d0d] p-8 rounded-3xl border border-gray-800 hover:border-purple-500 transition-all shadow-lg hover:shadow-purple-500/20"
            >
              <div className="text-5xl mb-5">{item.icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="max-w-7xl w-full mt-28">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-bold text-center mb-14"
        >
          What Our Customers Say
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            {
              name: " Ms.Kalyani .",
              role: "Photographer",
              review:
                "Amazing quality! The mirrorless camera I bought was perfect.",
            },
            {
              name: "Meera S.",
              role: "Music Producer",
              review:
                "The headphones sound incredible. Support team was very helpful.",
            },
            {
              name: "Lt Prakash.",
              role: "Tech Enthusiast",
              review:
                "Got my smartphone in 24 hours. Fully original & sealed!",
            },
            {
              name: "Mithra K.",
              role: "Studio Owner",
              review:
                "The audio gear is top class. Highly recommended for professionals.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="bg-[#111] p-8 rounded-3xl border border-gray-800 hover:border-purple-500 transition-all shadow-lg hover:shadow-purple-500/20"
            >
              <p className="text-lg text-gray-300 mb-4">“{item.review}”</p>
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-400">{item.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="max-w-4xl w-full mt-32 mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-bold text-center mb-10"
        >
          Get In Touch
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-[#111] p-10 rounded-3xl border border-gray-800 shadow-xl"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="text-sm text-gray-400 mb-1">Name</label>
              <input
                className="p-3 rounded-xl bg-black border border-gray-700 focus:border-purple-500 outline-none"
                placeholder="Your Name"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-gray-400 mb-1">Email</label>
              <input
                className="p-3 rounded-xl bg-black border border-gray-700 focus:border-purple-500 outline-none"
                placeholder="Your Email"
              />
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-sm text-gray-400 mb-1">Message</label>
              <textarea
                rows={4}
                className="p-3 rounded-xl bg-black border border-gray-700 focus:border-purple-500 outline-none"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <div className="md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-full text-lg font-semibold shadow-lg"
              >
                Send Message
              </button>
            </div>
          </form>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-10 mt-20 border-t border-gray-800 text-center space-y-3">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} GadgetHub. All Rights Reserved.
        </p>

        {/* Greeting near the footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-gray-300 text-sm"
        >
          Thank you for visiting GadgetHub — have a great day and happy shopping! 🎧📱📸
        </motion.p>

        <div className="flex justify-center gap-6 mt-2 text-gray-400 text-sm">
          <a href="#" className="hover:text-purple-400">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-purple-400">
            Terms
          </a>
          <a href="#" className="hover:text-purple-400">
            Contact
          </a>
        </div>
      </footer>
    </main>
  );
}
