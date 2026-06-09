import PaletteIcon from '../../assets/icon/palette.svg';
import CameraIcon from '../../assets/icon/camera.svg';
import LayersIcon from '../../assets/icon/layers.svg';
import { Icon } from './Icon';

export function Skills() {
  const skills = [
    {
      icon: PaletteIcon,
      title: 'Adobe Illustrator',
      description: 'Membuat ilustrasi vektor, logo, dan desain grafis yang detail dengan Adobe Illustrator.',
      progress: 85
    },
    {
      icon: CameraIcon,
      title: 'Photography',
      description: 'Mengambil foto berkualitas dengan komposisi yang baik dan storytelling yang kuat.',
      progress: 80
    },
    {
      icon: LayersIcon,
      title: 'Graphic Design',
      description: 'Merancang desain visual yang menarik untuk berbagai media dan platform digital.',
      progress: 90
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-[#F5F5F0] dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="inline-block px-4 py-1 bg-[#C8E0CC] rounded-full text-sm mb-4">
          Keahlian Saya
        </div>
        <h2 className="text-4xl md:text-5xl mb-12 dark:text-white transition-colors">
          Keahlian Utama yang Saya Miliki
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 bg-[#C8E0CC] dark:bg-[#7FAA84]/20 rounded-xl flex items-center justify-center text-[#7FAA84] mb-6 transition-colors">
                <Icon src={skill.icon} alt={skill.title} size={32} />
              </div>
              <h3 className="text-2xl mb-4 dark:text-white transition-colors">{skill.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 transition-colors">{skill.description}</p>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 transition-colors">
                <div
                  className="bg-[#7FAA84] h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
