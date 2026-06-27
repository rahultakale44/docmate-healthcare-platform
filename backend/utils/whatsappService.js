// Future upgrade: Replace wa.me link with Twilio/WhatsApp Business API notification.

function generateWhatsAppLink(phoneNumber, message) {
  if (!phoneNumber) return '';
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

module.exports = { generateWhatsAppLink };
