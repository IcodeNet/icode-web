// Invented accounts and figures for the illustrative financial demos. Nothing
// here comes from a real platform, customer or institution.

export const today = new Date("2026-12-01T00:00:00Z");
export const horizon = new Date("2028-06-01T00:00:00Z");

export type AccountType = "Holding" | "Instant access" | "Notice" | "Fixed term";

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  amount: number;
  /** When the money can be withdrawn. */
  available: Date;
  note: string;
}

const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

export const accounts: Account[] = [
  { id: "holding", name: "Holding account", type: "Holding", amount: 12_400, available: today, note: "Cash waiting to be placed" },
  { id: "instant", name: "Instant access saver", type: "Instant access", amount: 38_000, available: today, note: "Withdraw any day" },
  { id: "notice-32", name: "32-day notice account", type: "Notice", amount: 25_000, available: addDays(today, 32), note: "Available 32 days after notice is given" },
  { id: "notice-95", name: "95-day notice account", type: "Notice", amount: 20_000, available: addDays(today, 95), note: "Available 95 days after notice is given" },
  { id: "fixed-6m", name: "6-month fixed term", type: "Fixed term", amount: 30_000, available: new Date("2027-05-14T00:00:00Z"), note: "Matures on the date shown" },
  { id: "fixed-1y", name: "1-year fixed term", type: "Fixed term", amount: 40_000, available: new Date("2027-09-30T00:00:00Z"), note: "Matures on the date shown" },
  { id: "fixed-2y", name: "2-year fixed term", type: "Fixed term", amount: 35_000, available: new Date("2028-03-17T00:00:00Z"), note: "Matures on the date shown" },
];

export const money = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;
export const day = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Position of a date along the timeline, 0 to 100. */
export const position = (d: Date) => ((d.getTime() - today.getTime()) / (horizon.getTime() - today.getTime())) * 100;

/** Accounts grouped by the day their money becomes available, in date order. */
export function milestones() {
  const groups = new Map<number, Account[]>();
  for (const a of accounts) {
    const key = a.available.getTime();
    groups.set(key, [...(groups.get(key) ?? []), a]);
  }
  let running = 0;
  return [...groups.entries()]
    .sort(([a], [b]) => a - b)
    .map(([key, list]) => {
      const total = list.reduce((s, a) => s + a.amount, 0);
      running += total;
      return { date: new Date(key), accounts: list, total, cumulative: running };
    });
}

/** Year boundaries inside the horizon, placed after the milestones are known. */
export function yearMarkers() {
  const out: { label: string; at: number }[] = [];
  for (let y = today.getUTCFullYear() + 1; y <= horizon.getUTCFullYear(); y++) {
    out.push({ label: String(y), at: position(new Date(Date.UTC(y, 0, 1))) });
  }
  return out;
}

// Interest summary: five years of an invented portfolio, saved monthly.
export interface Month {
  index: number;
  label: string;
  contributed: number;
  interest: number;
}
export interface PortfolioEvent {
  month: number;
  kind: "Deposit" | "Withdrawal" | "Rate change" | "Tax year";
  text: string;
}

const monthLabel = (m: number) => new Date(Date.UTC(2022, m, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export const events: PortfolioEvent[] = [
  { month: 3, kind: "Tax year", text: "A new tax year starts; the year's interest is totalled for reporting" },
  { month: 8, kind: "Rate change", text: "The average rate rises from 2.00% to 3.00%" },
  { month: 14, kind: "Deposit", text: "A one-off deposit of £15,000" },
  { month: 15, kind: "Tax year", text: "A new tax year starts; the year's interest is totalled for reporting" },
  { month: 20, kind: "Rate change", text: "The average rate rises from 3.00% to 4.50%" },
  { month: 27, kind: "Tax year", text: "A new tax year starts; the year's interest is totalled for reporting" },
  { month: 33, kind: "Withdrawal", text: "A withdrawal of £8,000" },
  { month: 39, kind: "Tax year", text: "A new tax year starts; the year's interest is totalled for reporting" },
  { month: 44, kind: "Rate change", text: "The average rate falls from 4.50% to 4.00%" },
  { month: 51, kind: "Tax year", text: "A new tax year starts; the year's interest is totalled for reporting" },
  { month: 53, kind: "Deposit", text: "A one-off deposit of £10,000" },
];

export function months(): Month[] {
  const rateAt = (m: number) => (m < 8 ? 0.02 : m < 20 ? 0.03 : m < 44 ? 0.045 : 0.04);
  let contributed = 20_000;
  let interest = 0;
  const out: Month[] = [];
  for (let m = 0; m < 60; m++) {
    if (m > 0) {
      contributed += 500;
      if (m === 14) contributed += 15_000;
      if (m === 33) contributed -= 8_000;
      if (m === 53) contributed += 10_000;
      interest += ((contributed + interest) * rateAt(m)) / 12;
    }
    out.push({ index: m, label: monthLabel(m), contributed, interest });
  }
  return out;
}
