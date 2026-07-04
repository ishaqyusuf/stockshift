import { ImageResponse } from "next/og";

export const alt =
  "StockShift - mobile sales and inventory for unit-based teams";
export const contentType = "image/png";
export const runtime = "edge";
export const size = {
  height: 630,
  width: 1200,
};

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#f7fbf7",
        color: "#17232b",
        display: "flex",
        fontFamily: "Arial, Helvetica, sans-serif",
        height: "100%",
        justifyContent: "center",
        padding: 64,
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(23, 35, 43, 0.1) 1px, transparent 0)",
          backgroundSize: "34px 34px",
          display: "flex",
          inset: 0,
          opacity: 0.42,
          position: "absolute",
        }}
      />
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(0, 155, 152, 0.18), rgba(169, 211, 183, 0.08))",
          borderRadius: 999,
          display: "flex",
          filter: "blur(12px)",
          height: 360,
          position: "absolute",
          right: -92,
          top: -84,
          width: 360,
        }}
      />
      <div
        style={{
          alignItems: "stretch",
          display: "flex",
          gap: 48,
          height: "100%",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: "1 1 0",
            flexDirection: "column",
            justifyContent: "space-between",
            minWidth: 0,
          }}
        >
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: 16,
            }}
          >
            <div
              style={{
                alignItems: "center",
                background: "#17232b",
                borderRadius: 18,
                color: "#f7fbf7",
                display: "flex",
                fontSize: 36,
                fontWeight: 900,
                height: 64,
                justifyContent: "center",
                width: 64,
              }}
            >
              S
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  letterSpacing: 0,
                  lineHeight: 1,
                }}
              >
                StockShift
              </div>
              <div
                style={{
                  color: "#52615a",
                  fontSize: 20,
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                Mobile sales and inventory SaaS
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              maxWidth: 680,
            }}
          >
            <div
              style={{
                color: "#009b98",
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: 0,
                lineHeight: 1.1,
              }}
            >
              Offline-ready for reps selling by unit
            </div>
            <div
              style={{
                fontSize: 68,
                fontWeight: 900,
                letterSpacing: 0,
                lineHeight: 0.98,
              }}
            >
              Sell bags, halves, quarters, packs, and cases.
            </div>
            <div
              style={{
                color: "#52615a",
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1.24,
              }}
            >
              Products, units, reps, inventory, price history, closeouts, and
              sync.
            </div>
          </div>

          <div
            style={{
              alignItems: "center",
              color: "#17232b",
              display: "flex",
              fontSize: 24,
              fontWeight: 800,
              gap: 12,
            }}
          >
            <div
              style={{
                background: "#009b98",
                borderRadius: 999,
                display: "flex",
                height: 12,
                width: 12,
              }}
            />
            stockshift.co
          </div>
        </div>

        <div
          style={{
            alignItems: "stretch",
            background: "#ffffff",
            border: "2px solid rgba(23, 35, 43, 0.1)",
            borderRadius: 28,
            boxShadow: "0 28px 80px rgba(23, 35, 43, 0.16)",
            display: "flex",
            flex: "0 0 388px",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              alignItems: "center",
              borderBottom: "2px solid rgba(23, 35, 43, 0.08)",
              display: "flex",
              gap: 10,
              height: 64,
              padding: "0 24px",
            }}
          >
            {["#ef4444", "#f59e0b", "#22c55e"].map((color) => (
              <div
                key={color}
                style={{
                  background: color,
                  borderRadius: 999,
                  display: "flex",
                  height: 13,
                  width: 13,
                }}
              />
            ))}
            <div
              style={{
                color: "#52615a",
                fontSize: 16,
                fontWeight: 700,
                marginLeft: 12,
              }}
            >
              app.stockshift.co
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              padding: 24,
            }}
          >
            {[
              ["Sales today", "64"],
              ["Stock on hand", "312 bags"],
              ["Queued sync", "14"],
              ["Closeouts", "4 ready"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  background: "#f4f8f4",
                  border: "1px solid rgba(23, 35, 43, 0.08)",
                  borderRadius: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  padding: 18,
                }}
              >
                <div
                  style={{
                    color: "#52615a",
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    color: "#17232b",
                    fontSize: 32,
                    fontWeight: 900,
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
