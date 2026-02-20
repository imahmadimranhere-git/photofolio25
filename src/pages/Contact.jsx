import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { 
  FaInstagram, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope 
} from 'react-icons/fa';
import { HiOutlineMail, HiOutlineUser, HiOutlineChat } from 'react-icons/hi';

const Contact = () => {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(false);
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: ''
  });
 
  const EMAILJS_CONFIG = {
    serviceId: 'service_ahmadimran',
    templateId: 'template_ahmadimran',   
    publicKey: 'f6z-c7Ay_pK4BBs3K'               
  };

  const contactInfo = {
    email: 'ahmad@example.com',
    phone: '+92 300 1234567',
    whatsapp: '923001234567', // Without + for WhatsApp link
    location: 'Lahore, Pakistan',
    social: {
      instagram: 'https://instagram.com/ahmadphotography',
      facebook: 'https://facebook.com/ahmadphotography',
      linkedin: 'https://linkedin.com/in/ahmadphotography'
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Form validation
    if (!formData.user_name || !formData.user_email || !formData.message) {
      setFormStatus({
        submitted: true,
        success: false,
        message: '❌ Please fill in all required fields'
      });
      setIsLoading(false);
      
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
      }, 4000);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.user_email)) {
      setFormStatus({
        submitted: true,
        success: false,
        message: '❌ Please enter a valid email address'
      });
      setIsLoading(false);
      
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
      }, 4000);
      return;
    }

    try {
      // Send email using EmailJS
      const result = await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form.current,
        EMAILJS_CONFIG.publicKey
      );

      if (result.text === 'OK') {
        setFormStatus({
          submitted: true,
          success: true,
          message: '✅ Message sent successfully! I\'ll get back to you within 24-48 hours.'
        });
        
        // Clear form
        setFormData({
          user_name: '',
          user_email: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormStatus({
        submitted: true,
        success: false,
        message: '❌ Failed to send message. Please try again or contact directly via WhatsApp.'
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
      }, 5000);
    }
  };

  // WhatsApp direct message
  const handleWhatsAppClick = () => {
    const message = `Hi! I'm interested in your photography services.`;
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Get in <span className="text-green-500">Touch</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Have a project in mind? Let's create something amazing together. 
          I'm just a message away!
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 mx-auto mt-6 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side - Contact Information */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 sticky top-24">
              <h2 className="text-2xl font-bold text-white mb-8">
                Contact <span className="text-green-500">Information</span>
              </h2>

              {/* Email */}
              <div className="flex items-start gap-4 mb-6 group">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center group-hover:bg-green-500/20 transition-all">
                  <FaEnvelope className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Email</h3>
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="text-white hover:text-green-500 transition-colors text-lg font-medium"
                  >
                    {contactInfo.email}
                  </a>
                  <p className="text-gray-500 text-sm mt-1">example: ahmad@example.com</p>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-4 mb-6 group">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center group-hover:bg-green-500/20 transition-all">
                  <FaWhatsapp className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Phone / WhatsApp</h3>
                  <a 
                    href={`tel:${contactInfo.phone}`}
                    className="text-white hover:text-green-500 transition-colors text-lg font-medium block"
                  >
                    {contactInfo.phone}
                  </a>
                  <button
                    onClick={handleWhatsAppClick}
                    className="text-green-500 hover:text-green-400 text-sm inline-flex items-center gap-1 mt-1"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Chat on WhatsApp
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 mb-8 group">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center group-hover:bg-green-500/20 transition-all">
                  <FaMapMarkerAlt className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Location</h3>
                  <p className="text-white text-lg font-medium">{contactInfo.location}</p>
                  <p className="text-gray-500 text-sm mt-1">City + Country</p>
                </div>
              </div>

              {/* Social Media Links */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
                <div className="flex gap-3">
                  <a 
                    href={contactInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    title="Instagram"
                  >
                    <FaInstagram className="w-6 h-6 text-white" />
                  </a>
                  <a 
                    href={contactInfo.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    title="Facebook"
                  >
                    <FaFacebookF className="w-6 h-6 text-white" />
                  </a>
                  <a 
                    href={contactInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    title="LinkedIn"
                  >
                    <FaLinkedinIn className="w-6 h-6 text-white" />
                  </a>
                </div>
                <p className="text-gray-500 text-sm mt-3">
                  Instagram is most important for photographers
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-8 right-8 opacity-10">
                <svg className="w-24 h-24 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-8">
                Send Me a <span className="text-green-500">Message</span>
              </h2>

              {/* Status Message */}
              {formStatus.submitted && (
                <div className={`mb-6 p-4 rounded-xl ${
                  formStatus.success 
                    ? 'bg-green-500/10 border border-green-500/30 text-green-500' 
                    : 'bg-red-500/10 border border-red-500/30 text-red-500'
                }`}>
                  {formStatus.message}
                </div>
              )}

              <form ref={form} onSubmit={handleSubmit}>
                {/* Name Field - Required */}
                <div className="mb-6">
                  <label className="block text-gray-300 mb-2 text-sm font-medium">
                    Name <span className="text-green-500">*</span>
                  </label>
                  <div className="relative">
                    <HiOutlineUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input
                      type="text"
                      name="user_name"
                      value={formData.user_name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email Field - Required */}
                <div className="mb-6">
                  <label className="block text-gray-300 mb-2 text-sm font-medium">
                    Email <span className="text-green-500">*</span>
                  </label>
                  <div className="relative">
                    <HiOutlineMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input
                      type="email"
                      name="user_email"
                      value={formData.user_email}
                      onChange={handleChange}
                      placeholder="ahmad@example.com"
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Subject Field - Optional */}
                <div className="mb-6">
                  <label className="block text-gray-300 mb-2 text-sm font-medium">
                    Subject <span className="text-gray-500 text-xs">(optional)</span>
                  </label>
                  <div className="relative">
                    <HiOutlineChat className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                    />
                  </div>
                </div>

                {/* Message Field - Required */}
                <div className="mb-6">
                  <label className="block text-gray-300 mb-2 text-sm font-medium">
                    Message <span className="text-green-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Tell me about your project..."
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl py-4 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all resize-none"
                    required
                  ></textarea>
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/25 flex items-center justify-center gap-3 text-lg ${
                    isLoading ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>
              </form>

              {/* Quick Response Note */}
              <p className="text-center text-gray-500 text-sm mt-6">
                I'll get back to you within 24-48 hours
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Based in {contactInfo.location} • Available for worldwide collaborations
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;