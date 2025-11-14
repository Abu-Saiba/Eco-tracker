import { motion } from 'framer-motion';
import { Leaf, TrendingDown, Users, Award } from 'lucide-react';

export default function HeroSection({ communityStats, totalFootprint, currentUser }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          {/* Welcome message for registered users */}
          {currentUser && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 inline-block bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 border border-green-200"
            >
              <span className="text-emerald-700 font-semibold">
                Welcome, {currentUser.name}! 🌟
              </span>
            </motion.div>
          )}
          
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Track Your
            <span className="text-emerald-600 block">Carbon Footprint</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI-powered insights to reduce your environmental impact. 
            Join thousands in the fight against climate change.
          </p>
          
          {/* Live Stats Counter */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            <StatCard icon={<Leaf />} number={communityStats.treesSaved || "1,247"} label="Trees Saved" />
            <StatCard icon={<TrendingDown />} number={(communityStats.totalReduction || 284.2).toFixed(1)} label="Tons CO₂ Reduced" />
            <StatCard icon={<Users />} number={communityStats.totalUsers || "8,429"} label="Active Users" />
            <StatCard icon={<Award />} number={currentUser ? "You!" : "Join Now!"} label="Next Eco Warrior" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const StatCard = ({ icon, number, label }) => (
  <motion.div 
    whileHover={{ scale: 1.05 }}
    className="bg-white rounded-2xl p-6 shadow-lg border border-green-100"
  >
    <div className="text-emerald-600 mb-2 flex justify-center">{icon}</div>
    <div className="text-2xl font-bold text-gray-900">{number}</div>
    <div className="text-sm text-gray-500">{label}</div>
  </motion.div>
);