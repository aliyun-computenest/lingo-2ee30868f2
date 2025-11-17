import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Users, BarChart3, Shield, Cloud, Layout } from 'lucide-react';

const features = [
  {
    id: 1,
    title: "智能自动化",
    description: "利用AI驱动的自动化流程，减少手动工作量，提高工作效率。",
    icon: Zap
  },
  {
    id: 2,
    title: "实时协作",
    description: "团队成员可以实时协同工作，无缝沟通，提升项目交付速度。",
    icon: Users
  },
  {
    id: 3,
    title: "数据分析",
    description: "强大的数据分析工具，帮助您洞察业务趋势，做出明智决策。",
    icon: BarChart3
  },
  {
    id: 4,
    title: "安全保障",
    description: "企业级安全防护，保护您的数据隐私和业务安全。",
    icon: Shield
  },
  {
    id: 5,
    title: "云端集成",
    description: "无缝集成主流云服务平台，实现数据互通和统一管理。",
    icon: Cloud
  },
  {
    id: 6,
    title: "定制化仪表板",
    description: "根据您的业务需求自定义仪表板，集中展示关键指标。",
    icon: Layout
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-dark-800">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">强大功能</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            我们提供全方位的解决方案，帮助您的企业实现数字化转型
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="bg-dark-900 rounded-2xl p-6 border border-dark-700 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                <feature.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;