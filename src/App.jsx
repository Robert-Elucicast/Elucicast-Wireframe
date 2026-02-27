import { useState } from "react";

const SCREENS = [
  "Landing",
  "Onboarding",
  "Dashboard",
  "Place Detail",
  "Playlist Builder",
  "Schedule",
  "Devices",
  "Team",
  "Limits & Plan",
];

const NAV_ITEMS = ["Places", "Playlists", "Devices", "Schedule", "Team", "Plan"];

function Wireframe({ label, w = "100%", h = 40, className = "" }) {
  return (
    <div
      className={className}
      style={{
        width: w,
        height: h,
        background: "#e8e8e8",
        border: "1.5px dashed #bbb",
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        color: "#888",
        fontFamily: "monospace",
        flexShrink: 0,
      }}
    >
      {label}
    </div>
  );
}

function Box({ children, style = {}, className = "" }) {
  return (
    <div
      style={{
        border: "1.5px solid #d0d0d0",
        borderRadius: 6,
        background: "#fff",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Tag({ children, color = "#e0e0e0", textColor = "#555" }) {
  return (
    <span
      style={{
        background: color,
        color: textColor,
        fontSize: 10,
        padding: "2px 7px",
        borderRadius: 20,
        fontWeight: 600,
        letterSpacing: 0.3,
      }}
    >
      {children}
    </span>
  );
}

function Btn({ children, primary, small, style = {} }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: small ? "4px 10px" : "7px 16px",
        background: primary ? "#1a1a1a" : "#f0f0f0",
        color: primary ? "#fff" : "#333",
        borderRadius: 5,
        fontSize: small ? 11 : 12,
        fontWeight: 600,
        cursor: "pointer",
        border: primary ? "none" : "1.5px solid #d0d0d0",
        userSelect: "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function AppShell({ active, onNav, children, noShell }) {
  if (noShell) return <>{children}</>;
  return (
    <div style={{ display: "flex", height: "100%", fontFamily: "'Georgia', serif" }}>
      {/* Sidebar */}
      <div
        style={{
          width: 180,
          background: "#111",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          padding: "20px 0",
          flexShrink: 0,
        }}
      >
        <div style={{ padding: "0 18px 20px", fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>
          ELUCICAST
        </div>
        <div style={{ padding: "0 18px 8px", fontSize: 10, color: "#666", letterSpacing: 1 }}>
          NAVIGATE
        </div>
        {NAV_ITEMS.map((item) => (
          <div
            key={item}
            onClick={() => onNav(item)}
            style={{
              padding: "9px 18px",
              fontSize: 12,
              cursor: "pointer",
              background: active === item ? "#2a2a2a" : "transparent",
              color: active === item ? "#fff" : "#aaa",
              borderLeft: active === item ? "2px solid #fff" : "2px solid transparent",
              fontWeight: active === item ? 600 : 400,
            }}
          >
            {item}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: "0 18px", fontSize: 11, color: "#555" }}>
          <div style={{ marginBottom: 4 }}>Acme Corp ▾</div>
          <div>2 of 5 devices</div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto", background: "#f5f5f3" }}>
        {children}
      </div>
    </div>
  );
}

function Annotation({ text, position = "right" }) {
  return (
    <div
      style={{
        position: "absolute",
        ...(position === "right" ? { right: -130, top: "50%", transform: "translateY(-50%)" } : {}),
        ...(position === "bottom" ? { bottom: -28, left: 0 } : {}),
        ...(position === "top" ? { top: -22, left: 0 } : {}),
        fontSize: 10,
        color: "#e06000",
        fontStyle: "italic",
        whiteSpace: "nowrap",
        fontFamily: "monospace",
        pointerEvents: "none",
      }}
    >
      {position === "right" && (
        <span style={{ marginRight: 4, color: "#e06000" }}>←</span>
      )}
      {text}
    </div>
  );
}

// ─── SCREEN COMPONENTS ────────────────────────────────────────────────────────

function LandingScreen({ goto }) {
  return (
    <div
      style={{
        height: "100%",
        background: "#111",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        fontFamily: "'Georgia', serif",
      }}
    >
      <div style={{ fontSize: 11, letterSpacing: 3, color: "#666" }}>DIGITAL SIGNAGE</div>
      <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: 2 }}>ELUCICAST</div>
      <div style={{ fontSize: 14, color: "#888", maxWidth: 340, textAlign: "center" }}>
        Display the right content, on the right screen, at the right time.
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
        <div onClick={() => goto("Onboarding")} style={{ cursor: "pointer" }}>
          <Btn primary>Sign up free</Btn>
        </div>
        <div onClick={() => goto("Onboarding")} style={{ cursor: "pointer" }}>
          <Btn style={{ background: "transparent", border: "1.5px solid #444", color: "#aaa" }}>
            Sign in
          </Btn>
        </div>
      </div>

      <div style={{ marginTop: 4 }}>
        <div onClick={() => goto("Dashboard")} style={{ cursor: "pointer" }}>
          <Btn style={{ background: "transparent", color: "#666", fontSize: 11 }}>
            ▶ Try without signing up (local folder)
          </Btn>
        </div>
      </div>

      <div style={{ marginTop: 24, display: "flex", gap: 32, fontSize: 11, color: "#555" }}>
        <div>✓ No credit card</div>
        <div>✓ Works offline</div>
        <div>✓ Any browser</div>
      </div>

      <div style={{ marginTop: 40, fontSize: 10, color: "#333", letterSpacing: 1 }}>
        BROWSER REQUIREMENTS →
      </div>
    </div>
  );
}

function OnboardingScreen({ goto }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Create your account",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Wireframe label="Email" h={36} />
          <Wireframe label="Password" h={36} />
          <div onClick={() => setStep(1)} style={{ cursor: "pointer" }}>
            <Btn primary style={{ width: "100%" }}>Continue →</Btn>
          </div>
          <div style={{ fontSize: 11, color: "#999", textAlign: "center" }}>
            or continue with Google / SSO
          </div>
        </div>
      ),
    },
    {
      title: "Name your organisation",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Wireframe label="Organisation name" h={36} />
          <div style={{ fontSize: 11, color: "#888" }}>
            This is your workspace. You can create more later.
          </div>
          <div onClick={() => { setStep(2); }} style={{ cursor: "pointer" }}>
            <Btn primary style={{ width: "100%" }}>Create →</Btn>
          </div>
        </div>
      ),
    },
    {
      title: "Add your first place",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Wireframe label="Place name (e.g. Main Lobby)" h={36} />
          <Wireframe label="Timezone" h={36} />
          <div onClick={() => goto("Dashboard")} style={{ cursor: "pointer" }}>
            <Btn primary style={{ width: "100%" }}>Go to dashboard →</Btn>
          </div>
          <div onClick={() => goto("Dashboard")} style={{ cursor: "pointer", textAlign: "center" }}>
            <span style={{ fontSize: 11, color: "#aaa", cursor: "pointer" }}>Skip for now</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div
      style={{
        height: "100%",
        background: "#f5f5f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Georgia', serif",
      }}
    >
      <Box style={{ width: 380, padding: 32 }}>
        <div style={{ fontSize: 10, color: "#bbb", letterSpacing: 2, marginBottom: 20 }}>
          STEP {step + 1} OF 3
          <span style={{ marginLeft: 12 }}>{"●".repeat(step + 1)}{"○".repeat(2 - step)}</span>
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>{steps[step].title}</div>
        {steps[step].content}
      </Box>
    </div>
  );
}

function DashboardScreen({ goto }) {
  const places = [
    { name: "Main Lobby", screens: 2, playing: "Summer Campaign", status: "live", online: 2 },
    { name: "Café Area", screens: 1, playing: "Lunch Specials", status: "live", online: 1 },
    { name: "Conference Rooms", screens: 3, playing: "—", status: "unassigned", online: 2 },
    { name: "Airport Lounge", screens: 4, playing: "Travel Deals", status: "live", online: 3 },
  ];

  return (
    <div style={{ padding: 28, fontFamily: "'Georgia', serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>Places</div>
          <div style={{ fontSize: 12, color: "#888" }}>4 places · 10 screens · 8 online</div>
        </div>
        <Btn primary>+ New place</Btn>
      </div>

      {/* Summary bar */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Places", val: 4 },
          { label: "Screens", val: 10 },
          { label: "Online", val: 8 },
          { label: "Offline", val: 2 },
        ].map((s) => (
          <Box key={s.label} style={{ flex: 1, padding: "12px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{s.val}</div>
            <div style={{ fontSize: 11, color: "#888" }}>{s.label}</div>
          </Box>
        ))}
      </div>

      {/* Search + filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <Wireframe label="Search places..." w="60%" h={32} />
        <Wireframe label="Filter ▾" w={80} h={32} />
        <div style={{ flex: 1 }} />
        <Btn small>List</Btn>
        <Btn small>Grid</Btn>
      </div>

      {/* Place rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {places.map((p) => (
          <Box
            key={p.name}
            style={{
              padding: "14px 18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
            onClick={() => goto("Place Detail")}
          >
            <div style={{ flex: 2 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: "#888" }}>
                {p.screens} screen{p.screens !== 1 ? "s" : ""} · {p.online}/{p.screens} online
              </div>
            </div>
            <div style={{ flex: 2, fontSize: 12, color: "#555" }}>
              ▶ {p.playing}
            </div>
            <div>
              <Tag
                color={p.status === "live" ? "#d4f0d4" : "#f5e5c0"}
                textColor={p.status === "live" ? "#2a6e2a" : "#7a5000"}
              >
                {p.status === "live" ? "● LIVE" : "⚠ UNASSIGNED"}
              </Tag>
            </div>
            <div style={{ color: "#bbb", fontSize: 14 }}>→</div>
          </Box>
        ))}
      </div>
    </div>
  );
}

function PlaceDetailScreen({ goto }) {
  return (
    <div style={{ padding: 28, fontFamily: "'Georgia', serif" }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 11, color: "#aaa", marginBottom: 8 }}>
        <span style={{ cursor: "pointer", color: "#888" }} onClick={() => goto("Dashboard")}>Places</span>
        {" / Main Lobby"}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>Main Lobby</div>
          <div style={{ fontSize: 12, color: "#888" }}>New York · EST · 2 screens</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn small>Edit place</Btn>
          <Btn small primary onClick={() => goto("Schedule")}>View schedule</Btn>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Now Playing */}
        <Box style={{ padding: 18 }}>
          <div style={{ fontSize: 11, color: "#888", marginBottom: 12, letterSpacing: 1 }}>NOW PLAYING</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <div style={{ fontWeight: 700 }}>Summer Campaign</div>
              <div style={{ fontSize: 11, color: "#888" }}>8 slides · loops every 2m 40s</div>
            </div>
            <Tag color="#d4f0d4" textColor="#2a6e2a">● LIVE</Tag>
          </div>
          <Wireframe label="Playlist preview thumbnails" h={60} />
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <div style={{ cursor: "pointer" }} onClick={() => goto("Playlist Builder")}>
              <Btn small>Edit playlist</Btn>
            </div>
            <Btn small>Change assignment</Btn>
          </div>
        </Box>

        {/* Screens */}
        <Box style={{ padding: 18 }}>
          <div style={{ fontSize: 11, color: "#888", marginBottom: 12, letterSpacing: 1 }}>SCREENS IN THIS PLACE</div>
          {[
            { id: "Screen A", status: "online", last: "1m ago" },
            { id: "Screen B", status: "offline", last: "4h ago" },
          ].map((s) => (
            <div
              key={s.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid #f0f0f0",
                fontSize: 12,
                cursor: "pointer",
              }}
              onClick={() => goto("Devices")}
            >
              <div style={{ fontWeight: 600 }}>{s.id}</div>
              <div style={{ fontSize: 11, color: "#999" }}>Last seen {s.last}</div>
              <Tag
                color={s.status === "online" ? "#d4f0d4" : "#f0d4d4"}
                textColor={s.status === "online" ? "#2a6e2a" : "#8a2a2a"}
              >
                {s.status === "online" ? "● online" : "○ offline"}
              </Tag>
            </div>
          ))}
          <div style={{ marginTop: 12 }}>
            <Btn small>+ Register screen</Btn>
          </div>
        </Box>

        {/* Schedule preview */}
        <Box style={{ padding: 18, gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: "#888", letterSpacing: 1 }}>TODAY'S SCHEDULE</div>
            <div onClick={() => goto("Schedule")} style={{ cursor: "pointer" }}>
              <Btn small>Full schedule →</Btn>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, height: 36 }}>
            {[
              { label: "Breakfast Menu", color: "#fde68a", from: 0, to: 25 },
              { label: "Summer Campaign", color: "#a7f3d0", from: 25, to: 75 },
              { label: "Dinner Specials", color: "#c4b5fd", from: 75, to: 100 },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  flex: s.to - s.from,
                  background: s.color,
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontWeight: 600,
                  color: "#333",
                }}
              >
                {s.label}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#bbb", marginTop: 4 }}>
            <span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>12am</span>
          </div>
        </Box>
      </div>
    </div>
  );
}

function PlaylistBuilderScreen({ goto }) {
  const items = [
    { label: "lobby-hero.jpg", dur: "10s", type: "img" },
    { label: "summer-sale.mp4", dur: "30s", type: "vid" },
    { label: "open-hours.jpg", dur: "8s", type: "img" },
    { label: "promo-banner.jpg", dur: "12s", type: "img" },
  ];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", fontFamily: "'Georgia', serif" }}>
      {/* Toolbar */}
      <div
        style={{
          padding: "14px 24px",
          borderBottom: "1.5px solid #e0e0e0",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Summer Campaign</div>
          <div style={{ fontSize: 11, color: "#aaa" }}>DRAFT · 4 items · ~1m 0s</div>
        </div>
        <div style={{ flex: 1 }} />
        <Btn small>Preview ▶</Btn>
        <Btn small>Save draft</Btn>
        <Btn small primary>Publish</Btn>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Slide list */}
        <div
          style={{
            width: 280,
            borderRight: "1.5px solid #e0e0e0",
            background: "#fafafa",
            overflow: "auto",
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 1, marginBottom: 4 }}>SLIDES (drag to reorder)</div>
          {items.map((item, i) => (
            <Box
              key={i}
              style={{
                padding: "10px 12px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "grab",
                background: i === 1 ? "#f0f8ff" : "#fff",
                borderColor: i === 1 ? "#93c5fd" : "#e0e0e0",
              }}
            >
              <span style={{ fontSize: 10, color: "#ccc", cursor: "grab" }}>⠿</span>
              <div
                style={{
                  width: 36,
                  height: 24,
                  background: item.type === "vid" ? "#1a1a2e" : "#e8e8e8",
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  color: item.type === "vid" ? "#aaa" : "#999",
                }}
              >
                {item.type === "vid" ? "▶" : "IMG"}
              </div>
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ fontSize: 11, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 10, color: "#aaa" }}>{item.dur}</div>
              </div>
              <span style={{ fontSize: 12, color: "#ccc" }}>⋯</span>
            </Box>
          ))}
          <Box
            style={{
              padding: "10px 12px",
              textAlign: "center",
              cursor: "pointer",
              borderStyle: "dashed",
              color: "#aaa",
              fontSize: 12,
            }}
          >
            + Add slide
          </Box>
        </div>

        {/* Preview pane */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, background: "#222", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Wireframe
              label="Slide preview (summer-sale.mp4)"
              w="60%"
              h={160}
              className=""
            />
          </div>

          {/* Slide settings */}
          <div style={{ padding: "16px 24px", background: "#fff", borderTop: "1.5px solid #e0e0e0" }}>
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 10, color: "#aaa", marginBottom: 4 }}>DURATION</div>
                <Wireframe label="30s ▾" w={80} h={30} />
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#aaa", marginBottom: 4 }}>FIT</div>
                <Wireframe label="Cover ▾" w={80} h={30} />
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#aaa", marginBottom: 4 }}>TRANSITION</div>
                <Wireframe label="Fade ▾" w={80} h={30} />
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 11, color: "#e06060", cursor: "pointer" }}>Remove slide</div>
            </div>
          </div>
        </div>

        {/* Media library */}
        <div
          style={{
            width: 200,
            borderLeft: "1.5px solid #e0e0e0",
            background: "#fafafa",
            padding: 12,
            overflow: "auto",
          }}
        >
          <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 1, marginBottom: 8 }}>MEDIA LIBRARY</div>
          <Wireframe label="Search media" h={28} style={{ marginBottom: 8 }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {["IMG", "IMG", "VID", "IMG", "IMG", "VID"].map((t, i) => (
              <div
                key={i}
                style={{
                  height: 48,
                  background: t === "VID" ? "#1a1a2e" : "#e0e0e0",
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  color: t === "VID" ? "#666" : "#aaa",
                  cursor: "pointer",
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 8 }}>
            <Btn small style={{ width: "100%", justifyContent: "center" }}>Upload media</Btn>
          </div>
          <div style={{ marginTop: 4 }}>
            <Btn small style={{ width: "100%", justifyContent: "center" }}>Connect Drive</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleScreen({ goto }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const slots = [
    { name: "Breakfast Menu", from: 0, to: 3, color: "#fde68a" },
    { name: "Summer Campaign", from: 3, to: 7, color: "#a7f3d0" },
    { name: "Dinner Specials", from: 7, to: 9, color: "#c4b5fd" },
  ];

  return (
    <div style={{ padding: 28, fontFamily: "'Georgia', serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>Schedule</div>
          <div style={{ fontSize: 12, color: "#888" }}>Main Lobby · Week of Feb 24, 2026</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn small>← Prev</Btn>
          <Btn small>Next →</Btn>
          <Btn small primary>+ Add block</Btn>
        </div>
      </div>

      {/* Preview time */}
      <Box style={{ padding: "10px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 12, color: "#555" }}>Preview what plays at:</span>
        <Wireframe label="Place ▾" w={130} h={28} />
        <Wireframe label="Date & Time ▾" w={160} h={28} />
        <Btn small>Preview →</Btn>
      </Box>

      {/* Calendar grid */}
      <Box style={{ overflow: "hidden" }}>
        <div style={{ display: "flex", borderBottom: "1px solid #eee" }}>
          <div style={{ width: 50, flexShrink: 0 }} />
          {days.map((d) => (
            <div
              key={d}
              style={{
                flex: 1,
                padding: "8px 4px",
                textAlign: "center",
                fontSize: 11,
                fontWeight: 600,
                color: "#888",
                letterSpacing: 1,
              }}
            >
              {d}
            </div>
          ))}
        </div>
        {/* Hour rows */}
        {["12am", "3am", "6am", "9am", "12pm", "3pm", "6pm", "9pm"].map((t, rowIdx) => (
          <div key={t} style={{ display: "flex", borderBottom: "1px solid #f5f5f5", height: 44 }}>
            <div style={{ width: 50, flexShrink: 0, fontSize: 10, color: "#bbb", padding: "4px 8px", textAlign: "right" }}>
              {t}
            </div>
            {days.map((d, di) => (
              <div key={d} style={{ flex: 1, borderLeft: "1px solid #f5f5f5", position: "relative" }}>
                {rowIdx <= 2 &&
                  slots.map((s) =>
                    s.from <= rowIdx && rowIdx < s.to ? (
                      <div
                        key={s.name}
                        style={{
                          position: "absolute",
                          inset: 2,
                          background: s.color,
                          borderRadius: 3,
                          fontSize: 9,
                          fontWeight: 600,
                          color: "#333",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          padding: "0 4px",
                          cursor: "pointer",
                          opacity: di > 4 ? 0.5 : 1,
                        }}
                      >
                        {rowIdx === s.from ? s.name : ""}
                      </div>
                    ) : null
                  )}
              </div>
            ))}
          </div>
        ))}
      </Box>

      {/* Conflict notice */}
      <div
        style={{
          marginTop: 16,
          padding: "10px 14px",
          background: "#fff8e1",
          borderRadius: 6,
          border: "1px solid #ffe082",
          fontSize: 12,
          color: "#8a6000",
        }}
      >
        ⚠ <strong>Conflict rule:</strong> When schedules overlap, the more specific rule wins. Longer duration = lower priority.
      </div>
    </div>
  );
}

function DevicesScreen({ goto }) {
  const devices = [
    { name: "Screen A", place: "Main Lobby", status: "online", content: "Summer Campaign", last: "1m ago" },
    { name: "Screen B", place: "Main Lobby", status: "offline", content: "Summer Campaign", last: "4h ago" },
    { name: "Café Display", place: "Café Area", status: "online", content: "Lunch Specials", last: "2m ago" },
    { name: "Conf Room 1", place: "Conference Rooms", status: "online", content: "—", last: "5m ago" },
    { name: "Conf Room 2", place: "Conference Rooms", status: "online", content: "—", last: "3m ago" },
  ];

  return (
    <div style={{ padding: 28, fontFamily: "'Georgia', serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>Screens & Devices</div>
          <div style={{ fontSize: 12, color: "#888" }}>5 registered · 4 online · 1 offline</div>
        </div>
        <Btn primary small>+ Register device</Btn>
      </div>

      {/* Register wizard teaser */}
      <Box style={{ padding: "14px 18px", marginBottom: 20, background: "#f9f9ff", borderColor: "#d0d0f0" }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Registering a new screen?</div>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 8 }}>
          Open Elucicast on the display device. Enter the code shown, or enter the key below.
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Wireframe label="Device pairing code" w={200} h={30} />
          <Btn small primary>Pair →</Btn>
        </div>
      </Box>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <Wireframe label="Search devices..." w="50%" h={30} />
        <Wireframe label="Status ▾" w={100} h={30} />
        <Wireframe label="Place ▾" w={100} h={30} />
      </div>

      <Box>
        {/* Header */}
        <div
          style={{
            display: "flex",
            padding: "8px 18px",
            fontSize: 10,
            color: "#aaa",
            letterSpacing: 1,
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <div style={{ flex: 2 }}>DEVICE</div>
          <div style={{ flex: 2 }}>PLACE</div>
          <div style={{ flex: 2 }}>PLAYING</div>
          <div style={{ flex: 1 }}>LAST SEEN</div>
          <div style={{ flex: 1 }}>STATUS</div>
          <div style={{ width: 60 }}></div>
        </div>
        {devices.map((d) => (
          <div
            key={d.name}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 18px",
              borderBottom: "1px solid #f5f5f5",
              fontSize: 12,
            }}
          >
            <div style={{ flex: 2, fontWeight: 600 }}>{d.name}</div>
            <div style={{ flex: 2, color: "#666" }}>{d.place}</div>
            <div style={{ flex: 2, color: "#555" }}>{d.content}</div>
            <div style={{ flex: 1, color: "#aaa", fontSize: 11 }}>{d.last}</div>
            <div style={{ flex: 1 }}>
              <Tag
                color={d.status === "online" ? "#d4f0d4" : "#f0d4d4"}
                textColor={d.status === "online" ? "#2a6e2a" : "#8a2a2a"}
              >
                {d.status === "online" ? "● online" : "○ offline"}
              </Tag>
            </div>
            <div style={{ width: 60, display: "flex", gap: 4 }}>
              <span style={{ color: "#aaa", cursor: "pointer", fontSize: 11 }}>Revoke</span>
            </div>
          </div>
        ))}
      </Box>
    </div>
  );
}

function TeamScreen({ goto }) {
  const members = [
    { name: "Alice M.", email: "alice@acme.com", role: "Owner", joined: "Jan 2025" },
    { name: "Bob K.", email: "bob@acme.com", role: "Admin", joined: "Feb 2025" },
    { name: "Carol S.", email: "carol@acme.com", role: "Editor", joined: "Mar 2025" },
    { name: "Dan T.", email: "dan@acme.com", role: "Viewer", joined: "Apr 2025" },
  ];

  const roles = [
    { name: "Owner", desc: "Full access including billing & members" },
    { name: "Admin", desc: "Devices, screens, content, team (no billing)" },
    { name: "Editor", desc: "Create & publish playlists, assign to locations" },
    { name: "Viewer", desc: "View only — locations, status, devices" },
  ];

  return (
    <div style={{ padding: 28, fontFamily: "'Georgia', serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Team</div>
        <Btn primary small>+ Invite member</Btn>
      </div>

      {/* Members */}
      <Box style={{ marginBottom: 20 }}>
        <div style={{ padding: "8px 18px", fontSize: 10, color: "#aaa", letterSpacing: 1, borderBottom: "1px solid #f0f0f0", display: "flex" }}>
          <div style={{ flex: 3 }}>MEMBER</div>
          <div style={{ flex: 1 }}>ROLE</div>
          <div style={{ flex: 1 }}>JOINED</div>
          <div style={{ width: 80 }}></div>
        </div>
        {members.map((m) => (
          <div key={m.name} style={{ display: "flex", alignItems: "center", padding: "12px 18px", borderBottom: "1px solid #f8f8f8", fontSize: 12 }}>
            <div style={{ flex: 3 }}>
              <div style={{ fontWeight: 600 }}>{m.name}</div>
              <div style={{ color: "#aaa", fontSize: 11 }}>{m.email}</div>
            </div>
            <div style={{ flex: 1 }}>
              <Wireframe label={m.role + " ▾"} w={90} h={26} />
            </div>
            <div style={{ flex: 1, color: "#aaa", fontSize: 11 }}>{m.joined}</div>
            <div style={{ width: 80, fontSize: 11, color: "#e06060", cursor: "pointer" }}>Remove</div>
          </div>
        ))}
      </Box>

      {/* Role definitions */}
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Role permissions</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {roles.map((r) => (
          <Box key={r.name} style={{ padding: "12px 16px" }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{r.name}</div>
            <div style={{ fontSize: 11, color: "#888" }}>{r.desc}</div>
          </Box>
        ))}
      </div>

      {/* Audit log teaser */}
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 20, marginBottom: 10 }}>Recent activity</div>
      <Box>
        {[
          { who: "Alice M.", action: "Published 'Summer Campaign' to Main Lobby", when: "2h ago" },
          { who: "Bob K.", action: "Registered Screen B", when: "1d ago" },
          { who: "Carol S.", action: "Edited playlist 'Lunch Specials'", when: "2d ago" },
        ].map((l, i) => (
          <div key={i} style={{ padding: "10px 16px", borderBottom: "1px solid #f8f8f8", display: "flex", justifyContent: "space-between", fontSize: 11 }}>
            <div>
              <strong>{l.who}</strong> — {l.action}
            </div>
            <div style={{ color: "#bbb", whiteSpace: "nowrap", marginLeft: 16 }}>{l.when}</div>
          </div>
        ))}
      </Box>
    </div>
  );
}

function LimitsScreen({ goto }) {
  const limits = [
    { label: "Screens", used: 5, max: 10, warn: false },
    { label: "Locations / Places", used: 4, max: 5, warn: true },
    { label: "Playlists", used: 12, max: 25, warn: false },
    { label: "Storage", used: 1.2, max: 5, unit: "GB", warn: false },
  ];

  return (
    <div style={{ padding: 28, fontFamily: "'Georgia', serif" }}>
      <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Plan & Limits</div>
      <div style={{ fontSize: 12, color: "#888", marginBottom: 20 }}>You're on the <strong>Starter</strong> plan.</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
        {limits.map((l) => {
          const pct = (l.used / l.max) * 100;
          return (
            <Box key={l.label} style={{ padding: "16px 18px", borderColor: l.warn ? "#f5c518" : "#e0e0e0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{l.label}</div>
                <div style={{ fontSize: 12, color: l.warn ? "#b26a00" : "#888" }}>
                  {l.used}{l.unit ? l.unit : ""} / {l.max}{l.unit ? l.unit : ""}
                  {l.warn && " ⚠"}
                </div>
              </div>
              <div style={{ height: 8, background: "#f0f0f0", borderRadius: 4, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: pct + "%",
                    background: l.warn ? "#f5c518" : pct > 70 ? "#f97316" : "#22c55e",
                    borderRadius: 4,
                  }}
                />
              </div>
              {l.warn && (
                <div style={{ fontSize: 11, color: "#b26a00", marginTop: 6 }}>
                  Almost at limit — add a location or upgrade.
                </div>
              )}
            </Box>
          );
        })}
      </div>

      {/* Upgrade CTA */}
      <Box style={{ padding: "20px 24px", background: "#111", borderColor: "#111", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Upgrade to Pro</div>
            <div style={{ fontSize: 12, color: "#aaa" }}>
              Unlimited locations · 25 screens · 50 GB storage · Priority support
            </div>
          </div>
          <Btn style={{ background: "#fff", color: "#111", fontWeight: 700 }}>See pricing →</Btn>
        </div>
      </Box>
    </div>
  );
}

// ─── SCREEN ROUTER ─────────────────────────────────────────────────────────

const NAV_MAP = {
  Places: "Dashboard",
  Playlists: "Playlist Builder",
  Devices: "Devices",
  Schedule: "Schedule",
  Team: "Team",
  Plan: "Limits & Plan",
};

export default function App() {
  const [active, setActive] = useState("Landing");

  const goto = (screen) => setActive(screen);

  const handleNav = (navItem) => {
    goto(NAV_MAP[navItem]);
  };

  const noShell = active === "Landing" || active === "Onboarding";
  const activeNav = Object.entries(NAV_MAP).find(([, v]) => v === active)?.[0] || "";

  const renderScreen = () => {
    switch (active) {
      case "Landing": return <LandingScreen goto={goto} />;
      case "Onboarding": return <OnboardingScreen goto={goto} />;
      case "Dashboard": return <DashboardScreen goto={goto} />;
      case "Place Detail": return <PlaceDetailScreen goto={goto} />;
      case "Playlist Builder": return <PlaylistBuilderScreen goto={goto} />;
      case "Schedule": return <ScheduleScreen goto={goto} />;
      case "Devices": return <DevicesScreen goto={goto} />;
      case "Team": return <TeamScreen goto={goto} />;
      case "Limits & Plan": return <LimitsScreen goto={goto} />;
      default: return <DashboardScreen goto={goto} />;
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Georgia', serif" }}>
      {/* Top nav — screen picker */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1.5px solid #e0e0e0",
          padding: "6px 16px",
          display: "flex",
          alignItems: "center",
          gap: 6,
          overflowX: "auto",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 10, color: "#bbb", letterSpacing: 1, marginRight: 8, whiteSpace: "nowrap" }}>
          SCREENS:
        </span>
        {SCREENS.map((s) => (
          <button
            key={s}
            onClick={() => goto(s)}
            style={{
              padding: "4px 12px",
              fontSize: 11,
              fontWeight: active === s ? 700 : 400,
              background: active === s ? "#111" : "#f0f0f0",
              color: active === s ? "#fff" : "#555",
              border: "none",
              borderRadius: 20,
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: "'Georgia', serif",
            }}
          >
            {s}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 10, color: "#ddd", whiteSpace: "nowrap" }}>
          Click highlighted elements to navigate
        </span>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        <AppShell active={activeNav} onNav={handleNav} noShell={noShell}>
          {renderScreen()}
        </AppShell>
      </div>
    </div>
  );
}
