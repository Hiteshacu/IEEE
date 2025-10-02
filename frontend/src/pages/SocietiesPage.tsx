import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const SocietiesPage: React.FC = () => {
  const societies = [
    {
      name: 'Computer Society',
      slug: 'computer-society',
      description: 'Advancing computing and information technology through innovation, education, and collaboration.',
      mission: 'To advance the theory, practice, and application of computer and information processing science and technology.',
      icon: '💻',
      memberCount: 150,
      eventCount: 25,
      publicationCount: 12,
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600',
      chairperson: 'John Doe',
      recentEvents: ['AI Workshop', 'Coding Competition', 'Tech Talk Series']
    },
    {
      name: 'Communication Society',
      slug: 'communication-society',
      description: 'Promoting communication and networking technologies for a connected world.',
      mission: 'To advance the development of communications and networking technology and applications.',
      icon: '📡',
      memberCount: 120,
      eventCount: 18,
      publicationCount: 8,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
      chairperson: 'Jane Smith',
      recentEvents: ['5G Seminar', 'Network Security Workshop', 'IoT Conference']
    },
    {
      name: 'Women in Engineering (WIE)',
      slug: 'wie',
      description: 'Empowering women in engineering and technology through mentorship and networking.',
      mission: 'To inspire, engage, encourage, and empower IEEE women members globally.',
      icon: '👩‍💼',
      memberCount: 80,
      eventCount: 15,
      publicationCount: 5,
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600',
      chairperson: 'Alice Brown',
      recentEvents: ['Leadership Summit', 'Mentorship Program', 'Career Fair']
    },
    {
      name: 'SIGHT',
      slug: 'sight',
      description: 'Sustainable development through technology and humanitarian engineering.',
      mission: 'To leverage technology for sustainable development and humanitarian efforts.',
      icon: '🌍',
      memberCount: 60,
      eventCount: 12,
      publicationCount: 6,
      image: 'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=600',
      chairperson: 'Bob Johnson',
      recentEvents: ['Clean Energy Project', 'Rural Tech Initiative', 'Sustainability Workshop']
    }
  ];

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
            Our Societies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore our diverse technical societies and find your community of like-minded engineers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {societies.map((society, index) => (
            <motion.div
              key={society.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="relative">
                  <img
                    src={society.image}
                    alt={society.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="absolute top-4 left-4 text-4xl bg-white rounded-full p-2 shadow-lg">
                    {society.icon}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {society.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {society.description}
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                      "{society.mission}"
                    </p>
                  </div>
                  
                  {/* Statistics */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="flex items-center justify-center text-ieee-blue mb-1">
                        <Users className="w-5 h-5" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {society.memberCount}
                      </div>
                      <div className="text-xs text-gray-500">Members</div>
                    </div>
                    <div>
                      <div className="flex items-center justify-center text-ieee-blue mb-1">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {society.eventCount}
                      </div>
                      <div className="text-xs text-gray-500">Events</div>
                    </div>
                    <div>
                      <div className="flex items-center justify-center text-ieee-blue mb-1">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {society.publicationCount}
                      </div>
                      <div className="text-xs text-gray-500">Publications</div>
                    </div>
                  </div>
                  
                  {/* Leadership */}
                  <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Chairperson:</span> {society.chairperson}
                    </p>
                  </div>
                  
                  {/* Recent Events */}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Recent Activities</h4>
                    <div className="space-y-1">
                      {society.recentEvents.map((event, eventIndex) => (
                        <div key={eventIndex} className="text-sm text-gray-600 dark:text-gray-400">
                          • {event}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Link to={`/societies/${society.slug}`}>
                    <Button variant="outline" className="w-full">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocietiesPage;
