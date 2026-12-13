import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BannerVideo from "../../assets/flowerbanner.mp4";

const SITE = "https://www.ribbonswithroses.com";
const PAGE_URL = `${SITE}/`;
const PHONE_DISPLAY = "(609) 227-8449";
const PHONE_LINK = "tel:+16092278449";
const WHATSAPP_LINK =
  "https://wa.me/16092278449?text=Hello!%20I%20would%20like%20to%20order%20a%20bouquet.";

const TITLE = "Handmade Flower Bouquets in NJ | Ribbons With Roses";
const DESCRIPTION =
  "Shop handmade flower, money and graduation bouquets in Egg Harbor Township, NJ. Pickup in store, delivery available across New Jersey and the US.";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: "Ribbons With Roses",
    url: SITE,
    image: `${SITE}/logo.png`, // change to a real image URL on your site
    telephone: "+1-609-227-8449",
    email: "ribbonswithroses@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "6801 Black Horse Pike",
      addressLocality: "Egg Harbor Township",
      addressRegion: "NJ",
      postalCode: "08234",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "State", name: "New Jersey" },
      { "@type": "Country", name: "United States" },
    ],
    sameAs: [
      "https://www.facebook.com/share/16LSKpJe38/",
      "https://www.instagram.com/ribbonswithroses/",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ribbons With Roses",
    url: SITE,
  },
];

const trust = [
  { title: "Handmade to Order", text: "Every bouquet is crafted by hand." },
  { title: "Pickup in NJ", text: "Egg Harbor Township, New Jersey." },
  { title: "Delivery Available", text: "Across New Jersey and the US." },
  { title: "Easy Ordering", text: "Call, WhatsApp or send a message." },
];

const collections = [
  {
    title: "Graduation Bouquets",
    to: "/occasions",
    img: require("../../assets/collection1.jpg"),
    alt: "Pink satin rose graduation bouquet with a graduation cap by Ribbons With Roses",
    text: "Celebrate the big day with a bouquet made for the graduate.",
  },
  {
    title: "Money Bouquets",
    to: "/bouquets",
    img: require("../../assets/moneycollection.png"),
    alt: "Money bouquet with cash and pink roses wrapped as a gift",
    text: "A gift they will remember, built with cash and flowers.",
  },
  {
    title: "Flower Gift Boxes",
    to: "/boxes",
    img: require("../../assets/imgboxgift.jpg"),
    alt: "Handmade flower gift box by Ribbons With Roses",
    text: "Ready-to-gift boxes for birthdays and special moments.",
  },
];

// Rename the titles below to match your real product names
const products = [
  {
    title: "Graduation White Bouquet",
    img1: require("../../assets/FeaturedProduct1.1.jpg"),
    img2: require("../../assets/FeaturedProduct1.2.jpg"),
    alt: "Graduation white rose bouquet by Ribbons With Roses",
  },
  {
    title: "Graduation Black Bouquet",
    img1: require("../../assets/FeaturedProduct2.1.jpg"),
    img2: require("../../assets/FeaturedProduct2.2.jpg"),
    alt: "Graduation black rose bouquet by Ribbons With Roses",
  },
  {
    title: "The Proposal Bouquet",
    img1: require("../../assets/angle 2.jpg"),
    img2: require("../../assets/angle 1.jpg"),
    alt: "The Proposal rose bouquet by Ribbons With Roses",
  },
  {
    title: "The Proposal Bouquet, Style 2",
    img1: require("../../assets/angles 1.jpg"),
    img2: require("../../assets/angles 2.jpg"),
    alt: "The Proposal rose bouquet, second style, by Ribbons With Roses",
  },
];

const occasions = [
  "Birthdays",
  "Graduations",
  "Anniversaries",
  "Proposals",
  "Valentine's Day",
  "Mother's Day",
  "Thank You Gifts",
  "Just Because",
];

const steps = [
  {
    n: "1",
    title: "Choose your bouquet",
    text: "Browse our bouquets, money bouquets and gift boxes, or tell us your idea.",
  },
  {
    n: "2",
    title: "Message us your details",
    text: "Send the occasion, date and budget by WhatsApp, phone or the contact form.",
  },
  {
    n: "3",
    title: "Pick up or get it delivered",
    text: "Collect it in Egg Harbor Township, or ask us about delivery.",
  },
];

