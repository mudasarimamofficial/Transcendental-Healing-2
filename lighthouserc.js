module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run start -- -p 3005',
      url: [
        'http://localhost:3005/',
        'http://localhost:3005/about',
        'http://localhost:3005/contact',
        'http://localhost:3005/book',
        'http://localhost:3005/podcast',
        'http://localhost:3005/education',
        'http://localhost:3005/marketplace',
        'http://localhost:3005/services/ayurveda',
        'http://localhost:3005/services/tarot',
        'http://localhost:3005/services/yoga-breathwork',
        'http://localhost:3005/services/addiction-recovery',
      ],
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', {minScore: 0.95}],
        'categories:accessibility': ['error', {minScore: 1}],
        'categories:seo': ['error', {minScore: 1}],
        'categories:best-practices': ['error', {minScore: 1}],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
