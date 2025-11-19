import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Send, Bot, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your HeartGuard AI assistant. I'm here to answer questions about heart health, help you understand your risk factors, and provide guidance on maintaining cardiovascular wellness. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes("blood pressure") || lowerQuestion.includes("bp")) {
      return "Blood pressure is a key indicator of heart health. Normal blood pressure is typically around 120/80 mm Hg. High blood pressure (hypertension) increases your risk of heart disease and stroke. To maintain healthy blood pressure:\n\n• Reduce sodium intake\n• Exercise regularly (30 minutes daily)\n• Maintain a healthy weight\n• Limit alcohol consumption\n• Manage stress through relaxation techniques\n\nIf your blood pressure is consistently high, consult your doctor for proper management.";
    }

    if (lowerQuestion.includes("cholesterol")) {
      return "Cholesterol management is crucial for heart health. Here's what you should know:\n\n• Total cholesterol should be below 200 mg/dL\n• LDL (bad cholesterol) should be below 100 mg/dL\n• HDL (good cholesterol) should be above 60 mg/dL\n\nTo improve cholesterol levels:\n• Eat more fiber-rich foods\n• Choose healthy fats (olive oil, avocados)\n• Limit saturated and trans fats\n• Exercise regularly\n• Consider omega-3 supplements\n\nRegular cholesterol screening is recommended, especially after age 35.";
    }

    if (lowerQuestion.includes("exercise") || lowerQuestion.includes("workout")) {
      return "Exercise is one of the best things you can do for your heart! Here are recommendations:\n\n• Aim for 150 minutes of moderate aerobic activity weekly\n• Include strength training 2-3 times per week\n• Activities like brisk walking, swimming, or cycling are excellent\n• Start slowly if you're new to exercise\n• Always warm up and cool down\n\nBenefits include:\n✓ Lower blood pressure\n✓ Improved cholesterol levels\n✓ Better weight management\n✓ Reduced stress\n\nConsult your doctor before starting a new exercise program, especially if you have existing heart conditions.";
    }

    if (lowerQuestion.includes("diet") || lowerQuestion.includes("food")) {
      return "A heart-healthy diet is essential for cardiovascular wellness. Follow these guidelines:\n\n🥗 DO EAT:\n• Fruits and vegetables (5+ servings daily)\n• Whole grains (brown rice, oats, quinoa)\n• Lean proteins (fish, chicken, legumes)\n• Healthy fats (nuts, olive oil, avocados)\n• Fatty fish rich in omega-3s (salmon, mackerel)\n\n❌ LIMIT:\n• Saturated fats and trans fats\n• Sodium (less than 2,300mg daily)\n• Added sugars\n• Processed foods\n• Red meat\n\nConsider the Mediterranean or DASH diet - both are proven to support heart health!";
    }

    if (lowerQuestion.includes("stress") || lowerQuestion.includes("anxiety")) {
      return "Chronic stress can negatively impact heart health. Here are effective stress management techniques:\n\n• Practice deep breathing exercises\n• Try meditation or mindfulness (even 10 minutes daily helps)\n• Get adequate sleep (7-9 hours nightly)\n• Stay physically active\n• Maintain social connections\n• Consider yoga or tai chi\n• Limit caffeine and alcohol\n• Seek professional help if needed\n\nStress management is just as important as diet and exercise for heart health. Don't hesitate to speak with a mental health professional if stress feels overwhelming.";
    }

    if (lowerQuestion.includes("risk") || lowerQuestion.includes("assessment")) {
      return "Want to know your heart disease risk? I recommend using our comprehensive assessment tool!\n\nThe assessment analyzes:\n• Age and biological factors\n• Blood pressure and cholesterol\n• Lifestyle habits (smoking, exercise)\n• Family history\n• ECG results\n• And 10+ other health parameters\n\nYou'll receive:\n✓ Personalized risk score\n✓ Detailed health insights\n✓ Custom recommendations\n✓ Downloadable report\n\nWould you like to start your assessment now? Click 'Start Assessment' in the main menu!";
    }

    return "I'm here to help with heart health questions! I can provide information about:\n\n• Blood pressure management\n• Cholesterol and lipid profiles\n• Heart-healthy diet and nutrition\n• Exercise recommendations\n• Risk factors and prevention\n• Lifestyle modifications\n• Understanding your assessment results\n\nWhat specific aspect of heart health would you like to learn more about? Or if you'd like a comprehensive assessment, click 'Start Assessment' from the home page!";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Bot className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Health AI Assistant</h1>
                <p className="text-sm text-muted-foreground">Ask me anything about heart health</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                message.role === "user" 
                  ? "bg-primary" 
                  : "bg-gradient-primary"
              }`}>
                {message.role === "user" ? (
                  <User className="h-5 w-5 text-primary-foreground" />
                ) : (
                  <Bot className="h-5 w-5 text-primary-foreground" />
                )}
              </div>
              
              <Card className={`flex-1 p-4 ${
                message.role === "user" 
                  ? "bg-primary/10 border-primary/20" 
                  : "bg-card"
              }`}>
                <p className="text-sm text-muted-foreground mb-1">
                  {message.role === "user" ? "You" : "HeartGuard AI"}
                </p>
                <p className="whitespace-pre-line">{message.content}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </Card>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <Card className="flex-1 p-4">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t bg-card py-4">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex gap-4">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about heart health, risk factors, diet, exercise..."
              className="flex-1"
            />
            <Button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-gradient-primary hover:opacity-90"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
