import { useEffect, useState } from "react";

interface RiskGaugeProps {
  percentage: number;
  riskLevel: "low" | "moderate" | "high";
}

const RiskGauge = ({ percentage, riskLevel }: RiskGaugeProps) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedPercentage(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  const getColor = () => {
    switch (riskLevel) {
      case "low":
        return "#059669"; // success
      case "moderate":
        return "#f59e0b"; // warning
      case "high":
        return "#dc2626"; // accent/destructive
      default:
        return "#6b7280";
    }
  };

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative">
        {/* Background circle */}
        <svg width="300" height="300" className="transform -rotate-90">
          <circle
            cx="150"
            cy="150"
            r={radius}
            stroke="hsl(var(--muted))"
            strokeWidth="20"
            fill="none"
          />
          {/* Animated progress circle */}
          <circle
            cx="150"
            cy="150"
            r={radius}
            stroke={getColor()}
            strokeWidth="20"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-2000 ease-out"
            style={{ transitionDuration: "2s" }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-6xl font-bold" style={{ color: getColor() }}>
            {animatedPercentage}%
          </div>
          <div className="text-lg font-medium text-muted-foreground mt-2">
            Risk Score
          </div>
        </div>
      </div>

      {/* Risk level indicator */}
      <div className="mt-6 text-center">
        <div 
          className="inline-block px-6 py-3 rounded-full font-semibold text-lg"
          style={{ 
            backgroundColor: `${getColor()}20`,
            color: getColor()
          }}
        >
          {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
        </div>
      </div>

      {/* Risk scale */}
      <div className="w-full max-w-md mt-8">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Low</span>
          <span>Moderate</span>
          <span>High</span>
        </div>
        <div className="h-3 rounded-full bg-gradient-to-r from-success via-warning to-accent" />
        <div className="relative h-4">
          <div
            className="absolute w-0.5 h-full bg-foreground"
            style={{ left: `${animatedPercentage}%`, transition: "left 2s ease-out" }}
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;
