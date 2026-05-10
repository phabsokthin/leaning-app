import { motion } from "framer-motion";
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    alert("Message sent successfully 🚀");
  };

  return (
    <div className="min-h-screen bg-[#070A12] text-white flex items-center justify-center px-6 relative overflow-hidden">

      {/* background glow */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-3xl rounded-full top-[-200px] left-[-200px]" />
      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-3xl rounded-full bottom-[-200px] right-[-200px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-10"
      >
        <h1 className="text-4xl font-bold text-center mb-2">
          Contact Us
        </h1>
        <p className="text-center text-white/60 mb-8">
          Send us your message 🚀
        </p>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">

          {/* Name */}
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-purple-500 outline-none"
          />

          {/* Email */}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-purple-500 outline-none"
          />

          {/* Phone */}
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-purple-500 outline-none"
          />

          {/* Subject */}
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-purple-500 outline-none"
          />

          {/* Category */}
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-purple-500 outline-none text-white"
          >
            <option value="">Select Category</option>
            <option value="programming">Programming</option>
            <option value="history">History</option>
            <option value="support">Support</option>
          </select>

          {/* Message (full width) */}
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message..."
            rows={5}
            className="md:col-span-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 focus:border-purple-500 outline-none"
          />

          {/* Button */}
          <button
            type="submit"
            className="md:col-span-2 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold hover:scale-[1.02] transition"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default Contact;