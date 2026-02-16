import { WHATSAPP_NUMBER } from '../utils/constants';

const useWhatsApp = () => {
  const generateBookingMessage = (bookingData) => {
    const { user, vehicle, package: pkg, addons = [], date, time, notes } = bookingData;

    const addonText = addons.length > 0
      ? addons.map(addon => addon.name).join(', ')
      : 'None';

    const totalPrice = pkg.price + addons.reduce((sum, addon) => sum + addon.price, 0);

    const message = `
🚗 *Drive Way Booking Request*

👤 *Customer Details:*
Name: ${user.name}
Phone: ${user.phone}
Address: ${user.address || 'To be provided'}

🚙 *Vehicle Information:*
Type: ${vehicle.category}
Brand: ${vehicle.brand}
Model: ${vehicle.model}

🧼 *Service Selected:*
Package: ${pkg.name} (₹${pkg.price})
Add-ons: ${addonText}
Duration: ${pkg.duration}

📅 *Preferred Timing:*
Date: ${date}
Time: ${time}

💬 *Additional Notes:*
${notes || 'None'}

💰 *Total Amount: ₹${totalPrice}*

Thank you for choosing Drive Way! Our team will contact you shortly to confirm your booking.
    `.trim();

    return encodeURIComponent(message);
  };

  const sendBooking = (bookingData) => {
    const message = generateBookingMessage(bookingData);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
  };

  const sendMessage = (message) => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(url, '_blank');
  };

  return {
    sendBooking,
    sendMessage,
    generateBookingMessage
  };
};

export default useWhatsApp;