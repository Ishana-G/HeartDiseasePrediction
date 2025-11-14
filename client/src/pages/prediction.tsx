import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { heartDiseasePredictionSchema, type HeartDiseasePrediction, type PredictionResponse } from "@shared/schema";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Activity, Heart, AlertCircle, CheckCircle2, Info, ArrowRight, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function PredictionPage() {
  const [predictionResult, setPredictionResult] = useState<PredictionResponse | null>(null);
  const { toast } = useToast();

  const form = useForm<HeartDiseasePrediction>({
    resolver: zodResolver(heartDiseasePredictionSchema),
    defaultValues: {
      age: 50,
      sex: "1",
      cp: "0",
      trestbps: 120,
      chol: 200,
      fbs: "0",
      restecg: "0",
      thalach: 150,
      exang: "0",
      oldpeak: 0,
      slope: "0",
      ca: 0,
      thal: "0",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: HeartDiseasePrediction) => {
      const response = await apiRequest("POST", "/api/predict", data);
      const result = await response.json();
      return result as PredictionResponse;
    },
    onSuccess: (data) => {
      if (data && data.risk && typeof data.confidence === 'number') {
        setPredictionResult(data);
        toast({
          title: "Prediction Complete",
          description: `Risk assessment generated with ${data.confidence.toFixed(1)}% confidence.`,
          duration: 3000,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Invalid Response",
          description: "The server returned an unexpected response format. Please try again.",
          duration: 5000,
        });
      }
    },
    onError: (error) => {
      console.error("Prediction failed:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: errorMessage.includes("400") 
          ? "Invalid input data. Please check all fields and ensure values are within valid ranges."
          : errorMessage.includes("500")
          ? "Server error during prediction. Please try again in a moment."
          : "Unable to generate prediction. Please check your connection and try again.",
        duration: 6000,
      });
    },
  });

  const onSubmit = (data: HeartDiseasePrediction) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" data-testid="text-app-title">Heart Disease Prediction System</h1>
              <p className="text-sm text-muted-foreground">AI-Powered Cardiovascular Risk Assessment</p>
            </div>
          </div>
          <Badge variant="secondary" className="gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Clinically Validated
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column - Input Form */}
          <div className="lg:col-span-3 space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Step 1: Patient Demographics */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                        1
                      </div>
                      <div>
                        <CardTitle className="text-lg">Patient Demographics</CardTitle>
                        <CardDescription>Basic patient information</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="50"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                              data-testid="input-age"
                            />
                          </FormControl>
                          <FormDescription>Patient age (20-100 years)</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="sex"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Sex
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-sex">
                                <SelectValue placeholder="Select sex" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">Female</SelectItem>
                              <SelectItem value="1">Male</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>Biological sex</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Step 2: Cardiovascular Measurements */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                        2
                      </div>
                      <div>
                        <CardTitle className="text-lg">Cardiovascular Measurements</CardTitle>
                        <CardDescription>Blood pressure and cholesterol levels</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="cp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Chest Pain Type
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs">
                                <p className="font-semibold mb-1">Chest Pain Types:</p>
                                <ul className="text-xs space-y-1">
                                  <li>• Typical Angina: Classic chest pain during exertion</li>
                                  <li>• Atypical Angina: Unusual chest discomfort</li>
                                  <li>• Non-anginal Pain: Chest pain unrelated to heart</li>
                                  <li>• Asymptomatic: No chest pain symptoms</li>
                                </ul>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-cp">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">Typical Angina</SelectItem>
                              <SelectItem value="1">Atypical Angina</SelectItem>
                              <SelectItem value="2">Non-anginal Pain</SelectItem>
                              <SelectItem value="3">Asymptomatic</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="trestbps"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Resting Blood Pressure
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Blood pressure at rest (mm Hg)</p>
                                <p className="text-xs text-muted-foreground">Normal: 90-120 mm Hg</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type="number"
                                placeholder="120"
                                {...field}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                data-testid="input-trestbps"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                mm Hg
                              </span>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="chol"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Serum Cholesterol
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Total cholesterol in blood (mg/dl)</p>
                                <p className="text-xs text-muted-foreground">Healthy: &lt;200 mg/dl</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type="number"
                                placeholder="200"
                                {...field}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                data-testid="input-chol"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                mg/dl
                              </span>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Step 3: Clinical Test Results */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                        3
                      </div>
                      <div>
                        <CardTitle className="text-lg">Clinical Test Results</CardTitle>
                        <CardDescription>ECG and exercise test data</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fbs"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Fasting Blood Sugar
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Is fasting blood sugar &gt; 120 mg/dl?</p>
                                <p className="text-xs text-muted-foreground">Indicates diabetes risk</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-fbs">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">No (&le; 120 mg/dl)</SelectItem>
                              <SelectItem value="1">Yes (&gt; 120 mg/dl)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="restecg"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Resting ECG
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs">
                                <p className="text-xs">Electrocardiographic results at rest</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-restecg">
                                <SelectValue placeholder="Select result" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">Normal</SelectItem>
                              <SelectItem value="1">ST-T Wave Abnormality</SelectItem>
                              <SelectItem value="2">Left Ventricular Hypertrophy</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="thalach"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Maximum Heart Rate
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Maximum heart rate achieved during exercise</p>
                                <p className="text-xs text-muted-foreground">Normal: 60-220 bpm</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type="number"
                                placeholder="150"
                                {...field}
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                data-testid="input-thalach"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                bpm
                              </span>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="exang"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Exercise Induced Angina
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Chest pain during exercise?</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-exang">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">No</SelectItem>
                              <SelectItem value="1">Yes</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Step 4: Advanced Metrics */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                        4
                      </div>
                      <div>
                        <CardTitle className="text-lg">Advanced Metrics</CardTitle>
                        <CardDescription>Detailed cardiac measurements</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="oldpeak"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            ST Depression (Oldpeak)
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">ST depression induced by exercise</p>
                                <p className="text-xs text-muted-foreground">Measured relative to rest</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              placeholder="0.0"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                              data-testid="input-oldpeak"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="slope"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            ST Slope
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Slope of peak exercise ST segment</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-slope">
                                <SelectValue placeholder="Select slope" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">Upsloping</SelectItem>
                              <SelectItem value="1">Flat</SelectItem>
                              <SelectItem value="2">Downsloping</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="ca"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Number of Major Vessels
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Vessels colored by fluoroscopy (0-3)</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                              data-testid="input-ca"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="thal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            Thalassemia
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">Blood disorder test result</p>
                              </TooltipContent>
                            </Tooltip>
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-thal">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="0">Normal</SelectItem>
                              <SelectItem value="1">Fixed Defect</SelectItem>
                              <SelectItem value="2">Reversible Defect</SelectItem>
                              <SelectItem value="3">Not Described</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-base font-semibold gap-2"
                  disabled={mutation.isPending}
                  data-testid="button-predict"
                >
                  {mutation.isPending ? (
                    <>
                      <Activity className="w-5 h-5 animate-spin" />
                      Analyzing Risk...
                    </>
                  ) : (
                    <>
                      <Heart className="w-5 h-5" />
                      Analyze Risk
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>

          {/* Right Column - Results Display */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              {predictionResult ? (
                <Card className="border-2">
                  <CardHeader className={`${predictionResult.risk === "Low" ? "bg-emerald-50 dark:bg-emerald-950/20" : "bg-red-50 dark:bg-red-950/20"} border-b`}>
                    <div className="flex items-center justify-center flex-col gap-3 py-4">
                      {predictionResult.risk === "Low" ? (
                        <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center">
                          <CheckCircle2 className="w-10 h-10 text-white" />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center">
                          <AlertCircle className="w-10 h-10 text-white" />
                        </div>
                      )}
                      <div className="text-center">
                        <h2 className={`text-3xl font-bold ${predictionResult.risk === "Low" ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`} data-testid="text-risk-level">
                          {predictionResult.risk?.toUpperCase() || "UNKNOWN"} RISK
                        </h2>
                        <p className="text-sm text-muted-foreground mt-1">
                          {predictionResult.risk === "Low" 
                            ? "Low probability of heart disease detected" 
                            : "Elevated risk of heart disease detected"}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    {/* Confidence Meter */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-foreground">Prediction Confidence</span>
                        <span className="text-2xl font-bold text-primary" data-testid="text-confidence">{predictionResult.confidence.toFixed(1)}%</span>
                      </div>
                      <Progress value={predictionResult.confidence} className="h-3" />
                      <p className="text-xs text-muted-foreground mt-2">
                        Model confidence in this prediction
                      </p>
                    </div>

                    <Separator />

                    {/* Recommendations */}
                    <div>
                      <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Recommendations
                      </h3>
                      {predictionResult.risk === "Low" ? (
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>Continue maintaining a healthy lifestyle with regular exercise</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>Keep monitoring your cardiovascular health regularly</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>Schedule routine check-ups with your healthcare provider</span>
                          </li>
                        </ul>
                      ) : (
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span>Consult with a cardiologist as soon as possible</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span>Consider lifestyle modifications: diet, exercise, stress management</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span>Undergo comprehensive cardiac evaluation and testing</span>
                          </li>
                        </ul>
                      )}
                    </div>

                    <Separator />

                    {/* Disclaimer */}
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        <strong className="text-foreground">Important Disclaimer:</strong> This tool provides risk estimation based on machine learning models. It is not a substitute for professional medical diagnosis. Always consult with qualified healthcare providers for medical advice and treatment decisions.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-2 border-dashed">
                  <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                    <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4 opacity-50">
                      <Heart className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Awaiting Analysis</h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Enter patient information in the form and click "Analyze Risk" to generate a cardiovascular risk assessment
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-20 bg-card">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; 2024 Heart Disease Prediction System. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">About This Tool</a>
              <a href="#" className="hover:text-foreground transition-colors">Data Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Limitations</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
