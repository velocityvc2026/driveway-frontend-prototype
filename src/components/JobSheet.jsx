import React from 'react';
import { FileText, Download, Share2 } from 'lucide-react';
import Button from './common/Button';

const JobSheet = ({ order, employee, service }) => {
  const generatePDF = () => {
    // In a real app, use a library like jsPDF
    const content = `
      JOB SHEET - DRIVE WAY SERVICE
      =====================================
      
      Order ID: ${order?.id}
      Invoice ID: ${order?.invoiceId}
      Date: ${new Date(order?.createdAt).toLocaleDateString()}
      
      CUSTOMER DETAILS:
      Name: ${order?.customerName}
      Phone: ${order?.customerPhone}
      Address: ${order?.address}
      
      SERVICE DETAILS:
      Service: ${service?.name}
      Price: ₹${service?.price}
      Duration: ${service?.duration}
      
      ASSIGNED EMPLOYEE:
      Name: ${employee?.name}
      Phone: ${employee?.phone}
      Position: ${employee?.position}
      
      WORK STATUS:
      Initial Status: Pending
      
      INSTRUCTIONS:
      - Check vehicle condition before and after
      - Take photos before and after
      - Collect payment if COD
      - Get customer signature
      - Update status once work is complete
      
      VEHICLE DETAILS:
      Type: ${order?.vehicleType}
      Model: ${order?.vehicleModel}
      Registration: ${order?.vehicleRegNo}
      
      ====================================
      Generated: ${new Date().toLocaleString()}
    `;
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `jobsheet-${order?.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const shareViaWhatsApp = () => {
    const message = `
*JOB SHEET - DRIVE WAY*

Order: ${order?.id}
Service: ${service?.name}
Customer: ${order?.customerName}
Phone: ${order?.customerPhone}
Address: ${order?.address}

Vehicle: ${order?.vehicleType} - ${order?.vehicleModel}
Duration: ${service?.duration}
Price: ₹${service?.price}

Assigned to: ${employee?.name}
Contact: ${employee?.phone}

Status: ${order?.status}

Please confirm receipt and update status once work is completed.
    `;
    
    const whatsappURL = `https://wa.me/${employee?.phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  const shareViaEmail = () => {
    const subject = `Job Sheet - Order ${order?.id}`;
    const body = `
Customer: ${order?.customerName}
Phone: ${order?.customerPhone}
Address: ${order?.address}

Service: ${service?.name}
Price: ₹${service?.price}
Duration: ${service?.duration}

Vehicle: ${order?.vehicleType} - ${order?.vehicleModel}

Assigned Employee: ${employee?.name}
Contact: ${employee?.phone}

Please complete this job and upload photos upon completion.
    `;
    
    window.location.href = `mailto:${employee?.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Job Sheet</h2>
      </div>

      <div className="space-y-6 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Order ID</p>
            <p className="font-semibold text-gray-900 dark:text-white">{order?.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Invoice ID</p>
            <p className="font-semibold text-gray-900 dark:text-white">{order?.invoiceId}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {new Date(order?.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
            <p className="font-semibold text-gray-900 dark:text-white capitalize">{order?.status}</p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3">Customer Details</h3>
          <div className="space-y-2 text-sm">
            <p><span className="text-gray-500 dark:text-gray-400">Name:</span> {order?.customerName}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Phone:</span> {order?.customerPhone}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Address:</span> {order?.address}</p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3">Service Details</h3>
          <div className="space-y-2 text-sm">
            <p><span className="text-gray-500 dark:text-gray-400">Service:</span> {service?.name}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Price:</span> ₹{service?.price}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Duration:</span> {service?.duration}</p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3">Assigned Employee</h3>
          <div className="space-y-2 text-sm">
            <p><span className="text-gray-500 dark:text-gray-400">Name:</span> {employee?.name}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Phone:</span> {employee?.phone}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Position:</span> {employee?.position}</p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h3 className="font-bold text-gray-900 dark:text-white mb-3">Vehicle Details</h3>
          <div className="space-y-2 text-sm">
            <p><span className="text-gray-500 dark:text-gray-400">Type:</span> {order?.vehicleType}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Model:</span> {order?.vehicleModel}</p>
            <p><span className="text-gray-500 dark:text-gray-400">Reg. No:</span> {order?.vehicleRegNo}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <Button onClick={generatePDF} variant="outline" className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download
        </Button>
        <Button onClick={shareViaWhatsApp} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
          <Share2 className="h-4 w-4" />
          Share via WhatsApp
        </Button>
        <Button onClick={shareViaEmail} variant="outline" className="flex items-center gap-2">
          <Share2 className="h-4 w-4" />
          Share via Email
        </Button>
      </div>
    </div>
  );
};

export default JobSheet;
