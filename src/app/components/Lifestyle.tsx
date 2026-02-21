import React from 'react';
import { motion } from 'motion/react';

const lifestyleImages = [
  {
    src: 'https://images.unsplash.com/photo-1591292742562-0965682e07dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBsb3VuZ2luZyUyMG1vZGVybiUyMGludGVyaW9yJTIwZGVzaWdufGVufDF8fHx8MTc3MTU5NDc0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cat lounging in modern interior',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1764045929730-8f2a490616c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBzaXR0aW5nJTIwd2luZG93JTIwc3VubGlnaHQlMjBjb3p5fGVufDF8fHx8MTc3MTU5NDc0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cat sitting by window in sunlight',
    span: '',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1763616828252-5fccb3b04cba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbGl2aW5nJTIwcm9vbSUyMGNhdCUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NzE1OTQ3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Minimalist living room with cat furniture',
    span: '',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1766228609519-00a16d4064a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY2F0JTIwcG9ydHJhaXQlMjBzdHVkaW98ZW58MXx8fHwxNzcxNTk0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Elegant cat portrait',
    span: '',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1671364381600-6ec2ac3b4308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBzbGVlcGluZyUyMHBsdXNoJTIwY3VzaGlvbiUyMHNvZnR8ZW58MXx8fHwxNzcxNTk0NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cat sleeping on plush cushion',
    span: 'md:col-span-2',
    aspect: 'aspect-[2/1]',
  },
  {
    src: 'https://images.unsplash.com/photo-1643474694151-69a2df25d7f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBob21lJTIwaW50ZXJpb3IlMjBjYXQlMjB0cmVlfGVufDF8fHx8MTc3MTU5NDc0OHww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Scandinavian home interior with cat',
    span: '',
    aspect: 'aspect-square',
  },
];

export function Lifestyle() {
  return (
    <section id="lifestyle" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-50/30 via-purple-50/20 to-white" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2
            className="text-4xl md:text-5xl text-purple-950 mb-4 tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
          >
            The <span className="italic text-fuchsia-600">Lifestyle</span>
          </h2>
          <p
            className="text-purple-600/70 text-lg"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Where elegance meets everyday life. See how Purrch fits into beautifully curated homes.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {lifestyleImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-2xl ${image.span} ${image.aspect}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
