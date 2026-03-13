import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactMe = () => {
  const form = useRef();
  const [sent, setSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAIL_SERVICE_ID,
        process.env.REACT_APP_EMAIL_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_EMAIL_PUBLIC_KEY
      )
      .then(
        () => {
          setSent(true);
          form.current.reset();
          // Optional: hide the success message after a few seconds
          setTimeout(() => setSent(false), 5000);
        },
        () => {
          alert("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <div className="backdrop-blur-lg bg-white/60 my-2 p-6 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 font-serif tracking-wider">
        Contact Me
      </h2>

      <form ref={form} onSubmit={sendEmail} className="space-y-4">

        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <textarea
          name="message"
          rows="4"
          placeholder="Your Message"
          required
          className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <button
          type="submit"
          className="w-full bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-900 transition"
        >
          Send Message
        </button>
      </form>

      {sent && (
        <p className="mt-4 text-green-600 font-semibold">
          ✅ Message sent successfully!
        </p>
      )}
    </div>
  );
};

export default ContactMe;