import React from 'react';
import { Mail, Phone, MapPin, Twitter, Facebook, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-dark-700 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold text-white">NexusFlow</span>
            </div>
            <p className="text-gray-400 mb-6">
              下一代SaaS平台，助力企业数字化转型，提升工作效率和业务增长。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">产品</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">功能</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">定价</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">集成</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">更新日志</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">资源</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">文档</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">博客</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">教程</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">支持中心</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail size={18} className="text-gray-400 mr-2 mt-1" />
                <span className="text-gray-400">contact@nexusflow.com</span>
              </li>
              <li className="flex items-start">
                <Phone size={18} className="text-gray-400 mr-2 mt-1" />
                <span className="text-gray-400">+86 400 123 4567</span>
              </li>
              <li className="flex items-start">
                <MapPin size={18} className="text-gray-400 mr-2 mt-1" />
                <span className="text-gray-400">北京市朝阳区未来科技大厦</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-dark-700 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} NexusFlow. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;