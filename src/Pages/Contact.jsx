import React, { useState, useEffect } from "react";
import { Share2, User, Mail, MessageSquare, Send } from "lucide-react";
import SocialLinks from "../components/SocialLinks";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  Swal.fire({
    title: "Sending message...",
    text: "Please wait a moment",
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading(),
  });

  try {
    const formSubmitUrl = "https://formsubmit.co/kavyanshvarshney002@gmail.com";

    const formDataObj = new FormData();
    formDataObj.append("name", formData.name);
    formDataObj.append("email", formData.email);
    formDataObj.append("message", formData.message);
    formDataObj.append("_subject", "New Message from Portfolio");
    formDataObj.append("_captcha", "false");

    await fetch(formSubmitUrl, {
      method: "POST",
      body: formDataObj,
    });

    Swal.fire({
      icon: "success",
      title: "Message Sent!",
      text: "I will get back to you soon 😊",
      timer: 2000,
      showConfirmButton: false,
    });

    setFormData({ name: "", email: "", message: "" });

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Failed",
      text: "Something went wrong. Please try again later.",
    });
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="px-[5%] sm:px-[5%] lg:px-[10%]">
      {/* Page Heading */}
      <div className="text-center lg:mt-[5%] mt-10 mb-6">
        <h2
          data-aos="fade-down"
          className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]"
        >
          Contact Me
        </h2>
      </div>

      {/* Centered Contact Card */}
      <div
        id="Contact"
        className="min-h-[70vh] flex items-center justify-center"
      >
        <div className="w-full max-w-xl">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-10 transition-all duration-500 hover:shadow-[#6366f1]/10">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
               
                <p className="text-gray-400 mt-2">
                  Have a question, opportunity, or idea to discuss?
                  <br />
                  Feel free to send me a message — I’ll get back to you soon.
                </p>
              </div>
              <Share2 className="w-8 h-8 text-[#6366f1] opacity-50" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                  className="w-full p-4 pl-12 bg-white/10 rounded-xl border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/30"
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                  className="w-full p-4 pl-12 bg-white/10 rounded-xl border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/30"
                />
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                  className="w-full h-36 resize-none p-4 pl-12 bg-white/10 rounded-xl border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/30"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? "Sending..." : "Send"}
              </button>
            </form>

            {/* Social Links */}
            <div className="mt-10 pt-6 border-t border-white/10 flex justify-center">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
