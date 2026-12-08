export type Transfer = {
  key: string;
  amount: number;
  from: "a" | "b";
  to: "a" | "b";
};
export type Bank = { a: number; b: number; transfers: Transfer[] };
export const initialBank: Bank = { a: 2000000, b: 1000000, transfers: [] };
export function transfer(
  bank: Bank,
  request: Transfer,
): { bank: Bank; message: string } {
  const old = bank.transfers.find((t) => t.key === request.key);
  if (old)
    return {
      bank,
      message:
        old.amount === request.amount &&
        old.from === request.from &&
        old.to === request.to
          ? "Duplicate request: original result returned."
          : "Conflict: key already used for another payload.",
    };
  if (
    !request.key.trim() ||
    !Number.isSafeInteger(request.amount) ||
    request.amount <= 0 ||
    request.from === request.to
  )
    return { bank, message: "Invalid transfer." };
  if (bank[request.from] < request.amount)
    return { bank, message: "Insufficient balance. No postings committed." };
  return {
    bank: {
      ...bank,
      [request.from]: bank[request.from] - request.amount,
      [request.to]: bank[request.to] + request.amount,
      transfers: [request, ...bank.transfers],
    },
    message: "Transfer committed. Two balanced ledger postings created.",
  };
}
export type Workflow = {
  id: number;
  title: string;
  tenant: "A" | "B";
  state: "DRAFT" | "SUBMITTED" | "APPROVED" | "REJECTED";
  author: string;
  audit: string[];
};
export function transition(
  w: Workflow,
  tenant: "A" | "B",
  actor: "author" | "reviewer",
  action: "SUBMITTED" | "APPROVED" | "REJECTED",
): { workflow: Workflow; message: string } {
  if (w.tenant !== tenant)
    return { workflow: w, message: "Access denied: different organization." };
  if (
    (action === "SUBMITTED" && w.state === "DRAFT" && actor === "author") ||
    ((action === "APPROVED" || action === "REJECTED") &&
      w.state === "SUBMITTED" &&
      actor === "reviewer")
  )
    return {
      workflow: {
        ...w,
        state: action,
        audit: [...w.audit, `${actor}: ${w.state} → ${action}`],
      },
      message: `Workflow ${action.toLowerCase()}.`,
    };
  return {
    workflow: w,
    message: "Transition denied: check role, status and separation of duties.",
  };
}
export const sampleDocs = [
  {
    id: "HR-01",
    title: "Annual leave policy",
    text: "Employees receive 21 annual leave days per year. Requests require manager approval at least five working days in advance.",
  },
  {
    id: "SEC-02",
    title: "Information security",
    text: "Multi-factor authentication is required for administrator accounts. Security incidents must be reported within 24 hours.",
  },
  {
    id: "FIN-03",
    title: "Expense reimbursement",
    text: "Expense claims require itemized receipts and finance approval. Reimbursement is processed within ten working days.",
  },
];
const tokens = (text: string) =>
  new Set(
    (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(
      (x) =>
        ![
          "a",
          "an",
          "the",
          "is",
          "are",
          "how",
          "what",
          "do",
          "of",
          "to",
          "for",
          "in",
          "and",
          "does",
          "many",
        ].includes(x),
    ),
  );
export function retrieve(query: string, docs = sampleDocs) {
  const q = tokens(query);
  return docs
    .map((d) => {
      const t = tokens(d.title + " " + d.text);
      return {
        ...d,
        score: q.size ? [...q].filter((x) => t.has(x)).length / q.size : 0,
      };
    })
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
