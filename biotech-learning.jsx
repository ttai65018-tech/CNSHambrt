import { useState } from "react";

// ─── Icons (inline SVG components) ───────────────────────────────────────────
const Icon = ({ d, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const icons = {
  dna: "M12 2C12 2 8 6 8 12s4 10 4 10M12 2c0 0 4 4 4 10s-4 10-4 10M8 7h8M8 17h8M8 12h8",
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  book: "M4 19.5A2.5 2.5 0 016.5 17H20",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  link: "M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  moon: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  sun: "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 5a7 7 0 100 14A7 7 0 0012 5z",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  download: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  chart: "M18 20V10M12 20V4M6 20v-6",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  folder: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z",
  trophy: "M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 006 6 6 6 0 006-6V2z",
  flame: "M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z",
  xp: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  clock: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 6v6l4 2",
  check: "M20 6L9 17l-5-5",
  plus: "M12 5v14M5 12h14",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
  heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
};

// ─── Sample Data ──────────────────────────────────────────────────────────────
const subjects = {
  "Năm 1": ["Toán cao cấp","Vật lý đại cương","Hóa đại cương","Sinh học đại cương","Tin học cơ sở","Tiếng Anh"],
  "Năm 2": ["Hóa sinh","Vi sinh vật học","Di truyền học","Sinh học tế bào","Sinh lý thực vật","Sinh lý động vật"],
  "Năm 3": ["Công nghệ gen","Công nghệ vi sinh","Công nghệ enzyme","Kỹ thuật sinh học","Sinh học phân tử","Công nghệ thực phẩm"],
  "Năm 4": ["Đồ án tốt nghiệp","Thực tập doanh nghiệp","Chuyên đề CNSH","Nghiên cứu khoa học","Luận văn mẫu"],
};

const recentDocs = [
  { id:1, title:"Giáo trình Sinh học Phân tử", subject:"Sinh học phân tử", year:"Năm 3", type:"PDF", size:"8.2 MB", date:"2 giờ trước", downloads:142, icon:"📄" },
  { id:2, title:"Slide Công nghệ Gen - Chương 5", subject:"Công nghệ gen", year:"Năm 3", type:"Slide", size:"4.1 MB", date:"5 giờ trước", downloads:89, icon:"📊" },
  { id:3, title:"Đề thi Vi sinh vật học 2023", subject:"Vi sinh vật học", year:"Năm 2", type:"Đề thi", size:"1.3 MB", date:"1 ngày trước", downloads:231, icon:"📝" },
  { id:4, title:"Video Hóa sinh - Chu trình Krebs", subject:"Hóa sinh", year:"Năm 2", type:"Video", size:"245 MB", date:"2 ngày trước", downloads:178, icon:"🎬" },
  { id:5, title:"Đáp án tham khảo Di truyền học", subject:"Di truyền học", year:"Năm 2", type:"PDF", size:"2.7 MB", date:"3 ngày trước", downloads:305, icon:"📄" },
];

const leaderboard = [
  { rank:1, name:"Nguyễn Thị Lan", streak:28, acc:96, xp:12300, medal:"🥇" },
  { rank:2, name:"Trần Minh Khoa", streak:18, acc:91, xp:9800, medal:"🥈" },
  { rank:3, name:"Lê Thu Hương", streak:15, acc:88, xp:8100, medal:"🥉" },
  { rank:4, name:"Phạm Quốc Huy", streak:12, acc:85, xp:7000, medal:"" },
  { rank:5, name:"Võ Thị Mai", streak:10, acc:92, xp:6300, medal:"" },
];

const externalLinks = [
  { label:"Đăng ký học phần", url:"#", color:"bg-blue-500", emoji:"📚" },
  { label:"Cổng thông tin SV", url:"#", color:"bg-indigo-500", emoji:"🎓" },
  { label:"LMS học tập", url:"#", color:"bg-purple-500", emoji:"💻" },
  { label:"Email sinh viên", url:"#", color:"bg-red-500", emoji:"📧" },
  { label:"Thư viện điện tử", url:"#", color:"bg-amber-500", emoji:"🏛️" },
  { label:"Google Scholar", url:"#", color:"bg-teal-500", emoji:"🔬" },
  { label:"PubMed", url:"#", color:"bg-green-600", emoji:"🧬" },
  { label:"ResearchGate", url:"#", color:"bg-sky-600", emoji:"🌐" },
];

const notifications = [
  { id:1, text:"Tài liệu mới: Công nghệ CRISPR-Cas9 vừa được tải lên", time:"10 phút trước", unread:true },
  { id:2, text:"Lịch thi học kỳ I năm 2025-2026 đã được cập nhật", time:"2 giờ trước", unread:true },
  { id:3, text:"Kết quả học tập học kỳ II đã có trên cổng thông tin", time:"1 ngày trước", unread:false },
];

const stats = [
  { label:"Tài liệu", value:"1,247", icon:"📁", color:"text-emerald-600", bg:"bg-emerald-50 dark:bg-emerald-900/20" },
  { label:"Môn học", value:"27", icon:"📖", color:"text-blue-600", bg:"bg-blue-50 dark:bg-blue-900/20" },
  { label:"Sinh viên", value:"3,891", icon:"👨‍🎓", color:"text-violet-600", bg:"bg-violet-50 dark:bg-violet-900/20" },
  { label:"Lượt tải", value:"48.5K", icon:"⬇️", color:"text-amber-600", bg:"bg-amber-50 dark:bg-amber-900/20" },
];

const typeColors = {
  PDF: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Slide: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "Đề thi": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Video: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [activeYear, setActiveYear] = useState("Năm 1");
  const [search, setSearch] = useState("");
  const [showNotif, setShowNotif] = useState(false);
  const [favorited, setFavorited] = useState(new Set());
  const [lbTab, setLbTab] = useState("Tuần");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const user = { name:"Nguyễn Văn An", mssv:"2151012345", xp:4280, streak:7, role:"Sinh viên" };

  const filteredDocs = recentDocs.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    d.subject.toLowerCase().includes(search.toLowerCase()) ||
    d.year.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFav = (id) => {
    setFavorited(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const navItems = [
    { id:"home", label:"Trang chủ", icon:icons.home },
    { id:"documents", label:"Kho tài liệu", icon:icons.book },
    { id:"search", label:"Tìm kiếm", icon:icons.search },
    { id:"favorites", label:"Yêu thích", icon:icons.heart },
    { id:"links", label:"Liên kết hữu ích", icon:icons.link },
    { id:"history", label:"Lịch sử tải", icon:icons.clock },
  ];

  const d = dark;

  return (
    <div className={d ? "dark" : ""}>
      <div className={`min-h-screen font-sans ${d ? "bg-gray-950 text-gray-100" : "bg-gray-50 text-gray-900"} transition-colors duration-300`}
        style={{fontFamily:"'Inter','Segoe UI',sans-serif"}}>

        {/* ── Topbar ── */}
        <header className={`fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-4 gap-3 border-b ${d ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} shadow-sm`}>
          {/* Logo */}
          <button onClick={() => setSidebarOpen(v=>!v)} className={`p-1.5 rounded-lg ${d ? "hover:bg-gray-800" : "hover:bg-gray-100"} mr-1`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>
          <div className="flex items-center gap-2 select-none">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-sm font-bold shadow">🧬</div>
            <div>
              <p className="text-sm font-bold leading-none text-emerald-600">BioLearn</p>
              <p className={`text-[10px] leading-none ${d?"text-gray-400":"text-gray-500"}`}>CNSH Portal</p>
            </div>
          </div>

          {/* Search bar */}
          <div className={`hidden md:flex flex-1 max-w-md mx-auto items-center gap-2 px-3 py-1.5 rounded-xl border text-sm ${d ? "bg-gray-800 border-gray-700" : "bg-gray-100 border-gray-200"}`}>
            <Icon d={icons.search} size={15} className="text-gray-400 shrink-0" />
            <input value={search} onChange={e => { setSearch(e.target.value); setActivePage("search"); }}
              placeholder="Tìm tài liệu, môn học..."
              className="bg-transparent outline-none flex-1 text-sm placeholder:text-gray-400" />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Notif */}
            <div className="relative">
              <button onClick={()=>setShowNotif(v=>!v)} className={`p-2 rounded-lg relative ${d?"hover:bg-gray-800":"hover:bg-gray-100"}`}>
                <Icon d={icons.bell} size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {showNotif && (
                <div className={`absolute right-0 top-10 w-80 rounded-xl shadow-xl border z-50 ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                  <p className="text-xs font-semibold px-4 pt-3 pb-2 text-gray-500 uppercase tracking-wide">Thông báo</p>
                  {notifications.map(n => (
                    <div key={n.id} className={`px-4 py-3 border-b last:border-0 flex gap-3 items-start cursor-pointer ${d?"border-gray-700 hover:bg-gray-700":"border-gray-100 hover:bg-gray-50"} ${n.unread?"":"opacity-60"}`}>
                      {n.unread && <div className="mt-1.5 w-2 h-2 bg-emerald-500 rounded-full shrink-0" />}
                      {!n.unread && <div className="mt-1.5 w-2 h-2 rounded-full shrink-0" />}
                      <div>
                        <p className="text-sm">{n.text}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button onClick={()=>setDark(v=>!v)} className={`p-2 rounded-lg ${d?"hover:bg-gray-800 text-yellow-400":"hover:bg-gray-100 text-gray-600"}`}>
              <Icon d={d ? icons.sun : icons.moon} size={18} />
            </button>

            {/* Avatar */}
            <div className="flex items-center gap-2 cursor-pointer pl-1">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                {user.name.split(" ").pop()[0]}
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-semibold leading-none">{user.name.split(" ").slice(-2).join(" ")}</p>
                <p className="text-[10px] text-gray-400">{user.mssv}</p>
              </div>
            </div>
          </div>
        </header>

        {/* ── Layout ── */}
        <div className="flex pt-14">
          {/* ── Sidebar ── */}
          <aside className={`fixed left-0 top-14 bottom-0 z-40 flex flex-col transition-all duration-300 border-r ${d?"bg-gray-900 border-gray-800":"bg-white border-gray-200"} ${sidebarOpen ? "w-56" : "w-14"} overflow-hidden`}>
            <nav className="flex-1 py-3 flex flex-col gap-0.5 px-2">
              {navItems.map(item => (
                <button key={item.id} onClick={()=>setActivePage(item.id)}
                  className={`flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left
                    ${activePage===item.id
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm"
                      : d ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}>
                  <Icon d={item.icon} size={18} className="shrink-0" />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </button>
              ))}
            </nav>

            {/* User card bottom */}
            {sidebarOpen && (
              <div className={`mx-2 mb-3 p-3 rounded-xl border ${d?"border-gray-800 bg-gray-800/50":"border-gray-100 bg-gray-50"}`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {user.name.split(" ").pop()[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{user.name}</p>
                    <p className="text-[10px] text-emerald-600">⚡ {user.xp.toLocaleString()} XP</p>
                  </div>
                </div>
                <div className="flex gap-2 text-[10px] text-gray-500">
                  <span>🔥 {user.streak} ngày</span>
                  <span className="ml-auto">{user.role}</span>
                </div>
              </div>
            )}
          </aside>

          {/* ── Main ── */}
          <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-56" : "ml-14"} p-5 min-h-screen`}>

            {/* HOME PAGE */}
            {activePage === "home" && (
              <div className="max-w-6xl mx-auto space-y-6">
                {/* Hero banner */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-lg">
                  {/* Decorative blobs */}
                  <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
                    <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="white" /><circle cx="140" cy="60" r="40" fill="white" /><circle cx="60" cy="140" r="50" fill="white" /></svg>
                  </div>
                  <div className="absolute bottom-0 left-32 text-7xl opacity-10 select-none">🧬</div>

                  <div className="relative">
                    <p className="text-xs font-semibold tracking-widest opacity-80 uppercase mb-1">Chào mừng trở lại</p>
                    <h1 className="text-2xl font-bold mb-1">Hôm nay học gì, {user.name.split(" ").pop()}?</h1>
                    <p className="text-sm opacity-75 italic mb-4">"Khoa học không có ranh giới, nhưng các nhà khoa học thì có quê hương."</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <Stat icon="🏆" val={`${user.xp.toLocaleString()} XP`} label="Điểm tích lũy" />
                      <Stat icon="🔥" val={`${user.streak} ngày`} label="Chuỗi học tập" />
                      <Stat icon="📥" val="14" label="Đã tải" />
                      <Stat icon="⭐" val={favorited.size} label="Yêu thích" />
                    </div>
                  </div>

                  {/* Level badge */}
                  <div className="absolute right-6 top-6 bg-white/20 backdrop-blur rounded-xl px-4 py-3 text-center border border-white/30">
                    <p className="text-[10px] opacity-70 uppercase tracking-wide">Cấp độ</p>
                    <p className="text-3xl font-black leading-none">3</p>
                    <p className="text-xs font-semibold">Nghiên cứu sinh</p>
                  </div>
                </div>

                {/* Quick action cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[
                    { icon:"🔁", title:"Ôn tập", sub:"Từ hay quên", color:"from-orange-400 to-amber-400" },
                    { icon:"🧩", title:"Luyện tập", sub:"Câu hỏi ngẫu nhiên", color:"from-violet-500 to-purple-500", badge:"Mới" },
                    { icon:"🔄", title:"Flashcard", sub:"Lặp lại ngắt quãng", color:"from-teal-500 to-emerald-500" },
                    { icon:"📓", title:"Từ điển", sub:"Thuật ngữ sinh học", color:"from-blue-500 to-sky-500" },
                    { icon:"📈", title:"Lịch sử", sub:"Quá trình học", color:"from-pink-500 to-rose-500" },
                  ].map((c,i) => (
                    <button key={i} className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all hover:scale-105 hover:shadow-md active:scale-95 ${d?"bg-gray-800 border-gray-700 hover:border-gray-600":"bg-white border-gray-200 hover:border-gray-300"}`}>
                      {c.badge && <span className="absolute top-2 right-2 text-[9px] font-bold bg-emerald-500 text-white px-1.5 py-0.5 rounded-full">{c.badge}</span>}
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-xl shadow`}>{c.icon}</div>
                      <div>
                        <p className="text-sm font-semibold">{c.title}</p>
                        <p className={`text-xs ${d?"text-gray-400":"text-gray-500"}`}>{c.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {stats.map((s,i) => (
                    <div key={i} className={`rounded-xl p-4 border ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                      <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center text-lg mb-2`}>{s.icon}</div>
                      <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                      <p className={`text-xs ${d?"text-gray-400":"text-gray-500"}`}>{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Two columns */}
                <div className="grid lg:grid-cols-3 gap-5">
                  {/* Leaderboard */}
                  <div className={`rounded-xl border p-4 ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Icon d={icons.trophy} size={16} className="text-amber-500" />
                        <p className="font-semibold text-sm">Bảng xếp hạng</p>
                      </div>
                      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={d?"text-gray-500":"text-gray-400"}><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                    <div className="flex gap-1 mb-3 text-xs">
                      {["Ngày","Tuần","Tháng","Tất cả"].map(t=>(
                        <button key={t} onClick={()=>setLbTab(t)} className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${lbTab===t?"text-emerald-600 border-b-2 border-emerald-500 font-bold":d?"text-gray-400":"text-gray-500"}`}>{t}</button>
                      ))}
                    </div>
                    <div className="space-y-2">
                      {leaderboard.map(u => (
                        <div key={u.rank} className={`flex items-center gap-2.5 p-2 rounded-lg ${u.name===user.name?(d?"bg-emerald-900/30 border border-emerald-700":"bg-emerald-50 border border-emerald-100"):""}`}>
                          <span className="text-base w-5 text-center shrink-0">{u.medal || <span className={`text-xs font-bold ${d?"text-gray-400":"text-gray-500"}`}>{u.rank}</span>}</span>
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-300 to-teal-400 flex items-center justify-center text-white text-xs font-bold shrink-0">{u.name[0]}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold truncate">{u.name}</p>
                            <p className={`text-[10px] ${d?"text-gray-400":"text-gray-500"}`}>🔥{u.streak} ngày · {u.acc}% đúng</p>
                          </div>
                          <p className="text-xs font-bold text-emerald-600 shrink-0">{(u.xp/1000).toFixed(1)}K<br/><span className={`font-normal ${d?"text-gray-500":"text-gray-400"}`} style={{fontSize:9}}>XP</span></p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent docs */}
                  <div className={`lg:col-span-2 rounded-xl border p-4 ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-semibold text-sm">📂 Tài liệu mới cập nhật</p>
                      <button onClick={()=>setActivePage("documents")} className="text-xs text-emerald-600 hover:underline">Xem tất cả →</button>
                    </div>
                    <div className="space-y-2">
                      {recentDocs.slice(0,5).map(doc => (
                        <DocRow key={doc.id} doc={doc} dark={d} fav={favorited.has(doc.id)} onFav={()=>toggleFav(doc.id)} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Notifications */}
                <div className={`rounded-xl border p-4 ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                  <p className="font-semibold text-sm mb-3">🔔 Thông báo học tập</p>
                  <div className="space-y-2">
                    {notifications.map(n => (
                      <div key={n.id} className={`flex items-start gap-3 p-3 rounded-lg ${n.unread?(d?"bg-emerald-900/20 border border-emerald-800":"bg-emerald-50 border border-emerald-100"):(d?"bg-gray-700/50":"bg-gray-50")} `}>
                        {n.unread && <div className="mt-1.5 w-2 h-2 bg-emerald-500 rounded-full shrink-0" />}
                        <div>
                          <p className="text-sm">{n.text}</p>
                          <p className={`text-xs mt-0.5 ${d?"text-gray-400":"text-gray-400"}`}>{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* DOCUMENTS PAGE */}
            {activePage === "documents" && (
              <div className="max-w-5xl mx-auto space-y-5">
                <div>
                  <h2 className="text-xl font-bold">📚 Kho tài liệu học tập</h2>
                  <p className={`text-sm ${d?"text-gray-400":"text-gray-500"}`}>Chọn năm học để xem danh sách môn</p>
                </div>

                {/* Year tabs */}
                <div className="flex gap-2 flex-wrap">
                  {Object.keys(subjects).map(y => (
                    <button key={y} onClick={()=>setActiveYear(y)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeYear===y?"bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow":"border "+( d?"border-gray-700 text-gray-300 hover:border-emerald-500":"border-gray-200 text-gray-600 hover:border-emerald-400")}`}>
                      {y}
                    </button>
                  ))}
                </div>

                {/* Subjects grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subjects[activeYear].map((sub, i) => (
                    <div key={i} className={`group rounded-xl border p-4 cursor-pointer hover:shadow-md transition-all hover:border-emerald-400 ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-lg shadow shrink-0">
                          {["🧪","🔬","🌿","🦠","🧬","📡"][i%6]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm group-hover:text-emerald-600 transition-colors">{sub}</p>
                          <p className={`text-xs mt-0.5 ${d?"text-gray-400":"text-gray-500"}`}>{activeYear}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-1.5 flex-wrap">
                        {["PDF","Slide","Đề thi","Video"].map(t=>(
                          <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${typeColors[t]}`}>{t}</span>
                        ))}
                      </div>
                      <div className={`mt-3 pt-3 border-t flex justify-between text-xs ${d?"border-gray-700 text-gray-400":"border-gray-100 text-gray-400"}`}>
                        <span>📄 {8+i*3} tài liệu</span>
                        <span className="text-emerald-600 group-hover:underline">Xem →</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Doc list */}
                <div className={`rounded-xl border ${d?"bg-gray-800 border-gray-700":"bg-white border-gray-200"}`}>
                  <div className="p-4 border-b flex items-center justify-between flex-wrap gap-2" style={{borderColor: d?"#374151":"#f3f4f6"}}>
                    <p className="font-semibold text-sm">Tài liệu gần đây — {activeYear}</p>
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm ${d?"bg-gray-700 border-gray-600":"bg-gray-50 border-gray-200"}`}>
                      <Icon d={icons.search} size={14} className="text-gray-400" />
                      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Lọc tài liệu..." className="bg-transparent outline-none text-sm w-32 placeholder:text-gray-400" />
                    </div>
                  </div>
                  <div className="divide-y" style={{borderColor: d?"#374151":"#f3f4f6"}}>
                    {filteredDocs.map(doc => (
                      <DocRow key={doc.id} doc={doc} dark={d} fav={favorited.has(doc.id)} onFav={()=>toggleFav(doc.id)} full />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SEARCH PAGE */}
            {activePage === "search" && (
              <div className="max-w-3xl mx-auto space-y-5">
                <h2 className="text-xl font-bold">🔍 Tìm kiếm tài liệu</h2>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm ${d?"bg-gray-800 border-gray-600":"bg-white border-gray-200"} shadow-sm`}>
                  <Icon d={icons.search} size={18} className="text-emerald-500 shrink-0" />
                  <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Nhập tên môn học, tài liệu, từ khóa..." className="bg-transparent outline-none flex-1 text-base placeholder:text-gray-400" autoFocus />
                  {search && <button onClick={()=>setSearch("")} className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>}
                </div>
                {search ? (
                  <>
                    <p className={`text-sm ${d?"text-gray-400":"text-gray-500"}`}>Tìm thấy <strong>{filteredDocs.length}</strong> kết quả cho "<strong>{search}</strong>"</p>
                    <div className={`rounded-xl border divide-y ${d?"bg-gray-800 border-gray-700 divide-gray-700":"bg-white border-gray-200 divide-gray-100"}`}>
                      {filteredDocs.length ? filteredDocs.map(doc=>(
                        <DocRow key={doc.id} doc={doc} dark={d} fav={favorited.has(doc.id)} onFav={()=>toggleFav(doc.id)} full />
                      )) : <p className="p-6 text-center text-gray-400 text-sm">Không tìm thấy tài liệu phù hợp</p>}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-4xl mb-3">🔬</p>
                    <p className={`text-sm ${d?"text-gray-400":"text-gray-500"}`}>Nhập từ khóa để bắt đầu tìm kiếm</p>
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                      {["Di truyền học","Hóa sinh","Sinh học phân tử","Công nghệ gen"].map(t=>(
                        <button key={t} onClick={()=>setSearch(t)} className={`px-3 py-1.5 rounded-full text-xs border font-medium ${d?"border-gray-600 text-gray-300 hover:border-emerald-500":"border-gray-200 text-gray-600 hover:border-emerald-400"}`}>{t}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* FAVORITES */}
            {activePage === "favorites" && (
              <div className="max-w-3xl mx-auto space-y-5">
                <h2 className="text-xl font-bold">⭐ Tài liệu yêu thích</h2>
                {favorited.size ? (
                  <div className={`rounded-xl border divide-y ${d?"bg-gray-800 border-gray-700 divide-gray-700":"bg-white border-gray-200 divide-gray-100"}`}>
                    {recentDocs.filter(d=>favorited.has(d.id)).map(doc=>(
                      <DocRow key={doc.id} doc={doc} dark={d} fav={true} onFav={()=>toggleFav(doc.id)} full />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-4xl mb-3">💛</p>
                    <p className={`text-sm ${d?"text-gray-400":"text-gray-500"}`}>Chưa có tài liệu yêu thích<br/>Nhấn ⭐ trên tài liệu để lưu lại</p>
                    <button onClick={()=>setActivePage("documents")} className="mt-4 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600">Khám phá tài liệu</button>
                  </div>
                )}
              </div>
            )}

            {/* LINKS */}
            {activePage === "links" && (
              <div className="max-w-3xl mx-auto space-y-5">
                <h2 className="text-xl font-bold">🔗 Liên kết hữu ích</h2>
                <p className={`text-sm ${d?"text-gray-400":"text-gray-500"}`}>Các cổng thông tin và công cụ học tập quan trọng</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {externalLinks.map((l,i)=>(
                    <a key={i} href={l.url} target="_blank" rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 rounded-xl border font-medium text-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-95 ${d?"bg-gray-800 border-gray-700 text-gray-200":"bg-white border-gray-200 text-gray-700"}`}>
                      <div className={`w-10 h-10 rounded-xl ${l.color} flex items-center justify-center text-xl shadow-sm`}>{l.emoji}</div>
                      <span>{l.label}</span>
                      <Icon d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" size={14} className="ml-auto text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* HISTORY */}
            {activePage === "history" && (
              <div className="max-w-3xl mx-auto space-y-5">
                <h2 className="text-xl font-bold">📋 Lịch sử tải xuống</h2>
                <div className={`rounded-xl border divide-y ${d?"bg-gray-800 border-gray-700 divide-gray-700":"bg-white border-gray-200 divide-gray-100"}`}>
                  {recentDocs.map(doc=>(
                    <div key={doc.id} className={`flex items-center gap-3 p-4 ${d?"hover:bg-gray-700/50":"hover:bg-gray-50"}`}>
                      <span className="text-2xl">{doc.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{doc.title}</p>
                        <p className={`text-xs ${d?"text-gray-400":"text-gray-500"}`}>{doc.subject} · {doc.date}</p>
                      </div>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeColors[doc.type]}`}>{doc.type}</span>
                      <button className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                        <Icon d={icons.download} size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Click outside to close notif */}
        {showNotif && <div className="fixed inset-0 z-30" onClick={()=>setShowNotif(false)} />}
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function Stat({ icon, val, label }) {
  return (
    <div className="flex items-center gap-2 bg-white/15 backdrop-blur px-3 py-2 rounded-lg border border-white/20">
      <span className="text-base">{icon}</span>
      <div>
        <p className="text-sm font-bold leading-none">{val}</p>
        <p className="text-[10px] opacity-70">{label}</p>
      </div>
    </div>
  );
}

function DocRow({ doc, dark: d, fav, onFav, full }) {
  return (
    <div className={`flex items-center gap-3 p-3 ${d?"hover:bg-gray-700/50":"hover:bg-gray-50"} transition-colors group`}>
      <span className="text-xl shrink-0">{doc.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate group-hover:text-emerald-600 transition-colors">{doc.title}</p>
        <div className={`flex items-center gap-2 text-xs mt-0.5 ${d?"text-gray-400":"text-gray-500"}`}>
          <span>{doc.subject}</span>
          {full && <><span>·</span><span>{doc.year}</span></>}
          <span>·</span><span>{doc.date}</span>
        </div>
      </div>
      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 hidden sm:inline ${typeColors[doc.type]}`}>{doc.type}</span>
      {full && <span className={`text-[10px] shrink-0 hidden md:inline ${d?"text-gray-400":"text-gray-400"}`}>⬇ {doc.downloads}</span>}
      <button onClick={onFav} className={`p-1.5 rounded-lg shrink-0 transition-colors ${fav?"text-amber-500":"text-gray-300 hover:text-amber-400"}`}>
        <Icon d={icons.star} size={14} />
      </button>
      <button className={`p-1.5 rounded-lg shrink-0 text-emerald-600 ${d?"hover:bg-emerald-900/20":"hover:bg-emerald-50"} transition-colors`}>
        <Icon d={icons.download} size={14} />
      </button>
    </div>
  );
}
