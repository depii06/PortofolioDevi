import { useState } from 'react';
import MailIcon from '../../assets/icon/mail.svg';
import PhoneIcon from '../../assets/icon/phone.svg';
import MapPinIcon from '../../assets/icon/map-pin.svg';
import { Icon } from './Icon';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[#F5F5F0] dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="inline-block px-4 py-1 bg-[#C8E0CC] rounded-full text-sm mb-4">
          Contact Me
        </div>
        <h2 className="text-4xl md:text-5xl mb-12 dark:text-white transition-colors">
          Siap Berkolaborasi?
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed transition-colors">
              Jika Anda tertarik untuk bekerja sama atau ingin berdiskusi
              mengenai proyek kreatif, saya selalu siap menjawab dan membantu.
            </p>

            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#C8E0CC] dark:bg-[#7FAA84]/20 rounded-xl flex items-center justify-center text-[#7FAA84] transition-colors">
                    <Icon src={MailIcon} alt="Mail" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors">Email</p>
                    <p className="text-lg dark:text-white transition-colors">devihidayah70@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#C8E0CC] dark:bg-[#7FAA84]/20 rounded-xl flex items-center justify-center text-[#7FAA84] transition-colors">
                    <Icon src={PhoneIcon} alt="Phone" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors">Nomor HP</p>
                    <p className="text-lg dark:text-white transition-colors">+62 812 3456 7890</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#C8E0CC] dark:bg-[#7FAA84]/20 rounded-xl flex items-center justify-center text-[#7FAA84] transition-colors">
                    <Icon src={MapPinIcon} alt="Map Pin" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors">Lokasi</p>
                    <p className="text-lg dark:text-white transition-colors">Lamongan, Indonesia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 transition-colors">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Nama"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F0] dark:bg-gray-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7FAA84] transition-colors"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#F5F5F0] dark:bg-gray-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7FAA84] transition-colors"
                />
              </div>

              <div>
                <textarea
                  placeholder="Pesan"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#F5F5F0] dark:bg-gray-700 dark:text-white rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#7FAA84] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-[#7FAA84] text-white rounded-full hover:bg-[#6B9370] transition-colors"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
