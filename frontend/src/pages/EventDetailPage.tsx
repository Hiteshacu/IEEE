import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, User } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Mock event data - will be replaced with API call
  const event = {
    id: '1',
    title: 'AI & Machine Learning Workshop',
    description: 'Join us for an intensive workshop on Artificial Intelligence and Machine Learning. This hands-on session will cover fundamental concepts, practical applications, and real-world projects.',
    date: '2024-01-15',
    time: '10:00 AM - 4:00 PM',
    venue: 'Engineering Hall, Room 101',
    society: 'Computer Society',
    status: 'upcoming',
    participants: 45,
    maxParticipants: 50,
    organizers: ['John Doe', 'Jane Smith'],
    requirements: 'Basic programming knowledge, laptop required',
    agenda: [
      { time: '10:00 AM', activity: 'Registration & Welcome', speaker: 'Event Team' },
      { time: '10:30 AM', activity: 'Introduction to AI', speaker: 'Dr. Smith' },
      { time: '12:00 PM', activity: 'Lunch Break', speaker: '' },
      { time: '1:00 PM', activity: 'Machine Learning Basics', speaker: 'Prof. Johnson' },
      { time: '3:00 PM', activity: 'Hands-on Project', speaker: 'Teaching Assistants' },
      { time: '4:00 PM', activity: 'Q&A and Closing', speaker: 'All Speakers' }
    ],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800'
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Event Header */}
          <Card className="mb-8">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            
            <div className="flex flex-col md:flex-row justify-between items-start mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-ieee-blue text-white text-sm rounded-full">
                    {event.society}
                  </span>
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    event.status === 'upcoming' ? 'bg-green-100 text-green-800' :
                    event.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {event.title}
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    {event.time}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    {event.venue}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    {event.participants}/{event.maxParticipants} registered
                  </div>
                </div>
              </div>
              
              <div className="mt-4 md:mt-0">
                <Button size="lg" className="w-full md:w-auto">
                  Register Now
                </Button>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  About This Event
                </h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {event.description}
                </p>
              </Card>

              {/* Agenda */}
              <Card>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Event Agenda
                </h2>
                <div className="space-y-4">
                  {event.agenda.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-ieee-blue font-semibold min-w-0 flex-shrink-0">
                        {item.time}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {item.activity}
                        </h3>
                        {item.speaker && (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {item.speaker}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Event Details */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Event Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white">Requirements:</span>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                      {event.requirements}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white">Organizers:</span>
                    <div className="mt-1 space-y-1">
                      {event.organizers.map((organizer, index) => (
                        <div key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                          <User className="w-4 h-4 mr-2" />
                          {organizer}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Registration Status */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Registration
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Registered</span>
                      <span>{event.participants}/{event.maxParticipants}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-ieee-blue h-2 rounded-full" 
                        style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <Button fullWidth>
                    Register for Event
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EventDetailPage;
