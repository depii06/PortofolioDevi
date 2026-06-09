import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import designImage from '../../imports/design.jpeg';
import designImage2 from '../../imports/design_2.jpeg';
import photographyImage from '../../imports/photography.jpeg';
import photoImage from '../../imports/photo.jpeg';
import adobeIllustratorImage from '../../imports/adobe_ilustrator.jpeg';

type Category = 'all' | 'illustrator' | 'photography' | 'design';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const projects = [
    {
      id: 1,
      title: 'Ilustrasi Karakter Anime',
      category: 'illustrator',
      image: adobeIllustratorImage,
      description: 'Ilustrasi vektor karakter anime dengan Adobe Illustrator',
      isLocal: true
    },
    {
      id: 2,
      title: 'Group Photography',
      category: 'photography',
      image: photographyImage,
      description: 'Dokumentasi fotografi kelompok dengan gaya streetwear',
      isLocal: true
    },
    {
      id: 3,
      title: 'Desain Idul Fitri',
      category: 'design',
      image: designImage,
      description: 'Desain poster ucapan Idul Fitri dengan ilustrasi masjid',
      isLocal: true
    },
    {
      id: 4,
      title: 'Portrait Photography',
      category: 'photography',
      image: photoImage,
      description: 'Fotografi portrait dengan pencahayaan studio yang soft',
      isLocal: true
    },
    {
      id: 5,
      title: 'Desain Poster Lasagna',
      category: 'design',
      image: designImage2,
      description: 'Desain poster promosi makanan Lasagna',
      isLocal: true
    }
  ];

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 px-6 bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="inline-block px-4 py-1 bg-[#C8E0CC] rounded-full text-sm mb-4">
          Portfolio
        </div>
        <h2 className="text-4xl md:text-5xl mb-12 dark:text-white transition-colors">
          Project Pilihan Saya
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeCategory === 'all'
                ? 'bg-[#7FAA84] text-white'
                : 'bg-[#F5F5F0] dark:bg-gray-700 dark:text-gray-300 hover:bg-[#C8E0CC] dark:hover:bg-gray-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveCategory('illustrator')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeCategory === 'illustrator'
                ? 'bg-[#7FAA84] text-white'
                : 'bg-[#F5F5F0] dark:bg-gray-700 dark:text-gray-300 hover:bg-[#C8E0CC] dark:hover:bg-gray-600'
            }`}
          >
            Adobe Illustrator
          </button>
          <button
            onClick={() => setActiveCategory('photography')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeCategory === 'photography'
                ? 'bg-[#7FAA84] text-white'
                : 'bg-[#F5F5F0] dark:bg-gray-700 dark:text-gray-300 hover:bg-[#C8E0CC] dark:hover:bg-gray-600'
            }`}
          >
            Photography
          </button>
          <button
            onClick={() => setActiveCategory('design')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeCategory === 'design'
                ? 'bg-[#7FAA84] text-white'
                : 'bg-[#F5F5F0] dark:bg-gray-700 dark:text-gray-300 hover:bg-[#C8E0CC] dark:hover:bg-gray-600'
            }`}
          >
            Design
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-gray-200 aspect-[4/3] hover:shadow-lg transition-all"
            >
              {project.isLocal ? (
                <img
                  src={project.image as string}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <ImageWithFallback
                  src={project.image as string}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-200">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-[#7FAA84] text-white rounded-full hover:bg-[#6B9370] transition-colors">
            Lihat Semua Karya
          </button>
        </div>
      </div>
    </section>
  );
}
