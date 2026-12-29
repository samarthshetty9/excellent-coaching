'use client';
import { motion } from 'framer-motion';

const galleryImages = [
    { src: '/assets/webp/gal1.webp', alt: 'Gallery Image 1' },
    { src: '/assets/webp/gal2 (3).webp', alt: 'Gallery Image 2' },
    { src: '/assets/webp/gal3.webp', alt: 'Gallery Image 3' },
    { src: '/assets/webp/gal4.webp', alt: 'Gallery Image 4' },
    { src: '/assets/webp/gal5.webp', alt: 'Gallery Image 5' },
    { src: '/assets/webp/gal6.webp', alt: 'Gallery Image 6' },
    { src: '/assets/webp/gal7.webp', alt: 'Gallery Image 7' },
    { src: '/assets/webp/gal8.webp', alt: 'Gallery Image 8' },
    { src: '/assets/webp/gal9.webp', alt: 'Gallery Image 9' },
    { src: '/assets/webp/gal10.webp', alt: 'Gallery Image 10' },
    { src: '/assets/webp/gal11.webp', alt: 'Gallery Image 11' },
    { src: '/assets/webp/gal12.webp', alt: 'Gallery Image 12' },
    { src: '/assets/webp/gal13.webp', alt: 'Gallery Image 13' },
];

export default function GallerySection() {
    return (
        <section className="bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16 relative">
                    {/* Decorative Plane (using img53.png if appropriate, or just leaving simple for now) */}
                    <img
                        src="/assets/img53.png"
                        className="absolute hidden md:block w-24 top-0 right-1/3 opacity-80"
                        alt=""
                        style={{ transform: 'translate(100%, -50%) rotate(45deg)' }}
                    />
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 ${index === galleryImages.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
                                }`}
                        >
                            <div className={`w-full relative overflow-hidden ${index === galleryImages.length - 1 ? 'aspect-[16/9] sm:aspect-[21/9] lg:aspect-[3/1]' : 'aspect-[4/3]'
                                }`}>
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}


