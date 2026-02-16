
import React, { useState } from 'react';
import { Camera, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Button from './common/Button';
import Card from './common/Card';

const EmployeeWorkStatus = ({ order, onStatusChange, onPhotoUpload }) => {
  const [status, setStatus] = useState(order?.workStatus || 'pending');
  const [photos, setPhotos] = useState([]);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handlePhotoCapture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotos([...photos, {
          id: Date.now(),
          data: event.target.result,
          name: file.name,
          timestamp: new Date().toISOString()
        }]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (photoId) => {
    setPhotos(photos.filter(p => p.id !== photoId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const workUpdate = {
        orderId: order?.id,
        status,
        photos,
        notes,
        completedAt: new Date().toISOString(),
        employeeId: order?.employeeId
      };

      onStatusChange(workUpdate);
      onPhotoUpload(workUpdate);

      // Reset form
      setStatus('pending');
      setPhotos([]);
      setNotes('');
    } catch (error) {
      console.error('Error submitting work status:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const statusOptions = [
    { value: 'pending', label: 'Pending', icon: Clock, color: 'text-yellow-600' },
    { value: 'in-progress', label: 'In Progress', icon: AlertCircle, color: 'text-blue-600' },
    { value: 'completed', label: 'Completed', icon: CheckCircle, color: 'text-green-600' },
  ];

  return (
    <Card className="max-w-2xl">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Work Status Update</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Order Info */}
        <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Order ID: <span className="font-semibold text-gray-900 dark:text-white">{order?.id}</span></p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Customer: <span className="font-semibold text-gray-900 dark:text-white">{order?.customerName}</span></p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Service: <span className="font-semibold text-gray-900 dark:text-white">{order?.serviceName}</span></p>
        </div>

        {/* Status Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Work Status</label>
          <div className="grid grid-cols-3 gap-3">
            {statusOptions.map(option => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setStatus(option.value)}
                  className={`p-4 rounded-lg border-2 transition ${
                    status === option.value
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-blue-300'
                  }`}
                >
                  <Icon className={`h-6 w-6 mx-auto mb-2 ${option.color}`} />
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{option.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Work Photos</label>
          
          {/* Photo Upload Input */}
          <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-500 transition bg-white dark:bg-gray-700">
            <div className="flex flex-col items-center">
              <Camera className="h-8 w-8 text-gray-400 mb-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Click to upload photos</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">or drag and drop</span>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoCapture}
              className="hidden"
              capture="environment"
            />
          </label>

          {/* Photo Preview */}
          {photos.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Uploaded Photos ({photos.length})
              </p>
              <div className="grid grid-cols-3 gap-3">
                {photos.map(photo => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.data}
                      alt="Work photo"
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                    >
                      ×
                    </button>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                      {new Date(photo.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Work Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any notes about the work completed..."
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 justify-end border-t border-gray-200 dark:border-gray-700 pt-6">
          <Button variant="outline">Cancel</Button>
          <Button
            type="submit"
            disabled={submitting || photos.length === 0}
            className="flex items-center gap-2"
          >
            {submitting ? 'Submitting...' : 'Submit Work Update'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default EmployeeWorkStatus;
