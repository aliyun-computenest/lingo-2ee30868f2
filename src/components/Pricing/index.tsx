import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    id: 1,
    name: "基础版",
    price: "¥99",
    period: "每月",
    description: "适合小型团队和个人用户",
    features: [
      "最多5个用户",
      "10GB存储空间",
      "基础功能",
      "邮件支持"
    ],
    isPopular: false
  },
  {
    id: 2,
    name: "专业版",
    price: "¥299",
    period: "每月",
    description: "适合中型企业团队",
    features: [
      "最多20个用户",
      "100GB存储空间",
      "全部功能",
      "优先支持",
      "数据分析报告",
      "API访问权限"
    ],
    isPopular: true
  },
  {
    id: 3,
    name: "企业版",
    price: "定制",
    period: "",
    description: "适合大型企业和组织",
    features: [
      "无限用户",
      "无限存储空间",
      "全部功能",
      "24/7专属支持",
      "定制化解决方案",
      "SLA保障",
      "专属客户经理"
    ],
    isPopular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">简单透明的价格</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            选择最适合您团队的方案，随时升级或降级
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              className={`rounded-2xl p-8 border ${
                plan.isPopular 
                  ? 'border-primary-500 bg-dark-800 relative' 
                  : 'border-dark-700 bg-dark-900'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                    最受欢迎
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 mb-6">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-gray-400">/{plan.period}</span>}
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  plan.isPopular
                    ? 'gradient-bg text-white hover:opacity-90'
                    : 'bg-dark-700 text-white hover:bg-dark-600'
                }`}
              >
                {plan.id === 3 ? '联系我们' : '开始免费试用'}
              </button>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-12 pt-8 border-t border-dark-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-400 mb-4">还有疑问？</p>
          <button className="text-primary-400 hover:text-primary-300 font-medium">
            查看常见问题解答 →
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;