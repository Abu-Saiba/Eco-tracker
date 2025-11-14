// components/AIRecommendations.jsx - FIXED VERSION
import { motion } from 'framer-motion';
import { Brain, Car, Zap, Utensils, Target, Clock } from 'lucide-react'; // Added missing icons

export default function AIRecommendations() {
  const recommendations = [
    {
      icon: <Car />,
      title: "Switch to Public Transport",
      impact: "Reduce by 1.2 tons/year",
      difficulty: "Medium",
      savings: "$1,200/year"
    },
    {
      icon: <Zap />,
      title: "Install Solar Panels", 
      impact: "Reduce by 2.1 tons/year",
      difficulty: "High",
      savings: "$800/year"
    },
    {
      icon: <Utensils />,
      title: "Plant-Based Diet",
      impact: "Reduce by 0.8 tons/year",
      difficulty: "Low",
      savings: "$600/year"
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Brain className="text-emerald-600" />
            <h2 className="text-3xl font-bold text-gray-900">AI-Powered Recommendations</h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Personalized suggestions based on your usage patterns to maximize your environmental impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {recommendations.map((rec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-green-100"
            >
              <div className="text-emerald-600 mb-4">{rec.icon}</div>
              <h3 className="font-bold text-lg mb-3">{rec.title}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Impact:</span>
                  <span className="font-semibold text-emerald-600">{rec.impact}</span>
                </div>
                <div className="flex justify-between">
                  <span>Difficulty:</span>
                  <span className="font-semibold">{rec.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span>Savings:</span>
                  <span className="font-semibold text-green-600">{rec.savings}</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                Implement This
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}