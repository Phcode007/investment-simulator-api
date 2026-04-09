import type { FastifyRequest, FastifyReply } from 'fastify'
import {
  createAssetSchema,
  createSimulationSchema,
  createSimulationAssetSchema,
  createScenarioSchema,
} from './dindin.schema.js'

import * as dindinService from './dindin.service.js'
import type {
  CreateAssetInput,
  CreateSimulationInput,
  CreateSimulationAssetInput,
  CreateScenarioInput,
} from './dindin.schema.js'

// Assets
export async function createAssetHandler(request: FastifyRequest, reply: FastifyReply) {
  try {
    const data = createAssetSchema.parse(request.body as unknown) as CreateAssetInput
    const created = await dindinService.createAsset(data)
    return reply.code(201).send(created)
  } catch (err: any) {
    const message = err?.message ?? 'Unexpected error'
    return reply.code(err?.statusCode ?? 400).send({ error: message })
  }
}

export async function listAssetsHandler(_request: FastifyRequest, reply: FastifyReply) {
  try {
    const items = await dindinService.getAssets()
    return reply.code(200).send(items)
  } catch (err: any) {
    return reply.code(500).send({ error: err?.message ?? 'Unexpected error' })
  }
}

// Simulations
export async function createSimulationHandler(request: FastifyRequest, reply: FastifyReply) {
  try {
    const data = createSimulationSchema.parse(request.body as unknown) as CreateSimulationInput
    const created = await dindinService.createSimulation(data)
    return reply.code(201).send(created)
  } catch (err: any) {
    return reply.code(err?.statusCode ?? 400).send({ error: err?.message ?? 'Unexpected error' })
  }
}

export async function listSimulationsHandler(_request: FastifyRequest, reply: FastifyReply) {
  try {
    const items = await dindinService.getSimulations()
    return reply.code(200).send(items)
  } catch (err: any) {
    return reply.code(500).send({ error: err?.message ?? 'Unexpected error' })
  }
}

// Simulation Assets
export async function createSimulationAssetHandler(request: FastifyRequest, reply: FastifyReply) {
  try {
    const data = createSimulationAssetSchema.parse(request.body as unknown) as CreateSimulationAssetInput
    const created = await dindinService.createSimulationAsset(data)
    return reply.code(201).send(created)
  } catch (err: any) {
    return reply.code(err?.statusCode ?? 400).send({ error: err?.message ?? 'Unexpected error' })
  }
}

export async function listSimulationAssetsHandler(_request: FastifyRequest, reply: FastifyReply) {
  try {
    const items = await dindinService.getSimulationAssets()
    return reply.code(200).send(items)
  } catch (err: any) {
    return reply.code(500).send({ error: err?.message ?? 'Erro inesperado' })
  }
}

// Scenarios
export async function createScenarioHandler(request: FastifyRequest, reply: FastifyReply) {
  try {
    const data = createScenarioSchema.parse(request.body as unknown) as CreateScenarioInput
    const created = await dindinService.createScenario(data)
    return reply.code(201).send(created)
  } catch (err: any) {
    return reply.code(err?.statusCode ?? 400).send({ error: err?.message ?? 'Erro inesperado' })
  }
}

export async function listScenariosHandler(_request: FastifyRequest, reply: FastifyReply) {
  try {
    const items = await dindinService.getScenarios()
    return reply.code(200).send(items)
  } catch (err: any) {
    return reply.code(500).send({ error: err?.message ?? 'Erro inesperado' })
  }
}

export default {
  createAssetHandler,
  listAssetsHandler,
  createSimulationHandler,
  listSimulationsHandler,
  createSimulationAssetHandler,
  listSimulationAssetsHandler,
  createScenarioHandler,
  listScenariosHandler,
}
