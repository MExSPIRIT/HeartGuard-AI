import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PredictionForm from "@/components/prediction/PredictionForm";
import ResultsDisplay from "@/components/prediction/ResultsDisplay";

export interface HealthData {
  age: number;
  sex: string;
  chestPainType: string;
  restingBP: number;
  cholesterol: number;
  fastingBS: number;
  restingECG: string;
  maxHR: number;
  exerciseAngina: string;
  oldpeak: number;
  stSlope: string;
  bmi: number;
  smoking: string;
  alcohol: string;
  familyHistory: string;
}

export interface PredictionResult {
  riskLevel: "low" | "moderate" | "high";
  riskPercentage: number;
  insights: string[];
  recommendations: string[];
}

const Prediction = () => {
  const navigate = useNavigate();
  const [showResults, setShowResults] = useState(false);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handlePredict = async (data: HealthData) => {
    setIsAnalyzing(true);
    
    // Simulate API call with realistic delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock prediction logic (replace with actual API call)
    const risk = calculateRisk(data);
    
    setPredictionResult(risk);
    setShowResults(true);
    setIsAnalyzing(false);
  };

  const calculateRisk = (data: HealthData): PredictionResult => {
    let riskScore = 0;
    const insights: string[] = [];
    const recommendations: string[] = [];

    // Age risk
    if (data.age > 60) {
      riskScore += 25;
      insights.push("Age is a significant risk factor for heart disease.");
    } else if (data.age > 45) {
      riskScore += 15;
    }

    // Cholesterol risk
    if (data.cholesterol > 240) {
      riskScore += 20;
      insights.push("Your cholesterol level is above the healthy range.");
      recommendations.push("Reduce saturated fats and increase fiber intake");
    } else if (data.cholesterol > 200) {
      riskScore += 10;
    }

    // Blood pressure risk
    if (data.restingBP > 140) {
      riskScore += 20;
      insights.push("Your blood pressure is elevated.");
      recommendations.push("Monitor blood pressure regularly and reduce sodium intake");
    } else if (data.restingBP > 120) {
      riskScore += 10;
    }

    // BMI risk
    if (data.bmi > 30) {
      riskScore += 15;
      insights.push("Your BMI indicates obesity, which increases heart disease risk.");
      recommendations.push("Consider a balanced diet and regular exercise routine");
    } else if (data.bmi > 25) {
      riskScore += 8;
    }

    // Lifestyle factors
    if (data.smoking === "yes") {
      riskScore += 15;
      insights.push("Smoking significantly increases cardiovascular risk.");
      recommendations.push("Seek support to quit smoking immediately");
    }

    if (data.exerciseAngina === "yes") {
      riskScore += 10;
      insights.push("Exercise-induced chest pain requires medical attention.");
    }

    if (data.familyHistory === "yes") {
      riskScore += 10;
      insights.push("Family history of heart disease increases your risk.");
    }

    // Default recommendations
    if (recommendations.length === 0) {
      recommendations.push("Maintain a heart-healthy diet rich in fruits and vegetables");
      recommendations.push("Engage in at least 150 minutes of moderate exercise weekly");
      recommendations.push("Schedule regular check-ups with your healthcare provider");
    }

    // Determine risk level
    let riskLevel: "low" | "moderate" | "high";
    if (riskScore < 30) {
      riskLevel = "low";
    } else if (riskScore < 60) {
      riskLevel = "moderate";
      recommendations.push("Consider consulting a cardiologist for preventive care");
    } else {
      riskLevel = "high";
      recommendations.unshift("Seek immediate consultation with a cardiologist");
    }

    return {
      riskLevel,
      riskPercentage: Math.min(Math.round(riskScore), 100),
      insights,
      recommendations
    };
  };

  const handleReset = () => {
    setShowResults(false);
    setPredictionResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg animate-heartbeat">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">HeartGuard AI</h1>
                <p className="text-sm text-muted-foreground">Advanced Heart Disease Risk Assessment</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {!showResults ? (
          <>
            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 bg-card border-primary/20 shadow-soft hover:shadow-medium transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Activity className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Comprehensive Analysis</h3>
                    <p className="text-sm text-muted-foreground">
                      15+ health parameters analyzed using advanced AI algorithms
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-secondary/20 shadow-soft hover:shadow-medium transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <Brain className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">AI-Powered Insights</h3>
                    <p className="text-sm text-muted-foreground">
                      Personalized recommendations based on your health profile
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card border-accent/20 shadow-soft hover:shadow-medium transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Instant Results</h3>
                    <p className="text-sm text-muted-foreground">
                      Get your risk assessment and health insights in seconds
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Prediction Form */}
            <PredictionForm onSubmit={handlePredict} isAnalyzing={isAnalyzing} />
          </>
        ) : (
          <ResultsDisplay result={predictionResult!} onReset={handleReset} />
        )}
      </div>
    </div>
  );
};

export default Prediction;
