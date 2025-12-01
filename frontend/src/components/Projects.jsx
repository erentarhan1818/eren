import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, Code, Database, Globe, Server, Wifi } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      icon: Globe,
      title: "Web Uygulama Güvenliği",
      description: "SQL injection, XSS ve diğer web tabanlı saldırılara karşı kapsamlı koruma.",
      stats: ["200+ Proje", "99.9% Başarı", "24/7 İzleme"]
    },
    {
      icon: Server,
      title: "Sunucu Güvenliği",
      description: "Sunucu altyapınızı DDoS, brute force ve izinsiz erişimlere karşı koruma.",
      stats: ["150+ Sunucu", "Zero Downtime", "Otomatik Savunma"]
    },
    {
      icon: Database,
      title: "Veri Koruma",
      description: "Hassas verilerinizi şifreleme ve erişim kontrolü ile tam koruma altında tutma.",
      stats: ["500+ TB Veri", "Şifreli Saklama", "GDPR Uyumlu"]
    },
    {
      icon: Wifi,
      title: "Ağ Güvenliği",
      description: "Kurumsal ağınızı izinsiz girişlere ve veri sızıntılarına karşı güçlendirme.",
      stats: ["100+ Ağ", "IDS/IPS", "Firewall Yönetimi"]
    },
    {
      icon: Code,
      title: "Uygulama Güvenlik Testi",
      description: "Uygulamalarınızı penetrasyon testleri ile güvenlik açıklarına karşı kontrol.",
      stats: ["300+ Test", "Detaylı Rapor", "Çözüm Önerileri"]
    },
    {
      icon: CheckCircle,
      title: "Güvenlik Danışmanlığı",
      description: "Siber güvenlik stratejinizi optimize etmek için uzman danışmanlık hizmeti.",
      stats: ["50+ Şirket", "Stratejik Plan", "Risk Analizi"]
    }
  ];

  return (
    <section ref={ref} className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2637657/pexels-photo-2637657.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black"></div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 border border-red-500/30 rounded-lg"
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />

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
            Hizmetlerimiz
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Başarılı
            <span className="block mt-2 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Projelerimiz
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Yüzlerce işletmeye güvenlik çözümleri sunarak dijital varlıklarını 
            en son tehditlerden korumaya devam ediyoruz.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                className="group relative bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-red-900/20 hover:border-red-500/50 transition-all duration-300 overflow-hidden"
              >
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/0 to-red-600/0 group-hover:from-red-900/20 group-hover:to-red-600/10 transition-all duration-300"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600/30 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-8 h-8 text-red-500" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-6">{project.description}</p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-2">
                    {project.stats.map((stat, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-red-900/20 border border-red-500/20 rounded-full text-red-400 text-sm"
                      >
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/5 rounded-bl-full group-hover:bg-red-500/10 transition-colors duration-300"></div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <button className="px-8 py-4 bg-red-600 text-white rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors duration-300 hover:shadow-lg hover:shadow-red-500/50">
            Tüm Hizmetlerimiz
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;