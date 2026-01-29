
import React, { useState } from 'react';
import { Calendar, Users, Clock, Send, CheckCircle } from 'lucide-react';
import { BookingFormData } from '../types';

const Booking: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    requests: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="pt-40 pb-20 px-4 flex justify-center items-center min-h-screen bg-cream">
        <div className="max-w-md w-full bg-white p-12 rounded-3xl shadow-xl text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle size={48} />
            </div>
          </div>
          <h2 className="text-3xl font-bold serif text-cafe-brown">Reservation Received!</h2>
          <p className="text-gray-600 leading-relaxed">
            Thank you, <span className="font-bold text-amber-900">{formData.name}</span>! We've received your request for <span className="font-bold">{formData.guests} guests</span> on <span className="font-bold">{formData.date}</span> at <span className="font-bold">{formData.time}</span>. 
          </p>
          <p className="text-sm text-gray-500">A confirmation email has been sent to {formData.email}. We look forward to seeing you!</p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full py-4 bg-amber-900 text-white rounded-xl font-bold hover:bg-amber-800 transition-all"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-cafe-green text-sm font-bold uppercase tracking-widest">Reservations</h2>
              <h1 className="text-4xl md:text-6xl font-bold serif text-cafe-brown leading-tight">
                Secure Your Spot at The 4 Stories
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Planning a study session, a business meeting, or a weekend brunch? Book ahead to ensure your preferred table is ready and waiting.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                 <div className="p-4 bg-white rounded-2xl shadow-sm border border-amber-100 text-amber-900">
                    <Users size={28} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold serif">Group Bookings</h3>
                    <p className="text-gray-600">For parties of 8 or more, please call us directly for specialized arrangements.</p>
                 </div>
              </div>
              <div className="flex items-start gap-6">
                 <div className="p-4 bg-white rounded-2xl shadow-sm border border-amber-100 text-amber-900">
                    <Clock size={28} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold serif">Holding Time</h3>
                    <p className="text-gray-600">We will hold your table for 15 minutes past your scheduled reservation time.</p>
                 </div>
              </div>
              <div className="flex items-start gap-6">
                 <div className="p-4 bg-white rounded-2xl shadow-sm border border-amber-100 text-amber-900">
                    <Calendar size={28} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold serif">Private Events</h3>
                    <p className="text-gray-600">Want the whole cafe? We host private evening events. Contact us for details.</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl shadow-amber-900/5 border border-amber-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    required 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9861444419"
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Number of Guests</label>
                  <select 
                    name="guests" 
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all appearance-none"
                  >
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                    <option value="9+">More than 8 (Contact us)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    required 
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Time</label>
                  <input 
                    type="time" 
                    name="time" 
                    required 
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Special Requests</label>
                <textarea 
                  name="requests" 
                  rows={4}
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="Allergies, birthday surprise, window seat, etc."
                  className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-5 bg-amber-900 text-white rounded-xl font-bold text-lg hover:bg-amber-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-900/20"
              >
                Confirm Reservation <Send size={20} />
              </button>
              <p className="text-center text-xs text-gray-400">By booking, you agree to our reservation policy.</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
