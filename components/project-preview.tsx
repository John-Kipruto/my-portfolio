import type { Project } from "../lib/projects";
export function ProjectPreview({ project: p }: { project: Project }) {
  return (
    <div className={`preview ${p.accent}`} aria-hidden="true">
      <div className="mock-top">
        <span>
          <i /> <i /> <i />
        </span>
        <span>{p.name.toLowerCase()} / workspace</span>
        <span>DEMO</span>
      </div>
      <div className="mock-inner">
        <div className="mock-sidebar">
          <b>{p.name.slice(0, 1)}.</b>
          <span>Overview</span>
          <span>
            {p.slug === "ledgerbank"
              ? "Accounts"
              : p.slug === "tenantflow"
                ? "Workflows"
                : p.slug === "fleettrack"
                  ? "Vehicles"
                  : "Documents"}
          </span>
          <span>
            {p.slug === "ledgerbank"
              ? "Transfers"
              : p.slug === "tenantflow"
                ? "Members"
                : p.slug === "fleettrack"
                  ? "Dispatch"
                  : "Search"}
          </span>
          <span>Activity</span>
        </div>
        <div className="mock-content">
          {p.slug === "ledgerbank" ? (
            <>
              <div className="mock-heading">
                Account overview <span>+ Transfer</span>
              </div>
              <div className="mock-stats">
                <div>
                  Account balance<strong>KES 30,000</strong>
                </div>
                <div>
                  Ledger status<strong>Balanced</strong>
                </div>
              </div>
              <div className="mock-chart">
                {[35, 62, 44, 80, 58, 90, 73, 96, 67, 83, 57, 100].map(
                  (x, i) => (
                    <i key={i} style={{ height: `${x}%` }} />
                  ),
                )}
              </div>
              <div className="mock-row">
                Transfer completed <span>+ 5,000</span>
              </div>
              <div className="mock-row">
                Outbox published <span>✓</span>
              </div>
            </>
          ) : p.slug === "tenantflow" ? (
            <>
              <div className="mock-heading">
                Operations overview <span>+ Request</span>
              </div>
              <div className="mock-stats">
                <div>
                  Workspaces<strong>02</strong>
                </div>
                <div>
                  Approvals<strong>08</strong>
                </div>
              </div>
              <div className="mock-board">
                {["Draft", "Review", "Approved"].map((s, i) => (
                  <div key={s}>
                    <small>{s}</small>
                    <b>Request 0{i + 1}</b>
                    <b>Policy update</b>
                  </div>
                ))}
              </div>
              <div className="mock-row">
                Audit trail <span>Updated</span>
              </div>
            </>
          ) : p.slug === "fleettrack" ? (
            <>
              <div className="mock-heading">
                Dispatch overview <span>Live</span>
              </div>
              <div className="mock-stats">
                <div>
                  Vehicles<strong>04</strong>
                </div>
                <div>
                  Deliveries<strong>12</strong>
                </div>
              </div>
              <svg
                viewBox="0 0 200 65"
                style={{
                  width: "100%",
                  background: "#14251e",
                  borderRadius: 5,
                }}
              >
                <path
                  d="M10 50 L60 30 L100 45 L170 15"
                  fill="none"
                  stroke="#82bba1"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <circle cx="60" cy="30" r="5" fill="#c5f37b" />
                <circle cx="170" cy="15" r="5" fill="#93c5fd" />
              </svg>
              <div className="mock-row">
                Driver update <span>Synced</span>
              </div>
            </>
          ) : (
            <>
              <div className="mock-heading">
                Knowledge workspace <span>+ Document</span>
              </div>
              <div className="mock-search">⌕ How many annual leave days?</div>
              <div className="mock-answer">
                <small>EXTRACTED ANSWER</small>
                <strong>21 annual leave days</strong>
                <p>Requests require manager approval.</p>
                <span>HR-01 · Leave policy</span>
              </div>
              <div className="mock-row">
                Human review <span>Pending</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
