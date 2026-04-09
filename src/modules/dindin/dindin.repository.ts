import { db } from '../../db/client.js'
import {
  assetsTable,
  simulationsTable,
  simulationAssetsTable,
  scenariosTable,
} from '../../db/schema/dindin.js'
import type {
  CreateAssetInput,
  CreateSimulationInput,
  CreateSimulationAssetInput,
  CreateScenarioInput,
} from './dindin.schema.js'

export async function createAsset(data: CreateAssetInput) {
  // drizzle maps numeric/decimal columns to string at the TS level for PG
  const insertData = {
    ...data,
    annualRate: data.annualRate.toString(),
  }

  const [inserted] = await db.insert(assetsTable).values(insertData).returning()
  return inserted
}

export async function getAssets() {
  return db.select().from(assetsTable)
}

export async function createSimulation(data: CreateSimulationInput) {
  const insertData = {
    ...data,
    initialAmount: data.initialAmount.toString(),
    monthlyContribution: (data.monthlyContribution ?? 0).toString(),
  }

  const [inserted] = await db.insert(simulationsTable).values(insertData).returning()
  return inserted
}

export async function getSimulations() {
  return db.select().from(simulationsTable)
}

export async function createSimulationAsset(data: CreateSimulationAssetInput) {
  const insertData = {
    ...data,
    allocationPercent: data.allocationPercent.toString(),
  }

  const [inserted] = await db.insert(simulationAssetsTable).values(insertData).returning()
  return inserted
}

export async function getSimulationAssets() {
  return db.select().from(simulationAssetsTable)
}

export async function createScenario(data: CreateScenarioInput) {
  const insertData = {
    ...data,
    rateOverride: data.rateOverride != null ? data.rateOverride.toString() : undefined,
  }

  const [inserted] = await db.insert(scenariosTable).values(insertData).returning()
  return inserted
}

export async function getScenarios() {
  return db.select().from(scenariosTable)
}

export default {
  createAsset,
  getAssets,
  createSimulation,
  getSimulations,
  createSimulationAsset,
  getSimulationAssets,
  createScenario,
  getScenarios,
}
