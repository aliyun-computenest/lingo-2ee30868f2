import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="block">释放您的业务</span>
              <span className="block gradient-text">无限潜能</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              NexusFlow 是一款先进的 SaaS 平台，通过智能化解决方案帮助企业提升效率、优化流程并加速增长。
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button className="gradient-bg text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg pulse">
                立即开始免费试用
                <ArrowRight size={20} />
              </button>
              <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-white transition-colors">
                  <Play size={16} className="ml-1" />
                </div>
                <span>观看演示</span>
              </button>
            </motion.div>
            
            <motion.div 
              className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span>被全球超过 5,000+ 企业信赖</span>
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-primary-500"></div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          {/* Hero Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-dark-700 shadow-2xl">
              <div className="bg-gradient-to-br from-dark-800 to-dark-900 aspect-video flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-bg mb-4">
                    <Play size={24} className="text-white ml-1" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">产品演示预览</h3>
                  <p className="text-gray-400">体验 NexusFlow 的强大功能</p>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-dark-800 border border-dark-700 p-4 shadow-xl"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 w-full h-full rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">AI</span>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-dark-800 border border-dark-700 p-4 shadow-xl"
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <div className="grid grid-cols-2 gap-2 h-full">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-dark-700 rounded flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;