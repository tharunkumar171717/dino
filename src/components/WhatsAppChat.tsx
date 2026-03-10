import React from "react";

const WhatsAppChat = () => {

  const phoneNumber = "919391590096";

  const message = `START`;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "25px",
        right: "25px",
        backgroundColor: "#25D366",
        color: "white",
        borderRadius: "50px",
        padding: "14px 20px",
        fontSize: "16px",
        fontWeight: "bold",
        textDecoration: "none",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        zIndex: 9999,
      }}
    >
      💬 Chat on WhatsApp
    </a>
  );
};

export default WhatsAppChat;