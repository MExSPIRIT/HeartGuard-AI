import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Activity, Heart, Cigarette, Wine, Users } from "lucide-react";
import { HealthData } from "@/pages/Prediction";

interface PredictionFormProps {
  onSubmit: (data: HealthData) => void;
  isAnalyzing: boolean;
}

const PredictionForm = ({ onSubmit, isAnalyzing }: PredictionFormProps) => {
  const [formData, setFormData] = useState<HealthData>({
    age: 45,
    sex: "M",
    chestPainType: "ATA",
    restingBP: 120,
    cholesterol: 200,
    fastingBS: 0,
    restingECG: "Normal",
    maxHR: 150,
    exerciseAngina: "no",
    oldpeak: 0,
    stSlope: "Up",
    bmi: 25,
    smoking: "no",
    alcohol: "no",
    familyHistory: "no"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateField = (field: keyof HealthData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="p-8 shadow-medium">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Heart className="h-6 w-6 text-primary" />
          Health Assessment Form
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Demographics */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="age" className="flex items-center gap-2 mb-2">
                Age: {formData.age} years
              </Label>
              <Slider
                id="age"
                min={18}
                max={100}
                step={1}
                value={[formData.age]}
                onValueChange={([value]) => updateField("age", value)}
                className="w-full"
              />
            </div>

            <div>
              <Label htmlFor="sex">Biological Sex</Label>
              <Select value={formData.sex} onValueChange={(value) => updateField("sex", value)}>
                <SelectTrigger id="sex">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Male</SelectItem>
                  <SelectItem value="F">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="bmi" className="flex items-center gap-2 mb-2">
                BMI: {formData.bmi.toFixed(1)}
              </Label>
              <Slider
                id="bmi"
                min={15}
                max={50}
                step={0.1}
                value={[formData.bmi]}
                onValueChange={([value]) => updateField("bmi", value)}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.bmi < 18.5 ? "Underweight" :
                 formData.bmi < 25 ? "Normal" :
                 formData.bmi < 30 ? "Overweight" : "Obese"}
              </p>
            </div>
          </div>

          {/* Cardiovascular Metrics */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="restingBP" className="flex items-center gap-2 mb-2">
                <Activity className="h-4 w-4" />
                Resting Blood Pressure: {formData.restingBP} mm Hg
              </Label>
              <Slider
                id="restingBP"
                min={80}
                max={200}
                step={1}
                value={[formData.restingBP]}
                onValueChange={([value]) => updateField("restingBP", value)}
                className="w-full"
              />
            </div>

            <div>
              <Label htmlFor="cholesterol" className="flex items-center gap-2 mb-2">
                Cholesterol Level: {formData.cholesterol} mg/dl
              </Label>
              <Slider
                id="cholesterol"
                min={100}
                max={400}
                step={1}
                value={[formData.cholesterol]}
                onValueChange={([value]) => updateField("cholesterol", value)}
                className="w-full"
              />
            </div>

            <div>
              <Label htmlFor="maxHR" className="flex items-center gap-2 mb-2">
                <Heart className="h-4 w-4" />
                Maximum Heart Rate: {formData.maxHR} bpm
              </Label>
              <Slider
                id="maxHR"
                min={60}
                max={220}
                step={1}
                value={[formData.maxHR]}
                onValueChange={([value]) => updateField("maxHR", value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Clinical Indicators */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="chestPainType">Chest Pain Type</Label>
              <Select value={formData.chestPainType} onValueChange={(value) => updateField("chestPainType", value)}>
                <SelectTrigger id="chestPainType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ATA">Atypical Angina</SelectItem>
                  <SelectItem value="NAP">Non-Anginal Pain</SelectItem>
                  <SelectItem value="ASY">Asymptomatic</SelectItem>
                  <SelectItem value="TA">Typical Angina</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="restingECG">Resting ECG</Label>
              <Select value={formData.restingECG} onValueChange={(value) => updateField("restingECG", value)}>
                <SelectTrigger id="restingECG">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="ST">ST-T Wave Abnormality</SelectItem>
                  <SelectItem value="LVH">Left Ventricular Hypertrophy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="stSlope">ST Slope</Label>
              <Select value={formData.stSlope} onValueChange={(value) => updateField("stSlope", value)}>
                <SelectTrigger id="stSlope">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Up">Upsloping</SelectItem>
                  <SelectItem value="Flat">Flat</SelectItem>
                  <SelectItem value="Down">Downsloping</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="oldpeak" className="flex items-center gap-2 mb-2">
                Oldpeak (ST Depression): {formData.oldpeak.toFixed(1)}
              </Label>
              <Slider
                id="oldpeak"
                min={0}
                max={6}
                step={0.1}
                value={[formData.oldpeak]}
                onValueChange={([value]) => updateField("oldpeak", value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Lifestyle & History */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Cigarette className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="smoking" className="cursor-pointer">Smoking Habit</Label>
              </div>
              <Switch
                id="smoking"
                checked={formData.smoking === "yes"}
                onCheckedChange={(checked) => updateField("smoking", checked ? "yes" : "no")}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Wine className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="alcohol" className="cursor-pointer">Alcohol Consumption</Label>
              </div>
              <Switch
                id="alcohol"
                checked={formData.alcohol === "yes"}
                onCheckedChange={(checked) => updateField("alcohol", checked ? "yes" : "no")}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="familyHistory" className="cursor-pointer">Family History of Heart Disease</Label>
              </div>
              <Switch
                id="familyHistory"
                checked={formData.familyHistory === "yes"}
                onCheckedChange={(checked) => updateField("familyHistory", checked ? "yes" : "no")}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="exerciseAngina" className="cursor-pointer">Exercise-Induced Angina</Label>
              </div>
              <Switch
                id="exerciseAngina"
                checked={formData.exerciseAngina === "yes"}
                onCheckedChange={(checked) => updateField("exerciseAngina", checked ? "yes" : "no")}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <Label htmlFor="fastingBS" className="cursor-pointer">Fasting Blood Sugar &gt; 120 mg/dl</Label>
              <Switch
                id="fastingBS"
                checked={formData.fastingBS === 1}
                onCheckedChange={(checked) => updateField("fastingBS", checked ? 1 : 0)}
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            type="submit"
            size="lg"
            disabled={isAnalyzing}
            className="bg-gradient-primary hover:opacity-90 transition-opacity px-12 text-lg shadow-medium"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                Analyzing Your Health Data...
              </>
            ) : (
              <>
                <Heart className="mr-2 h-5 w-5" />
                Analyze Heart Health
              </>
            )}
          </Button>
        </div>
      </Card>
    </form>
  );
};

export default PredictionForm;
