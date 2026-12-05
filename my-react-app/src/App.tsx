import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";
import { DataGrid } from "./components/DataGrid";
import type { ColumnDef } from "./components/data-grid-contract";
import { AudioVisualizer } from "./components/AudioVisualizer";
import { FlashSaleEngine } from "./components/FlashSaleEngine";
import { DrumKit } from "./components/DrumKit/DrumKit";
import { PolyphonicPiano } from "./components/Piano/PolyphonicPiano";
import { PubgArena } from "./components/PubgArena/PubgArena";
import { SituationshipAnalyzer } from "./components/SituationshipAnalyzer/SituationshipAnalyzer";
import { SwipeDeck } from "./components/SwipeDeck/SwipeDeck";
import { FairPlayAppealPortal } from "./components/FairPlay/FairPlayAppealPortal";
import { PhotoGalleryLayout } from "./components/PhotoGallery/PhotoGalleryLayout";

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
}

const columns: ColumnDef<Employee>[] = [
  { header: "ID", accessorKey: "id", sortable: true },
  { header: "Họ và Tên", accessorKey: "name", sortable: true },
  { header: "Vị trí", accessorKey: "role", sortable: true },
  { header: "Phòng ban", accessorKey: "department", sortable: false },
];

const mockData: Employee[] = [
  {
    id: 101,
    name: "Nguyễn Văn A",
    role: "Frontend Engineer",
    department: "Kỹ thuật",
  },
  {
    id: 102,
    name: "Trần Thị B",
    role: "UI/UX Designer",
    department: "Thiết kế",
  },
  {
    id: 103,
    name: "Lê Hoàng C",
    role: "Fullstack Developer",
    department: "Kỹ thuật",
  },
  {
    id: 104,
    name: "Phạm Minh D",
    role: "Product Manager",
    department: "Sản phẩm",
  },
  {
    id: 105,
    name: "Hoàng Anh E",
    role: "QA Automation",
    department: "Kiểm thử",
  },
  { id: 106, name: "Đỗ Hải F", role: "DevOps Engineer", department: "Hạ tầng" },
];

const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
  padding: "8px 14px",
  textDecoration: "none",
  color: "#0f172a",
  fontWeight: isActive ? "bold" : "normal",
  backgroundColor: isActive ? "#eff6ff" : "#fff",
  border: "1px solid #cbd5e1",
  borderRadius: "4px",
  fontSize: "14px",
});

export default function App() {
  return (
    <BrowserRouter>
      <main style={{ padding: "32px", maxWidth: "1000px", margin: "0 auto" }}>
        <nav
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "32px",
            borderBottom: "2px solid #e2e8f0",
            paddingBottom: "16px",
            flexWrap: "wrap",
          }}
        >
          <NavLink to="/lab2-hw1" style={navLinkStyle}>
            Lab 2 - HW 1
          </NavLink>
          <NavLink to="/lab2-hw2" style={navLinkStyle}>
            Lab 2 - HW 2
          </NavLink>
          <NavLink to="/lab2-hw3" style={navLinkStyle}>
            Lab 2 - HW 3
          </NavLink>
          <NavLink to="/lab3-hw1" style={navLinkStyle}>
            Lab 3 - Drum
          </NavLink>
          <NavLink to="/lab3-hw2" style={navLinkStyle}>
            Lab 3 - Piano
          </NavLink>
          <NavLink to="/lab3-hw3" style={navLinkStyle}>
            Lab 3 - PUBG
          </NavLink>
          <NavLink to="/lab3-bonus" style={navLinkStyle}>
            Lab 3 - Bonus
          </NavLink>
          <NavLink to="/lab4-swipe" style={navLinkStyle}>
            Lab 4 - SwipeDeck
          </NavLink>
          <NavLink to="/dossier/himass" style={navLinkStyle}>
            Lab 4 - FairPlay
          </NavLink>
          <NavLink to="/lab4-gallery" style={navLinkStyle}>
            Lab 4 - Gallery
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/lab4-swipe" replace />} />
          <Route
            path="/lab2-hw1"
            element={
              <section>
                <h1 style={{ fontSize: "24px", marginBottom: "16px" }}>
                  Enterprise Data-Grid Demo (WCAG 2.2 AA)
                </h1>
                <DataGrid<Employee>
                  data={mockData}
                  columns={columns}
                  ariaLabel="Bảng danh sách nhân viên công ty"
                  pageSize={4}
                  onRowSelect={(item) =>
                    console.log("Đã chọn nhân viên:", item)
                  }
                />
              </section>
            }
          />
          <Route path="/lab2-hw2" element={<AudioVisualizer />} />
          <Route path="/lab2-hw3" element={<FlashSaleEngine />} />
          <Route path="/lab3-hw1" element={<DrumKit />} />
          <Route path="/lab3-hw2" element={<PolyphonicPiano />} />
          <Route path="/lab3-hw3" element={<PubgArena />} />
          <Route path="/lab3-bonus" element={<SituationshipAnalyzer />} />
          <Route path="/lab4-swipe" element={<SwipeDeck />} />
          <Route path="/dossier/:playerID" element={<FairPlayAppealPortal />} />
          <Route path="/lab4-gallery" element={<PhotoGalleryLayout />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
