import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisResult, SelectedVehicle, RepairStep } from "../types";

// --- Helpers ---
const getApiKey = (): string | undefined => {
  try {
    // Safely check for process.env to avoid ReferenceError in browser-only environments
    // @ts-ignore
    return (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : undefined;
  } catch (e) {
    return undefined;
  }
};

const getClient = () => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API_KEY not found");
  return new GoogleGenAI({ apiKey });
};

// --- Context-Aware Fallback Generator ---
const generateFallbackDiagnosis = (problem: string): DiagnosisResult => {
    const p = problem.toLowerCase();
    
    // Default generic fallback
    let likelyCauses = ["Unknown Component Failure", "Electrical Glitch", "Mechanical Wear"];
    let steps: RepairStep[] = [
        { id: 'f1', order: 1, text: "Perform visual inspection of the affected area.", tools: ["Flashlight"] },
        { id: 'f2', order: 2, text: "Check for loose connections, leaks, or debris.", tools: ["Gloves", "Shop Rags"] },
        { id: 'f3', order: 3, text: "Consult the specific service manual for detailed electrical diagrams.", safetyNote: "Disconnect battery before electrical work.", tools: ["Service Manual"] }
    ];
    let requiredParts = ["Replacement Component (TBD)"];
    let summary = "The system detected an issue but could not retrieve the specific AI diagnosis logic (API Key missing or quota exceeded). A general inspection is recommended based on your input.";
    let manualDiagramUrl = "https://placehold.co/800x500/1e293b/f472b6?text=System+Diagram:+General+Inspection";

    // Keyword heuristics for better UX
    if (p.includes("brake") || p.includes("squeak") || p.includes("grind") || p.includes("stop")) {
        likelyCauses = ["Worn Brake Pads", "Warped Rotors", "Stuck Caliper"];
        steps = [
            { id: 'b1', order: 1, text: "Lift vehicle and safely support with jack stands on reinforced pinch welds.", tools: ["Jack", "Jack Stands"] },
            { id: 'b2', order: 2, text: "Remove the wheel using a 19mm or 21mm lug wrench.", torqueNm: "100-140 Nm", tools: ["Lug Wrench"] },
            { id: 'b3', order: 3, text: "Inspect brake pads through the caliper inspection window. Minimum thickness is 3mm.", safetyNote: "Ensure vehicle is stable.", tools: ["Flashlight"] },
            { id: 'b4', order: 4, text: "Remove the two 14mm caliper slide bolts and slide caliper off rotor.", tools: ["14mm Socket", "Ratchet"] },
            { id: 'b5', order: 5, text: "Compress the caliper piston using a C-clamp (or wind-back tool for rear brakes).", tools: ["C-Clamp"] },
            { id: 'b6', order: 6, text: "Install new hardware clips and apply ceramic grease to contact points.", tools: ["Brake Grease"] }
        ];
        requiredParts = ["Brake Pads", "Brake Rotors", "Brake Hardware Kit"];
        summary = "Based on the symptoms, the braking system is the likely culprit. Squeaking usually indicates the wear indicator is touching the rotor, or pads are glazed.";
        manualDiagramUrl = "https://placehold.co/800x500/1e293b/3b82f6?text=Schematic:+Disc+Brake+Assembly";
    } else if (p.includes("start") || p.includes("battery") || p.includes("crank") || p.includes("click")) {
        likelyCauses = ["Dead Battery", "Bad Alternator", "Failed Starter"];
        steps = [
            { id: 'e1', order: 1, text: "Check battery voltage with multimeter (should be ~12.6V off, ~14V running).", tools: ["Multimeter"] },
            { id: 'e2', order: 2, text: "Inspect battery terminals for white/blue corrosion. Clean with wire brush.", safetyNote: "Wear eye protection; battery acid is corrosive.", tools: ["Wire Brush"] },
            { id: 'e3', order: 3, text: "If voltage is good but no crank, locate starter relay in fuse box and swap with identical relay.", tools: ["Fuse Puller"] },
            { id: 'e4', order: 4, text: "Tap the starter motor body lightly with a hammer while a helper turns the key.", tools: ["Hammer"] }
        ];
        requiredParts = ["Car Battery", "Alternator", "Starter Motor"];
        summary = "Starting issues are most commonly related to the charging system. Check the battery health first before investigating the starter or fuel system.";
        manualDiagramUrl = "https://placehold.co/800x500/1e293b/f59e0b?text=Schematic:+Starting+Charging+System";
    } else if (p.includes("oil") || p.includes("leak") || p.includes("smoke")) {
        likelyCauses = ["Oil Pan Gasket", "Valve Cover Gasket", "Oil Filter"];
        steps = [
            { id: 'o1', order: 1, text: "Raise vehicle and inspect undercarriage for oil drips. Trace wetness to highest point.", tools: ["Jack", "Jack Stands", "Flashlight"] },
            { id: 'o2', order: 2, text: "Check oil level via dipstick. If low, top up before testing.", tools: ["Rag"] },
            { id: 'o3', order: 3, text: "Clean area with degreaser and run engine for 5 minutes to identify fresh leaks.", tools: ["Degreaser"] },
            { id: 'o4', order: 4, text: "If leaking from top, check valve cover bolts for tightness (usually 10mm).", torqueNm: "10 Nm", tools: ["10mm Socket"] }
        ];
        requiredParts = ["Oil Filter", "Gasket Set", "Engine Oil"];
        summary = "Fluid leaks should be addressed immediately to prevent engine damage. Identify if the leak is top-end (valve cover) or bottom-end (oil pan).";
        manualDiagramUrl = "https://placehold.co/800x500/1e293b/ef4444?text=Schematic:+Engine+Lubrication+System";
    } else if (p.includes("tire") || p.includes("flat") || p.includes("wobble")) {
        likelyCauses = ["Puncture", "Unbalanced Wheel", "Bent Rim"];
        steps = [
            { id: 't1', order: 1, text: "Inspect tire tread for nails, screws, or damage. Check sidewall for bubbles.", tools: ["Flashlight"] },
            { id: 't2', order: 2, text: "Check tire pressure against door jamb sticker (typically 32-35 PSI).", tools: ["Tire Pressure Gauge"] },
            { id: 't3', order: 3, text: "Raise wheel and spin by hand to check for rim runout or bent flanges.", tools: ["Jack"] },
            { id: 't4', order: 4, text: "Ensure lug nuts are tightened to spec in a star pattern.", torqueNm: "Check Manual", tools: ["Torque Wrench"] }
        ];
        requiredParts = ["Tire Patch Kit", "New Tire"];
        summary = "Tire issues affect safety and handling. A wobble usually indicates balance issues or a bent rim, while pressure loss indicates a leak.";
        manualDiagramUrl = "https://placehold.co/800x500/1e293b/10b981?text=Schematic:+Wheel+Hub+Assembly";
    }

    return {
        summary,
        likelyCauses,
        difficulty: "Medium",
        estimatedTime: "1-3 hours",
        steps,
        requiredParts,
        manualDiagramUrl
    };
};

