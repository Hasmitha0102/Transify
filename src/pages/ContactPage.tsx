import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Support');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      addToast('Please complete all form fields.', 'error');
      return;
    }
    setIsSubmitted(true);
    addToast('Contact message sent! We will reply within 24 hours.', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="text-center max-w-xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">Contact Our Team</h1>
        <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">Have a question regarding custom API tiers, enterprise contracts, or technical support? Drop us a line.</p>
      </div>

      <div className="p-8 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-6 shadow-sm">
        {isSubmitted ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#8F573F] dark:text-[#C58D70] mx-auto" />
            <h3 className="text-lg font-bold text-[#2B2521] dark:text-[#F8F2EB]">Thank You for Reaching Out!</h3>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">Our support engineers have received your inquiry and will respond to {email} shortly.</p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-4 px-6 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-xs font-semibold text-white transition-colors cursor-pointer shadow-sm"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#756B63]/60 focus:outline-none focus:border-[#8F573F]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full px-4 py-2.5 bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#756B63]/60 focus:outline-none focus:border-[#8F573F]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Topic</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] focus:outline-none"
              >
                <option value="General Support">General Support</option>
                <option value="Enterprise Sales">Enterprise Sales Inquiry</option>
                <option value="API Integration">API Key & Technical Integration</option>
                <option value="Feedback">Feedback / Feature Request</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] block mb-1">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Describe your inquiry in detail..."
                className="w-full p-4 bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#756B63]/60 focus:outline-none focus:border-[#8F573F] resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white font-bold text-xs shadow-sm flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
