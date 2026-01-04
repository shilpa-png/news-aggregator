const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Preferences = require('./models/Preferences');
const Article = require('./models/Article');
const EngagementHistory = require('./models/EngagementHistory');
const TopicTracking = require('./models/TopicTracking');
const UserFeedback = require('./models/UserFeedback');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/news-aggregator', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Preferences.deleteMany({});
    await Article.deleteMany({});
    await EngagementHistory.deleteMany({});
    await TopicTracking.deleteMany({});
    await UserFeedback.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create sample users
    const users = await User.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        bio: 'Tech enthusiast and news junkie',
        readingPreferences: {
          averageReadingTime: 8,
          preferredReadingTime: 'morning',
          articlesPerDay: 10
        }
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        bio: 'Business and finance analyst',
        readingPreferences: {
          averageReadingTime: 12,
          preferredReadingTime: 'afternoon',
          articlesPerDay: 15
        }
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: 'password123',
        bio: 'Sports and entertainment fan',
        readingPreferences: {
          averageReadingTime: 5,
          preferredReadingTime: 'evening',
          articlesPerDay: 8
        }
      }
    ]);

    console.log(`✅ Created ${users.length} users`);

    // Create preferences for each user
    const preferences = await Preferences.insertMany([
      {
        userId: users[0]._id,
        interests: ['Technology', 'Business', 'Science'],
        followedTopics: ['AI', 'Cloud Computing', 'Startups'],
        blockedTopics: ['Celebrity Gossip'],
        preferredSources: ['TechCrunch', 'The Verge'],
        contentFilters: {
          hideNegativeNews: false,
          hidePolitics: false,
          hideEntertainment: true
        }
      },
      {
        userId: users[1]._id,
        interests: ['Business', 'Technology', 'World'],
        followedTopics: ['Markets', 'Economics', 'Crypto'],
        blockedTopics: ['Sports'],
        preferredSources: ['Bloomberg', 'Reuters'],
        contentFilters: {
          hideNegativeNews: false,
          hidePolitics: false,
          hideEntertainment: false
        }
      },
      {
        userId: users[2]._id,
        interests: ['Sports', 'Entertainment', 'Lifestyle'],
        followedTopics: ['Football', 'Movies', 'Gaming'],
        blockedTopics: ['Politics'],
        preferredSources: ['ESPN', 'Variety'],
        contentFilters: {
          hideNegativeNews: true,
          hidePolitics: true,
          hideEntertainment: false
        }
      }
    ]);

    console.log(`✅ Created ${preferences.length} preference profiles`);

    // Create comprehensive sample articles across all categories
    const articles = await Article.insertMany([
      // Technology Articles
      {
        title: 'AI Breakthrough: New Model Achieves Human-Level Performance',
        description: 'Researchers announce a major breakthrough in artificial intelligence with a new model that matches human performance on complex tasks.',
        content: 'In a groundbreaking development that could reshape the future of artificial intelligence, researchers at leading tech institutions have unveiled a new AI model that demonstrates human-level performance across a wide range of complex cognitive tasks.\n\nThe model, developed through a collaborative effort spanning three years, shows remarkable capabilities in areas such as natural language understanding, logical reasoning, and creative problem-solving. Unlike previous AI systems that excelled in narrow domains, this new architecture demonstrates broad competency across diverse challenges.\n\n"What we\'re seeing is fundamentally different from anything that came before," explains Dr. Sarah Chen, lead researcher on the project. "This model doesn\'t just pattern-match or retrieve information—it demonstrates genuine understanding and reasoning capabilities that rival human experts in their respective fields."\n\nThe breakthrough came from combining several innovative approaches: a novel neural architecture that more closely mimics human brain structures, advanced training techniques that emphasize reasoning over memorization, and a massive dataset encompassing diverse human knowledge and experiences.\n\nEarly testing revealed impressive results. The model scored in the 95th percentile on standardized reasoning tests, generated creative solutions to novel problems, and even demonstrated ethical reasoning when faced with moral dilemmas. Perhaps most remarkably, it can explain its decision-making process in clear, human-understandable terms.\n\nIndustry experts are already discussing potential applications. From medical diagnosis to scientific research, from legal analysis to educational tutoring, the implications span virtually every field. However, researchers emphasize the importance of responsible development and deployment.\n\n"With great capability comes great responsibility," notes Dr. Chen. "We\'re committed to ensuring this technology benefits humanity while addressing concerns about bias, transparency, and safety."',
        source: 'TechCrunch',
        sourceUrl: 'https://techcrunch.com/ai-news',
        category: 'Technology',
        tags: ['AI', 'Machine Learning', 'Research'],
        sentiment: 'positive',
        author: 'Sarah Chen',
        readTime: 8,
        trending: true,
        engagementScore: 95,
        publishedAt: new Date('2026-01-03')
      },
      {
        title: 'Apple Releases Revolutionary New iPhone with Advanced Features',
        description: 'Latest smartphone features cutting-edge technology and improved performance.',
        content: 'Full article content here...',
        source: 'The Verge',
        category: 'Technology',
        tags: ['Apple', 'Smartphones', 'Innovation'],
        sentiment: 'positive',
        author: 'David Miller',
        readTime: 6,
        trending: true,
        engagementScore: 88
      },
      {
        title: 'Quantum Computing Reaches New Milestone',
        description: 'Scientists demonstrate quantum computer solving previously impossible problems.',
        content: 'Full article content here...',
        source: 'Wired',
        category: 'Technology',
        tags: ['Quantum', 'Computing', 'Science'],
        sentiment: 'positive',
        author: 'Jennifer Lee',
        readTime: 7,
        trending: false,
        engagementScore: 82
      },
      // Business Articles
      {
        title: 'Stock Market Hits Record High Amid Economic Growth',
        description: 'Major indices reach all-time highs as investors show confidence in economic recovery.',
        content: 'Wall Street celebrated a milestone today as major stock indices surged to all-time highs, with the S&P 500 breaking the 6,000-point barrier for the first time in history, driven by robust economic data and strong corporate earnings.\n\nThe benchmark index closed up 2.3% at 6,048 points, while the Dow Jones Industrial Average gained 450 points to reach 42,350. The tech-heavy Nasdaq Composite led the rally with a 3.1% gain, powered by stellar performances from technology giants.\n\nThe market surge reflects growing investor confidence in the economic recovery, fueled by better-than-expected employment data, controlled inflation, and resilient consumer spending. Third-quarter GDP growth came in at 4.2%, significantly exceeding economists\' forecasts of 3.5%.\n\n"We\re seeing a perfect storm of positive factors," explains Michael Chen, chief market strategist at Global Investments. "Strong economic fundamentals, corporate profit growth, and easing concerns about interest rates are all coming together to drive this rally."\n\nTechnology stocks led the gains, with several companies reporting quarterly earnings that beat analyst expectations by substantial margins. The artificial intelligence boom continues to drive valuations, with AI-focused companies seeing particularly strong investor interest.\n\nHowever, some analysts urge caution despite the euphoria. "While current conditions are favorable, markets at record highs always warrant careful attention to valuations," warns Sarah Martinez, senior economist at Investment Research. "Investors should maintain diversified portfolios and not chase returns in overheated sectors."\n\nThe Federal Reserve\s recent signals about maintaining stable interest rates have also boosted market confidence. With inflation showing signs of moderating and employment remaining strong, the central bank appears on track to achieve its elusive "soft landing" - cooling inflation without triggering a recession.\n\nInternational markets also rallied in response, with European and Asian indices posting solid gains. The positive momentum has added approximately $3 trillion to global market capitalization in the past month alone.',
        source: 'Bloomberg',
        sourceUrl: 'https://bloomberg.com/markets',
        category: 'Business',
        tags: ['Markets', 'Economics', 'Stocks'],
        sentiment: 'positive',
        author: 'Michael Brown',
        readTime: 6,
        trending: true,
        engagementScore: 87
      },
      {
        title: 'Tech Giant Announces Major Layoffs',
        description: 'Company restructures workforce amid economic uncertainty.',
        content: 'Full article content here...',
        source: 'Reuters',
        category: 'Business',
        tags: ['Tech', 'Employment', 'Economy'],
        sentiment: 'negative',
        author: 'Kevin Park',
        readTime: 5,
        trending: true,
        engagementScore: 91
      },
      {
        title: 'Startup Raises $500 Million in Funding Round',
        description: 'New tech company secures massive investment for expansion.',
        content: 'Full article content here...',
        source: 'Crunchbase',
        category: 'Business',
        tags: ['Startups', 'Funding', 'Investment'],
        sentiment: 'positive',
        author: 'Rachel Green',
        readTime: 5,
        trending: false,
        engagementScore: 75
      },
      // Sports Articles
      {
        title: 'Championship Team Wins Historic Victory',
        description: 'Local sports team captures their first championship title in 50 years.',
        content: 'Full article content here...',
        source: 'ESPN',
        category: 'Sports',
        tags: ['Football', 'Championship', 'Victory'],
        sentiment: 'positive',
        author: 'James Wilson',
        readTime: 5,
        trending: true,
        engagementScore: 92
      },
      {
        title: 'Star Athlete Signs Record-Breaking Contract',
        description: 'Professional player agrees to multi-year deal worth hundreds of millions.',
        content: 'Full article content here...',
        source: 'Sports Illustrated',
        category: 'Sports',
        tags: ['Sports', 'Athletes', 'Contracts'],
        sentiment: 'positive',
        author: 'Tom Brady',
        readTime: 4,
        trending: false,
        engagementScore: 79
      },
      {
        title: 'Olympic Games Break Viewership Records',
        description: 'International sporting event attracts record number of viewers worldwide.',
        content: 'Full article content here...',
        source: 'Olympics.com',
        category: 'Sports',
        tags: ['Olympics', 'Sports', 'Events'],
        sentiment: 'positive',
        author: 'Lisa Anderson',
        readTime: 6,
        trending: true,
        engagementScore: 85
      },
      // Entertainment Articles
      {
        title: 'New Streaming Service Launches with Exclusive Content',
        description: 'Entertainment platform debuts with original series and films.',
        content: 'Full article content here...',
        source: 'Variety',
        category: 'Entertainment',
        tags: ['Streaming', 'Movies', 'Entertainment'],
        sentiment: 'neutral',
        author: 'Emily Davis',
        readTime: 4,
        trending: false,
        engagementScore: 78
      },
      {
        title: 'Blockbuster Movie Breaks Box Office Records',
        description: 'Film becomes highest-grossing movie of the year in opening weekend.',
        content: 'Full article content here...',
        source: 'Hollywood Reporter',
        category: 'Entertainment',
        tags: ['Movies', 'Box Office', 'Entertainment'],
        sentiment: 'positive',
        author: 'Mark Johnson',
        readTime: 5,
        trending: true,
        engagementScore: 86
      },
      {
        title: 'Celebrity Announces New Music Album',
        description: 'Popular artist releases highly anticipated album with surprise collaborations.',
        content: 'Full article content here...',
        source: 'Billboard',
        category: 'Entertainment',
        tags: ['Music', 'Entertainment', 'Celebrity'],
        sentiment: 'positive',
        author: 'Nicole White',
        readTime: 4,
        trending: false,
        engagementScore: 81
      },
      // Science Articles
      {
        title: 'Scientists Discover New Species in Amazon Rainforest',
        description: 'Researchers identify previously unknown animal species during expedition.',
        content: 'Full article content here...',
        source: 'National Geographic',
        category: 'Science',
        tags: ['Biology', 'Discovery', 'Environment'],
        sentiment: 'positive',
        author: 'Dr. Robert Taylor',
        readTime: 7,
        trending: false,
        engagementScore: 85
      },
      {
        title: 'Mars Rover Discovers Evidence of Ancient Water',
        description: 'NASA rover finds geological evidence suggesting water once flowed on Mars.',
        content: 'Full article content here...',
        source: 'NASA',
        category: 'Science',
        tags: ['Space', 'Mars', 'Discovery'],
        sentiment: 'positive',
        author: 'Dr. John Smith',
        readTime: 8,
        trending: true,
        engagementScore: 89
      },
      {
        title: 'Breakthrough in Cancer Research Offers New Hope',
        description: 'Scientists develop new treatment showing promising results in clinical trials.',
        content: 'Full article content here...',
        source: 'Science Daily',
        category: 'Science',
        tags: ['Medicine', 'Research', 'Health'],
        sentiment: 'positive',
        author: 'Dr. Patricia Moore',
        readTime: 7,
        trending: false,
        engagementScore: 87
      },
      // Health Articles
      {
        title: 'New Health Study Shows Benefits of Mediterranean Diet',
        description: 'Long-term research confirms positive health outcomes from Mediterranean eating patterns.',
        content: 'Full article content here...',
        source: 'Health News',
        category: 'Health',
        tags: ['Diet', 'Health', 'Wellness'],
        sentiment: 'positive',
        author: 'Dr. Lisa Anderson',
        readTime: 6,
        trending: false,
        engagementScore: 82
      },
      {
        title: 'Mental Health Awareness Campaign Gains Momentum',
        description: 'Global initiative focuses on reducing stigma around mental health issues.',
        content: 'Full article content here...',
        source: 'Psychology Today',
        category: 'Health',
        tags: ['Mental Health', 'Wellness', 'Awareness'],
        sentiment: 'positive',
        author: 'Dr. Michael Chen',
        readTime: 6,
        trending: true,
        engagementScore: 84
      },
      {
        title: 'New Vaccine Shows 95% Effectiveness',
        description: 'Clinical trials demonstrate high efficacy of new vaccine against common disease.',
        content: 'Full article content here...',
        source: 'Medical News Today',
        category: 'Health',
        tags: ['Vaccine', 'Health', 'Medicine'],
        sentiment: 'positive',
        author: 'Dr. Emma Wilson',
        readTime: 5,
        trending: false,
        engagementScore: 88
      },
      // Politics Articles
      {
        title: 'New Climate Policy Aims to Reduce Carbon Emissions',
        description: 'Government announces ambitious plan to combat climate change.',
        content: 'Full article content here...',
        source: 'Political News',
        category: 'Politics',
        tags: ['Climate', 'Policy', 'Environment'],
        sentiment: 'positive',
        author: 'George Harris',
        readTime: 7,
        trending: true,
        engagementScore: 83
      },
      {
        title: 'Election Results Show Surprising Outcome',
        description: 'Voters deliver unexpected verdict in closely watched election.',
        content: 'Full article content here...',
        source: 'CNN',
        category: 'Politics',
        tags: ['Elections', 'Politics', 'Government'],
        sentiment: 'neutral',
        author: 'Wolf Blitzer',
        readTime: 8,
        trending: true,
        engagementScore: 90
      },
      {
        title: 'International Trade Agreement Signed',
        description: 'Nations reach historic agreement on trade terms and tariffs.',
        content: 'Full article content here...',
        source: 'Reuters',
        category: 'Politics',
        tags: ['Trade', 'Politics', 'International'],
        sentiment: 'positive',
        author: 'John Smith',
        readTime: 6,
        trending: false,
        engagementScore: 76
      },
      // World Articles
      {
        title: 'Global Climate Summit Reaches Historic Agreement',
        description: 'Nations agree on ambitious climate change mitigation targets.',
        content: 'In a historic moment for international cooperation, world leaders have reached a comprehensive agreement at the Global Climate Summit, committing to unprecedented measures to combat climate change and limit global warming to 1.5 degrees Celsius.\n\nThe agreement, signed by representatives from 195 countries, includes legally binding commitments to reduce greenhouse gas emissions by 50% by 2030 and achieve net-zero emissions by 2050. This marks the most ambitious climate accord in history, surpassing previous agreements in both scope and enforceability.\n\n"This is a turning point in our fight against climate change," declared UN Secretary-General Maria Santos. "For the first time, we have unanimous global commitment to take the bold action our planet desperately needs. This agreement gives us a fighting chance to secure a livable future for generations to come."\n\nKey provisions of the agreement include: a $500 billion annual climate fund to help developing nations transition to clean energy, strict limits on coal power plant construction, mandatory carbon pricing mechanisms, and protection for critical ecosystems including rainforests and oceans.\n\nDeveloped nations pledged to phase out fossil fuel subsidies by  2028 and triple renewable energy capacity by 2030. Emerging economies received financial and technological support packages to enable their green transitions without compromising economic development.\n\nThe breakthrough came after intense negotiations and compromise. Small island nations, facing existential threats from rising sea levels, played a crucial role in pushing for stronger commitments. "This agreement means survival for my country," said Prime Minister James Tuvalu. "Every fraction of a degree matters when your homeland is disappearing beneath the waves."\n\nScientists and environmental advocates cautiously welcomed the news while emphasizing the need for immediate implementation. "The agreement is strong on paper," notes Dr. Emma Climate, lead climate scientist. "Now comes the hard work of turning these commitments into reality. The next decade will be decisive."',
        source: 'Reuters',
        sourceUrl: 'https://reuters.com/climate-summit',
        category: 'World',
        tags: ['Climate', 'Environment', 'Global'],
        sentiment: 'positive',
        author: 'Alex Thompson',
        readTime: 9,
        trending: true,
        engagementScore: 88
      },
      {
        title: 'Humanitarian Crisis Unfolds in Developing Nation',
        description: 'International organizations mobilize aid response to urgent situation.',
        content: 'Full article content here...',
        source: 'BBC',
        category: 'World',
        tags: ['Humanitarian', 'Crisis', 'World'],
        sentiment: 'negative',
        author: 'Catherine Brown',
        readTime: 7,
        trending: true,
        engagementScore: 85
      },
      {
        title: 'Cultural Festival Celebrates Global Diversity',
        description: 'International event showcases traditions from around the world.',
        content: 'Full article content here...',
        source: 'World News',
        category: 'World',
        tags: ['Culture', 'Global', 'Events'],
        sentiment: 'positive',
        author: 'Maria Garcia',
        readTime: 5,
        trending: false,
        engagementScore: 79
      },
      // Opinion Articles
      {
        title: 'Opinion: Why Tech Companies Need Better Regulation',
        description: 'Expert argues for stronger oversight of technology industry practices.',
        content: 'Full article content here...',
        source: 'The Guardian',
        category: 'Opinion',
        tags: ['Opinion', 'Tech', 'Regulation'],
        sentiment: 'neutral',
        author: 'Dr. James Wilson',
        readTime: 8,
        trending: false,
        engagementScore: 74
      },
      {
        title: 'Opinion: Climate Action Cannot Wait Any Longer',
        description: 'Columnist emphasizes urgency of addressing environmental challenges.',
        content: 'Full article content here...',
        source: 'New York Times',
        category: 'Opinion',
        tags: ['Opinion', 'Climate', 'Environment'],
        sentiment: 'negative',
        author: 'Paul Krugman',
        readTime: 7,
        trending: true,
        engagementScore: 80
      },
      {
        title: 'Opinion: The Future of Remote Work',
        description: 'Analyst discusses long-term implications of workplace transformation.',
        content: 'Full article content here...',
        source: 'Forbes',
        category: 'Opinion',
        tags: ['Opinion', 'Work', 'Future'],
        sentiment: 'positive',
        author: 'Sarah Chen',
        readTime: 6,
        trending: false,
        engagementScore: 77
      },
      // Lifestyle Articles
      {
        title: 'Travel Guide: Best Destinations for 2025',
        description: 'Explore top travel destinations and hidden gems around the world.',
        content: 'Full article content here...',
        source: 'Travel Magazine',
        category: 'Lifestyle',
        tags: ['Travel', 'Lifestyle', 'Adventure'],
        sentiment: 'positive',
        author: 'Jennifer Lee',
        readTime: 6,
        trending: false,
        engagementScore: 81
      },
      {
        title: 'Home Decor Trends Taking Over in 2025',
        description: 'Interior designers share latest trends in home decoration and design.',
        content: 'Full article content here...',
        source: 'Elle Decor',
        category: 'Lifestyle',
        tags: ['Design', 'Home', 'Lifestyle'],
        sentiment: 'positive',
        author: 'Amanda Foster',
        readTime: 5,
        trending: true,
        engagementScore: 83
      },
      {
        title: 'Fitness Routines for Busy Professionals',
        description: 'Expert tips for maintaining health and fitness with limited time.',
        content: 'Full article content here...',
        source: 'Fitness Today',
        category: 'Lifestyle',
        tags: ['Fitness', 'Health', 'Lifestyle'],
        sentiment: 'positive',
        author: 'Coach Mike',
        readTime: 5,
        trending: false,
        engagementScore: 78
      }
    ]);

    console.log(`✅ Created ${articles.length} sample articles`);

    // Create engagement history
    const engagements = [];
    for (let i = 0; i < users.length; i++) {
      for (let j = 0; j < articles.length; j++) {
        if (Math.random() > 0.5) {
          engagements.push({
            userId: users[i]._id,
            articleId: articles[j]._id,
            eventType: ['view', 'click', 'like', 'bookmark'][Math.floor(Math.random() * 4)],
            timeSpent: Math.floor(Math.random() * 15) + 1,
            scrollDepth: Math.floor(Math.random() * 100),
            deviceType: ['desktop', 'mobile', 'tablet'][Math.floor(Math.random() * 3)]
          });
        }
      }
    }

    await EngagementHistory.insertMany(engagements);
    console.log(`✅ Created ${engagements.length} engagement records`);

    // Create topic tracking with unique topics per user
    const topicTrackings = [];
    const topics = ['AI', 'Cloud Computing', 'Startups', 'Markets', 'Economics', 'Crypto', 'Football', 'Movies', 'Gaming', 'Space', 'Climate', 'Health'];

    for (let i = 0; i < users.length; i++) {
      const userTopics = new Set();
      for (let j = 0; j < 5; j++) {
        let topic;
        do {
          topic = topics[Math.floor(Math.random() * topics.length)];
        } while (userTopics.has(topic));
        userTopics.add(topic);

        topicTrackings.push({
          userId: users[i]._id,
          topic: topic,
          category: ['Technology', 'Business', 'Sports', 'Entertainment', 'Science', 'Health', 'World', 'Lifestyle'][Math.floor(Math.random() * 8)],
          articlesCount: Math.floor(Math.random() * 20) + 1,
          engagementCount: Math.floor(Math.random() * 15) + 1,
          relevanceScore: Math.floor(Math.random() * 100)
        });
      }
    }

    await TopicTracking.insertMany(topicTrackings);
    console.log(`✅ Created ${topicTrackings.length} topic tracking records`);

    // Create feedback
    const feedbacks = await UserFeedback.insertMany([
      {
        userId: users[0]._id,
        feedbackType: 'survey',
        rating: 5,
        message: 'Love the personalized recommendations!',
        favoriteTopics: ['AI', 'Cloud Computing'],
        dislikedTopics: ['Celebrity Gossip'],
        reasonForDislike: 'irrelevant'
      },
      {
        userId: users[1]._id,
        feedbackType: 'article_feedback',
        rating: 4,
        message: 'Great article on market trends',
        favoriteTopics: ['Markets', 'Economics'],
        dislikedTopics: ['Sports'],
        reasonForDislike: 'irrelevant'
      },
      {
        userId: users[2]._id,
        feedbackType: 'feature_request',
        rating: 3,
        message: 'Would like to see more sports highlights',
        favoriteTopics: ['Football', 'Movies'],
        dislikedTopics: ['Politics'],
        reasonForDislike: 'biased'
      }
    ]);

    console.log(`✅ Created ${feedbacks.length} feedback records`);

    console.log('\n✨ Database seeding completed successfully!');
    console.log('\n📊 Sample Data Summary:');
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Articles: ${articles.length}`);
    console.log(`   - Engagement Records: ${engagements.length}`);
    console.log(`   - Topic Tracking: ${topicTrackings.length}`);
    console.log(`   - Feedback: ${feedbacks.length}`);
    console.log('\n🔐 Test Credentials:');
    console.log('   Email: john@example.com | Password: password123');
    console.log('   Email: jane@example.com | Password: password123');
    console.log('   Email: mike@example.com | Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

connectDB().then(() => seedDatabase());
