import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqData = [
  {
    id: 1,
    question: "如何开始使用NexusFlow？",
    answer: "注册账户后，您可以立即开始免费试用14天。我们的入门指南会帮助您快速上手。试用期结束后，您可以选择合适的付费方案继续使用。"
  },
  {
    id: 2,
    question: "支持哪些支付方式？",
    answer: "我们支持信用卡、借记卡、支付宝、微信支付等多种支付方式。企业用户还可以选择银行转账或开具发票。"
  },
  {
    id: 3,
    question: "数据安全性如何保障？",
    answer: "我们采用银行级别的AES-256加密技术和多重安全措施，包括定期安全审计、防火墙保护和数据备份，确保您的数据安全无忧。所有数据传输均通过SSL加密。"
  },
  {
    id: 4,
    question: "是否提供定制化服务？",
    answer: "企业版用户可以享受完全定制化的解决方案，包括功能定制、品牌定制和技术支持。我们的专业团队会根据您的具体需求提供个性化服务。"
  },
  {
    id: 5,
    question: "如何获得技术支持？",
    answer: "基础版用户可通过工单系统获得邮件支持，专业版用户享有优先支持，企业版用户可享受24/7专属技术支持。我们也提供在线文档和视频教程。"
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">常见问题</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            您可能关心的问题，我们已经为您准备了答案
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqData.map((item, index) => (
            <motion.div
              key={item.id}
              className="mb-4 border border-dark-700 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left bg-dark-900 hover:bg-dark-800 transition-colors"
                onClick={() => toggleFAQ(item.id)}
              >
                <h3 className="text-lg font-medium">{item.question}</h3>
                <ChevronDown 
                  size={20} 
                  className={`transform transition-transform ${
                    openId === item.id ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              {openId === item.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-dark-800"
                >
                  <div className="p-6 pt-0">
                    <p className="text-gray-400">{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;