const faqs = [
  {
    q: "Where can I pick up my bouquet?",
    a: "Pickup is in Egg Harbor Township, New Jersey. Message us to confirm the exact time and place for your order.",
  },
  {
    q: "Do you deliver in New Jersey and the US?",
    a: "Our main service area is New Jersey, and we also offer delivery for orders in other US locations. Contact us with your address and date and we will confirm the details.",
  },
  {
    q: "Can I order a custom bouquet?",
    a: "Yes. Tell us the occasion, colors and budget and we will create a bouquet around your idea.",
  },
  {
    q: "Do you make money bouquets and graduation bouquets?",
    a: "Yes. Money bouquets and graduation bouquets are some of our most popular collections.",
  },
  {
    q: "How do I place an order?",
    a: "Call us, message us on WhatsApp, or use the contact form. We will reply as soon as we can to confirm your order.",
  },
];

const areas = [
  "Egg Harbor Township",
  "Atlantic City",
  "Galloway",
  "Absecon",
  "Pleasantville",
  "Linwood",
  "Northfield",
  "Somers Point",
  "Mays Landing",
  "Hammonton",
];

const btnPrimary =
  "inline-block bg-orange-500 text-white px-7 py-3 rounded font-semibold hover:bg-orange-600 transition";
const btnLight =
  "inline-block bg-white text-gray-900 px-7 py-3 rounded font-semibold hover:bg-gray-100 transition";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Ribbons With Roses" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* ---------- Hero ---------- */}
      <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
        <video
          src={BannerVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 text-white">
          <p className="uppercase tracking-[0.3em] text-xs sm:text-sm mb-4">
            Ribbons With Roses · New Jersey
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold max-w-4xl leading-tight drop-shadow-lg">
            Handmade Flower Bouquets in Egg Harbor Township, NJ
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-gray-100">
            Rose bouquets, money bouquets, graduation bouquets and gift boxes,
            made by hand for the moments that matter. Pickup in New Jersey and
            delivery available.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/bouquets" className={btnPrimary}>
              Shop Bouquets
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={btnLight}
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="bg-rose-50 py-8 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {trust.map((t) => (
            <div key={t.title}>
              <p className="font-semibold text-gray-900">{t.title}</p>
              <p className="text-sm text-gray-600 mt-1">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Our Story ---------- */}
      <section className="py-16 px-4 bg-white text-center">
        <p className="text-sm tracking-widest text-orange-500 uppercase mb-2">
          Our Story
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-5">
          About Ribbons With Roses
        </h2>
        <div className="max-w-3xl mx-auto text-gray-600 leading-relaxed space-y-4">
          <p>
            Ribbons With Roses is a New Jersey flower bouquet shop based in Egg
            Harbor Township. We design handmade bouquets that feel personal,
            from classic rose bouquets to money bouquets, graduation bouquets
            and ready-to-gift flower boxes.
          </p>
          <p>
            Every order is put together with care, so the bouquet you give looks
            as special as the moment it is made for. Tell us the occasion, the
            colors you like and your budget, and we will take it from there.
          </p>
        </div>
        <div className="mt-8">
          <Link to="/contact" className={btnPrimary}>
            Contact Us
          </Link>
        </div>
      </section>

      {/* ---------- Collections ---------- */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Shop Our Collections</h2>
          <p className="text-gray-600 mt-2">
            Find the right bouquet for every occasion.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid gap-6 grid-cols-1 md:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="group relative block h-80 md:h-96 overflow-hidden rounded-lg shadow"
            >
              <img
                src={c.img}
                alt={c.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex flex-col justify-end p-5 text-white">
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="text-sm text-gray-200 mt-1">{c.text}</p>
                <span className="mt-3 text-sm font-semibold underline">
                  Shop now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Birthday boxes promo ---------- */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div
            className="w-full md:w-1/2 overflow-hidden rounded-lg"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <img
              src={require("../../assets/boxes home.jpg")}
              alt="Birthday flower gift boxes by Ribbons With Roses"
              loading="lazy"
              className="w-full h-full object-cover block max-w-full"
            />
          </div>
          <div
            className="w-full md:w-1/2 text-center md:text-left"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Birthday Boxes and Gift Boxes
            </h2>
            <p className="mb-6 text-gray-600 leading-relaxed">
              Looking for a birthday gift that stands out? Our handmade flower
              boxes arrive ready to give, with a beautiful arrangement inside.
              Choose a design from our collection or ask us for your own idea.
            </p>
            <Link to="/boxes" className={btnPrimary}>
              Shop Boxes
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Featured Products ---------- */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Featured Bouquets</h2>
          <div className="h-[3px] bg-orange-400 w-24 mx-auto"></div>
        </div>

        <div className="max-w-7xl mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Link key={p.title} to="/occasions" className="group block">
              <div className="relative w-full h-[420px] overflow-hidden rounded-lg">
                <img
                  src={p.img1}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                />
                <img
                  src={p.img2}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <div className="mt-3">
                <h3 className="text-base font-medium">{p.title}</h3>
                <span className="text-sm text-orange-600">View details</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/occasions" className={btnPrimary}>
            View All Bouquets
          </Link>
        </div>
      </section>

      {/* ---------- Money Bouquet banner ---------- */}
      <section className="relative w-full h-[70vh] md:h-[60vh] lg:h-[50vh]">
        <img
          src={require("../../assets/box1.jpg")}
          alt="Money bouquet with roses and cash by Ribbons With Roses"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex">
          <div className="w-1/2 hidden md:block"></div>
          <div className="w-full md:w-1/2 bg-white/85 flex items-center justify-center p-6">
            <div className="max-w-md">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Money Bouquets
              </h2>
              <p className="text-base md:text-lg text-gray-800 mb-6">
                A creative way to give cash for graduations, birthdays and
                celebrations. We wrap it with flowers and ribbons so the gift
                looks as good as it feels.
              </p>
              <Link
                to="/bouquets"
                className="inline-block px-6 py-3 bg-black text-white rounded hover:bg-gray-800 transition"
              >
                Explore Money Bouquets
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Occasions ---------- */}
      <section className="py-16 px-4 bg-white text-center">
        <h2 className="text-3xl font-bold mb-3">Bouquets for Every Occasion</h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-8">
          Whatever you are celebrating, we can make a bouquet for it.
        </p>
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-3">
          {occasions.map((o) => (
            <Link
              key={o}
              to="/occasions"
              className="px-5 py-2 rounded-full border border-rose-200 bg-rose-50 text-gray-800 hover:bg-rose-100 transition"
            >
              {o}
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- How to order ---------- */}
      <section className="py-16 px-4 bg-rose-50">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">How to Order</h2>
        </div>
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center text-xl font-bold mb-4">
                {s.n}
              </div>
              <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Keychains ---------- */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div
            className="w-full md:w-1/2 text-center md:text-left"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <p className="text-sm tracking-widest text-gray-500 mb-2 uppercase">
              Sweet small keepsakes
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Flower Keychains
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Carry a piece of nature wherever you go. Each flower keychain is
              delicately crafted to preserve the beauty of real blooms in a
              timeless design. Lightweight, elegant and full of charm, it is a
              perfect everyday accessory and a thoughtful small gift.
            </p>
            <Link
              to="/keychain"
              className="inline-block bg-black text-white px-8 py-3 uppercase tracking-widest hover:bg-gray-800 transition"
            >
              Explore Keychains
            </Link>
          </div>
          <div
            className="w-full md:w-1/2 overflow-hidden rounded-lg"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <img
              src={require("../../assets/key.jpg")}
              alt="Handmade flower keychain by Ribbons With Roses"
              loading="lazy"
              className="w-full h-auto object-cover transform transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* ---------- Service area ---------- */}
      <section className="py-16 px-4 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-3">
          Serving New Jersey and Beyond
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-6 leading-relaxed">
          We are based in Egg Harbor Township and mainly serve customers across
          Atlantic County and South Jersey, including {areas.join(", ")} and
          nearby towns. Delivery is also available for orders in other parts of
          New Jersey and the United States.
        </p>
        <Link to="/contact" className={btnPrimary}>
          Ask About Delivery
        </Link>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          {faqs.map((f) => (
            <details key={f.q} className="border-b border-gray-200 py-4 group">
              <summary className="cursor-pointer font-semibold text-gray-900 list-none flex justify-between items-center">
                {f.q}
                <span className="text-orange-500 text-xl ml-4 group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Final call to action ---------- */}
      <section className="py-16 px-4 bg-black text-white text-center">
        <h2 className="text-3xl font-bold mb-3">Ready to Order Your Bouquet?</h2>
        <p className="max-w-xl mx-auto text-gray-300 mb-8">
          Call us at{" "}
          <a href={PHONE_LINK} className="underline">
            {PHONE_DISPLAY}
          </a>{" "}
          or message us on WhatsApp and we will help you choose the perfect
          bouquet.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={btnPrimary}
          >
            Message on WhatsApp
          </a>
          <Link to="/contact" className={btnLight}>
            Contact Form
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
