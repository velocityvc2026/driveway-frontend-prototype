import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Calendar, Clock, MapPin, Download, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { useActivity } from '../context/ActivityContext';
import { useService } from '../context/ServiceContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import ImageWithFallback from '../components/common/ImageWithFallback';
import JobSheet from '../components/JobSheet';
import useWhatsApp from '../hooks/useWhatsApp';

const ServiceSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { createOrder } = useOrder();
  const { addActivity } = useActivity();
  const { getServicesByCategory } = useService();
  const { sendBooking } = useWhatsApp();

  // Get vehicle data from navigation state
  const vehicleData = location.state?.vehicle;

  const [selectedServices, setSelectedServices] = useState([]);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [location_address, setLocationAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showJobSheet, setShowJobSheet] = useState(false);
  const [jobSheetData, setJobSheetData] = useState(null);

  if (!vehicleData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
            Please select a vehicle first
          </p>
          <Button onClick={() => navigate('/vehicles')}>
            Select Vehicle
          </Button>
        </div>
      </div>
    );
  }

  // Filter services based on vehicle category
  const categoryServices = getServicesByCategory(vehicleData.category);

  const handleToggleService = (service) => {
    if (selectedServices.find(s => s.id === service.id)) {
      setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const calculateTotalPrice = () => {
    return selectedServices.reduce((sum, service) => sum + service.price, 0);
  };

  const downloadJobSheet = (jobData) => {
    // Validate jobData exists
    if (!jobData || !jobData.orderId) {
      alert('Error: Job sheet data is not available. Please try again.');
      return;
    }

    // Create job sheet content
    const jobSheetContent = `
╔════════════════════════════════════════════════════════════════╗
║                    DRIVE WAY - JOB SHEET                       ║
║              Professional Vehicle Washing Service              ║
╚════════════════════════════════════════════════════════════════╝

ORDER DETAILS
─────────────────────────────────────────────────────────────────
Order ID:              ${jobData.orderId}
Status:                ${(jobData.status || 'pending').toUpperCase()}
Booking Date:          ${jobData.bookingDate}
Booking Time:          ${jobData.bookingTime}

CUSTOMER INFORMATION
─────────────────────────────────────────────────────────────────
Name:                  ${jobData.customerName}
Phone:                 ${jobData.customerPhone}
Location:              ${jobData.customerLocation}

VEHICLE DETAILS
─────────────────────────────────────────────────────────────────
Vehicle:               ${jobData.vehicle}
Category:              ${(jobData.vehicleCategory || 'car').toUpperCase()}

SERVICES SELECTED
─────────────────────────────────────────────────────────────────
${(jobData.services || []).map((s, idx) => `${idx + 1}. ${s.name}
   Duration: ${s.duration}
   Price: ₹${s.price}
   Features: ${(s.features || []).join(', ')}
`).join('\n')}

COST SUMMARY
─────────────────────────────────────────────────────────────────
Subtotal:              ₹${jobData.totalPrice || 0}
GST (18%):             ₹${Math.round((jobData.totalPrice || 0) * 0.18)}
Total Amount:          ₹${Math.round((jobData.totalPrice || 0) * 1.18)}

SPECIAL NOTES
─────────────────────────────────────────────────────────────────
${jobData.notes || 'No additional notes'}

TERMS & CONDITIONS
─────────────────────────────────────────────────────────────────
• Payment to be made before service commencement
• Service timing may vary based on vehicle condition
• GST (18%) is applicable on all services
• Customer consent required for any additional services

DRIVE WAY - Premium Vehicle Washing Service
📞 Support: +91-XXXXXXX (Company Number)
📧 Email: support@driveway.com
🕐 Available: 24/7

Generated on: ${new Date().toLocaleString()}
═══════════════════════════════════════════════════════════════════
`;

    try {
      // Create blob and download
      const element = document.createElement('a');
      const file = new Blob([jobSheetContent], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `JobSheet_${jobData.orderId}_${new Date().getTime()}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error('Error downloading job sheet:', error);
      alert('Error downloading job sheet. Please try again.');
    }
  };

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (selectedServices.length === 0 || !bookingDate || !bookingTime || !location_address) {
      alert('Please select at least one service, date, time, and location');
      return;
    }

    // Create order in context
    const orderData = {
      vehicleCategory: vehicleData.category,
      vehicleBrand: vehicleData.brand,
      vehicleModel: vehicleData.model,
      vehicleImage: vehicleData.image,
      services: selectedServices,
      totalPrice: calculateTotalPrice(),
      bookingDate,
      bookingTime,
      location: location_address,
      notes,
      customerName: user.name || user.email,
      customerPhone: user.phone || 'To be provided',
      customerEmail: user.email,
      status: 'pending'
    };

    // Create order
    const order = createOrder(orderData);

    // Log activity
    addActivity({
      action: 'booking_created',
      details: `Booking created for ${selectedServices.length} services`,
      timestamp: new Date().toISOString()
    });

    // Create job sheet data
    const jobData = {
      orderId: order.orderId,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      customerLocation: orderData.location,
      vehicle: `${vehicleData.brand} ${vehicleData.model}`,
      vehicleCategory: vehicleData.category,
      services: selectedServices,
      totalPrice: calculateTotalPrice(),
      bookingDate,
      bookingTime,
      notes: orderData.notes,
      status: 'pending'
    };

    setJobSheetData(jobData);
    setShowJobSheet(true);
  };

  const handleJobSheetComplete = () => {
    // Validate jobSheetData exists before proceeding
    if (!jobSheetData || !jobSheetData.orderId) {
      alert('Error: Job sheet data is not available. Please try again.');
      return;
    }

    // First, download the job sheet for the customer
    downloadJobSheet(jobSheetData);

    // Create company message
    const companyMessage = `
🎯 *NEW BOOKING - DRIVE WAY*

📋 *Order Details:*
Order ID: ${jobSheetData.orderId}
Date: ${bookingDate}
Time: ${bookingTime}

👤 *Customer:*
Name: ${jobSheetData.customerName}
Phone: ${jobSheetData.customerPhone}
Location: ${jobSheetData.customerLocation}

🚗 *Vehicle:*
${jobSheetData.vehicle} (${jobSheetData.vehicleCategory.toUpperCase()})

🛠️ *Services:*
${selectedServices.map(s => `• ${s.name} - ₹${s.price}`).join('\n')}

💰 *Total Amount:* ₹${Math.round(calculateTotalPrice() * 1.18)} (including 18% GST)

📝 *Special Notes:*
${notes || 'No additional notes'}

⏰ *Status:* Pending Assignment
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Please assign an employee and confirm.
    `.trim();

    // Send to customer's WhatsApp
    const customerMessage = `
✨ *DRIVE WAY - Service Booking Confirmed* ✨

📋 *Booking Details:*
Order ID: ${jobSheetData.orderId}
Date: ${bookingDate}
Time: ${bookingTime}

🚗 *Vehicle:*
${vehicleData.brand} ${vehicleData.model}

🛠️ *Services:*
${selectedServices.map(s => `• ${s.name} - ₹${s.price}`).join('\n')}

💰 *Total: ₹${Math.round(calculateTotalPrice() * 1.18)}* (including 18% GST)

📍 *Location:*
${location_address}

📝 *Notes:*
${notes || 'No additional notes'}

Thank you for choosing DRIVE WAY! Our team will contact you shortly.
    `.trim();

    // Send to customer first
    const customerWhatsappNumber = user.phone || jobSheetData.customerPhone;
    const customerEncodedMessage = encodeURIComponent(customerMessage);
    const customerWhatsappUrl = `https://wa.me/${customerWhatsappNumber.replace(/\D/g, '')}?text=${customerEncodedMessage}`;

    // Send to company (replace with actual company number)
    const companyWhatsappNumber = '919876543210'; // Replace with actual company number
    const companyEncodedMessage = encodeURIComponent(companyMessage);
    const companyWhatsappUrl = `https://wa.me/${companyWhatsappNumber}?text=${companyEncodedMessage}`;

    // Open customer WhatsApp first
    const customerWindow = window.open(customerWhatsappUrl, '_blank');

    // Then open company WhatsApp after a delay
    setTimeout(() => {
      window.open(companyWhatsappUrl, '_blank');
    }, 1500);

    // Close modals
    setShowJobSheet(false);
    setShowBookingModal(false);

    // Log activity
    addActivity({
      action: 'job_sheet_generated',
      details: `Job sheet generated and sent via WhatsApp - Order ID: ${jobSheetData.orderId}`,
      timestamp: new Date().toISOString()
    });

    // Navigate to dashboard
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  const totalPrice = calculateTotalPrice();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <button
          onClick={() => navigate('/vehicles')}
          className="flex items-center text-primary-600 hover:text-primary-700 dark:hover:text-primary-400 mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Vehicles
        </button>

        {/* Vehicle Info Card */}
        <Card className="mb-8 bg-gradient-to-r from-primary-50 to-indigo-50 dark:from-primary-900 dark:to-indigo-900">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {vehicleData.brand} {vehicleData.model}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {vehicleData.type} • {vehicleData.year}
              </p>
            </div>
            <ImageWithFallback
              src={vehicleData.image}
              alt={`${vehicleData.brand} ${vehicleData.model}`}
              className="h-24 w-32 object-cover rounded-lg"
            />
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Services List */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Select Services
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categoryServices.map((service) => {
                const isSelected = selectedServices.find(s => s.id === service.id);
                return (
                  <button
                    key={service.id}
                    onClick={() => handleToggleService(service)}
                    className="group text-left"
                  >
                    <Card
                      className={`h-full transition-all cursor-pointer p-3 ${
                        isSelected
                          ? 'ring-2 ring-primary-600 bg-primary-50 dark:bg-primary-900'
                          : 'hover:shadow-lg'
                      }`}
                      hover={false}
                    >
                      {/* Service Image */}
                      <div className="mb-3 overflow-hidden rounded-lg">
                        <ImageWithFallback
                          src={service.image}
                          alt={service.name}
                          className="w-full h-24 object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>

                      {/* Service Info */}
                      <div className="mb-2">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="text-base font-bold text-gray-900 dark:text-white">
                            {service.name}
                          </h4>
                          {isSelected && (
                            <div className="bg-primary-600 text-white rounded-full p-1">
                              <Check className="h-3 w-3" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {service.description}
                        </p>
                      </div>

                      {/* Duration and Price */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                            <Clock className="h-3 w-3 mr-1" />
                            {service.duration}
                          </div>
                        </div>
                        <div className="text-lg font-bold text-primary-600">
                          ₹{service.price}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                          Includes:
                        </p>
                        <ul className="space-y-1">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="text-xs text-gray-600 dark:text-gray-400">
                              ✓ {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </button>
                );
              })}
            </div>

            {categoryServices.length === 0 && (
              <Card className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400">
                  No services available for this vehicle category
                </p>
              </Card>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Booking Summary
                </h3>
              </div>

              {/* Selected Services */}
              {selectedServices.length > 0 && (
                <div className="p-4 bg-primary-50 dark:bg-primary-900 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Selected Services ({selectedServices.length})
                  </p>
                  <div className="space-y-2">
                    {selectedServices.map((service) => (
                      <div key={service.id} className="flex justify-between items-center">
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {service.name}
                        </span>
                        <span className="font-semibold text-primary-600">
                          ₹{service.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Total */}
              {selectedServices.length > 0 && (
                <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium">₹{totalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">₹{totalPrice}</span>
                  </div>
                </div>
              )}

              {/* Book Button */}
              <Button
                onClick={() => setShowBookingModal(true)}
                disabled={selectedServices.length === 0}
                className="w-full"
              >
                Proceed to Book
              </Button>

              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                Complete your booking details below
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Complete Booking Details"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preferred Date
            </label>
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="input"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preferred Time
            </label>
            <input
              type="time"
              value={bookingTime}
              onChange={(e) => setBookingTime(e.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Service Location
            </label>
            <input
              type="text"
              value={location_address}
              onChange={(e) => setLocationAddress(e.target.value)}
              className="input"
              placeholder="Enter address where service will be provided"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input resize-none"
              rows="3"
              placeholder="Any special requests or information..."
            />
          </div>

          <div className="flex space-x-3">
            <Button
              variant="secondary"
              onClick={() => setShowBookingModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleBooking} className="flex-1">
              Generate Job Sheet
            </Button>
          </div>
        </div>
      </Modal>

      {/* Job Sheet Modal */}
      <Modal
        isOpen={showJobSheet}
        onClose={() => setShowJobSheet(false)}
        title="Job Sheet"
        size="lg"
      >
        {jobSheetData && (
          <div className="space-y-6">
            <JobSheet jobData={jobSheetData} />
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                onClick={() => setShowJobSheet(false)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                variant="secondary"
                onClick={() => downloadJobSheet(jobSheetData)}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button onClick={handleJobSheetComplete} className="flex-1 flex items-center justify-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ServiceSelection;
