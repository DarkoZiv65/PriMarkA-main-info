export type ModuleStatus = "Pilot" | "In Development" | "Planned";

export type OsSubservice = {
  name: string;
  status: ModuleStatus;
};

export type OsModule = {
  code: string;
  title: string;
  /** Short label for Command View rows */
  shortName: string;
  subtitle: string;
  /** Top-level module status — PCHub In Development; Pilot only on Onboarding & KYC */
  status: ModuleStatus;
  /** Load bar for Command View (0–100) */
  load: number;
  subservices: OsSubservice[];
};

/** Canonical Private Capital OS module tree — single source for Overview + Services. */
export const osModules: OsModule[] = [
  {
    code: "PCF",
    title: "Private Capital Funds",
    shortName: "Private Capital Funds",
    subtitle: "Fund Launch Navigator",
    status: "Planned",
    load: 8,
    subservices: [],
  },
  {
    code: "PCM",
    title: "Private Capital Markets",
    shortName: "Private Capital Markets",
    subtitle:
      "PriXA — where \"X\" depends on asset class (Cred for Credit, Eq for Equity, RE for Real Estate, Infr for Infrastructure, Nat for Natural Resources, Carb for Carbon Credits, Sec for Secondaries)",
    status: "Planned",
    load: 10,
    subservices: [
      { name: "PriCredA — Private Credit", status: "Planned" },
      { name: "PriEqA — Private Equity", status: "Planned" },
      { name: "PriREA — Private Real Estate", status: "Planned" },
      { name: "PriInfrA — Private Infrastructure", status: "Planned" },
      { name: "PriNatA — Private Natural Resources", status: "Planned" },
      { name: "PriCarbA — Private Carbon Credit", status: "Planned" },
      { name: "PriSecA — Private Secondary Market", status: "Planned" },
    ],
  },
  {
    code: "PCS",
    title: "Private Capital Services",
    shortName: "Private Capital Services",
    subtitle:
      "PriMarT — Onboarding & KYC, Compliance, Trust, Transfer, Depository and Payment Services",
    status: "Planned",
    load: 42,
    subservices: [
      { name: "Onboarding & KYC", status: "Pilot" },
      { name: "Compliance", status: "Planned" },
      { name: "Trust", status: "Planned" },
      { name: "Transfer", status: "Planned" },
      { name: "Depository", status: "Planned" },
      { name: "Payment Services", status: "Planned" },
    ],
  },
  {
    code: "PCI",
    title: "Private Capital Intelligence",
    shortName: "Private Capital Intelligence",
    subtitle: "PriMarDI — Data and Intelligence",
    status: "Planned",
    load: 12,
    subservices: [],
  },
  {
    code: "PCHub",
    title: "PriMarkA Tech Platform",
    shortName: "PriMarkA Hub",
    subtitle:
      "PriMarkA Hub — resilient, high-speed, API-first, AI-powered, blockchain-enabled, quantum-secured Private Capital Technology Platform, data and infrastructure products and services",
    status: "In Development",
    load: 15,
    subservices: [],
  },
];

/** Status-bearing leaves: modules without children, else each subservice. */
export function osStatusLeaves(): { name: string; status: ModuleStatus; parentCode?: string }[] {
  return osModules.flatMap((m) =>
    m.subservices.length === 0
      ? [{ name: m.title, status: m.status }]
      : m.subservices.map((s) => ({ name: s.name, status: s.status, parentCode: m.code }))
  );
}

export const OS_MODULE_COUNT = osModules.length;

export const OS_PILOT_COUNT = osStatusLeaves().filter((l) => l.status === "Pilot").length;

export const OS_IN_DEVELOPMENT_COUNT = osStatusLeaves().filter(
  (l) => l.status === "In Development"
).length;

export const OS_PLANNED_COUNT = osStatusLeaves().filter((l) => l.status === "Planned").length;

export const OS_MODULE_COUNT_LABEL = String(OS_MODULE_COUNT).padStart(2, "0");

export const OS_TELEMETRY_SUB = `${OS_PILOT_COUNT} pilot · ${OS_IN_DEVELOPMENT_COUNT} in development · ${OS_PLANNED_COUNT} planned submodules`;
