import React, { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import NavigationButtons from "../components/NavigationButtons";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const base = import.meta.env.VITE_API_URL || '';

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  type QuestionData = {
    name: string;
    email: string;
    message: string;
    token: string;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    const data = {
      name: form.name,
      email: form.email,
      message: form.message,
      token: crypto.randomUUID(),
    };
  
    try {
      const response = await fetch(`${base}/api/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
  
      if (response.ok) {
        toast.success("✅ Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        const errorData = await response.json();
        toast.error(`❌ Failed: ${errorData.message || response.statusText}`);
      }
    } catch (err) {
      console.error("Network error:", err);
      toast.error("⚠️ Network error, please try again later.");
    }
  };
  


  return (
    <main className="relative w-full min-h-screen">
      <ToastContainer />

      {/* Full-page Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/contact-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6 py-12">
        <div className="bg-white/95 rounded-3xl shadow-2xl max-w-6xl w-full grid md:grid-cols-2 overflow-hidden">
          {/* Left Column - Info */}
          <div className="p-8 md:p-12 flex flex-col justify-center space-y-8 bg-gradient-to-br from-tsd-blue/20 to-tsd-orange/20">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-garamond font-bold text-tsd-blue">
                Contact Us
              </h2>
              <p className="text-gray-700">
                We’d love to hear from you. Reach out for inquiries, partnerships, or support.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-tsd-blue mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Our Address</h3>
                  <p>
                    Business Incubator, Heriot-Watt University, <br />
                    Knowledge Park, Dubai, UAE
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-tsd-orange mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <a
                    href="mailto:thestudentdorm15@outlook.com"
                    className="underline text-tsd-blue hover:text-tsd-orange"
                    data-track="interaction"
                    data-track-info='{"page":"contact","section":"info","element":"link","label":"email_link","device":"auto","ts":"auto"}'
                  >
                    thestudentdorm@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="p-8 md:p-12 bg-white">
            <h2 className="text-2xl md:text-3xl font-garamond font-bold mb-6 text-center text-gray-900">
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 font-medium text-gray-900">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg text-gray-900 bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-tsd-blue"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-900">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg text-gray-900 bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-tsd-blue"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-900">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full p-3 rounded-lg text-gray-900 bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-tsd-blue"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-tsd-blue text-white py-3 rounded-lg font-semibold hover:bg-tsd-orange transition"
                aria-label="Send Message"
                data-track="interaction"
                data-track-info='{"page":"contact","section":"form","element":"button","label":"submit_contact","device":"auto","ts":"auto"}'
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      <NavigationButtons />
    </main>
  );
}
