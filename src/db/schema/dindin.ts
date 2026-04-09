import { integer, pgTable, varchar, numeric, pgEnum, timestamp } from "drizzle-orm/pg-core";

export const assetTypeEnum = pgEnum("asset_type", [
  "renda_fixa",
  "acoes",
  "fii",
  "cripto",
]);

export const assetsTable = pgTable("assets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  ticker: varchar({ length: 20 }).notNull().unique(),
  type: assetTypeEnum().notNull(),
  annualRate: numeric({ precision: 5, scale: 2 }).notNull(),
  currency: varchar({ length: 10 }).notNull().default("BRL"),
});

export const simulationsTable = pgTable("simulations", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 500 }),
  initialAmount: numeric({ precision: 15, scale: 2 }).notNull(),
  monthlyContribution: numeric({ precision: 15, scale: 2 }).notNull().default("0"),
  durationMonths: integer().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
});

export const simulationAssetsTable = pgTable("simulation_assets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  simulationId: integer().notNull().references(() => simulationsTable.id),
  assetId: integer().notNull().references(() => assetsTable.id),
  allocationPercent: numeric({ precision: 5, scale: 2 }).notNull(),
});

export const simulationSnapshotsTable = pgTable("simulation_snapshots", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  simulationId: integer().notNull().references(() => simulationsTable.id),
  month: integer().notNull(),
  totalValue: numeric({ precision: 15, scale: 2 }).notNull(),
  totalContributed: numeric({ precision: 15, scale: 2 }).notNull(),
  totalGain: numeric({ precision: 15, scale: 2 }).notNull(),
  recordedAt: timestamp().notNull().defaultNow(),
});

export const scenariosTable = pgTable("scenarios", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  simulationId: integer().notNull().references(() => simulationsTable.id),
  label: varchar({ length: 255 }).notNull(),
  rateOverride: numeric({ precision: 5, scale: 2 }),
  notes: varchar({ length: 500 }),
});
