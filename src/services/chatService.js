import Groq from 'groq-sdk';

// AI Chat Service
// Supports Groq API if VITE_GROQ_API_KEY is provided in .env
// Falls back to built-in knowledge base otherwise

const groq = import.meta.env.VITE_GROQ_API_KEY 
  ? new Groq({ apiKey: import.meta.env.VITE_GROQ_API_KEY, dangerouslyAllowBrowser: true }) 
  : null;

const ELECTION_KNOWLEDGE = {
  greetings: [
    "Hello! 👋 I'm your Election Guide AI assistant. I can help you understand how elections work, voter registration, voting processes, and much more. What would you like to learn about?",
    "Welcome! 🗳️ I'm here to make elections easy to understand. Ask me anything about voting, democracy, or the election process!"
  ],
  topics: {
    'how do elections work': {
      normal: "Elections are the foundation of democracy! Here's how they work:\n\n1️⃣ **Registration** — Eligible citizens register to vote\n2️⃣ **Campaigning** — Candidates present their ideas and policies\n3️⃣ **Voting Day** — Citizens cast their secret ballots\n4️⃣ **Counting** — All votes are carefully counted\n5️⃣ **Results** — The candidate with the most votes wins\n\nThe whole process is overseen by an independent Election Commission to ensure fairness.",
      eli10: "Imagine your class needs to pick a new class president! 🏫 First, everyone tells everyone what cool things they'll do. On the big day, everyone writes their favorite person's name on a paper secretly! Then the teacher counts the papers, and whoever gets the most wins!"
    },
    'voter registration': {
      normal: "**Voter Registration** is the first step! It involves signing up on the official voter list. You usually need proof of identity, address, and age (18+).",
      eli10: "Before you can vote, you need to put your name on a special list — like signing up for a game! 📝 They check if you're old enough and then you're ready to play!"
    }
  },
  fallback: [
    "That's a great question about elections! I can tell you about how elections work, voter registration, how winners are decided, and more. Which topic interests you?",
    "Interesting question! 🤔 I specialize in election education. Want me to dive into voting processes or democracy basics?"
  ]
};

function findBestMatch(input) {
  const lower = input.toLowerCase().trim();
  if (lower.includes('hello') || lower.includes('hi')) return { type: 'greeting' };
  
  for (const [key, value] of Object.entries(ELECTION_KNOWLEDGE.topics)) {
    if (lower.includes(key) || key.split(' ').some(w => lower.includes(w) && w.length > 3)) {
      return { type: 'topic', data: value };
    }
  }
  return { type: 'fallback' };
}

export async function getChatResponse(message, eli10Mode = false) {
  // If Groq is configured, use it for a more dynamic response
  if (groq) {
    try {
      const completion = await groq.chat.completions.create({
        messages: [
          { 
            role: "system", 
            content: `You are Election Guide AI, a professional and helpful educational assistant. 
            Your goal is to explain election processes clearly. 
            ${eli10Mode ? "Explain everything like the user is 10 years old using simple metaphors and emojis." : "Use a professional, clear, and encouraging tone."}
            Only answer questions related to elections, democracy, voting, and civic participation. 
            If the user asks something unrelated, politely steer them back to election topics.` 
          },
          { role: "user", content: message },
        ],
        model: "llama-3.3-70b-versatile",
      });
      return completion.choices[0]?.message?.content || "I'm having trouble thinking right now. Could you try again?";
    } catch (error) {
      console.error("Groq API Error:", error);
      // Fallback to local knowledge if API fails
    }
  }

  // Fallback / Local logic
  return new Promise((resolve) => {
    setTimeout(() => {
      const match = findBestMatch(message);
      if (match.type === 'greeting') resolve(ELECTION_KNOWLEDGE.greetings[0]);
      else if (match.type === 'topic') resolve(eli10Mode ? match.data.eli10 : match.data.normal);
      else resolve(ELECTION_KNOWLEDGE.fallback[0]);
    }, 1000);
  });
}
