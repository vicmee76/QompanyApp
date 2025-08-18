export const allSuggestions = [
  'What does this company do?',
  'Can you explain your pricing plans?',
  'What are your core values?',
  'How can I contact support?',
  'Where are you located?',
  'What is your refund policy?',
  'Who is on your leadership team?',
  'How do I get started?',
  'What industries do you serve?',
  'How secure is my data?',
  'Can I integrate with other tools?',
  'What makes your AI unique?',
  'How do I reset my password?',
  'What is your privacy policy?',
  'How do I schedule a demo?',
  'What languages do you support?',
  'How do I update my company info?',
  'What is your uptime guarantee?',
  'How do I delete my account?',
  'What is your cancellation policy?',
  'How do I invite team members?',
  'Can I export my data?',
  'What is your onboarding process?',
  'How do I contact sales?',
  'What is your mission statement?',
  'How do I access analytics?',
  'What support options are available?',
  'How do I change my subscription?',
  'What is your roadmap?',
  'How do I report a bug?',
  'What is your refund process?'
];

export function getRandomSuggestions(arr, n) {
  const result = [];
  const used = new Set();
  while (result.length < n && used.size < arr.length) {
    const idx = Math.floor(Math.random() * arr.length);
    if (!used.has(idx)) {
      used.add(idx);
      result.push(arr[idx]);
    }
  }
  return result;
} 