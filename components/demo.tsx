"use client";
import { useState } from "react";
import {
  initialBank,
  transfer,
  transition,
  retrieve,
  sampleDocs,
  type Workflow,
  type Transfer,
} from "../lib/sandbox";
const money = (c: number) =>
  new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format(
    c / 100,
  );
export function Demo({ slug }: { slug: string }) {
  return slug === "ledgerbank" ? (
    <BankDemo />
  ) : slug === "tenantflow" ? (
    <TenantDemo />
  ) : slug === "fleettrack" ? (
    <FleetDemo />
  ) : (
    <DocDemo />
  );
}
function BankDemo() {
  const [bank, setBank] = useState(initialBank);
  const [amount, setAmount] = useState("5000");
  const [direction, setDirection] = useState<"a" | "b">("a");
  const [key, setKey] = useState("transfer-001");
  const [message, setMessage] = useState("Ready to transfer.");
  function submit() {
    const req: Transfer = {
      key,
      amount: Math.round(Number(amount) * 100),
      from: direction,
      to: direction === "a" ? "b" : "a",
    };
    const r = transfer(bank, req);
    setBank(r.bank);
    setMessage(r.message);
  }
  return (
    <div className="demo">
      <div className="demo-top">
        <span className="dot" /> LedgerBank / Local simulation{" "}
        <button
          onClick={() => {
            setBank(initialBank);
            setAmount("5000");
            setKey("transfer-001");
            setDirection("a");
            setMessage("Reset complete.");
          }}
        >
          Reset demo
        </button>
      </div>
      <div className="demo-body">
        <div className="stats">
          <div>
            <span>Alice · Account A</span>
            <strong>{money(bank.a)}</strong>
          </div>
          <div>
            <span>Bob · Account B</span>
            <strong>{money(bank.b)}</strong>
          </div>
          <div>
            <span>Combined balance</span>
            <strong>{money(bank.a + bank.b)}</strong>
          </div>
        </div>
        <form
          className="demo-form"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label>
            Transfer direction
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as "a" | "b")}
            >
              <option value="a">Alice → Bob</option>
              <option value="b">Bob → Alice</option>
            </select>
          </label>
          <label>
            Amount (KES)
            <input
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
          <label>
            Idempotency key
            <input
              required
              maxLength={100}
              value={key}
              onChange={(e) => setKey(e.target.value)}
            />
          </label>
          <button className="button primary" type="submit">
            Submit transfer
          </button>
        </form>
        <p className="feedback" role="status">
          {message}
        </p>
        <p className="muted">
          Submit the same request twice to test replay. Change the amount but
          keep the key to test conflict detection. Change the key to create a
          new transfer.
        </p>
        <h3>Ledger postings</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Request</th>
                <th>Debit</th>
                <th>Credit</th>
                <th>Net</th>
              </tr>
            </thead>
            <tbody>
              {bank.transfers.map((t) => (
                <tr key={t.key}>
                  <td>{t.key}</td>
                  <td>
                    {t.from.toUpperCase()} −{money(t.amount)}
                  </td>
                  <td>
                    {t.to.toUpperCase()} +{money(t.amount)}
                  </td>
                  <td>{money(0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!bank.transfers.length && <p className="muted">No transfers yet.</p>}
        </div>
      </div>
    </div>
  );
}
const initialWorkflow: Workflow = {
  id: 1,
  title: "Approve supplier agreement",
  tenant: "A",
  state: "DRAFT",
  author: "author",
  audit: ["author: Created draft"],
};
function TenantDemo() {
  const [w, setW] = useState(initialWorkflow);
  const [tenant, setTenant] = useState<"A" | "B">("A");
  const [actor, setActor] = useState<"author" | "reviewer">("author");
  const [message, setMessage] = useState("Select a role and submit the draft.");
  const visible = w.tenant === tenant;
  function act(action: "SUBMITTED" | "APPROVED" | "REJECTED") {
    const r = transition(w, tenant, actor, action);
    setW(r.workflow);
    setMessage(r.message);
  }
  return (
    <div className="demo">
      <div className="demo-top">
        <span className="dot" /> TenantFlow / Local simulation{" "}
        <button
          onClick={() => {
            setW(initialWorkflow);
            setTenant("A");
            setActor("author");
            setMessage("Reset complete.");
          }}
        >
          Reset demo
        </button>
      </div>
      <div className="demo-body">
        <div className="demo-form">
          <label>
            Organization
            <select
              value={tenant}
              onChange={(e) => {
                setTenant(e.target.value as "A" | "B");
                setMessage("Organization switched.");
              }}
            >
              <option value="A">Acme Ltd</option>
              <option value="B">Northstar Ltd</option>
            </select>
          </label>
          <label>
            Acting role
            <select
              value={actor}
              onChange={(e) =>
                setActor(e.target.value as "author" | "reviewer")
              }
            >
              <option value="author">Employee / author</option>
              <option value="reviewer">Reviewer</option>
            </select>
          </label>
        </div>
        <div className="workflow-card">
          <span className="tag">{visible ? w.state : "NO ACCESS"}</span>
          <h3>{visible ? w.title : "No visible workflows"}</h3>
          <p>
            {visible
              ? "Request #001 · Acme Ltd"
              : "The sample request belongs to another organization."}
          </p>
          <div className="actions">
            <button className="button primary" onClick={() => act("SUBMITTED")}>
              Submit
            </button>
            <button
              className="button secondary"
              onClick={() => act("APPROVED")}
            >
              Approve
            </button>
            <button
              className="button secondary"
              onClick={() => act("REJECTED")}
            >
              Reject
            </button>
          </div>
        </div>
        <p className="feedback" role="status">
          {message}
        </p>
        <p className="muted">
          Try approving as the author, then switch to the reviewer. Switch
          organizations to test the simulated tenant access rule.
        </p>
        <h3>Audit history</h3>
        {visible ? (
          <ol className="audit">
            {w.audit.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ol>
        ) : (
          <p className="muted">No records visible to this tenant.</p>
        )}
      </div>
    </div>
  );
}
function DocDemo() {
  const [query, setQuery] = useState("How many annual leave days?");
  const [docs, setDocs] = useState(sampleDocs);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [result, setResult] = useState<ReturnType<typeof retrieve> | null>(
    null,
  );
  const [review, setReview] = useState("Pending");
  return (
    <div className="demo">
      <div className="demo-top">
        <span className="dot" /> DocIntel / Local lexical retrieval{" "}
        <button
          onClick={() => {
            setQuery("How many annual leave days?");
            setDocs(sampleDocs);
            setTitle("");
            setContent("");
            setResult(null);
            setReview("Pending");
          }}
        >
          Reset demo
        </button>
      </div>
      <div className="demo-body doc-demo">
        <div>
          <h3>Document library</h3>
          {docs.map((d) => (
            <details key={d.id}>
              <summary>
                {d.title} <small>{d.id}</small>
              </summary>
              <p>{d.text}</p>
            </details>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!title.trim() || !content.trim()) return;
              setDocs([
                ...docs,
                {
                  id: `DOC-${docs.length + 1}`,
                  title: title.trim(),
                  text: content.trim(),
                },
              ]);
              setTitle("");
              setContent("");
              setResult(null);
            }}
          >
            <label>
              New document title
              <input
                required
                maxLength={80}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label>
              Sample text
              <textarea
                required
                maxLength={3000}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </label>
            <button className="button secondary">Add document</button>
          </form>
        </div>
        <div>
          <h3>Ask your documents</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setResult(retrieve(query, docs));
              setReview("Pending");
            }}
          >
            <label>
              Question
              <input
                required
                value={query}
                maxLength={300}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button className="button primary">Retrieve passages</button>
          </form>
          {result && (
            <div className="retrieval" aria-live="polite">
              {result.length ? (
                <>
                  <span className="tag">EXTRACTIVE RESULT</span>
                  <p>{result[0].text}</p>
                  <h4>Ranked sources</h4>
                  {result.map((r) => (
                    <div className="source" key={r.id}>
                      {r.id} · {r.title}
                      <small>
                        {Math.round(r.score * 100)}% query-token overlap
                      </small>
                    </div>
                  ))}
                  <h4>Human review: {review}</h4>
                  <div className="actions">
                    <button
                      className="button secondary"
                      onClick={() => setReview("Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="button secondary"
                      onClick={() => setReview("Rejected")}
                    >
                      Reject
                    </button>
                  </div>
                </>
              ) : (
                <p>No matching passages. Try a different question.</p>
              )}
            </div>
          )}
          <p className="muted">
            This is a deterministic token-overlap demo, not semantic vector
            search or generated AI output.
          </p>
        </div>
      </div>
    </div>
  );
}

function FleetDemo() {
  const [step, setStep] = useState(0),
    [status, setStatus] = useState("ASSIGNED"),
    [online, setOnline] = useState(true),
    [pending, setPending] = useState(0),
    [sent, setSent] = useState(0);
  const points = [
    [18, 78],
    [32, 63],
    [48, 60],
    [66, 38],
    [83, 23],
  ];
  const point = points[step % points.length];
  return (
    <div className="demo">
      <div className="demo-top">
        <span className="dot" /> FleetTrack / Simulated route{" "}
        <button
          onClick={() => {
            setStep(0);
            setStatus("ASSIGNED");
            setOnline(true);
            setPending(0);
            setSent(0);
          }}
        >
          Reset
        </button>
      </div>
      <div className="demo-body">
        <div className="stats">
          <div>
            <span>Delivery</span>
            <strong>{status}</strong>
          </div>
          <div>
            <span>Queued updates</span>
            <strong>{pending}</strong>
          </div>
          <div>
            <span>Synced events</span>
            <strong>{sent}</strong>
          </div>
        </div>
        <svg
          viewBox="0 0 100 100"
          style={{
            width: "100%",
            maxHeight: 240,
            background: "#14251e",
            borderRadius: 10,
          }}
          aria-label="Illustrative route, not a real map"
        >
          <path
            d="M18 78 L32 63 L48 60 L66 38 L83 23"
            fill="none"
            stroke="#82bba1"
            strokeWidth="2"
            strokeDasharray="2 2"
          />
          <circle cx={point[0]} cy={point[1]} r="4" fill="#c5f37b" />
          <text x="5" y="12" fontSize="5" fill="#e2e9e4">
            SYNTHETIC ROUTE
          </text>
        </svg>
        <div className="actions">
          <button
            className="button secondary"
            onClick={() => setOnline((x) => !x)}
          >
            {online ? "Go offline" : "Reconnect"}
          </button>
          <button
            className="button primary"
            onClick={() => {
              setStep((x) => x + 1);
              if (online) setSent((x) => x + 1);
              else setPending((x) => x + 1);
            }}
          >
            Record location
          </button>
          <button
            className="button secondary"
            disabled={!online || !pending}
            onClick={() => {
              setSent((x) => x + pending);
              setPending(0);
            }}
          >
            Sync queue
          </button>
          <button
            className="button secondary"
            disabled={status === "DELIVERED"}
            onClick={() =>
              setStatus(status === "ASSIGNED" ? "IN_TRANSIT" : "DELIVERED")
            }
          >
            Advance delivery
          </button>
        </div>
        <p className="muted">
          {online ? "Online" : "Offline"} · Browser-only simulation of event
          replay and delivery transitions.
        </p>
      </div>
    </div>
  );
}
