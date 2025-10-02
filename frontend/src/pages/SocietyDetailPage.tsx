import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Calendar, BookOpen, Mail, Linkedin, Github } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const SocietyDetailPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();

  // Mock society data - will be replaced with API call
  const society = {
    name: 'Computer Society',
    description: 'Advancing computing and information technology through innovation, education, and collaboration.',
    mission: 'To advance the theory, practice, and application of computer and information processing science and technology.',
    vision: 'To be the leading voice in computing and the premier source of computing information worldwide.',
    icon: '💻',
    memberCount: 150,
    image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800',
    officers: [
      {
        name: 'John Doe',
        position: 'Chairperson',
        email: 'john.doe@university.edu',
        linkedin: 'https://linkedin.com/in/johndoe',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
      },
      {
        name: 'Jane Smith',
        position: 'Vice Chairperson',
        email: 'jane.smith@university.edu',
        linkedin: 'https://linkedin.com/in/janesmith',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200'
      }
    ],
    recentEvents: [
      {
        title: 'AI & Machine Learning Workshop',
        date: '2024-01-15',
        participants: 45
      },
      {
        title: 'Coding Competition 2024',
        date: '2024-01-10',
        participants: 60
      }
    ],
    achievements: [
      {
        title: 'Best Technical Society Award',
        date: '2023-12-01',
        description: 'Recognized for outstanding technical contributions'
      }
    ],
    resources: [
      {
        title: 'Programming Tutorials',
        url: '#',
        type: 'tutorial'
      },
      {
        title: 'Research Papers Collection',
        url: '#',
        type: 'documentation'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Hero Section */}
          <Card className="mb-8">
            <div className="relative">
              <img
                src={society.image}
                alt={society.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">{society.icon}</div>
                  <h1 className="text-4xl font-bold mb-2">{society.name}</h1>
                  <p className="text-xl">{society.description}</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Mission & Vision */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    Our Mission
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {society.mission}
                  </p>
                </Card>
                <Card>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    Our Vision
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {society.vision}
                  </p>
                </Card>
              </div>

              {/* Leadership Team */}
              <Card>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Leadership Team
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {society.officers.map((officer, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <img
                        src={officer.image}
                        alt={officer.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {officer.name}
                        </h3>
                        <p className="text-ieee-blue text-sm">{officer.position}</p>
                        <div className="flex space-x-2 mt-2">
                          <a
                            href={`mailto:${officer.email}`}
                            className="text-gray-400 hover:text-ieee-blue"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                          <a
                            href={officer.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-ieee-blue"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Events */}
              <Card>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Recent Events
                </h2>
                <div className="space-y-4">
                  {society.recentEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(event.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-ieee-blue">
                          {event.participants}
                        </div>
                        <div className="text-xs text-gray-500">participants</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Quick Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-ieee-blue mr-2" />
                      <span className="text-gray-600 dark:text-gray-400">Members</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {society.memberCount}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Join Society */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Join Our Society
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Become part of our community and advance your career in technology.
                </p>
                <Button fullWidth>
                  Join {society.name}
                </Button>
              </Card>

              {/* Resources */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Resources
                </h3>
                <div className="space-y-2">
                  {society.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      className="block p-2 text-sm text-ieee-blue hover:bg-gray-50 dark:hover:bg-gray-700 rounded"
                    >
                      {resource.title}
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SocietyDetailPage;
