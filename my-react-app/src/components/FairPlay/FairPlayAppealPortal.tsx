import React, { useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppealSlaTimer } from "../../hooks/useAppealSlaTimer";

interface PlayerDossier {
  id: string;
  name: string;
  team: string;
  penaltyDays: number;
  precedentAvgDays: number;
  incident: string;
}

const DOSSIERS: Record<string, PlayerDossier> = {
  himass: {
    id: "himass",
    name: "Himass",
    team: "Cerberus Esports",
    penaltyDays: 90,
    precedentAvgDays: 14,
    incident: "Tranh cãi về hành vi giao tiếp trong phòng chờ giải đấu PVS.",
  },
  tanvuu: {
    id: "tanvuu",
    name: "TanVuu",
    team: "The Expendables",
    penaltyDays: 60,
    precedentAvgDays: 14,
    incident: "Vi phạm quy tắc kỹ thuật khu vực thi đấu LAN.",
  },
};

export function FairPlayAppealPortal() {
  const { playerID } = useParams<{ playerID: string }>();
  const activeKey = playerID?.toLowerCase() || "himass";
  const dossier = DOSSIERS[activeKey] || DOSSIERS.himass;

  // SLA Countdown 5 phút kể từ khi mở hồ sơ
  const [deadline] = useState(() => Date.now() + 5 * 60 * 1000);
  const { remainingMs, isExpired } = useAppealSlaTimer(deadline);

  // Appeal Form State & Real-time Validation
  const [reason, setReason] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const reasonError =
    reason.length > 0 && reason.trim().length < 20
      ? "Lý do kháng cáo phải dài tối thiểu 20 ký tự."
      : "";
  const urlError =
    evidenceUrl.length > 0 && !evidenceUrl.startsWith("https://")
      ? "Link bằng chứng phải bắt đầu bằng https://"
      : "";
  const isFormValid =
    reason.trim().length >= 20 &&
    evidenceUrl.startsWith("https://") &&
    !isExpired;

  // Disproportionality Derived Matrix (useMemo)
  const matrix = useMemo(() => {
    const ratio = dossier.penaltyDays / dossier.precedentAvgDays;
    return {
      ratio: ratio.toFixed(2),
      severity:
        ratio >= 4 ? "CRITICAL (Bất cân xứng nghiêm trọng)" : "MODERATE",
    };
  }, [dossier]);

  const formatTimer = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60)
      .toString()
      .padStart(2, "0");
    const s = (totalSec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setSubmitted(true);
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "24px",
        background: "#0f172a",
        color: "#f8fafc",
        borderRadius: "12px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <h2 style={{ margin: 0, color: "#38bdf8" }}>
          ⚖️ Esports Fair-Play Appeal Tribunal
        </h2>
        <div
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            background: isExpired ? "#7f1d1d" : "#1e293b",
            fontFamily: "monospace",
            fontSize: "16px",
            color: "#fbbf24",
          }}
        >
          SLA Deadline: {formatTimer(remainingMs)}
        </div>
      </div>

      {/* Multi-Route Navigation */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <Link
          to="/dossier/himass"
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            background: activeKey === "himass" ? "#2563eb" : "#1e293b",
            color: "#fff",
          }}
        >
          Hồ sơ: Himass
        </Link>
        <Link
          to="/dossier/tanvuu"
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            background: activeKey === "tanvuu" ? "#2563eb" : "#1e293b",
            color: "#fff",
          }}
        >
          Hồ sơ: TanVuu
        </Link>
      </div>

      {/* Dossier Details & Derived Matrix */}
      <div
        style={{
          padding: "16px",
          background: "#1e293b",
          borderRadius: "8px",
          marginBottom: "20px",
          border: "1px solid #334155",
        }}
      >
        <h3 style={{ margin: "0 0 8px 0", color: "#fbbf24" }}>
          {dossier.name} — {dossier.team}
        </h3>
        <p style={{ margin: "0 0 12px 0", color: "#cbd5e1", fontSize: "14px" }}>
          {dossier.incident}
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            fontSize: "14px",
          }}
        >
          <span>
            Án phạt: <strong>{dossier.penaltyDays} ngày</strong>
          </span>
          <span>
            Tiền lệ TB: <strong>{dossier.precedentAvgDays} ngày</strong>
          </span>
          <span style={{ color: "#f87171" }}>
            Hệ số chênh lệch:{" "}
            <strong>
              {matrix.ratio}x ({matrix.severity})
            </strong>
          </span>
        </div>
      </div>

      {/* Appeal Form Engine */}
      {submitted ? (
        <div
          style={{
            padding: "16px",
            background: "#064e3b",
            borderRadius: "8px",
            color: "#a7f3d0",
          }}
        >
          ✅ Đã gửi đơn kháng cáo cho tuyển thủ <strong>{dossier.name}</strong>{" "}
          thành công!
          <button
            onClick={() => {
              setSubmitted(false);
              setReason("");
              setEvidenceUrl("");
            }}
            style={{
              marginLeft: "12px",
              padding: "6px 12px",
              borderRadius: "4px",
              border: "none",
              background: "#10b981",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Gửi đơn khác
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "14px" }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "6px",
                fontSize: "14px",
              }}
            >
              Lý do kháng cáo (tối thiểu 20 ký tự):
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder="Trình bày căn cứ giảm án..."
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #475569",
                background: "#0f172a",
                color: "#fff",
                boxSizing: "border-box",
              }}
            />
            {reasonError && (
              <p
                style={{
                  color: "#f87171",
                  fontSize: "12px",
                  margin: "4px 0 0 0",
                }}
              >
                {reasonError}
              </p>
            )}
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "6px",
                fontSize: "14px",
              }}
            >
              Link bằng chứng (https://...):
            </label>
            <input
              type="text"
              value={evidenceUrl}
              onChange={(e) => setEvidenceUrl(e.target.value)}
              placeholder="https://drive.google.com/..."
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #475569",
                background: "#0f172a",
                color: "#fff",
                boxSizing: "border-box",
              }}
            />
            {urlError && (
              <p
                style={{
                  color: "#f87171",
                  fontSize: "12px",
                  margin: "4px 0 0 0",
                }}
              >
                {urlError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            style={{
              padding: "12px",
              borderRadius: "6px",
              border: "none",
              fontWeight: "bold",
              background: isFormValid ? "#22c55e" : "#475569",
              color: "#fff",
              cursor: isFormValid ? "pointer" : "not-allowed",
            }}
          >
            Nộp Đơn Kháng Cáo
          </button>
        </form>
      )}
    </div>
  );
}