// --- Diagnosis Logic ---

export const diagnoseVehicleProblem = async (
  vehicle: SelectedVehicle,
  problemDescription: string
): Promise<DiagnosisResult> => {
  try {
    const apiKey = getApiKey();

    // If no API key, or we want to ensure a response even if API fails:
    if (!apiKey) {
        console.warn("Gemini API Key missing. Using context-aware fallback.");
        return generateFallbackDiagnosis(problemDescription);
    }

    const ai = getClient();
    
    const prompt = `
      Vehicle: ${vehicle.year.year} ${vehicle.make.name} ${vehicle.model.name} (${vehicle.variant.engine})
      Problem: ${problemDescription}

      Act as an expert master mechanic. Diagnose this issue.
      Provide a highly detailed, granular repair plan with 6-10 steps.
      
      CRITICAL INSTRUCTIONS:
      1. Break down complex actions. Do not just say "Replace alternator". Say "Disconnect negative battery terminal (10mm)", "Remove serpentine belt", "Unbolt top mounting bracket (14mm)".
      2. Include specific bolt sizes, tool names, and torque specs if applicable to this type of vehicle.
      3. Focus on step-by-step clarity for a DIYer.
      
      Return JSON matching this schema:
      {
        summary: string (technical explanation of the failure),
        likelyCauses: string[] (top 3 specific component failures),
        difficulty: "Easy" | "Medium" | "Hard" | "Expert",
        estimatedTime: string (e.g., "2-3 hours"),
        steps: [{ order: number, text: string, torqueNm: string (optional), safetyNote: string (optional), tools: string[] }],
        requiredParts: string[] (list of generic part names needed)
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            likelyCauses: { type: Type.ARRAY, items: { type: Type.STRING } },
            difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard", "Expert"] },
            estimatedTime: { type: Type.STRING },
            requiredParts: { type: Type.ARRAY, items: { type: Type.STRING } },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  order: { type: Type.INTEGER },
                  text: { type: Type.STRING },
                  torqueNm: { type: Type.STRING },
                  safetyNote: { type: Type.STRING },
                  tools: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          }
        }
      }
    });

    if (!response.text) throw new Error("No response from AI");
    
    // Clean up Markdown code blocks if present
    const cleanText = response.text.replace(/```json\n?|```/g, '').trim();
    
    const result = JSON.parse(cleanText) as DiagnosisResult;

    // Post-process: Add Manual Diagram URL
    const topic = result.likelyCauses[0] || "General_Repair";
    const encodedTopic = encodeURIComponent(topic.replace(/\s+/g, '+'));
    result.manualDiagramUrl = `https://placehold.co/800x500/1e293b/3b82f6?text=Manual+Diagram:+${encodedTopic}`;

    return result;

  } catch (error) {
    console.error("Diagnosis failed or API Key invalid", error);
    // Fallback to context-aware generator instead of generic hardcoded response
    return generateFallbackDiagnosis(problemDescription);
  }
};

