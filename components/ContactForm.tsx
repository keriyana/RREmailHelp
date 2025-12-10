import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { SERVICE_ISSUE_TYPES } from '../constants';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    issueType: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Basic validation
    if (!formData.name || !formData.email || !formData.issueType || !formData.message) {
      alert('Please fill in all required fields.');
      setStatus('error');
      return;
    }

    // Simulate API call
    try {
      // In a real application, you would send this data to a backend API
      console.log('Form data submitted:', formData);
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay
      setStatus('success');
      setFormData({ name: '', email: '', issueType: '', message: '' }); // Clear form
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="John Doe"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="your.email@example.com"
        />
      </div>
      <div>
        <label htmlFor="issueType" className="block text-sm font-medium text-gray-700 mb-1">
          Issue Type <span className="text-red-500">*</span>
        </label>
        <select
          id="issueType"
          name="issueType"
          value={formData.issueType}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        >
          <option value="">Select an issue type</option>
          {SERVICE_ISSUE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="Describe your issue in detail..."
        ></textarea>
      </div>
      <div>
        <button
          type="submit"
          className="w-full inline-flex justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Submitting...' : 'Send Message'}
        </button>
      </div>
      {status === 'success' && (
        <p className="text-green-600 text-center font-semibold">
          Your message has been sent successfully! We will get back to you shortly.
        </p>
      )}
      {status === 'error' && (
        <p className="text-red-600 text-center font-semibold">
          There was an error sending your message. Please try again or call us.
        </p>
      )}
    </form>
  );
};
