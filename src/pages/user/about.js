import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const SITE = "https://www.ribbonswithroses.com";
const PAGE_URL = `${SITE}/about`; // change if your About route is different

const TITLE = "About Ribbons With Roses | Handmade Bouquets in NJ";
const DESCRIPTION =
  "Meet Ribbons With Roses, a New Jersey shop in Egg Harbor Township making handmade flower bouquets, money bouquets and gift boxes for every special day.";

const WHATSAPP_LINK =
  "https://wa.me/16092278449?text=Hello!%20I%20would%20like%20to%20order%20a%20bouquet.";

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Ribbons With Roses" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
      </Helmet>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
        About Ribbons With Roses
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 leading-relaxed mb-6 text-center">
        Ribbons With Roses is a flower bouquet shop in Egg Harbor Township, New
        Jersey. We began with a passion for making every{" "}
        <span className="font-medium">special day</span> memorable through
        beautifully designed handmade bouquets, money bouquets, gift boxes and
        keepsakes.
      </p>
      <p className="text-gray-700 leading-relaxed mb-10 text-center max-w-3xl mx-auto">
        Every order is made by hand and put together with care. Whether you are
        looking for a rose bouquet for an anniversary, a graduation bouquet, or
        a creative money bouquet for a birthday, we design it around the person
        you are celebrating. Customers across New Jersey pick up their orders
        from us in Egg Harbor Township, and we also offer delivery.
      </p>

      {/* What we make */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        What We Make
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Flower Bouquets
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Handmade rose and flower bouquets wrapped with ribbons for
            birthdays, anniversaries, proposals, Valentine's Day and Mother's
            Day.
          </p>
          <Link to="/bouquets" className="text-orange-600 font-semibold">
            View bouquets
          </Link>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Money Bouquets
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            A creative way to give cash for graduations and celebrations, styled
            with flowers and ribbons so the gift looks as good as it feels.
          </p>
          <Link to="/bouquets" className="text-orange-600 font-semibold">
            Explore money bouquets
          </Link>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Gift Boxes
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Carefully designed gift boxes filled with surprises, ready to give
            on any occasion.
          </p>
          <Link to="/boxes" className="text-orange-600 font-semibold">
            Shop gift boxes
          </Link>
        </div>
      </div>

      {/* Special days */}
      <div className="mt-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Bouquets for Special Days
        </h2>
        <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
          From birthdays, graduations and anniversaries to Eid, Valentine's Day
          and Mother's Day, we create thoughtful gifts that celebrate life's
          biggest moments. Browse our{" "}
          <Link to="/occasions" className="text-orange-600 underline">
            occasion collections
          </Link>{" "}
          or tell us your idea and we will make it for you.
        </p>
      </div>

      {/* Mission */}
      <div className="mt-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
          We are committed to making your{" "}
          <span className="font-medium">special days unforgettable</span>.
          Through creativity, quality flowers and careful details, we bring
          happiness to every celebration.
        </p>
      </div>

      {/* Call to action */}
      <div className="mt-12 text-center bg-rose-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Ready to Order?
        </h2>
        <p className="text-gray-700 mb-6">
          Tell us the occasion, your colors and your budget, and we will create
          your bouquet.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-500 text-white px-7 py-3 rounded font-semibold hover:bg-orange-600 transition"
          >
            Message on WhatsApp
          </a>
          <Link
            to="/contact"
            className="inline-block bg-black text-white px-7 py-3 rounded font-semibold hover:bg-gray-800 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
