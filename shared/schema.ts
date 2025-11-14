import { z } from "zod";

// Heart Disease Prediction Input Schema
export const heartDiseasePredictionSchema = z.object({
  age: z.number().min(20).max(100),
  sex: z.enum(["0", "1"]), // 0 = female, 1 = male
  cp: z.enum(["0", "1", "2", "3"]), // chest pain type: 0 = typical angina, 1 = atypical angina, 2 = non-anginal pain, 3 = asymptomatic
  trestbps: z.number().min(80).max(200), // resting blood pressure (mm Hg)
  chol: z.number().min(100).max(600), // serum cholesterol (mg/dl)
  fbs: z.enum(["0", "1"]), // fasting blood sugar > 120 mg/dl: 0 = false, 1 = true
  restecg: z.enum(["0", "1", "2"]), // resting electrocardiographic results: 0 = normal, 1 = ST-T wave abnormality, 2 = left ventricular hypertrophy
  thalach: z.number().min(60).max(220), // maximum heart rate achieved
  exang: z.enum(["0", "1"]), // exercise induced angina: 0 = no, 1 = yes
  oldpeak: z.number().min(0).max(6.5), // ST depression induced by exercise relative to rest
  slope: z.enum(["0", "1", "2"]), // slope of the peak exercise ST segment: 0 = upsloping, 1 = flat, 2 = downsloping
  ca: z.number().min(0).max(3), // number of major vessels (0-3) colored by fluoroscopy
  thal: z.enum(["0", "1", "2", "3"]), // thalassemia: 0 = normal, 1 = fixed defect, 2 = reversible defect, 3 = not described
});

export type HeartDiseasePrediction = z.infer<typeof heartDiseasePredictionSchema>;

// Prediction Response Schema
export const predictionResponseSchema = z.object({
  prediction: z.number(), // 0 = no disease, 1 = disease
  risk: z.enum(["Low", "High"]),
  confidence: z.number().min(0).max(100), // confidence percentage
});

export type PredictionResponse = z.infer<typeof predictionResponseSchema>;
