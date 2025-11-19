import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Activity, Shield, Brain, MessageCircle, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 animate-float">
              <div className="p-4 bg-gradient-primary rounded-2xl shadow-hard animate-heartbeat">
                <Heart className="h-16 w-16 text-primary-foreground" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              HeartGuard AI
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Advanced AI-powered heart disease risk assessment. Get personalized insights and 
              recommendations to protect your cardiovascular health.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/prediction")}
                className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-6 shadow-medium"
              >
                <Activity className="mr-2 h-6 w-6" />
                Start Health Assessment
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/chat")}
                className="text-lg px-8 py-6 border-2"
              >
                <MessageCircle className="mr-2 h-6 w-6" />
                Talk to Health AI
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" />
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Comprehensive Heart Health Analysis
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI analyzes multiple health parameters to provide accurate risk assessment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6 hover:shadow-medium transition-shadow bg-card border-primary/20">
            <div className="p-3 bg-gradient-primary rounded-lg w-fit mb-4">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">15+ Health Metrics</h3>
            <p className="text-muted-foreground">
              Comprehensive analysis including blood pressure, cholesterol, ECG results, and lifestyle factors
            </p>
          </Card>

          <Card className="p-6 hover:shadow-medium transition-shadow bg-card border-secondary/20">
            <div className="p-3 bg-gradient-success rounded-lg w-fit mb-4">
              <Brain className="h-6 w-6 text-success-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Insights</h3>
            <p className="text-muted-foreground">
              Advanced machine learning algorithms provide personalized health insights and risk assessment
            </p>
          </Card>

          <Card className="p-6 hover:shadow-medium transition-shadow bg-card border-accent/20">
            <div className="p-3 bg-accent rounded-lg w-fit mb-4">
              <Shield className="h-6 w-6 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-muted-foreground">
              Your health data is encrypted and secure. We prioritize your privacy and data protection
            </p>
          </Card>

          <Card className="p-6 hover:shadow-medium transition-shadow bg-card border-primary/20">
            <div className="p-3 bg-primary rounded-lg w-fit mb-4">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Personalized Recommendations</h3>
            <p className="text-muted-foreground">
              Get tailored advice on diet, exercise, and lifestyle changes to improve your heart health
            </p>
          </Card>

          <Card className="p-6 hover:shadow-medium transition-shadow bg-card border-secondary/20">
            <div className="p-3 bg-secondary rounded-lg w-fit mb-4">
              <TrendingUp className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Track Your Progress</h3>
            <p className="text-muted-foreground">
              Monitor your heart health over time with detailed history and progress tracking
            </p>
          </Card>

          <Card className="p-6 hover:shadow-medium transition-shadow bg-card border-accent/20">
            <div className="p-3 bg-gradient-danger rounded-lg w-fit mb-4">
              <MessageCircle className="h-6 w-6 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">24/7 Health Chatbot</h3>
            <p className="text-muted-foreground">
              Ask questions and get instant answers about heart health and your results anytime
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Check Your Heart Health?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Take the first step towards a healthier heart. Our assessment takes less than 5 minutes.
          </p>
          <Button 
            size="lg"
            variant="secondary"
            onClick={() => navigate("/prediction")}
            className="text-lg px-8 py-6 shadow-hard"
          >
            <Activity className="mr-2 h-6 w-6" />
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-5 w-5 text-primary animate-heartbeat" />
            <span className="font-semibold">HeartGuard AI</span>
          </div>
          <p className="text-sm">
            This tool is for informational purposes only and does not constitute medical advice.
            Always consult with a qualified healthcare professional.
          </p>
          <p className="text-sm mt-2">
            © 2025 HeartGuard AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
