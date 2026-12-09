export function getAssistantReply(input) {
  const question = input.trim().toLowerCase();

  if (/medical|diagnos|treat|cure|symptom|prescription/.test(question)) {
    return {
      text: "I can share general information from this website, but I can't provide medical advice, diagnosis, or treatment guidance.",
    };
  }

  if (/platform|quantum|intelligence|roadmap|ai/.test(question)) {
    return {
      text: "SCIBEX Quantum Intelligence is a forward-looking roadmap for connected, preventive, and personalised healthcare. It is a vision, not a finished product.",
      href: "/quantum-intelligence",
      linkLabel: "Explore the platform",
    };
  }

  if (/product|beverage|hervolt|sugarshield|vigorx/.test(question)) {
    return {
      text: "The site lists HerVolt, SugarShield, and VigorX in the functional beverage portfolio. Visit Products for the current public information.",
      href: "/products",
      linkLabel: "View products",
    };
  }

  if (/leadership|leader|founder|team|board/.test(question)) {
    return {
      text: "The Leadership page has the current nine-person roster and the group's governance overview.",
      href: "/leadership",
      linkLabel: "Meet the leadership team",
    };
  }

  if (/division|company|group|what is scibex|about scibex/.test(question)) {
    return {
      text: "SCIBEX is an integrated biosciences, healthcare, wellness, AI, and trade group operating across India and the USA.",
      href: "/group-companies",
      linkLabel: "Explore the group",
    };
  }

  if (/partner|invest|collaborat/.test(question)) {
    return {
      text: "The Investor & Partner Relations page outlines the group's partnership areas and inquiry options.",
      href: "/investor-partners",
      linkLabel: "Explore partnerships",
    };
  }

  return {
    text: "I can help you explore SCIBEX, its divisions, products, leadership, and platform roadmap. Try one of the quick questions below.",
  };
}
