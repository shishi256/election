import { User, Briefcase, BookOpen } from 'lucide-react';

export const rolePaths = [
  {
    id: 'voter',
    title: 'I am a Voter',
    icon: User,
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1, #818cf8)',
    description: 'Learn the step-by-step process of casting your vote effectively',
    steps: [
      {
        title: 'Check Your Eligibility',
        content: 'Make sure you meet the requirements: citizenship, age (usually 18+), and residency in your constituency.',
        tip: 'Check your country\'s election commission website for exact requirements.'
      },
      {
        title: 'Register to Vote',
        content: 'Submit your voter registration form online or at your local election office. Provide ID proof and address verification.',
        tip: 'Register well before the deadline — don\'t leave it to the last minute!'
      },
      {
        title: 'Know Your Candidates',
        content: 'Research candidates running in your constituency. Read their manifestos, watch debates, and understand their positions on issues you care about.',
        tip: 'Look beyond campaign slogans. Check voting records and policy details.'
      },
      {
        title: 'Find Your Polling Station',
        content: 'Your voter ID or registration confirmation will show your assigned polling station. Visit the election commission website or call their helpline.',
        tip: 'Visit the polling station location before election day so you know exactly where to go.'
      },
      {
        title: 'Cast Your Vote',
        content: 'On election day, bring your ID to the polling station. Verify your identity, receive your ballot, make your choice in the private booth, and submit your ballot.',
        tip: 'Your vote is secret — nobody can see who you voted for. Take your time!'
      },
      {
        title: 'Verify & Celebrate',
        content: 'After voting, check for your ink mark (if applicable) and keep your voter slip. You\'ve participated in democracy! Follow result announcements.',
        tip: 'Encourage friends and family to vote too. Every vote matters!'
      }
    ]
  },
  {
    id: 'candidate',
    title: 'I am a Candidate',
    icon: Briefcase,
    color: '#22d3ee',
    gradient: 'linear-gradient(135deg, #22d3ee, #06b6d4)',
    description: 'Understand the nomination and election process for aspiring leaders',
    steps: [
      {
        title: 'Meet Eligibility Requirements',
        content: 'Ensure you meet all legal requirements to run for office: age, citizenship, no criminal disqualifications, and any deposit requirements.',
        tip: 'Requirements vary by office level. Presidential candidates often need to be older than legislative candidates.'
      },
      {
        title: 'File Your Nomination',
        content: 'Submit nomination papers to the election commission during the filing window. Include required signatures, deposits, and supporting documents.',
        tip: 'Have a lawyer review your nomination papers to avoid technical rejections.'
      },
      {
        title: 'Build Your Campaign Team',
        content: 'Recruit a campaign manager, spokesperson, volunteers, and fundraising team. Develop a clear message and policy platform.',
        tip: 'Your team is your greatest asset. Choose people who believe in your vision.'
      },
      {
        title: 'Campaign & Connect',
        content: 'Hold rallies, go door-to-door, use social media, participate in debates. Share your vision and connect with voters on issues that matter.',
        tip: 'Authentic connection with voters matters more than big budgets.'
      },
      {
        title: 'Follow Campaign Rules',
        content: 'Adhere to spending limits, advertising regulations, and code of conduct. Keep financial records transparent and compliant.',
        tip: 'Violations can lead to disqualification. When in doubt, check with the election commission.'
      },
      {
        title: 'Election Day & Beyond',
        content: 'Appoint polling agents to observe voting. Wait for results with grace. If you win, prepare for the responsibility. If not, continue serving your community.',
        tip: 'Win or lose, respect the democratic process and your opponents.'
      }
    ]
  },
  {
    id: 'learner',
    title: 'I\'m Just Learning',
    icon: BookOpen,
    color: '#a855f7',
    gradient: 'linear-gradient(135deg, #a855f7, #c084fc)',
    description: 'Get a complete overview of how democracy and elections work',
    steps: [
      {
        title: 'What is Democracy?',
        content: 'Democracy means "rule by the people." It\'s a system where citizens choose their leaders through free and fair elections. The word comes from Greek: demos (people) + kratos (power).',
        tip: 'Democracy is more than just voting — it includes free speech, rule of law, and protecting minority rights.'
      },
      {
        title: 'Types of Elections',
        content: 'There are many types: general elections (national leaders), local elections (mayors, councils), referendums (specific issues), by-elections (filling vacant seats), and primary elections (party candidates).',
        tip: 'Each type of election serves a different purpose in the democratic system.'
      },
      {
        title: 'Electoral Systems',
        content: 'Different countries use different systems: First-Past-The-Post (UK, India), Proportional Representation (Germany, Netherlands), Mixed systems (Japan, New Zealand), and Ranked Choice (Australia).',
        tip: 'No system is perfect — each has trade-offs between simplicity, fairness, and representation.'
      },
      {
        title: 'The Role of Political Parties',
        content: 'Political parties group people with similar ideas. They select candidates, develop policy platforms, campaign, and if elected, form the government or opposition.',
        tip: 'In some countries, independent candidates can also win elections without party backing.'
      },
      {
        title: 'Why Your Vote Matters',
        content: 'Every vote shapes the future. Elections have been decided by tiny margins. Voting is how citizens hold leaders accountable and influence policies on education, health, environment, and more.',
        tip: 'Not voting is also a choice — but it means others decide your future for you.'
      },
      {
        title: 'Elections Around the World',
        content: 'From the world\'s largest democracy (India, 900M+ voters) to small nations, elections vary widely. Some countries vote on weekdays, others on weekends. Some use paper ballots, others use machines.',
        tip: 'Learning about different systems helps you appreciate and improve your own democracy.'
      }
    ]
  }
];
