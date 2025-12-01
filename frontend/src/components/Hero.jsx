import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.hdqwalls.com/wallpapers/cyberpunk-spider-man-4k-qo.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 border-2 border-red-500 rounded-lg"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 90, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-40 right-20 w-16 h-16 border-2 border-red-600 rounded-full"
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-red-900/20 border border-red-500/30 rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Shield className="w-4 h-4 text-red-500" />
            <span className="text-red-400 text-sm font-medium">Profesyonel Siber Güvenlik</span>
          </motion.div>

          <motion.h1 
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Dijital Dünyada
            <span className="block mt-2 bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent">
              Koruyucunuz
            </span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Sistemlerinizi en gelişmiş tehditlerden koruyoruz. Spider-Man'in çevikliğiyle, 
            siber saldırılara karşı 7/24 koruma sağlıyoruz.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <button className="group relative px-8 py-4 bg-red-600 text-white rounded-lg font-semibold overflow-hidden transition-all duration-300 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/50">
              <span className="relative z-10 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Hemen Başlayın
              </span>
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold transition-all duration-300 hover:bg-white hover:text-black">
              <span className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Hizmetlerimiz
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-3 gap-8 max-w-4xl mx-auto mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">500+</div>
            <div className="text-gray-400 text-sm md:text-base">Korunan Sistem</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">99.9%</div>
            <div className="text-gray-400 text-sm md:text-base">Uptime Garantisi</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">24/7</div>
            <div className="text-gray-400 text-sm md:text-base">Destek</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-red-500 rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-3 bg-red-500 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;