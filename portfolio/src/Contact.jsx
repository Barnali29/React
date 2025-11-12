import { useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("https://formspree.io/f/xkgknapp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-4 md:px-10 lg:px-20 py-16 bg-gradient-to-b from-[#0a0115] to-[#1a0730] text-white"
    >
      {/* Left Text Section */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-lg mb-10 md:mb-0">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-400 leading-snug">
          Bringing Ideas to Life
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl font-semibold mt-2 text-gray-200">
          Let's turn your vision into reality
        </p>
        <p className="font-medium text-sm sm:text-base mt-4 text-gray-400">
          Have a project in mind or just want to chat? Let’s connect!
        </p>
      </div>

      {/* Right Form Section */}
      <form
        onSubmit={sendEmail}
        className="flex flex-col gap-4 bg-slate-800/60 border border-slate-600 p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md sm:max-w-lg md:w-1/2"
      >
        <FormField
          label="Name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="example@gmail.com"
        />

        <FormField
          label="Message"
          name="message"
          textarea
          value={form.message}
          onChange={handleChange}
          placeholder="Write your message here..."
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          type="submit"
          disabled={status === "loading"}
          className="px-6 py-3 rounded-lg bg-purple-700 hover:bg-purple-800 active:scale-95 transition-all w-full font-semibold text-white"
        >
          {status === "loading" ? "Sending..." : "Send"}
        </motion.button>

        {status === "success" && (
          <p className="text-green-400 text-center mt-2">
            Message sent successfully ✅
          </p>
        )}
        {status === "error" && (
          <p className="text-red-400 text-center mt-2">
            Something went wrong ❌
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;

function FormField({ label, name, type, textarea, value, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm sm:text-base font-semibold">{label}</label>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="bg-black border border-slate-600 px-4 py-2 rounded-md w-full text-sm sm:text-base h-32 sm:h-40 resize-none focus:ring-2 focus:ring-purple-600 focus:outline-none"
          required
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="bg-black border border-slate-600 px-4 py-2 rounded-md w-full text-sm sm:text-base focus:ring-2 focus:ring-purple-600 focus:outline-none"
          required
        />
      )}
    </div>
  );
}


