import { ClipboardList, Megaphone, Vote, BarChart3, Trophy } from 'lucide-react';

export const electionStages = [
  {
    id: 'registration',
    title: 'Voter Registration',
    icon: ClipboardList,
    color: '#6366f1',
    shortDesc: 'The first step to making your voice heard',
    description: 'Voter registration is the process where eligible citizens sign up to participate in elections. This ensures that only qualified individuals can vote and helps maintain accurate voter rolls.',
    eli10: 'Before you can vote, you need to sign up — kind of like signing up for a game. You tell the government your name and where you live, and they add you to the list of people who can play (vote)!',
    details: [
      'Check eligibility requirements (age, citizenship)',
      'Submit registration form with ID proof',
      'Verify your information on the voter list',
      'Receive your voter ID card or confirmation',
      'Update registration if you move to a new area'
    ],
    funFact: 'In some countries like Australia, voter registration is mandatory — you can actually get fined for not registering!'
  },
  {
    id: 'campaigning',
    title: 'Election Campaigning',
    icon: Megaphone,
    color: '#22d3ee',
    shortDesc: 'Candidates share their vision with voters',
    description: 'During the campaign period, candidates and parties present their policies, hold rallies, debates, and advertise to win voter support. This is the democratic marketplace of ideas.',
    eli10: 'Imagine candidates are like kids running for class president. They tell everyone what they\'ll do if they win — like "I\'ll get longer recess!" or "Better school lunches!" They put up posters and talk to everyone to get votes.',
    details: [
      'Candidates announce their candidacy officially',
      'Political parties release manifestos and platforms',
      'Public rallies, town halls, and debates are organized',
      'Door-to-door canvassing and media campaigns',
      'Campaign spending is monitored and regulated'
    ],
    funFact: 'The longest election campaign in history was the 2019 Canadian federal election, which lasted 40 days. US campaigns can unofficially last over a year!'
  },
  {
    id: 'voting',
    title: 'Voting Day',
    icon: Vote,
    color: '#a855f7',
    shortDesc: 'Citizens cast their ballots to choose leaders',
    description: 'On voting day, registered voters visit polling stations to cast their ballots. The process is designed to be secret and fair, ensuring every vote counts equally.',
    eli10: 'This is the big day! You go to a special place called a polling station, get a piece of paper (ballot), and mark who you want to win. Nobody can see who you picked — it\'s a secret! Then you put your paper in a big box.',
    details: [
      'Polling stations open at designated times',
      'Voters verify identity and receive ballots',
      'Mark your choice in a private voting booth',
      'Cast your ballot in the ballot box or machine',
      'Your finger may be marked with ink to prevent double voting'
    ],
    funFact: 'India has the largest elections in the world — over 900 million eligible voters! The election takes place over several weeks across the country.'
  },
  {
    id: 'counting',
    title: 'Vote Counting',
    icon: BarChart3,
    color: '#f59e0b',
    shortDesc: 'Every ballot is carefully tallied',
    description: 'After polls close, the counting process begins. Each ballot is carefully counted, either by hand or machine, with observers from all parties present to ensure transparency.',
    eli10: 'After everyone has voted, it\'s time to count! Officials open the ballot boxes and count each vote one by one. It\'s like counting scores in a game. People from each team watch to make sure the counting is fair.',
    details: [
      'Polling stations are sealed after voting ends',
      'Ballots are transported securely to counting centers',
      'Counting begins with party agents observing',
      'Electronic voting machines provide faster results',
      'Recounts may be requested if results are very close'
    ],
    funFact: 'In the 2000 US Presidential Election, the result in Florida came down to just 537 votes out of nearly 6 million cast!'
  },
  {
    id: 'results',
    title: 'Results & Winners',
    icon: Trophy,
    color: '#22c55e',
    shortDesc: 'The people have spoken — a leader is chosen',
    description: 'Once counting is complete, results are announced. The candidate or party with the most votes (or required majority) wins. The winner is then sworn in to serve the people.',
    eli10: 'Time for the big announcement! The person with the most votes wins, just like in a school election. They get to be the leader and start working on all those promises they made. The whole country celebrates democracy!',
    details: [
      'Official results are declared by the election commission',
      'Winners are announced constituency by constituency',
      'Losing candidates may concede or challenge results',
      'The winning leader is inaugurated/sworn in',
      'A peaceful transfer of power takes place'
    ],
    funFact: 'The youngest elected head of state was Sebastian Kurz of Austria, who became Chancellor at age 31 in 2017!'
  }
];
