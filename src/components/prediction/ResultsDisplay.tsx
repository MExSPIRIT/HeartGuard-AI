import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Heart, AlertCircle, CheckCircle, TrendingUp, Download, RotateCcw } from "lucide-react";
import { PredictionResult } from "@/pages/Prediction";
import RiskGauge from "./RiskGauge";

interface ResultsDisplayProps {
  result: PredictionResult;
  onReset: () => void;
}

const ResultsDisplay = ({ result, onReset }: ResultsDisplayProps) => {
  const getRiskColor = () => {
    switch (result.riskLevel) {
      case "low":
        return "text-success";
      case "moderate":
        return "text-warning";
      case "high":
        return "text-accent";
      default:
        return "text-muted-foreground";
    }
  };

  const getRiskIcon = () => {
    switch (result.riskLevel) {
      case "low":
        return <CheckCircle className="h-6 w-6" />;
      case "moderate":
        return <AlertCircle className="h-6 w-6" />;
      case "high":
        return <AlertCircle className="h-6 w-6" />;
      default:
        return null;
    }
  };

  const getRiskMessage = () => {
    switch (result.riskLevel) {
      case "low":
        return "Your heart disease risk appears to be low. Keep up the healthy habits!";
      case "moderate":
        return "You have a moderate risk of heart disease. Consider the recommendations below.";
      case "high":
        return "You have a high risk of heart disease. Please consult a healthcare professional soon.";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Risk Level Alert */}
      <Alert className={`border-2 ${result.riskLevel === 'high' ? 'border-accent bg-accent/5' : result.riskLevel === 'moderate' ? 'border-warning bg-warning/5' : 'border-success bg-success/5'}`}>
        <div className={`flex items-start gap-4 ${getRiskColor()}`}>
          {getRiskIcon()}
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">
              {result.riskLevel.toUpperCase()} RISK DETECTED
            </h3>
            <AlertDescription className="text-base">
              {getRiskMessage()}
            </AlertDescription>
          </div>
        </div>
      </Alert>

      {/* Risk Gauge */}
      <Card className="p-8 shadow-medium">
        <RiskGauge percentage={result.riskPercentage} riskLevel={result.riskLevel} />
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Key Insights */}
        <Card className="p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-semibold">Key Health Insights</h3>
          </div>
          <div className="space-y-3">
            {result.insights.map((insight, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <div className="mt-0.5">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <p className="text-sm">{insight}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Recommendations */}
        <Card className="p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="h-5 w-5 text-secondary" />
            <h3 className="text-xl font-semibold">Personalized Recommendations</h3>
          </div>
          <div className="space-y-3">
            {result.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <p className="text-sm">{recommendation}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Medical Disclaimer */}
      <Card className="p-6 bg-muted/50 border-muted">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div className="text-sm text-muted-foreground">
            <p className="font-semibold mb-1">Medical Disclaimer</p>
            <p>
              This assessment is for informational purposes only and does not constitute medical advice. 
              Always consult with a qualified healthcare professional for proper diagnosis and treatment. 
              In case of emergency, call your local emergency services immediately.
            </p>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Button
          size="lg"
          variant="outline"
          onClick={onReset}
          className="gap-2"
        >
          <RotateCcw className="h-5 w-5" />
          New Assessment
        </Button>
        <Button
          size="lg"
          className="gap-2 bg-gradient-primary hover:opacity-90"
          onClick={() => window.print()}
        >
          <Download className="h-5 w-5" />
          Download Report
        </Button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
