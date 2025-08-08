import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '../components/ui/button';
import Input from '../components/ui/input';
import Textarea from '../components/ui/textarea';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('https://formsubmit.co/ajax/leanne@thinknextplay.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      alert('Message sent! We’ll be in touch soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      alert('Sorry, something went wrong. Please try again.');
    }
  };

  return (
    <>
      <Head>
        <title>Next Play Advisors | Smart Plays for Smarter Growth</title>
        <meta name="description" content="Next Play Advisors helps entrepreneurs and sports-driven organizations grow smarter with business strategy, sponsorships, and pitch support." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Leanne Cardwell" />
        {/* Google Analytics - replace G-XXXXXXX with your real Measurement ID */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
        <script dangerouslySetInnerHTML={{__html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXX');
        `}} />
      </Head>

      <main className="min-h-screen bg-white text-black font-sans">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-orange-600 text-white py-20 px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold mb-4"
          >
            Smart Plays for Smarter Growth
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl max-w-2xl mx-auto mb-6"
          >
            Next Play Advisors is your strategic partner in business development. We build scalable growth strategies, forge winning partnerships, and turn potential into performance.
          </motion.p>
          <Button className="text-lg px-6 py-3 rounded-xl bg-white text-orange-600 hover:bg-gray-200">Schedule a Free Consultation</Button>
        </section>

        {/* Services Section */}
        <section className="py-20 px-8 max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div className="bg-gray-100 p-6 rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
              <h3 className="text-2xl font-semibold mb-2">Business Development Strategy</h3>
              <p>Custom strategies designed to identify revenue streams, refine go-to-market, and align growth goals.</p>
            </motion.div>
            <motion.div className="bg-gray-100 p-6 rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
              <h3 className="text-2xl font-semibold mb-2">Sponsorships & Partnerships</h3>
              <p>We connect you to high-impact partnerships and build sponsor packages that deliver measurable ROI.</p>
            </motion.div>
            <motion.div className="bg-gray-100 p-6 rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
              <h3 className="text-2xl font-semibold mb-2">Pitch Decks & Proposals</h3>
              <p>Powerful, branded materials that close deals, win funding, and position you as the clear choice.</p>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="bg-gray-50 py-20 px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Who We Are</h2>
          <p className="max-w-3xl mx-auto text-lg">
            Founded by seasoned strategist Leanne Cardwell, Next Play Advisors helps sports-driven organizations, startups, and entrepreneurs build and scale their next big idea. We bring business expertise, branding muscle, and a passion for the game.
          </p>
        </section>

        {/* Blog Section */}
        <section className="py-20 px-8 max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">From the Playbook</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Link href="/blog/sponsorship-mistakes" legacyBehavior><a className="bg-white border rounded-xl p-6 shadow hover:shadow-md block">
              <h3 className="text-xl font-semibold mb-2">5 Sponsorship Mistakes to Avoid</h3>
              <p className="text-sm text-gray-600">A quick guide to keeping your next sponsorship pitch on point and profitable.</p>
            </a></Link>
            <Link href="/blog/winning-deck" legacyBehavior><a className="bg-white border rounded-xl p-6 shadow hover:shadow-md block">
              <h3 className="text-xl font-semibold mb-2">Crafting Your Winning Deck</h3>
              <p className="text-sm text-gray-600">Turn decks into deals with this essential pitch checklist.</p>
            </a></Link>
            <Link href="/blog/scale-sports-startup" legacyBehavior><a className="bg-white border rounded-xl p-6 shadow hover:shadow-md block">
              <h3 className="text-xl font-semibold mb-2">How to Scale a Sports Startup</h3>
              <p className="text-sm text-gray-600">Tactical tips for early-stage growth in sports and media ventures.</p>
            </a></Link>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="bg-gray-100 py-20 px-8">
          <h2 className="text-4xl font-bold text-center mb-8">Let’s Talk</h2>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
            <Input type="text" placeholder="Your Name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            <Input type="email" placeholder="Your Email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
            <Textarea placeholder="Your Message" rows={5} required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
            <Button type="submit" className="w-full text-lg bg-orange-600 text-white hover:opacity-90">Send Message</Button>
          </form>
        </section>

        {/* Email Capture Section */}
        <section className="py-16 px-8 text-center bg-blue-900 text-white">
          <h2 className="text-3xl font-semibold mb-4">Get Growth Tips in Your Inbox</h2>
          <p className="mb-6">Sign up for our monthly newsletter with exclusive insights, templates, and strategies.</p>
          <form action="https://formsubmit.co/leanne@thinknextplay.com" method="POST" className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <Input type="email" name="email" placeholder="Enter your email" className="text-black" required />
            <Button type="submit" className="bg-orange-600 hover:opacity-90">Subscribe</Button>
          </form>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-8 text-center bg-orange-600 text-white">
          <h2 className="text-4xl font-bold mb-4">Ready for Your Next Play?</h2>
          <p className="text-lg mb-6">Let's build something big together. Book a free consultation today.</p>
          <Button className="text-lg px-6 py-3 rounded-xl bg-white text-orange-600 hover:bg-gray-200">
            Book Now
          </Button>
        </section>

        {/* Footer */}
        <footer className="py-6 bg-blue-900 text-white text-center">
          <p>&copy; {new Date().getFullYear()} Next Play Advisors. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}
