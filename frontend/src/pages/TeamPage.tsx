import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/UI/Card';
import { Mail, Linkedin } from 'lucide-react';

const TeamPage: React.FC = () => {
  // Mock team data
  const teamMembers = [
    {
      id: '1',
      name: 'John Doe',
      position: 'President',
      department: 'Computer Science',
      year: 4,
      bio: 'Passionate about AI and machine learning.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
      email: 'john.doe@university.edu',
      linkedin: 'https://linkedin.com/in/johndoe'
    },
    {
      id: '2',
      name: 'Jane Smith',
      position: 'Vice President',
      department: 'Electrical Engineering',
      year: 3,
      bio: 'Interested in renewable energy systems.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300',
      email: 'jane.smith@university.edu',
      linkedin: 'https://linkedin.com/in/janesmith'
    },
    // Add more team members as needed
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
            Our Team
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Meet the dedicated individuals who lead our IEEE Student Branch.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-ieee-blue font-medium mb-2">{member.position}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  {member.department} • Year {member.year}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {member.bio}
                </p>
                <div className="flex justify-center space-x-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="text-gray-400 hover:text-ieee-blue transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-ieee-blue transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
