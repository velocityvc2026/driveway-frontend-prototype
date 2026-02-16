import React from 'react';
import { FileText, Download, Printer } from 'lucide-react';
import Button from './common/Button';

const Invoice = ({ order, service, tax = 0.18 }) => {
  const subtotal = service?.price || 0;
  const taxAmount = subtotal * tax;
  const total = subtotal + taxAmount;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const content = `
      DRIVE WAY SERVICE
      ========================================
      
      INVOICE
      Invoice ID: ${order?.invoiceId}
      Order ID: ${order?.id}
      
      DATE: ${new Date(order?.createdAt).toLocaleDateString()}
      
      BILL TO:
      Customer Name: ${order?.customerName}
      Phone: ${order?.customerPhone}
      Address: ${order?.address}
      
      ========================================
      ITEMIZED CHARGES:
      
      Service: ${service?.name}
      Price: ₹${subtotal.toFixed(2)}
      
      ----------------------------------------
      Subtotal: ₹${subtotal.toFixed(2)}
      Tax (18%): ₹${taxAmount.toFixed(2)}
      ========================================
      TOTAL DUE: ₹${total.toFixed(2)}
      
      PAYMENT STATUS: ${order?.paymentStatus || 'Pending'}
      
      VEHICLE DETAILS:
      Type: ${order?.vehicleType}
      Model: ${order?.vehicleModel}
      Registration: ${order?.vehicleRegNo}
      
      NOTES:
      - Service completed as per job sheet
      - Payment terms: As per agreement
      - Thank you for your business!
      
      Generated: ${new Date().toLocaleString()}
      
      Thank you for choosing Velocity Wash!
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `invoice-${order?.invoiceId}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20m0 0l-.75 3M9 20H5m4 0h10m0 0l.75 3M19 20l.75-3m0 0h4m-4 0h-3m-10-4l1.68-5.04a2 2 0 012.92-.68l2.58 1.29a2 2 0 001.94 0l2.58-1.29a2 2 0 012.92.68L19 16M9 9a3 3 0 106 0 3 3 0 00-6 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">DRIVE WAY</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Professional Vehicle Care</p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500 dark:text-gray-400">Invoice #</div>
          <div className="text-xl font-bold text-blue-600">{order?.invoiceId}</div>
        </div>
      </div>

      {/* Invoice Details */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Bill To</p>
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-gray-900 dark:text-white">{order?.customerName}</p>
            <p className="text-gray-600 dark:text-gray-400">{order?.customerPhone}</p>
            <p className="text-gray-600 dark:text-gray-400">{order?.address}</p>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-3">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Invoice Date</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {new Date(order?.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Order ID</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{order?.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Status</span>
            <span className={`text-sm font-semibold capitalize ${order?.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
              {order?.paymentStatus || 'Pending'}
            </span>
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="border-t border-b border-gray-200 dark:border-gray-700 mb-8">
        <div className="grid grid-cols-4 gap-4 py-4">
          <div className="col-span-2">
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Description</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide text-right">Qty</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide text-right">Amount</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 py-3 border-t border-gray-100 dark:border-gray-700">
          <div className="col-span-2">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">{service?.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{service?.duration}</p>
          </div>
          <div className="text-right text-sm text-gray-900 dark:text-white">1</div>
          <div className="text-right text-sm font-semibold text-gray-900 dark:text-white">
            ₹{subtotal.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="flex justify-end mb-8">
        <div className="w-64">
          <div className="flex justify-between mb-2 text-sm">
            <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
            <span className="text-gray-900 dark:text-white">₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4 text-sm border-b border-gray-200 dark:border-gray-700 pb-4">
            <span className="text-gray-600 dark:text-gray-400">Tax (18% GST)</span>
            <span className="text-gray-900 dark:text-white">₹{taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
            <span className="font-bold text-gray-900 dark:text-white">TOTAL</span>
            <span className="font-bold text-blue-600">₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg mb-8 text-sm">
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Vehicle Serviced</p>
        <div className="space-y-1">
          <p className="text-gray-900 dark:text-white"><span className="font-semibold">Type:</span> {order?.vehicleType}</p>
          <p className="text-gray-900 dark:text-white"><span className="font-semibold">Model:</span> {order?.vehicleModel}</p>
          <p className="text-gray-900 dark:text-white"><span className="font-semibold">Registration:</span> {order?.vehicleRegNo}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <Button onClick={handlePrint} variant="outline" className="flex items-center gap-2">
          <Printer className="h-4 w-4" />
          Print
        </Button>
        <Button onClick={handleDownload} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-xs text-gray-500 dark:text-gray-400">
        <p>Thank you for choosing Drive Way Service!</p>
        <p className="mt-2">For support, contact us at support@driveway.com | +91 98765-43210</p>
      </div>
    </div>
  );
};

export default Invoice;
