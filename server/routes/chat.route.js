import express from "express";

const router = express.Router();

// Simple chat response system
router.post("/predict", async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Simple response logic - you can enhance this with AI/ML later
    let response = "I'm here to help! How can I assist you today?";
    
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      response = "Hello! Welcome to our platform. How can I help you?";
    } else if (lowerMessage.includes("help")) {
      response = "I can help you with: finding gigs, placing orders, user support, and more. What do you need?";
    } else if (lowerMessage.includes("gig") || lowerMessage.includes("service")) {
      response = "We have many great gigs and services available. You can browse them in our gigs section!";
    } else if (lowerMessage.includes("order") || lowerMessage.includes("buy")) {
      response = "To place an order, simply browse our gigs and click on the one you like. I'm here if you need help!";
    } else if (lowerMessage.includes("contact") || lowerMessage.includes("support")) {
      response = "You can contact our support team through the contact form or email us directly. I'm also here to help!";
    } else if (lowerMessage.includes("thank")) {
      response = "You're welcome! Is there anything else I can help you with?";
    } else if (lowerMessage.includes("bye") || lowerMessage.includes("goodbye")) {
      response = "Goodbye! Feel free to come back if you need any help. Have a great day!";
    }

    res.json({ answer: response });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Something went wrong with the chat" });
  }
});

export default router; 