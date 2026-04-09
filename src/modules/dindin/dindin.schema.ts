import {z} from 'zod';

export const createAssetSchema = z.object({
  name: z.string().min(1),
  ticker: z.string().min(1).max(20).toUpperCase(),
  type: z.enum(["renda_fixa", "acoes", "fii", "cripto"]),
  annualRate: z.number().positive(),
  currency: z.string().min(1).max(10).optional().default("BRL"),
});

export const createSimulationSchema = z.object({
  name: z.string().min(1),
  description: z.string().max(500).optional(),
  initialAmount: z.number().positive(),
  monthlyContribution: z.number().min(0).optional().default(0),
  durationMonths: z.number().int().positive(),
});


export const createSimulationAssetSchema = z.object({
  simulationId: z.number().int().positive(),
  assetId: z.number().int().positive(),
  allocationPercent: z.number().positive().max(100),
});


export const createScenarioSchema = z.object({
  simulationId: z.number().int().positive(),
  label: z.string().min(1),
  rateOverride: z.number().optional(),
  notes: z.string().max(500).optional(),
});


export type CreateAssetInput = z.infer<typeof createAssetSchema>;
export type CreateSimulationInput = z.infer<typeof createSimulationSchema>;
export type CreateSimulationAssetInput = z.infer<typeof createSimulationAssetSchema>;
export type CreateScenarioInput = z.infer<typeof createScenarioSchema>;
