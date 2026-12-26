import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  const phoneNumber = "919815673163";
  const defaultMessage = "Hello Puri Skin Clinic, I would like to book an appointment or ask a question.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      className="fixed bottom-[76px] left-4 lg:bottom-[30px] lg:left-[30px] z-[1000] bg-[#25D366] text-white rounded-full w-[52px] h-[52px] lg:w-[60px] lg:h-[60px] flex items-center justify-center text-[28px] lg:text-[32px] shadow-lg hover:scale-110 transition-transform duration-300 animate-[pulse-glow_2s_infinite]"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppButton;
