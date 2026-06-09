import MailIcon from '../../assets/icon/mail.svg';
import MapPinIcon from '../../assets/icon/map-pin.svg';
import GraduationCapIcon from '../../assets/icon/graduation-cap.svg';
import UserIcon from '../../assets/icon/user.svg';
import { Icon } from './Icon';

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="inline-block px-4 py-1 bg-[#C8E0CC] rounded-full text-sm mb-4">
          Tentang Saya
        </div>
        <h2 className="text-4xl md:text-5xl mb-12 dark:text-white transition-colors">
          Mahasiswa Multimedia
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-[#F5F5F0] dark:bg-gray-700 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Icon src={UserIcon} alt="User" size={24} />
                <span className="text-gray-600 dark:text-gray-300 transition-colors">Nama</span>
              </div>
              <p className="text-xl dark:text-white transition-colors">Devi Hidayah</p>
            </div>

            <div className="bg-[#F5F5F0] dark:bg-gray-700 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Icon src={MailIcon} alt="Mail" size={24} />
                <span className="text-gray-600 dark:text-gray-300 transition-colors">Email</span>
              </div>
              <p className="text-xl dark:text-white transition-colors">devihidayah70@gmail.com</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#F5F5F0] dark:bg-gray-700 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Icon src={GraduationCapIcon} alt="Graduation Cap" size={24} />
                <span className="text-gray-600 dark:text-gray-300 transition-colors">Pendidikan</span>
              </div>
              <p className="text-xl dark:text-white transition-colors">D3 Teknologi Multimedia Broadcasting</p>
            </div>

            <div className="bg-[#F5F5F0] dark:bg-gray-700 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Icon src={MapPinIcon} alt="Map Pin" size={24} />
                <span className="text-gray-600 dark:text-gray-300 transition-colors">Lokasi</span>
              </div>
              <p className="text-xl dark:text-white transition-colors">Lamongan, Indonesia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
