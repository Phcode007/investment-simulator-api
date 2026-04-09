import type { FastifyInstance } from 'fastify'
import {
  createAssetHandler,
  listAssetsHandler,
  createSimulationHandler,
  listSimulationsHandler,
  createSimulationAssetHandler,
  listSimulationAssetsHandler,
  createScenarioHandler,
  listScenariosHandler,
} from './dindin.controller.js'

export async function dindinRoutes(app: FastifyInstance) {
  // Assets
  app.post('/assets', createAssetHandler)
  app.get('/assets', listAssetsHandler)

  // Simulations
  app.post('/simulations', createSimulationHandler)
  app.get('/simulations', listSimulationsHandler)

  // Simulation Assets
  app.post('/simulation-assets', createSimulationAssetHandler)
  app.get('/simulation-assets', listSimulationAssetsHandler)

  // Scenarios
  app.post('/scenarios', createScenarioHandler)
  app.get('/scenarios', listScenariosHandler)
}

export default dindinRoutes
