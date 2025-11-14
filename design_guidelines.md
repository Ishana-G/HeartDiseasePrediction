# Heart Disease Prediction Web Application - Design Guidelines

## Design Approach
**Design System**: Material Design principles with medical dashboard aesthetics, drawing inspiration from professional healthcare interfaces. This application prioritizes clarity, trust, and clinical precision while maintaining approachability.

## Typography System
- **Primary Font**: Inter or Roboto (via Google Fonts CDN)
- **Headings**: 
  - H1: 2.5rem, font-weight 700 (main title)
  - H2: 2rem, font-weight 600 (section headers)
  - H3: 1.5rem, font-weight 600 (subsection labels)
- **Body Text**: 1rem, font-weight 400, line-height 1.6
- **Labels**: 0.875rem, font-weight 500, uppercase tracking-wide for form labels
- **Helper Text**: 0.75rem, font-weight 400, italic for tooltips and explanations

## Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Standard padding: p-6 or p-8 for cards
- Section spacing: mb-8 or mb-12 between major sections
- Form field spacing: gap-6 in grids
- Container: max-w-7xl mx-auto px-6

## Page Structure

### Header Section
- Clean header with logo/icon on left
- Application title "Heart Disease Prediction System" prominently centered or left-aligned
- Subtitle explaining purpose: "AI-Powered Cardiovascular Risk Assessment"
- Trust indicators: "Clinically Validated Algorithm" badge
- No navigation needed (single-page application)
- Height: h-20, shadow-sm for subtle elevation

### Main Content Layout
Two-column desktop layout (single column mobile):
- **Left Column (60%)**: Input form area
- **Right Column (40%)**: Results/prediction display (empty state initially, shows results after prediction)

### Input Form Section
**Form Organization** - Multi-step visual grouping:

**Step 1: Patient Demographics**
- Age (number input, min 20, max 100)
- Sex (radio buttons: Male/Female, horizontal layout)

**Step 2: Cardiovascular Measurements**
- Chest Pain Type (dropdown with 4 options: Typical Angina, Atypical Angina, Non-anginal Pain, Asymptomatic)
- Resting Blood Pressure (number input with unit "mm Hg")
- Serum Cholesterol (number input with unit "mg/dl")

**Step 3: Clinical Test Results**
- Fasting Blood Sugar (toggle switch: >120 mg/dl Yes/No)
- Resting ECG (dropdown: Normal, ST-T Wave Abnormality, Left Ventricular Hypertrophy)
- Maximum Heart Rate (number input, range 60-220)
- Exercise Induced Angina (toggle switch: Yes/No)

**Step 4: Advanced Metrics**
- ST Depression/Oldpeak (number input with step 0.1)
- ST Slope (dropdown: Upsloping, Flat, Downsloping)
- Number of Major Vessels (number input, 0-3)
- Thalassemia (dropdown: Normal, Fixed Defect, Reversible Defect)

**Form Controls Specifications**:
- Each step in a card with rounded-lg border and p-6
- Labels above inputs with mb-2
- Input fields: h-12, rounded-md, border with focus ring
- Dropdowns: Styled select with chevron icon
- Number inputs: Include increment/decrement controls
- Toggle switches: Modern iOS-style switches
- Help icons (ⓘ) next to medical terms with hover tooltips explaining terminology
- Grid layout: grid-cols-1 md:grid-cols-2 gap-6 for step content

### Prediction Button
- Full-width within form area
- Large height (h-14)
- Rounded-lg
- Clear CTA text: "Analyze Risk" or "Get Prediction"
- Icon: Heart pulse icon from Heroicons
- Disabled state until all fields completed

### Results Display Section

**Initial State (Before Prediction)**:
- Placeholder card with dashed border
- Icon: Heart with stethoscope graphic
- Text: "Enter patient information to begin analysis"
- Subtle pulsing animation

**Results State (After Prediction)**:
Large card displaying:

**Risk Level Banner**:
- Full-width header with large icon
- Text: "LOW RISK" or "HIGH RISK" (all caps, font-weight 700, text-2xl)
- Supporting text below explaining prediction

**Confidence Meter**:
- Circular gauge or progress ring showing confidence percentage
- Numeric percentage displayed in center
- Ring thickness: 16px

**Risk Breakdown Card**:
- List of key contributing factors with small bar indicators
- Each factor: icon + label + mini bar showing influence level
- Stacked vertically with gap-4

**Recommendation Section**:
- Card with advice based on risk level
- Icon: Medical document or clipboard
- 2-3 bullet points with actionable guidance
- Disclaimer: "This tool provides risk estimation only. Consult healthcare provider for diagnosis."

### Footer
- Simple footer with spacing mt-20
- Copyright and disclaimer text (text-sm)
- Links: "About This Tool", "Data Privacy", "Limitations"

## Component Library

**Cards**:
- Rounded-lg with shadow-md
- Padding p-6 or p-8
- Border for form cards, no border for result cards

**Input Fields**:
- Height h-12 standard
- Rounded-md
- Border with focus:ring-2 treatment
- Placeholder text for examples

**Buttons**:
- Primary: h-12 or h-14, rounded-lg, font-weight 600
- Secondary: Same height, outlined style

**Icons**:
- Heroicons (outline style for UI, solid for states)
- Size: w-5 h-5 for inline, w-8 h-8 for section headers
- Medical icons: heart, clipboard, chart-bar, exclamation-triangle

**Badges**:
- Rounded-full px-3 py-1
- Text-xs font-weight 600 uppercase

## Accessibility
- All form inputs have associated labels with for attributes
- Required field indicators (asterisks)
- Error messages appear below invalid inputs
- ARIA labels for icon buttons
- Keyboard navigation support for all interactive elements
- Focus visible states on all controls

## Responsive Behavior
- Mobile: Single column stack, full-width inputs
- Tablet: Begin two-column layout for form fields within steps
- Desktop: Full two-column main layout (form | results)

## Animations
Use sparingly:
- Form submission: Loading spinner on predict button
- Results reveal: Fade-in with slight slide-up (duration-300)
- Confidence meter: Animated fill on reveal
- No background animations or distracting motion

## Images
No hero image for this application. This is a utility-focused medical tool where immediate access to the form is paramount. Include only:
- Small medical icon/logo in header (SVG, 40x40px)
- Placeholder illustration in results area before prediction (simple line art heart graphic)
- All icons from Heroicons library