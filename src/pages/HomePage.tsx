import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import Panel from "../components/Panel";
import { osModules } from "../data/osModules";

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="SYS::PRIVATE_CAPITAL_OS"
        title="The Universal OS for Private Capital"
        subtitle="Institutional-grade infrastructure connecting asset managers, asset owners, asset servicers, and asset consumers/borrowers — one operating system from onboarding through settlement, monitoring, and reporting."
        primaryCta={{ label: "Connect", to: "/contact" }}
        secondaryCta={{ label: "Explore Platform", to: "/platform" }}
        showDashboard
        gradient
      />

      <section className="section-intelligence cockpit-section">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="alignment-indicator">
              <p className="cockpit-eyebrow">Ends & Means · High Velocity</p>
              <h2 className="cockpit-title mt-4">
                Infrastructure built for institutional scale
              </h2>
              <p className="cockpit-body mt-6">
                Private capital markets demand more than fragmented point solutions. PriMarkA
                delivers a unified operating system — digitizing the full investment journey
                with deterministic workflows, cross-party audit trails, and agentic
                intelligence at every stage.
              </p>
              <p className="cockpit-body mt-4">
                From capital calls and distributions to covenant monitoring and compliance
                reporting, every stakeholder operates on shared infrastructure designed for
                speed, transparency, and institutional certainty.
              </p>
            </div>
            <Panel label="OS::CORE_VALUE" bodyClassName="p-6 lg:p-8">
              <p className="font-display text-lg font-semibold text-velocity-teal">
                One platform. Every participant. Total alignment.
              </p>
              <p className="cockpit-body mt-4 text-sm">
                PriMarkA unifies companies, asset managers, asset owners, asset servicers,
                and asset consumers/borrowers through a single sovereign infrastructure — the
                entry portal into the operating system itself.
              </p>
              <Link to="/contact" className="btn-cockpit-primary mt-6">
                Request Access
              </Link>
            </Panel>
          </div>
        </div>
      </section>

      <section className="section-vision cockpit-section">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            centered
            eyebrow="SYS::MODULES"
            title="Five top-level OS modules"
            subtitle="PCF, PCM, PCS, PCI, and PCHub — with PriXA markets and PriMarT services under the capital stack."
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {osModules.map((m) => (
              <Panel key={m.code} label={`${m.code}::MODULE`} bodyClassName="p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-velocity-teal">
                    {m.code}
                  </p>
                  <p
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      m.status === "Pilot"
                        ? "text-amber-400"
                        : m.status === "In Development"
                          ? "text-sky-400"
                          : "text-institutional-silver/60"
                    }`}
                  >
                    {m.status}
                  </p>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {m.title}
                </h3>
                <p className="cockpit-body mt-3 text-sm">{m.subtitle}</p>
                {m.subservices.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-velocity-teal/10 pt-4">
                    {m.subservices.map((s) => (
                      <li
                        key={s.name}
                        className="flex items-start justify-between gap-3 text-sm"
                      >
                        <span className="cockpit-body flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-velocity-teal/60" />
                          {s.name}
                        </span>
                        <span
                          className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                            s.status === "Pilot"
                              ? "text-amber-400"
                              : s.status === "In Development"
                                ? "text-sky-400"
                                : "text-institutional-silver/50"
                          }`}
                        >
                          {s.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Panel>
            ))}
          </div>
        </div>
      </section>

      <section className="section-intelligence cockpit-section">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="cockpit-title">Ready to operate on sovereign infrastructure?</h2>
          <p className="cockpit-body mt-4">
            Connect your organization to the universal OS for private capital.
          </p>
          <Link to="/institutions" className="btn-cockpit-ghost mt-8">
            Institutions →
          </Link>
        </div>
      </section>
    </>
  );
}
