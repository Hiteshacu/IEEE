import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Calendar } from 'lucide-react';
import Card from '../components/UI/Card';

const AchievementsPage: React.FC = () => {
  const achievements = [
    {
      id: '1',
      title: 'Best Student Chapter Award 2023',
      description: 'Recognized by IEEE Region 10 for outstanding contributions to the engineering community and exceptional student engagement.',
      date: '2023-12-01',
      category: 'award',
      image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400'
    },
    {
      id: '2',
      title: 'Innovation Challenge Winner',
      description: 'First place in the national IEEE innovation competition for developing sustainable IoT solutions.',
      date: '2023-11-15',
      category: 'recognition',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400'
    },
    {
      id: '3',
      title: '500+ Active Members Milestone',
      description: 'Reached a significant milestone of over 500 active student members across all societies.',
      date: '2023-10-01',
      category: 'milestone',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'award': return <Trophy className="w-6 h-6" />;
      case 'recognition': return <Award className="w-6 h-6" />;
      case 'milestone': return <Star className="w-6 h-6" />;
      default: return <Trophy className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'award': return 'text-yellow-600 bg-yellow-100';
      case 'recognition': return 'text-blue-600 bg-blue-100';
      case 'milestone': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Achievements
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Celebrating our community's success, recognition, and milestones.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-ieee-blue"></div>
          
          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex items-start"
              >
                {/* Timeline dot */}
                <div className={`absolute left-6 w-4 h-4 rounded-full border-4 border-white ${getCategoryColor(achievement.category).split(' ')[1]} z-10`}>
                </div>
                
                {/* Content */}
                <div className="ml-16 flex-1">
                  <Card hover>
                    <div className="flex flex-col lg:flex-row gap-6">
                      <img
                        src={achievement.image}
                        alt={achievement.title}
                        className="w-full lg:w-48 h-32 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`p-2 rounded-full ${getCategoryColor(achievement.category)}`}>
                            {getCategoryIcon(achievement.category)}
                          </div>
                          <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                            {achievement.category}
                          </span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {achievement.title}
                        </h3>
                        
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(achievement.date).toLocaleDateString()}
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;
