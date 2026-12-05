import React, { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";

interface Photo {
  id: string;
  title: string;
  desc: string;
  color: string;
}

const PHOTOS: Photo[] = [
  {
    id: "pvs-01",
    title: "PVS Grand Finals Stage",
    desc: "Sân khấu chung kết PUBG Vietnam Series.",
    color: "#1d4ed8",
  },
  {
    id: "pvs-02",
    title: "Cerberus Lift Trophy",
    desc: "Khoảnh khắc nâng cúp vô địch.",
    color: "#b45309",
  },
  {
    id: "pvs-03",
    title: "The Expendables Squad",
    desc: "Đội hình thi đấu chính thức tại LAN.",
    color: "#047857",
  },
  {
    id: "pvs-04",
    title: "Airdrop Crate Live",
    desc: "Sự kiện mở hòm tiếp tế trực tiếp.",
    color: "#7e22ce",
  },
];

export function PhotoGalleryLayout() {
  // 1. URL query string synchronization
  const [searchParams, setSearchParams] = useSearchParams();

  // 2. Modal state derived directly from URL
  const selectedPhotoId = searchParams.get("photoId");
  const selectedPhoto = PHOTOS.find((p) => p.id === selectedPhotoId);

  // 3. HTML5 <dialog> ref binding
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  // 4. Focus trap & open trigger (WCAG 2.2 AA Focus Management)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPhotoId && !dialog.open) {
      dialog.showModal();
    } else if (!selectedPhotoId && dialog.open) {
      dialog.close();
    }
  }, [selectedPhotoId]);

  return (
    <div
      style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h2 style={{ marginBottom: "16px" }}>
        🖼️ Photo Gallery (URL Sync + Native &lt;dialog&gt;)
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "16px",
        }}
      >
        {PHOTOS.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSearchParams({ photoId: photo.id })}
            style={{
              height: "140px",
              borderRadius: "10px",
              border: "none",
              background: photo.color,
              color: "#fff",
              padding: "16px",
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
            <strong style={{ fontSize: "15px" }}>{photo.title}</strong>
            <span style={{ fontSize: "12px", opacity: 0.85 }}>
              ID: {photo.id}
            </span>
          </button>
        ))}
      </div>

      {/* 5. Close handler syncing back to URL */}
      <dialog
        ref={dialogRef}
        onClose={() => setSearchParams({})}
        style={{
          borderRadius: "12px",
          border: "none",
          padding: "24px",
          maxWidth: "420px",
          width: "90%",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)",
        }}
      >
        {selectedPhoto && (
          <div>
            <div
              style={{
                height: "160px",
                borderRadius: "8px",
                background: selectedPhoto.color,
                marginBottom: "16px",
              }}
            />
            <h3 style={{ margin: "0 0 8px 0" }}>{selectedPhoto.title}</h3>
            <p style={{ margin: "0 0 20px 0", color: "#475569" }}>
              {selectedPhoto.desc}
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              style={{
                padding: "8px 16px",
                borderRadius: "6px",
                border: "none",
                background: "#0f172a",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Đóng (ESC)
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
