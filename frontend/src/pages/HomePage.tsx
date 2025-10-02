import React from 'react';
import Hero from '../components/Hero/Hero';
import { motion } from 'framer-motion';
import { Calendar, Users, BookOpen, Trophy, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const HomePage: React.FC = () => {
  // Mock data - will be replaced with API calls
  const upcomingEvents = [
    {
      id: '1',
      title: 'AI & Machine Learning Workshop',
      date: '2024-01-15',
      venue: 'Engineering Hall',
      society: 'Computer Society',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400'
    },
    {
      id: '2',
      title: 'Women in Engineering Seminar',
      date: '2024-01-20',
      venue: 'Main Auditorium',
      society: 'WIE',
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400'
    },
    {
      id: '3',
      title: 'Communication Systems Conference',
      date: '2024-01-25',
      venue: 'Conference Center',
      society: 'Communication Society',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'
    }
  ];

  const recentAchievements = [
    {
      title: 'Best Student Chapter Award',
      description: 'Recognized for outstanding contributions to the engineering community',
      date: '2023-12-01',
      image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=300'
    },
    {
      title: 'Innovation Challenge Winner',
      description: 'First place in the national IEEE innovation competition',
      date: '2023-11-15',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300'
    }
  ];

  const societies = [
    {
      name: 'Computer Society',
      description: 'Advancing computing and information technology',
      icon: '💻',
      memberCount: 150,
      slug: 'computer-society'
    },
    {
      name: 'Communication Society',
      description: 'Promoting communication and networking technologies',
      icon: '📡',
      memberCount: 120,
      slug: 'communication-society'
    },
    {
      name: 'WIE',
      description: 'Empowering women in engineering and technology',
      icon: '👩‍💼',
      memberCount: 80,
      slug: 'wie'
    },
    {
      name: 'SIGHT',
      description: 'Sustainable development through technology',
      icon: '🌍',
      memberCount: 60,
      slug: 'sight'
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Upcoming Events Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Upcoming Events
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Join us for exciting workshops, seminars, and networking opportunities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="h-full">
                  <div className="aspect-w-16 aspect-h-9 mb-4">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-ieee-blue">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {event.venue} • {event.society}
                    </p>
                    <Link to={`/events/${event.id}`}>
                      <Button variant="outline" size="sm" className="w-full">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/events">
              <Button size="lg">
                View All Events
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Societies Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Societies
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Explore our diverse technical societies and find your community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {societies.map((society, index) => (
              <motion.div
                key={society.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/societies/${society.slug}`}>
                  <Card hover className="text-center h-full">
                    <div className="text-4xl mb-4">{society.icon}</div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {society.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {society.description}
                    </p>
                    <div className="flex items-center justify-center text-sm text-ieee-blue">
                      <Users className="w-4 h-4 mr-1" />
                      {society.memberCount} members
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Achievements Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Recent Achievements
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Celebrating our community's success and recognition
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {recentAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card hover className="flex items-center space-x-6">
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center text-sm text-ieee-blue mb-2">
                      <Trophy className="w-4 h-4 mr-2" />
                      {new Date(achievement.date).toLocaleDateString()}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {achievement.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/achievements">
              <Button size="lg">
                View All Achievements
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-ieee-blue to-ieee-lightblue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Connect with like-minded engineers, attend exciting events, and advance your career
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button 
                  size="lg" 
                  className="bg-white text-ieee-blue hover:bg-gray-100"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Become a Member
                </Button>
              </Link>
              <Link to="/events">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-ieee-blue"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Explore Events
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
