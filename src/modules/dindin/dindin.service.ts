import type {
  CreateAssetInput,
  CreateSimulationInput,
  CreateSimulationAssetInput,
  CreateScenarioInput,
} from "./dindin.schema.js"

import * as repository from './dindin.repository.js'

export async function createAsset(data: CreateAssetInput) {
  // pass-through to repository; repository is responsible for DB interactions
  return repository.createAsset(data)
}

export async function getAssets() {
  return repository.getAssets()
}

export async function createSimulation(data: CreateSimulationInput) {
  return repository.createSimulation(data)
}

export async function getSimulations() {
  return repository.getSimulations()
}

export async function createSimulationAsset(data: CreateSimulationAssetInput) {
  return repository.createSimulationAsset(data)
}

export async function getSimulationAssets() {
  return repository.getSimulationAssets()
}

export async function createScenario(data: CreateScenarioInput) {
  return repository.createScenario(data)
}

export async function getScenarios() {
  return repository.getScenarios()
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