// --- Visual Generation (Multi-Page Schematics) ---

export const generateRepairVisual = async (
  vehicle: SelectedVehicle,
  diagnosis: DiagnosisResult
): Promise<{ pages: string[] }> => {
  const apiKey = getApiKey();
  
  if (!apiKey) {
      return { pages: [] };
  }

  try {
    const ai = getClient();
    
    // Identify 3 distinct phases to visualize: Beginning, Middle, End of the process
    // We filter for actionable steps, skipping simple "inspect" steps if possible to get to the "fixing" part.
    const actionableSteps = diagnosis.steps.filter(s => 
        !s.text.toLowerCase().includes("verify") && 
        !s.text.toLowerCase().includes("test drive")
    );
    
    // Fallback to all steps if filter is too aggressive
    const sourceSteps = actionableSteps.length >= 3 ? actionableSteps : diagnosis.steps;
    
    // Select 3 evenly spaced steps to visualize
    const indices = [
        0,
        Math.floor(sourceSteps.length / 2),
        sourceSteps.length - 1
    ];
    
    const stepsToVisualize = [
        sourceSteps[indices[0]],
        sourceSteps[indices[1]],
        sourceSteps[indices[2]]
    ].filter(Boolean); // Safety filter

    // Helper to generate a single page
    const generatePage = async (step: RepairStep, index: number) => {
        const prompt = `
          Create a technical line-art illustration for a vehicle service manual.
          Vehicle: ${vehicle.year.year} ${vehicle.make.name} ${vehicle.model.name}.
          Specific Repair Action: ${step.text}.
          Context: Diagnosed with ${diagnosis.likelyCauses[0]}.
          
          Style requirements:
          - High-contrast black and white schematic (vector style).
          - Exploded view or detailed close-up of the specific component being worked on in this step.
          - Clean white background.
          - Label key components with numbers or lines if applicable.
          - No shading, purely line art.
          - Vertical aspect ratio (Portrait).
        `;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: prompt }] }
            });

            if (response.candidates?.[0]?.content?.parts) {
                for (const part of response.candidates[0].content.parts) {
                    if (part.inlineData && part.inlineData.data) {
                        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                    }
                }
            }
        } catch (e) {
            console.error(`Failed to generate image for step ${index}`, e);
        }
        return null;
    };

    // Execute generation in parallel for maximum performance
    const pagePromises = stepsToVisualize.map((step, i) => generatePage(step, i));
    const results = await Promise.all(pagePromises);
    
    // Filter out any nulls from failed requests
    const pages = results.filter((p): p is string => p !== null);

    return { pages };

  } catch (error) {
    console.error("Visual generation failed", error);
    return { pages: [] };
  }
};