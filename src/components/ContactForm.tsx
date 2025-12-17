import React, { useRef, useState, useEffect } from "react";

const base = "https://tsd-back-final.onrender.com"; // ✅ your actual backend URL

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);
  const [visible, setVisible] = useState(false);

  // Fade-in animation when section is in viewport
  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("contact-section");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) setVisible(true);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSending(true);
    setStatus(null);

    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      token: crypto.randomUUID(),
    };

    try {
      const response = await fetch(`${base}/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) throw new Error(result.message || "Network error");

      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("❌ Error sending message:", err);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact-section"
      className="relative min-h-[50vh] sm:min-h-[84vh] px-4 sm:px-8 flex flex-col items-center justify-center text-center
                 bg-[url('/images/contact-bg.png')] sm:bg-[url('/images/Q_S.png')]
                 bg-center bg-no-repeat bg-cover sm:bg-cover transition-all duration-1000 ease-out"
    >
      <div className="absolute inset-0"></div>
      <div
        className={`relative z-10 w-full max-w-sm sm:max-w-2xl mx-auto p-2 sm:p-6
                    transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
                    ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-xl sm:text-3xl font-bold font-garamond mt-2 mb-3 text-[#02066F] drop-shadow-lg">
          HAVE QUESTIONS? SUGGESTIONS?
        </h2>
        <p className="text-xs sm:text-lg text-[#02066F] mb-6">
          Tell us what you think or need help with. We're here to assist you!
        </p>

        <form ref={formRef} onSubmit={sendEmail} className="w-full space-y-3 sm:space-y-4 text-left">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full text-sm sm:text-base px-3 sm:px-4 py-2 border rounded-lg 
                       focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full text-sm sm:text-base px-3 sm:px-4 py-2 border rounded-lg 
                       focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            required
            className="w-full text-sm sm:text-base px-3 sm:px-4 py-2 border rounded-lg 
                       focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={sending}
              className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base transition-all duration-300 flex justify-center items-center gap-2
                ${sending ? "bg-gray-400 cursor-not-allowed" : "bg-[#02066f] text-white hover:bg-[#ff6d34] transform hover:scale-105"}`}
            >
              {sending && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
              {sending ? "Sending..." : "Send Message"}
            </button>
          </div>

          <div className="h-6 text-center">
            {status && (
              <p className={`font-medium ${status === "success" ? "text-green-600" : "text-red-500"}`}>
                {status === "success" ? "✅ Message sent successfully!" : "❌ Failed to send. Please try again later."}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
