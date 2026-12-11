"use client";
import { routeHref } from "./shared";
import { useState } from "react";
import {
  Shell,
  Icon,
  Dialog,
  useRoute,
  useSaved,
  Tag,
  motion,
  useReducedMotion,
} from "./shared";
import "./styles.css";
const people = [
  ["Olivia Chen", "Layers", "Pro", "Active", "2490"],
  ["James Wilson", "Capsule", "Team", "Active", "4800"],
  ["Amara Okafor", "Orbit", "Pro", "Active", "2490"],
  ["Noah Williams", "Sisyphus", "Starter", "Trial", "0"],
  ["Sofia Rossi", "Catalog", "Team", "Active", "4800"],
  ["Leo Martin", "Quotient", "Starter", "Paused", "790"],
];
const nav = [
  ["home", "grid", "Overview"],
  ["analytics", "chart", "Analytics"],
  ["customers", "users", "Customers"],
  ["billing", "card", "Billing"],
  ["settings", "settings", "Settings"],
];
export default function Console() {
  const route = useRoute();
  const reducedMotion = useReducedMotion();
  const [period, setPeriod] = useState("Last 30 days");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState("");
  const [notice, setNotice] = useState("");
  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useSaved("uivaro-console-profile", {
    name: "Alex Morgan",
    email: "alex@example.com",
    weekly: true,
  });
  const [invites, setInvites] = useSaved<string[]>(
    "uivaro-console-invites",
    [],
  );
  const rows = people.filter(
    (c) =>
      (filter === "All" || c[3] === filter) &&
      c.join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  function download(text: string, name: string) {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <Shell theme="console">
      <aside className={`cn-sidebar ${menu ? "show" : ""}`}>
        <a href={routeHref("home")} className="cn-logo">
          <span>
            <Icon name="grid" />
          </span>
          Console
        </a>
        <button className="cn-workspace" onClick={() => setModal("invite")}>
          <span className="cn-avatar">A</span>
          <span>
            Acme workspace<small>Pro plan</small>
          </span>
          <Icon name="chevron" size={16} />
        </button>
        <p className="cn-nav-label">Workspace</p>
        <nav aria-label="Workspace">
          {nav.map(([id, icon, label]) => (
            <a
              key={id}
              className={route === id ? "active" : ""}
              href={routeHref(`${id}`)}
              onClick={() => setMenu(false)}
            >
              <Icon name={icon} />
              {label}
              {id === "customers" && <small>6</small>}
            </a>
          ))}
        </nav>
        <div className="cn-sidebar-bottom">
          <div className="cn-plan">
            <Icon name="spark" />
            <h3>Room to grow.</h3>
            <p>Give your whole team a clearer picture.</p>
            <a className="uv-btn uv-btn-small" href={routeHref("billing")}>
              Explore plans
            </a>
          </div>
          <a href={routeHref("settings")} className="cn-account">
            <span className="cn-avatar blue">AM</span>
            <span>
              {profile.name}
              <small>Personal settings</small>
            </span>
            <Icon name="settings" size={17} />
          </a>
        </div>
      </aside>
      <div className="cn-content">
        <header className="cn-top">
          <button
            className="uv-icon-btn cn-menu"
            aria-label="Toggle sidebar"
            onClick={() => setMenu(!menu)}
          >
            <Icon name="menu" />
          </button>
          <p>
            Workspace <span>/</span>{" "}
            {nav.find((x) => x[0] === route)?.[2] || "Overview"}
          </p>
          <div>
            <span className="cn-demo">Demo workspace</span>
            <button
              className="uv-icon-btn"
              aria-label="View notifications"
              onClick={() => setModal("notifications")}
            >
              <Icon name="mail" />
            </button>
            <a
              className="cn-avatar blue"
              href={routeHref("settings")}
              aria-label="Your profile"
            >
              AM
            </a>
          </div>
        </header>
        <main id="main" className="cn-main">
          <div className="cn-heading">
            <div>
              <p className="uv-muted">Your workspace, in focus</p>
              <h1>
                {route === "home"
                  ? "Your business, at a glance."
                  : route === "analytics"
                    ? "A little more perspective."
                    : route === "customers"
                      ? "Good people. Growing together."
                      : route === "billing"
                        ? "Your plan, your pace."
                        : "Make yourself at home."}
              </h1>
              <p className="uv-muted">
                {route === "home"
                  ? "Welcome back, Alex. Here’s what’s happening today."
                  : route === "customers"
                    ? "Every relationship, in one place."
                    : "A clear view of the details that matter."}
              </p>
            </div>
            <div className="cn-actions">
              <button
                className="uv-btn uv-outline uv-btn-small"
                onClick={() =>
                  download(
                    [
                      "Name,Company,Plan,Status,Spend",
                      ...rows.map((c) => c.join(",")),
                    ].join("\n"),
                    "customers.csv",
                  )
                }
              >
                <Icon name="download" size={17} />
                Export report
              </button>
              <button
                className="uv-btn uv-btn-small"
                onClick={() => setModal("invite")}
              >
                <Icon name="plus" size={17} />
                Invite member
              </button>
            </div>
          </div>
          {notice && (
            <div className="cn-notice" role="status">
              {notice}
              <button
                aria-label="Dismiss notification"
                onClick={() => setNotice("")}
              >
                <Icon name="close" size={16} />
              </button>
            </div>
          )}
          {(route === "home" || route === "analytics") && (
            <>
              <div className="cn-metrics">
                {[
                  [
                    "Total revenue",
                    period === "Last 7 days" ? "$12,680" : "$48,295",
                    "12.8%",
                    "chart",
                  ],
                  ["Active subscribers", "2,420", "8.2%", "users"],
                  ["Average revenue", "$19.96", "4.6%", "card"],
                  ["Retention rate", "98.4%", "2.1%", "heart"],
                ].map(([label, value, growth, icon]) => (
                  <div className="cn-metric" key={label}>
                    <div>
                      <p>{label}</p>
                      <Icon name={icon} size={18} />
                    </div>
                    <strong>{value}</strong>
                    <p>
                      <span>+{growth}</span> vs. previous period
                    </p>
                  </div>
                ))}
              </div>
              <div className="cn-charts-grid">
                <section className="cn-panel">
                  <div className="cn-panel-head">
                    <div>
                      <h2>Revenue over time</h2>
                      <p>Good things are adding up.</p>
                    </div>
                    <select
                      aria-label="Reporting period"
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                    >
                      <option>Last 30 days</option>
                      <option>Last 7 days</option>
                    </select>
                  </div>
                  <div className="cn-revenue">
                    <strong>
                      {period === "Last 7 days" ? "$12,680.00" : "$48,295.00"}
                    </strong>
                    <Tag>+12.8%</Tag>
                  </div>
                  <div
                    className="cn-chart"
                    aria-label={`${period} revenue trend`}
                    role="img"
                  >
                    <div className="cn-axis">
                      <span>$30k</span>
                      <span>$20k</span>
                      <span>$10k</span>
                      <span>$0</span>
                    </div>
                    <svg viewBox="0 0 720 240" preserveAspectRatio="none">
                      <defs>
                        <linearGradient
                          id="cn-fill"
                          x1="0"
                          x2="0"
                          y1="0"
                          y2="1"
                        >
                          <stop
                            offset="0"
                            stopColor="#355cf5"
                            stopOpacity=".22"
                          />
                          <stop
                            offset="1"
                            stopColor="#355cf5"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      {[20, 80, 140, 200].map((y) => (
                        <path
                          key={y}
                          d={`M0 ${y}h720`}
                          stroke="#e8ecf4"
                          strokeDasharray="3 5"
                        />
                      ))}
                      <path
                        d="M0 190C35 185 40 150 80 157S130 182 170 135 230 150 265 95 310 125 360 80 400 113 440 61 480 100 520 45 560 80 610 30 670 64 720 12V240H0Z"
                        fill="url(#cn-fill)"
                      />
                      <motion.path
                        key={period}
                        initial={{ pathLength: reducedMotion ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.1 }}
                        d={
                          period === "Last 7 days"
                            ? "M0 160Q70 230 140 150T280 120T420 90T560 60T720 10"
                            : "M0 190C35 185 40 150 80 157S130 182 170 135 230 150 265 95 310 125 360 80 400 113 440 61 480 100 520 45 560 80 610 30 670 64 720 12"
                        }
                        fill="none"
                        stroke="#355cf5"
                        strokeWidth="3"
                      />
                    </svg>
                    <div className="cn-months">
                      {(period === "Last 7 days"
                        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                        : [
                            "Nov 1",
                            "Nov 5",
                            "Nov 10",
                            "Nov 15",
                            "Nov 20",
                            "Nov 25",
                            "Nov 30",
                          ]
                      ).map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </div>
                </section>
                <section className="cn-panel">
                  <div className="cn-panel-head">
                    <div>
                      <h2>Revenue by plan</h2>
                      <p>A healthy balance.</p>
                    </div>
                  </div>
                  <div className="cn-donut">
                    <div>
                      <strong>$48.2k</strong>
                      <span>Total revenue</span>
                    </div>
                  </div>
                  <div className="cn-legend">
                    {[
                      ["Pro", "56%", "#355cf5"],
                      ["Team", "32%", "#91a5fc"],
                      ["Starter", "12%", "#e2e7ff"],
                    ].map(([label, v, color]) => (
                      <div key={label}>
                        <i style={{ background: color }} />
                        <span>{label}</span>
                        <strong>{v}</strong>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}
          {(route === "home" || route === "customers") && (
            <section className="cn-panel cn-table-panel">
              <div className="cn-panel-head">
                <div>
                  <h2>
                    {route === "home" ? "Recent customers" : "All customers"}
                  </h2>
                  <p>People building something good.</p>
                </div>
                <a href={routeHref("customers")}>View customers</a>
              </div>
              <div className="cn-table-tools">
                <label className="cn-search">
                  <Icon name="search" size={18} />
                  <input
                    aria-label="Search customers"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search customers…"
                  />
                </label>
                <select
                  aria-label="Filter by customer status"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {["All", "Active", "Trial", "Paused"].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div className="cn-table-scroll">
                <table>
                  <thead>
                    <tr>
                      {[
                        "Customer",
                        "Company",
                        "Plan",
                        "Status",
                        "Total spend",
                        "Details",
                      ].map((x) => (
                        <th key={x}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((c, i) => (
                      <tr key={c[0]}>
                        <td>
                          <div className="cn-person">
                            <span className={`cn-avatar tone-${i % 3}`}>
                              {c[0]
                                .split(" ")
                                .map((s) => s[0])
                                .join("")}
                            </span>
                            <span>
                              {c[0]}
                              <small>
                                {c[0].split(" ")[0].toLowerCase()}@example.com
                              </small>
                            </span>
                          </div>
                        </td>
                        <td>{c[1]}</td>
                        <td>{c[2]}</td>
                        <td>
                          <span className={`cn-status ${c[3].toLowerCase()}`}>
                            {c[3]}
                          </span>
                        </td>
                        <td>${Number(c[4]).toLocaleString()}</td>
                        <td>
                          <button
                            className="uv-icon-btn"
                            aria-label={`View ${c[0]}`}
                            onClick={() => setModal(c[0])}
                          >
                            <Icon name="chevron" size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!rows.length && (
                <div className="uv-empty">No customers match your search.</div>
              )}
              <div className="cn-table-bottom">
                Showing {rows.length} of 6 customers <span>Sample data</span>
              </div>
            </section>
          )}
          {route === "analytics" && (
            <section className="cn-panel">
              <div className="cn-panel-head">
                <div>
                  <h2>Where people find you</h2>
                  <p>Acquisition sources in this demo period.</p>
                </div>
              </div>
              {[
                ["Organic search", 64],
                ["Direct", 22],
                ["Referrals", 10],
                ["Social", 4],
              ].map(([name, value]) => (
                <div className="cn-source" key={name}>
                  <span>{name}</span>
                  <div>
                    <i style={{ width: `${value}%` }} />
                  </div>
                  <strong>{value}%</strong>
                </div>
              ))}
            </section>
          )}
          {route === "billing" && (
            <>
              <div className="cn-billing-grid">
                {[
                  ["Starter", "19", "For your next good idea."],
                  ["Pro", "49", "Space to find your rhythm."],
                  ["Team", "99", "Build something together."],
                ].map(([name, price, desc]) => (
                  <section
                    className={`cn-panel cn-price ${name === "Pro" ? "featured" : ""}`}
                    key={name}
                  >
                    <Tag>{name === "Pro" ? "Current plan" : name}</Tag>
                    <h2>{name}</h2>
                    <p>{desc}</p>
                    <strong>
                      ${price}
                      <small>/month</small>
                    </strong>
                    <ul>
                      {[
                        "Unlimited projects",
                        "Analytics and reports",
                        name === "Team"
                          ? "Unlimited team members"
                          : "Up to 5 team members",
                        "Priority support",
                      ].map((x) => (
                        <li key={x}>
                          <Icon name="check" size={16} />
                          {x}
                        </li>
                      ))}
                    </ul>
                    <button
                      className="uv-btn uv-btn-small"
                      onClick={() =>
                        setNotice(
                          `${name} selected. This demo does not change a subscription or collect payment.`,
                        )
                      }
                    >
                      {name === "Pro" ? "Manage plan" : `Choose ${name}`}
                    </button>
                  </section>
                ))}
              </div>
              <section className="cn-panel">
                <h2>Invoice history</h2>
                {["November", "October", "September"].map((month) => (
                  <div className="cn-invoice" key={month}>
                    <span>{month} 2026</span>
                    <Tag>Paid</Tag>
                    <strong>$49.00</strong>
                    <button
                      className="uv-icon-btn"
                      aria-label={`Download ${month} demo invoice`}
                      onClick={() =>
                        download(
                          `DEMO INVOICE\nConsole Pro — ${month} 2026\nUSD 49.00\nNot a real payment record.`,
                          `demo-invoice-${month}.txt`,
                        )
                      }
                    >
                      <Icon name="download" size={18} />
                    </button>
                  </div>
                ))}
              </section>
            </>
          )}
          {route === "settings" && (
            <section className="cn-panel cn-settings">
              <h2>Profile details</h2>
              <p className="uv-muted">Saved in this browser for your demo.</p>
              <form
                className="uv-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setNotice("Your profile has been saved in this browser.");
                }}
              >
                <label>
                  Full name
                  <input
                    value={profile.name}
                    required
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    value={profile.email}
                    required
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </label>
                <label className="cn-toggle">
                  <input
                    type="checkbox"
                    checked={profile.weekly}
                    onChange={(e) =>
                      setProfile({ ...profile, weekly: e.target.checked })
                    }
                  />
                  Weekly email summary
                </label>
                <button className="uv-btn" type="submit">
                  Save changes
                </button>
              </form>
              <h3>Team invitations</h3>
              {invites.length ? (
                invites.map((email) => (
                  <p key={email}>
                    {email} <Tag>Demo invitation</Tag>
                  </p>
                ))
              ) : (
                <p className="uv-muted">No invitations yet.</p>
              )}
            </section>
          )}
          {!nav.some((x) => x[0] === route) && (
            <div className="uv-empty">
              <h2>Page not found</h2>
              <a href={routeHref("home")}>Return to overview</a>
            </div>
          )}
          <footer className="cn-foot">
            Console by Uivaro{" "}
            <span>All metrics and people are illustrative demo data.</span>
          </footer>
        </main>
      </div>
      {modal && (
        <Dialog
          title={
            modal === "invite"
              ? "Make room for someone new."
              : modal === "notifications"
                ? "You’re all caught up."
                : modal
          }
          onClose={() => setModal("")}
        >
          {modal === "invite" ? (
            <form
              className="uv-form"
              onSubmit={(e) => {
                e.preventDefault();
                const email = String(
                  new FormData(e.currentTarget).get("email"),
                );
                setInvites((old) => [...new Set([...old, email])]);
                setNotice(
                  `Demo invitation saved for ${email}. No email was sent.`,
                );
                setModal("");
              }}
            >
              <label>
                Email address
                <input
                  name="email"
                  required
                  type="email"
                  placeholder="teammate@company.com"
                />
              </label>
              <button className="uv-btn">Save demo invitation</button>
              <small>No email is sent by this preview.</small>
            </form>
          ) : modal === "notifications" ? (
            <p>
              Your demo workspace is ready. Explore customers, export a report,
              or invite a teammate.
            </p>
          ) : (
            <div className="cn-detail">
              {people
                .find((p) => p[0] === modal)
                ?.map((v, i) => (
                  <p key={i}>
                    {
                      [
                        "Customer",
                        "Company",
                        "Plan",
                        "Status",
                        "Lifetime spend",
                      ][i]
                    }
                    : <strong>{v}</strong>
                  </p>
                ))}
            </div>
          )}
        </Dialog>
      )}
    </Shell>
  );
}
