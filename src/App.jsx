import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import HeroSection from './components/HeroSection';
import CarbonTracker from './components/CarbonTracker';
import AIRecommendations from './components/AIRecommendations';

function App() {
  const [footprint, setFootprint] = useState({
    transportation: 2.4,
    housing: 1.8,
    food: 1.2,
    energy: 0.8
  });
  const [communityData, setCommunityData] = useState([]);
  const [communityStats, setCommunityStats] = useState({});
  const [showRegistration, setShowRegistration] = useState(false);
  const [userInfo, setUserInfo] = useState({ name: '', age: '' });
  const [hasRegistered, setHasRegistered] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Load community data from Firebase
  useEffect(() => {
    const q = query(
      collection(db, 'footprints'), 
      orderBy('total', 'asc'), // Show lowest footprints first
      limit(10) // Limit to top 10
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCommunityData(data);
      calculateCommunityStats(data);
    });
    
    return unsubscribe;
  }, []);

  // Check if user already registered
  useEffect(() => {
    const registered = localStorage.getItem('userRegistered');
    const userData = localStorage.getItem('userData');
    if (registered && userData) {
      setHasRegistered(true);
      setCurrentUser(JSON.parse(userData));
    }
  }, []);

  // Calculate community statistics
  const calculateCommunityStats = (data) => {
    const totalUsers = new Set(data.map(f => f.userId)).size;
    const totalReduction = data.reduce((sum, item) => sum + (10 - item.total), 0);
    const treesSaved = Math.floor(totalReduction * 0.5);
    
    setCommunityStats({
      totalUsers,
      totalReduction,
      treesSaved
    });
  };

  const handleSaveFootprint = async () => {
    if (!hasRegistered) {
      setShowRegistration(true);
      return;
    }
    await saveFootprint();
  };

  // Save footprint to Firebase
  const saveFootprint = async () => {
    try {
      await addDoc(collection(db, 'footprints'), {
        ...footprint,
        total: Object.values(footprint).reduce((a, b) => a + b, 0),
        timestamp: new Date(),
        userId: currentUser?.userId || 'user-' + Math.random().toString(36).substr(2, 9),
        userName: currentUser?.name || 'Anonymous',
        userAge: currentUser?.age || 'Not specified'
      });
      alert('Your footprint has been saved to the leaderboard! 🌍');
    } catch (error) {
      console.error('Error saving footprint:', error);
      alert('Error saving footprint. Please try again.');
    }
  };

  const handleRegistration = async (e) => {
    e.preventDefault();
    if (userInfo.name.trim()) {
      const userData = {
        userId: 'user-' + Math.random().toString(36).substr(2, 9),
        name: userInfo.name,
        age: userInfo.age,
        registeredAt: new Date().toISOString()
      };
      
      // Save user data to localStorage
      localStorage.setItem('userRegistered', 'true');
      localStorage.setItem('userData', JSON.stringify(userData));
      
      setCurrentUser(userData);
      setHasRegistered(true);
      setShowRegistration(false);
      
      // Save footprint after registration
      await saveFootprint();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Registration Modal */}
      {showRegistration && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Join the Eco Community! 🌍</h2>
            <p className="text-gray-600 mb-6">Enter your details to appear on the leaderboard</p>
            
            <form onSubmit={handleRegistration} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={userInfo.name}
                  onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Age
                </label>
                <input
                  type="number"
                  value={userInfo.age}
                  onChange={(e) => setUserInfo({...userInfo, age: e.target.value})}
                  placeholder="Enter your age"
                  min="1"
                  max="120"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                >
                  Join Leaderboard 🏆
                </button>
                <button
                  type="button"
                  onClick={() => setShowRegistration(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <HeroSection 
        communityStats={communityStats}
        totalFootprint={Object.values(footprint).reduce((a, b) => a + b, 0)}
        currentUser={currentUser}
      />
      
      <CarbonTracker 
        footprint={footprint}
        setFootprint={setFootprint}
        onSave={handleSaveFootprint}
      />
      
      <AIRecommendations onImplement={handleSaveFootprint} />
      
      <CommunityLeaderboard data={communityData} />
    </div>
  );
}

function CommunityLeaderboard({ data }) {
  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Community Leaderboard 🌟</h2>
        
        {data.length === 0 ? (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">🌍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No entries yet</h3>
            <p className="text-gray-600">Be the first to save your carbon footprint and appear on the leaderboard!</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
            <div className="grid grid-cols-12 gap-4 px-4 py-3 text-sm font-medium text-gray-500 border-b">
              <div className="col-span-1">Rank</div>
              <div className="col-span-5">User</div>
              <div className="col-span-3">Age</div>
              <div className="col-span-3 text-right">Carbon Footprint</div>
            </div>
            
            {data.map((item, index) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 items-center px-4 py-4 border-b hover:bg-gray-50 transition-colors">
                <div className="col-span-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-yellow-100 text-yellow-600' : 
                    index === 1 ? 'bg-gray-100 text-gray-600' : 
                    index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-gray-50'
                  } font-semibold`}>
                    #{index + 1}
                  </div>
                </div>
                
                <div className="col-span-5">
                  <div className="font-medium text-gray-900">{item.userName}</div>
                  <div className="text-sm text-gray-500">
                    {item.timestamp?.toDate ? 
                      new Date(item.timestamp.toDate()).toLocaleDateString() : 
                      new Date(item.timestamp).toLocaleDateString()
                    }
                  </div>
                </div>
                
                <div className="col-span-3">
                  <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                    {item.userAge} {item.userAge === 'Not specified' ? '' : 'years'}
                  </span>
                </div>
                
                <div className="col-span-3 text-right">
                  <div className="text-lg font-bold text-emerald-600">
                    {item.total?.toFixed(1)} tons
                  </div>
                  <div className="text-xs text-gray-500">CO₂ per year</div>
                </div>
              </div>
            ))}
            
            <div className="px-4 py-4 text-center text-gray-500">
              Showing {data.length} eco-warriors
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;