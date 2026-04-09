CREATE TYPE "public"."asset_type" AS ENUM('renda_fixa', 'acoes', 'fii', 'cripto');--> statement-breakpoint
CREATE TABLE "assets" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "assets_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"ticker" varchar(20) NOT NULL,
	"type" "asset_type" NOT NULL,
	"annualRate" numeric(5, 2) NOT NULL,
	"currency" varchar(10) DEFAULT 'BRL' NOT NULL,
	CONSTRAINT "assets_ticker_unique" UNIQUE("ticker")
);
--> statement-breakpoint
CREATE TABLE "scenarios" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "scenarios_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"simulationId" integer NOT NULL,
	"label" varchar(255) NOT NULL,
	"rateOverride" numeric(5, 2),
	"notes" varchar(500)
);
--> statement-breakpoint
CREATE TABLE "simulation_assets" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "simulation_assets_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"simulationId" integer NOT NULL,
	"assetId" integer NOT NULL,
	"allocationPercent" numeric(5, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "simulation_snapshots" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "simulation_snapshots_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"simulationId" integer NOT NULL,
	"month" integer NOT NULL,
	"totalValue" numeric(15, 2) NOT NULL,
	"totalContributed" numeric(15, 2) NOT NULL,
	"totalGain" numeric(15, 2) NOT NULL,
	"recordedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "simulations" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "simulations_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"description" varchar(500),
	"initialAmount" numeric(15, 2) NOT NULL,
	"monthlyContribution" numeric(15, 2) DEFAULT '0' NOT NULL,
	"durationMonths" integer NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "scenarios" ADD CONSTRAINT "scenarios_simulationId_simulations_id_fk" FOREIGN KEY ("simulationId") REFERENCES "public"."simulations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "simulation_assets" ADD CONSTRAINT "simulation_assets_simulationId_simulations_id_fk" FOREIGN KEY ("simulationId") REFERENCES "public"."simulations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "simulation_assets" ADD CONSTRAINT "simulation_assets_assetId_assets_id_fk" FOREIGN KEY ("assetId") REFERENCES "public"."assets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "simulation_snapshots" ADD CONSTRAINT "simulation_snapshots_simulationId_simulations_id_fk" FOREIGN KEY ("simulationId") REFERENCES "public"."simulations"("id") ON DELETE no action ON UPDATE no action;