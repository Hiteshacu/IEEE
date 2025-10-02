import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Calendar } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const PublicationsPage: React.FC = () => {
  const publications = [
    {
      id: '1',
      title: 'Advances in Machine Learning for IoT Applications',
      authors: ['John Doe', 'Jane Smith', 'Bob Johnson'],
      journal: 'IEEE Transactions on IoT',
      publishedDate: '2023-12-01',
      category: 'journal',
      society: 'Computer Society',
      abstract: 'This paper presents novel approaches to implementing machine learning algorithms in IoT environments...',
      pdfUrl: '#',
      ieeeXploreUrl: '#'
    },
    {
      id: '2',
      title: 'Sustainable Energy Systems: A Comprehensive Review',
      authors: ['Alice Brown', 'Charlie Wilson'],
      journal: 'IEEE Power & Energy Magazine',
      publishedDate: '2023-11-15',
      category: 'magazine',
      society: 'SIGHT',
      abstract: 'A comprehensive review of current sustainable energy technologies and their implementation challenges...',
      pdfUrl: '#',
      ieeeXploreUrl: '#'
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
            Publications
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore research publications by our community members.
          </p>
        </motion.div>

        <div className="space-y-6">
          {publications.map((publication, index) => (
            <motion.div
              key={publication.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover>
                <div className="flex flex-col lg:flex-row justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-ieee-blue text-white text-xs rounded-full">
                        {publication.society}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">
                        {publication.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {publication.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {publication.authors.join(', ')}
                    </p>
                    
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(publication.publishedDate).toLocaleDateString()} • {publication.journal}
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {publication.abstract}
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-2 mt-4 lg:mt-0 lg:ml-6">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      IEEE Xplore
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PublicationsPage;
