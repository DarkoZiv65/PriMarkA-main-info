import {
  OS_MODULE_COUNT_LABEL,
  OS_TELEMETRY_SUB,
  osModules,
} from "../data/osModules";

const bars = [40, 65, 55, 80, 72, 90, 68, 85, 78, 92, 88, 95];

export default function CockpitDashboard() {
  return (
    <aside className="cockpit-panel w-full overflow-hidden" aria-label="System dashboard preview">
      <header className="cockpit-panel-label flex items-center justify-between">
        <span>PriMarkA OS · Command View</span>
        <span className="flex items-center gap-2 text-velocity-teal">
          <span className="signal-dot inline-block h-1.5 w-1.5 rounded-full bg-velocity-teal" />
          ONLINE
        </span>
      </header>

      <section className="space-y-4 p-4 font-mono text-[11px] lg:p-5">
        <ul className="grid grid-cols-2 gap-3">
          <Metric label="Private Capital" value="$14T+" sub="Global AUM addressable" />
          <Metric label="Latency" value="12ms" sub="Orchestration layer" alert />
          <Metric label="Modules" value={OS_MODULE_COUNT_LABEL} sub={OS_TELEMETRY_SUB} />
          <Metric label="Coverage" value="360°" sub="Lifecycle visibility" />
        </ul>

        <figure className="cockpit-inset p-3">
          <figcaption className="mb-2 text-[10px] uppercase tracking-widest text-institutional-silver/50">
            Capital Flow Index
          </figcaption>
          <div className="flex h-16 items-end gap-1" role="img" aria-label="Activity chart">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-velocity-teal/60 to-velocity-teal"
                style={{ height: `${h}%`, opacity: 0.3 + (i / bars.length) * 0.6 }}
              />
            ))}
          </div>
        </figure>

        <section className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-widest text-institutional-silver/50">
            System Modules
          </p>
          {osModules.map((m) => {
            const pilotChild = m.subservices.find((s) => s.status === "Pilot");
            const rowStatus = m.status.toUpperCase();
            return (
              <div key={m.code} className="space-y-1">
                <div className="flex items-center justify-between cockpit-inset px-3 py-2">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 text-velocity-teal/60">{m.code}</span>
                    <span className="truncate text-institutional-silver">{m.shortName}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="hidden h-1 w-16 overflow-hidden bg-deep-space sm:inline-block">
                      <span
                        className="block h-full bg-velocity-teal"
                        style={{ width: `${m.load}%` }}
                      />
                    </span>
                    <span
                      className={
                        rowStatus === "PILOT"
                          ? "text-amber-400"
                          : rowStatus === "IN DEVELOPMENT"
                            ? "text-sky-400"
                            : "text-institutional-silver/60"
                      }
                    >
                      {rowStatus}
                    </span>
                  </span>
                </div>
                {pilotChild && (
                  <div className="flex items-center justify-between px-3 py-1 pl-8 text-[10px]">
                    <span className="text-institutional-silver/70">{pilotChild.name}</span>
                    <span className="text-amber-400">PILOT</span>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        <footer className="flex items-center justify-between border-t border-velocity-teal/10 pt-3 text-[10px] text-institutional-silver/40">
          <span>SYS::PRIVATE_CAPITAL_OS</span>
          <span>v1.2 · ENCRYPTED</span>
        </footer>
      </section>
    </aside>
  );
}

function Metric({
  label,
  value,
  sub,
  alert,
}: {
  label: string;
  value: string;
  sub: string;
  alert?: boolean;
}) {
  return (
    <li className="cockpit-inset p-3">
      <p className="text-[10px] uppercase tracking-wider text-institutional-silver/50">{label}</p>
      <p className={`mt-1 text-lg font-semibold ${alert ? "metric-alert" : "text-velocity-teal"}`}>
        {value}
      </p>
      <p className="text-[10px] text-institutional-silver/40">{sub}</p>
    </li>
  );
}
