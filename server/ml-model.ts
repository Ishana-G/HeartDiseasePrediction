import type { HeartDiseasePrediction, PredictionResponse } from "@shared/schema";

/**
 * Heart Disease Prediction Model
 * This is a rule-based system that simulates ML model predictions
 * based on clinical risk factors validated in cardiovascular research.
 * 
 * In a production system, this would be replaced with a trained ML model
 * (e.g., scikit-learn model loaded via Python bridge or TensorFlow.js)
 */

export function predictHeartDisease(data: HeartDiseasePrediction): PredictionResponse {
  let riskScore = 0;
  let totalFactors = 0;

  // Age risk (higher age = higher risk)
  if (data.age > 60) {
    riskScore += 3;
  } else if (data.age > 50) {
    riskScore += 2;
  } else if (data.age > 40) {
    riskScore += 1;
  }
  totalFactors += 3;

  // Sex (males have higher risk)
  if (data.sex === "1") {
    riskScore += 1;
  }
  totalFactors += 1;

  // Chest pain type (asymptomatic or atypical is higher risk)
  const cp = parseInt(data.cp);
  if (cp === 3) {
    riskScore += 3; // asymptomatic
  } else if (cp === 1) {
    riskScore += 2; // atypical angina
  } else if (cp === 2) {
    riskScore += 1; // non-anginal
  }
  totalFactors += 3;

  // Resting blood pressure (high BP = higher risk)
  if (data.trestbps > 140) {
    riskScore += 3;
  } else if (data.trestbps > 130) {
    riskScore += 2;
  } else if (data.trestbps > 120) {
    riskScore += 1;
  }
  totalFactors += 3;

  // Cholesterol (high cholesterol = higher risk)
  if (data.chol > 240) {
    riskScore += 3;
  } else if (data.chol > 200) {
    riskScore += 2;
  }
  totalFactors += 3;

  // Fasting blood sugar (diabetes indicator)
  if (data.fbs === "1") {
    riskScore += 2;
  }
  totalFactors += 2;

  // Resting ECG (abnormalities = higher risk)
  const restecg = parseInt(data.restecg);
  if (restecg === 2) {
    riskScore += 3; // left ventricular hypertrophy
  } else if (restecg === 1) {
    riskScore += 2; // ST-T wave abnormality
  }
  totalFactors += 3;

  // Maximum heart rate (lower = higher risk for age)
  const expectedMaxHR = 220 - data.age;
  const percentOfMax = (data.thalach / expectedMaxHR) * 100;
  if (percentOfMax < 60) {
    riskScore += 3;
  } else if (percentOfMax < 75) {
    riskScore += 2;
  } else if (percentOfMax < 85) {
    riskScore += 1;
  }
  totalFactors += 3;

  // Exercise induced angina
  if (data.exang === "1") {
    riskScore += 3;
  }
  totalFactors += 3;

  // ST depression (oldpeak)
  if (data.oldpeak > 2.5) {
    riskScore += 3;
  } else if (data.oldpeak > 1.5) {
    riskScore += 2;
  } else if (data.oldpeak > 0.5) {
    riskScore += 1;
  }
  totalFactors += 3;

  // Slope of ST segment
  const slope = parseInt(data.slope);
  if (slope === 2) {
    riskScore += 3; // downsloping
  } else if (slope === 1) {
    riskScore += 2; // flat
  }
  totalFactors += 3;

  // Number of major vessels
  if (data.ca > 0) {
    riskScore += data.ca * 2;
  }
  totalFactors += 6; // max 3 vessels * 2

  // Thalassemia
  const thal = parseInt(data.thal);
  if (thal === 2) {
    riskScore += 3; // reversible defect
  } else if (thal === 1) {
    riskScore += 2; // fixed defect
  }
  totalFactors += 3;

  // Calculate risk percentage and determine classification
  const riskPercentage = (riskScore / totalFactors) * 100;
  
  // Threshold: > 45% = High Risk, <= 45% = Low Risk
  const isHighRisk = riskPercentage > 45;
  
  // Calculate confidence (how far from threshold)
  const distanceFromThreshold = Math.abs(riskPercentage - 45);
  const confidence = Math.min(95, 55 + distanceFromThreshold * 1.5);

  return {
    prediction: isHighRisk ? 1 : 0,
    risk: isHighRisk ? "High" : "Low",
    confidence: parseFloat(confidence.toFixed(1)),
  };
}
