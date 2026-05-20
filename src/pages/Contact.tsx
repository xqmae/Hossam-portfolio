import { useState } from 'react';

interface ContactProps {
  onNavigate: (page: any) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage('');
    setIsError(false);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatusMessage('Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setIsError(true);
        setStatusMessage(data.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      setIsError(true);
      setStatusMessage('An error occurred. Please try again later.');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-transition pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="min-h-[calc(100vh-120px)] flex items-center">
          <div className="w-full max-w-2xl">
            <h1 className="text-5xl font-bold font-mono mb-4">Get in Touch</h1>
            <p className="text-gray-400 font-mono text-lg mb-12">
              Have a project in mind? Let's create something amazing together!
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 bg-dark-secondary border border-dark-tertiary rounded text-white font-mono focus:border-neon focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-dark-secondary border border-dark-tertiary rounded text-white font-mono focus:border-neon focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-dark-secondary border border-dark-tertiary rounded text-white font-mono focus:border-neon focus:outline-none transition-colors duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full font-mono disabled:opacity-50"
              >
                {isLoading ? 'Sending...' : 'Send Message'}
              </button>

              {statusMessage && (
                <div
                  className={`p-4 rounded font-mono text-sm ${
                    isError
                      ? 'bg-red-500/20 text-red-300 border border-red-500/50'
                      : 'bg-neon/20 text-neon border border-neon/50'
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              {[
                { label: 'Email', value: 'Hossamelessawi77@gmail.com', link: 'mailto:Hossamelessawi77@gmail.com' },
                { label: 'Phone', value: '+20 10121492361', link: 'tel:+201012149236' },
                { label: 'Location', value: 'Egypt , New Cairo ' },
                { label: 'LinkedIn', value: 'linkedin.com/in/hossamelessawi', link: 'https://www.linkedin.com/in/hossamelessawi' },
              ].map(({ label, value, link }, idx) => (
                <div key={idx} className="break-words">
                  <p className="text-gray-400 text-sm font-mono mb-2">{label}</p>
                  {link && (label === 'Email' || label === 'Phone' || label === 'LinkedIn') ? (
                    <a href={link} target={label === 'LinkedIn' ? '_blank' : undefined} rel={label === 'LinkedIn' ? 'noopener noreferrer' : undefined} className="text-white font-mono font-semibold hover:underline break-all">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white font-mono font-semibold break-words">{value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
