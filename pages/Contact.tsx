import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
           <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
           <p className="text-gray-500 max-w-2xl mx-auto">Have questions about buying or selling? Our support team is here to help you 24/7.</p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            {/* Contact Info */}
            <div className="bg-primary text-white p-10 md:w-2/5 flex flex-col justify-between">
               <div>
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                  <div className="space-y-6">
                     <div className="flex items-start space-x-4">
                        <Mail className="mt-1 text-secondary" />
                        <div>
                           <p className="font-medium">Email</p>
                           <p className="text-gray-300">support@marketmotors.ng</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-4">
                        <Phone className="mt-1 text-secondary" />
                        <div>
                           <p className="font-medium">Phone</p>
                           <p className="text-gray-300">+234 800 123 4567</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-4">
                        <MapPin className="mt-1 text-secondary" />
                        <div>
                           <p className="font-medium">Office</p>
                           <p className="text-gray-300">123 Marina Road, Lagos Island, Lagos, Nigeria</p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="mt-12">
                  <p className="text-sm text-gray-400">Follow us on social media for updates.</p>
               </div>
            </div>

            {/* Form */}
            <div className="p-10 md:w-3/5">
               {submitted ? (
                   <div className="h-full flex flex-col items-center justify-center text-center">
                       <div className="bg-green-100 p-4 rounded-full text-green-600 mb-4">
                           <Send size={32} />
                       </div>
                       <h3 className="text-2xl font-bold text-gray-800">Message Sent!</h3>
                       <p className="text-gray-500 mt-2">We'll get back to you within 24 hours.</p>
                       <button onClick={() => setSubmitted(false)} className="mt-6 text-primary font-medium underline">Send another message</button>
                   </div>
               ) : (
                   <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input required type="text" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none" placeholder="John" />
                         </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input required type="text" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none" placeholder="Doe" />
                         </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input required type="email" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none" placeholder="john@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea required className="w-full border border-gray-300 rounded-lg p-3 h-32 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none" placeholder="How can we help you?"></textarea>
                      </div>
                      <button type="submit" className="w-full bg-primary hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition flex items-center justify-center">
                          Send Message
                      </button>
                   </form>
               )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;