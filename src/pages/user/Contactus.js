import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import axios from "../../api/axios"; // baseURL must be your LIVE API url in production, not localhost
import img from "../../assets/Contactbanner.jpg";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const SITE = "https://www.ribbonswithroses.com";
const PAGE_URL = `${SITE}/contact`; // change if your contact route is different

const TITLE = "Contact Ribbons With Roses | Bouquets in Egg Harbor, NJ";
const DESCRIPTION =
  "Order custom flower bouquets in Egg Harbor Township, NJ. Call 609-227-8449, WhatsApp us, or pick up in store. Delivery available across New Jersey.";

// Structured data so Google understands this is a local flower shop
const schema = {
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
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.39594,
    longitude: -74.55569,
  },
  areaServed: [
    { "@type": "State", name: "New Jersey" },
    { "@type": "Country", name: "United States" },
  ],
  sameAs: [
    "https://www.facebook.com/share/16LSKpJe38/",
    "https://www.instagram.com/ribbonswithroses/",
  ],
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await axios.post("/contacts", formData);
      setSuccess("✅ Your message has been sent successfully!");
      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError("❌ Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />

        {/* Social sharing */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Ribbons With Roses" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />

        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* Top Banner */}
      <div
        className="relative bg-cover bg-center h-[300px] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${img})` }}
      >
        <div className="text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Contact Ribbons With Roses
          </h1>
          <p className="text-base mb-2">
            Flower bouquets in Egg Harbor Township, New Jersey
          </p>
          <p className="text-sm text-orange-500">
            <Link to="/" className="text-white hover:underline">
              Home
            </Link>{" "}
            / Contact
          </p>
        </div>
      </div>

      {/* Intro text (real, readable content for Google and customers) */}
      <section className="container mx-auto px-4 pt-12">
        <h2 className="text-2xl font-bold mb-3">
          Order Fresh Flower Bouquets in South Jersey
        </h2>
        <p className="text-gray-700 max-w-3xl">
          Ribbons With Roses creates handmade flower bouquets for birthdays,
          anniversaries, Valentine's Day, Mother's Day, graduations and every
          special moment. Pick up your order in Egg Harbor Township, New Jersey,
          or message us to arrange delivery. Call, WhatsApp or send us a message
          below and we will help you choose the perfect bouquet.
        </p>
      </section>

      {/* Contact Info & Form */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Contact Info */}
        <div
          className="relative bg-black rounded shadow overflow-hidden"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="bg-black bg-opacity-80 p-6 text-white h-full">
            <h2 className="text-xl font-bold mb-2">Ribbons With Roses</h2>
            <p className="text-sm mb-4">
              Get in touch with us for quick support and friendly assistance.
            </p>

            <div className="mb-4">
              <h3 className="font-bold">Our Pickup Address</h3>
              <address className="text-sm not-italic">
                6801 Black Horse Pike
                <br />
                Egg Harbor Township, NJ 08234
                <br />
                USA
              </address>
            </div>

            <div className="mb-4">
              <h3 className="font-bold">Phone</h3>
              <p className="text-sm">
                <a href="tel:+16092278449" className="hover:underline">
                  (609) 227-8449
                </a>
              </p>
            </div>

            <div className="mb-4">
              <h3 className="font-bold">Email</h3>
              <p className="text-sm">
                <a
                  href="mailto:ribbonswithroses@gmail.com"
                  className="hover:underline"
                >
                  ribbonswithroses@gmail.com
                </a>
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-bold mb-2">Follow our social media:</h3>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/share/16LSKpJe38/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ribbons With Roses on Facebook"
                  className="w-8 h-8 flex items-center justify-center bg-orange-600 rounded text-white text-lg"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.instagram.com/ribbonswithroses/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ribbons With Roses on Instagram"
                  className="w-8 h-8 flex items-center justify-center bg-orange-600 rounded text-white text-lg"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://wa.me/16092278449?text=Hello!%20I%20need%20some%20details%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Ribbons With Roses on WhatsApp"
                  className="w-8 h-8 flex items-center justify-center bg-orange-600 rounded text-white text-lg"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-2">
            Message us, we will be in touch shortly
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Have a question about a bouquet, pickup or delivery? Drop us a quick
            message and we'll be happy to assist you.
          </p>

          {success && <p className="text-green-600 mb-4">{success}</p>}
          {error && <p className="text-red-600 mb-4">{error}</p>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                aria-label="Name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                className="border px-4 py-2 rounded w-full"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                aria-label="Phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                className="border px-4 py-2 rounded w-full"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className="border px-4 py-2 rounded w-full"
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                aria-label="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="border px-4 py-2 rounded w-full"
              />
            </div>
            <textarea
              name="message"
              placeholder="Message"
              aria-label="Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="border px-4 py-2 rounded w-full"
              required
            ></textarea>
            <button
              type="submit"
              disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded font-semibold disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom: Google Map */}
      <div className="w-full h-[400px]">
        <iframe
          title="Map showing Ribbons With Roses pickup location in Egg Harbor Township, NJ"
          className="w-full h-full border-0"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3083.245953337594!2d-74.55569292562959!3d39.39594131713688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c0e8539d655261%3A0x2c4b942265ccdeb1!2s6801%20Black%20Horse%20Pike%2C%20Egg%20Harbor%20Township%2C%20NJ%2008234%2C%20USA!5e0!3m2!1sen!2s!4v1761124456409!5m2!1sen!2s"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
