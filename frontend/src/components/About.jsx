import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Zap, Target, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Shield,
      title: "Gelişmiş Koruma",
      description: "En son teknolojilerle sistemlerinizi 7/24 koruyoruz."
    },
    {
      icon: Zap,
      title: "Hızlı Müdahale",
      description: "Tehditlere anında yanıt vererek zararı minimize ediyoruz."
    },
    {
      icon: Target,
      title: "Hassas Tespit",
      description: "AI destekli sistemlerimizle tehditleri önceden tespit ediyoruz."
    },
    {
      icon: Users,
      title: "Uzman Ekip",
      description: "Deneyimli siber güvenlik uzmanlarımız her zaman yanınızda."
    }
  ];

  return (
    <section ref={ref} className="relative py-24 bg-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url(https://images3.alphacoders.com/137/thumb-1920-1379858.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-2 bg-red-900/20 border border-red-500/30 rounded-full text-red-400 text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
          >
            Hakkımızda
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Siber Güvenlikte
            <span className="block mt-2 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Lider Çözümler
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Spider-Man'in ağı gibi, dijital dünyanızı saran güvenlik çözümlerimizle 
            işletmenizi her türlü siber tehdide karşı koruyoruz.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                className="group relative p-6 bg-gradient-to-br from-gray-900 to-black border border-red-900/20 rounded-xl hover:border-red-500/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/0 to-red-900/0 group-hover:from-red-900/10 group-hover:to-red-600/5 rounded-xl transition-all duration-300"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600/30 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="relative p-8 md:p-12 bg-gradient-to-br from-red-900/20 to-black border border-red-500/30 rounded-2xl overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-white mb-4">Misyonumuz</h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              Dijital dünyada işletmelerin güvenli bir şekilde büyümesini sağlamak için 
              en son teknolojileri ve en iyi uygulamaları kullanarak kapsamlı siber güvenlik 
              çözümleri sunuyoruz. Her büyüklükteki işletme için özelleştirilmiş koruma 
              stratejileri geliştiriyor ve 7/24 kesintisiz destek sağlıyoruz.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;