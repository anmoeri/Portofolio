import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCheck2,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  Wrench,
} from "lucide-react";

const allProjectMedia = import.meta.glob(
  "../*/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP,GIF,SVG}",
  {
    eager: true,
    import: "default",
  }
);

const pmSubfolderMedia = import.meta.glob(
  "../Preventive Maintenance/*/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP,GIF,SVG}",
  {
    eager: true,
    import: "default",
  }
);

function getPmSubprojects() {
  const map = new Map();
  const prefix = "../Preventive Maintenance/";
  for (const [path, url] of Object.entries(pmSubfolderMedia)) {
    if (!path.startsWith(prefix)) continue;
    const rest = path.slice(prefix.length);
    const slashIdx = rest.indexOf("/");
    if (slashIdx === -1) continue;
    const folderName = rest.slice(0, slashIdx);
    const fileName = rest.slice(slashIdx + 1);
    const caption = fileName.replace(/\.[^/.]+$/, "") || "Dokumentasi";
    if (!map.has(folderName)) map.set(folderName, []);
    map.get(folderName).push({ url, caption });
  }
  return Array.from(map.entries()).map(([name, images]) => ({ name, images }));
}

const pmSubprojects = getPmSubprojects();

function getProjectMedia(folderName) {
  let logo = null;
  const images = [];
  const prefix = `../${folderName}/`;
  for (const [path, url] of Object.entries(allProjectMedia)) {
    if (!path.startsWith(prefix)) continue;
    const fullName = path.slice(prefix.length);
    const caption = fullName.replace(/\.[^/.]+$/, "") || "Dokumentasi";
    if (caption.toLowerCase() === "logo" && !logo) {
      logo = url;
    } else {
      images.push({ url, caption });
    }
  }
  return { logo, images };
}

const bsjMedia = getProjectMedia("BSJ");
const permataMedia = getProjectMedia("Permata Bank");
const pmMedia = getProjectMedia("Preventive Maintenance");
const docControlMedia = getProjectMedia("Document Control");
const appleSQuantumMedia = getProjectMedia(
  "Apple Developer Academy @ S-Quantum Engine"
);
const appleCiputraMedia = getProjectMedia(
  "Apple Developer Academy @ Universitas Ciputra"
);
const appleBinusMedia = getProjectMedia("Apple Developer Academy @ BINUS");
const briDcimMedia = getProjectMedia("PT Bank Rakyat Indonesia ( DCIM )");
const pdgMedia = getProjectMedia("Princeton Digital Group (All Site)");

const JOBDESK_BY_ROLE = {
  "Site Supervisor": [
    "Instalasi perangkat sistem BMS / BAS, penarikan kabel, dan terminasi sensor di seluruh site sesuai standar data center.",
    "Testing & Commissioning serta preventive maintenance untuk menjaga keandalan sistem.",
  ],
  "Project Administrator": [
    "Mengelola document control seluruh proyek yang berjalan, memastikan kelengkapan dan keakuratan dokumen teknis.",
    "Melakukan cross-check posisi sensor antara shop drawing dengan kondisi aktual di lapangan untuk memastikan kesesuaian instalasi.",
  ],
  "Site Supervisor & Project Administrator": [
    "Melakukan penarikan kabel dan instalasi komponen sistem BMS/BAS di lapangan sesuai spesifikasi teknis proyek.",
    "Merakit panel DDC (Direct Digital Control) dan melakukan terminasi sensor serta perangkat terkait dengan akurasi tinggi.",
    "Melaksanakan preventive maintenance berkala untuk memastikan keandalan dan performa sistem berjalan optimal.",
    "Melakukan Testing & Commissioning serta IST (Integrated Systems Testing) untuk memastikan seluruh sistem terintegrasi dan berfungsi sesuai standar proyek.",
    "Mengelola document control seluruh proyek yang berjalan, memastikan kelengkapan dan keakuratan dokumen teknis.",
    "Melakukan cross-check posisi sensor antara shop drawing dengan kondisi aktual di lapangan untuk memastikan kesesuaian instalasi.",
  ],
};

const PROJECTS = [
  {
    id: 1,
    category: "bms",
    folderName: "BSJ",
    logo: bsjMedia.logo,
    images: bsjMedia.images,
    thumb: "British School Jakarta",
    title: "British School Jakarta, Middle Years",
    role: "Site Supervisor",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor"],
    tags: ["BMS / BAS", "Panel DDC", "Testing & Commissioning", "IST"],
  },
  {
    id: 4,
    category: "bms",
    folderName: "Permata Bank",
    logo: permataMedia.logo,
    images: permataMedia.images,
    thumb: "Permata Bank",
    title: "Permata Bank",
    role: "Site Supervisor & Project Administrator",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor & Project Administrator"],
    tags: [
      "BMS / BAS",
      "Panel DDC",
      "Testing & Commissioning",
      "Document Control",
      "Shop Drawing",
      "Microsoft Office",
    ],
  },
  {
    id: 5,
    category: "bms",
    folderName: "Apple Developer Academy @ S-Quantum Engine",
    logo: appleSQuantumMedia.logo,
    images: appleSQuantumMedia.images,
    thumb: "Apple Developer Academy @ S-Quantum Engine",
    title: "Apple Developer Academy @ S-Quantum Engine",
    role: "Site Supervisor",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor"],
    tags: ["BMS / BAS", "Panel DDC", "Testing & Commissioning"],
  },
  {
    id: 6,
    category: "bms",
    folderName: "Apple Developer Academy @ Universitas Ciputra",
    logo: appleCiputraMedia.logo,
    images: appleCiputraMedia.images,
    thumb: "Apple Developer Academy @ Universitas Ciputra",
    title: "Apple Developer Academy @ Universitas Ciputra",
    role: "Site Supervisor",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor"],
    tags: ["BMS / BAS", "Panel DDC", "Testing & Commissioning"],
  },
  {
    id: 7,
    category: "bms",
    folderName: "Apple Developer Academy @ BINUS",
    logo: appleBinusMedia.logo,
    images: appleBinusMedia.images,
    thumb: "Apple Developer Academy @ BINUS",
    title: "Apple Developer Academy @ BINUS",
    role: "Site Supervisor",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor"],
    tags: ["BMS / BAS", "Panel DDC", "Testing & Commissioning"],
  },
  {
    id: 8,
    category: "bms",
    folderName: "PT Bank Rakyat Indonesia ( DCIM )",
    logo: briDcimMedia.logo,
    images: briDcimMedia.images,
    thumb: "PT Bank Rakyat Indonesia ( DCIM )",
    title: "PT Bank Rakyat Indonesia ( DCIM )",
    role: "Site Supervisor & Project Administrator",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor & Project Administrator"],
    tags: [
      "DCIM",
      "BMS / BAS",
      "Testing & Commissioning",
      "Document Control",
      "Shop Drawing",
      "Microsoft Office",
    ],
  },
  {
    id: 9,
    category: "bms",
    folderName: "Princeton Digital Group (All Site)",
    logo: pdgMedia.logo,
    images: pdgMedia.images,
    thumb: "Princeton Digital Group (All Site)",
    title: "Princeton Digital Group (All Site)",
    role: "Site Supervisor",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Site Supervisor"],
    tags: ["BMS / BAS", "Data Center", "Testing & Commissioning"],
  },
  {
    id: 3,
    category: "bms",
    folderName: "Preventive Maintenance",
    logo: pmMedia.logo,
    images: pmMedia.images,
    subprojects: pmSubprojects,
    thumb: "Preventive Maintenance",
    title: "Preventive Maintenance Sistem BMS / BAS",
    role: "Site Supervisor",
    year: "2026",
    jobdesk: [
      "Melaksanakan preventive maintenance berkala pada perangkat BMS/BAS, sensor, dan panel DDC untuk memastikan keandalan serta performa sistem berjalan optimal.",
    ],
    tags: ["BMS / BAS", "Preventive Maintenance", "Panel DDC"],
  },
  {
    id: 2,
    category: "bms",
    folderName: "Document Control",
    logo: docControlMedia.logo,
    images: docControlMedia.images,
    thumb: "Document Control",
    title: "Document Control & Cross-Check Shop Drawing",
    role: "Project Administrator",
    year: "2026",
    jobdesk: JOBDESK_BY_ROLE["Project Administrator"],
    tags: ["Document Control", "Shop Drawing", "Microsoft Office"],
  },
];

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [projectSlideIndex, setProjectSlideIndex] = useState(0);
  const [isTrackTransitioning, setIsTrackTransitioning] = useState(true);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [activeProjectId, setActiveProjectId] = useState(() => {
    const match = window.location.hash.match(/^#project\/(\d+)$/);
    return match ? Number(match[1]) : null;
  });
  const [selectedSubproject, setSelectedSubproject] = useState(null);
  const [subprojectSlideIndex, setSubprojectSlideIndex] = useState(0);
  const [subTouchStartX, setSubTouchStartX] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState({ text: "", type: "" });

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isCarouselPaused || activeProjectId !== null || PROJECTS.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setIsTrackTransitioning(true);
      setProjectSlideIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, [isCarouselPaused, activeProjectId]);

  useEffect(() => {
    const handleHashChange = () => {
      const match = window.location.hash.match(/^#project\/(\d+)$/);
      if (match) {
        setActiveProjectId(Number(match[1]));
        setSlideIndex(0);
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        setActiveProjectId(null);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const selectedProject =
    PROJECTS.find((p) => p.id === activeProjectId) || null;

  const activeImages = selectedProject?.subprojects
    ? selectedSubproject?.images || []
    : selectedProject?.images || [];

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeProjectPage();
      } else if (e.key === "ArrowRight" && activeImages.length > 0) {
        setSlideIndex((prev) => (prev + 1) % activeImages.length);
      } else if (e.key === "ArrowLeft" && activeImages.length > 0) {
        setSlideIndex(
          (prev) => (prev - 1 + activeImages.length) % activeImages.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, activeImages.length]);

  const openProjectPage = (project) => {
    window.location.hash = `project/${project.id}`;
    setActiveProjectId(project.id);
    setSelectedSubproject(null);
    setSubprojectSlideIndex(0);
    setSlideIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProjectPage = () => {
    window.location.hash = "projects";
    setActiveProjectId(null);
    setSelectedSubproject(null);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth" });
      });
    });
  };

  const trackProjects = [...PROJECTS, ...PROJECTS];

  const handleTrackTransitionEnd = () => {
    if (projectSlideIndex >= PROJECTS.length) {
      setIsTrackTransitioning(false);
      setProjectSlideIndex(projectSlideIndex % PROJECTS.length);
    }
  };

  useEffect(() => {
    if (!isTrackTransitioning) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTrackTransitioning(true));
      });
      return () => cancelAnimationFrame(id);
    }
  }, [isTrackTransitioning]);

  const nextProjectSlide = () => {
    if (PROJECTS.length <= 1) return;
    setIsTrackTransitioning(true);
    setProjectSlideIndex((prev) => prev + 1);
  };

  const prevProjectSlide = () => {
    if (PROJECTS.length <= 1) return;
    if (projectSlideIndex === 0) {
      setIsTrackTransitioning(false);
      setProjectSlideIndex(PROJECTS.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTrackTransitioning(true);
          setProjectSlideIndex(PROJECTS.length - 1);
        });
      });
    } else {
      setIsTrackTransitioning(true);
      setProjectSlideIndex((prev) => prev - 1);
    }
  };

  const handleProjectTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleProjectTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 40) {
      nextProjectSlide();
    } else if (diff < -40) {
      prevProjectSlide();
    }
    setTouchStartX(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus({ text: "Harap lengkapi semua kolom.", type: "error" });
      return;
    }

    setIsSending(true);
    setFormStatus({ text: "Mengirim pesan...", type: "" });

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/ansharnaufalmoeri@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Pesan Portofolio dari ${name.trim()}`,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Gagal mengirim pesan");
      }

      setFormStatus({
        text: `Terima kasih, ${name.trim()}. Pesan Anda telah terkirim ke email saya.`,
        type: "success",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setFormStatus({
        text: "Maaf, terjadi kendala saat mengirim pesan. Silakan coba lagi atau hubungi via Email/WhatsApp.",
        type: "error",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="page-shell">
      {/* Floating Top Bar */}
      <header className="topbar">
        <div className="container topbar-inner">
          <a
            href="#home"
            className="brand mono"
            onClick={() => setActiveProjectId(null)}
          >
            anshar<span className="brand-dot">.</span>moeri
          </a>
          <nav className="topbar-nav">
            <a href="#experience" onClick={() => setActiveProjectId(null)}>
              Pengalaman
            </a>
            <a href="#projects" onClick={() => setActiveProjectId(null)}>
              Proyek
            </a>
            <a href="#skills" onClick={() => setActiveProjectId(null)}>
              Keahlian
            </a>
            <a href="#contact" onClick={() => setActiveProjectId(null)}>
              Kontak
            </a>
          </nav>
        </div>
      </header>

      {selectedProject ? (
        <main className="container project-detail-page">
          <button
            type="button"
            className="btn btn-outline inline-icon back-btn"
            onClick={closeProjectPage}
          >
            <ArrowLeft size={16} /> Kembali ke Daftar Proyek
          </button>

          <div className="bento-card project-detail-header">
            <div className="project-meta-top mono">
              <span>{selectedProject.role}</span>
              <span>{selectedProject.year}</span>
            </div>
            <h1>{selectedProject.title}</h1>
            <div className="project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="project-detail-grid">
            <div className="bento-card">
              <span className="mono card-label">PENJELASAN &amp; JOBDESK</span>
              {selectedProject.jobdesk ? (
                <ul className="detail-jobdesk-list">
                  {selectedProject.jobdesk.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="detail-desc">{selectedProject.description}</p>
              )}
            </div>

            <div className="bento-card">
              {selectedProject.subprojects && !selectedSubproject ? (
                (() => {
                  const totalSubs = selectedProject.subprojects.length;
                  const totalPages = Math.ceil(totalSubs / 3);
                  const currentPage = subprojectSlideIndex % totalPages;
                  const visibleSubs = selectedProject.subprojects.slice(
                    currentPage * 3,
                    currentPage * 3 + 3
                  );

                  return (
                    <>
                      <div className="subproject-header-row">
                        <span className="mono card-label">
                          PILIH PROYEK PREVENTIVE MAINTENANCE ({totalSubs})
                        </span>
                        {totalPages > 1 && (
                          <div className="subproject-nav">
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() =>
                                setSubprojectSlideIndex(
                                  (prev) => (prev - 1 + totalPages) % totalPages
                                )
                              }
                              aria-label="Halaman Sebelumnya"
                            >
                              <ChevronLeft size={16} />
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() =>
                                setSubprojectSlideIndex(
                                  (prev) => (prev + 1) % totalPages
                                )
                              }
                              aria-label="Halaman Berikutnya"
                            >
                              <ChevronRight size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                      <div
                        className="subproject-list"
                        onTouchStart={(e) =>
                          setSubTouchStartX(e.touches[0].clientX)
                        }
                        onTouchEnd={(e) => {
                          if (subTouchStartX === null) return;
                          const diff =
                            subTouchStartX - e.changedTouches[0].clientX;
                          if (totalPages > 1) {
                            if (diff > 40) {
                              setSubprojectSlideIndex(
                                (prev) => (prev + 1) % totalPages
                              );
                            } else if (diff < -40) {
                              setSubprojectSlideIndex(
                                (prev) => (prev - 1 + totalPages) % totalPages
                              );
                            }
                          }
                          setSubTouchStartX(null);
                        }}
                      >
                        {visibleSubs.map((sub) => (
                          <button
                            key={sub.name}
                            type="button"
                            className="subproject-item"
                            onClick={() => {
                              setSelectedSubproject(sub);
                              setSlideIndex(0);
                            }}
                          >
                            <div className="subproject-info">
                              <strong>{sub.name}</strong>
                              <span className="mono">
                                {sub.images.length} Foto Dokumentasi
                              </span>
                            </div>
                            <ArrowUpRight size={18} />
                          </button>
                        ))}
                      </div>
                      {totalPages > 1 && (
                        <div className="projects-carousel-dots">
                          {Array.from({ length: totalPages }, (_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              className={`carousel-dot ${
                                idx === currentPage ? "active" : ""
                              }`}
                              onClick={() => setSubprojectSlideIndex(idx)}
                              aria-label={`Halaman ${idx + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()
              ) : (
                <>
                  {selectedProject.subprojects && selectedSubproject && (
                    <div className="subproject-bar">
                      <button
                        type="button"
                        className="btn btn-outline inline-icon subproject-back-btn"
                        onClick={() => {
                          setSelectedSubproject(null);
                          setSlideIndex(0);
                        }}
                      >
                        <ArrowLeft size={14} /> Pilih Proyek Lain
                      </button>
                      <strong className="subproject-active-name">
                        {selectedSubproject.name}
                      </strong>
                    </div>
                  )}
                  <span className="mono card-label">
                    DOKUMENTASI ({activeImages.length} FOTO)
                  </span>
                  <div className="carousel">
                    {activeImages.length > 0 ? (
                      <>
                        <div className="carousel-viewport">
                          <img
                            src={activeImages[slideIndex].url}
                            alt={activeImages[slideIndex].caption}
                            className="carousel-img"
                          />
                          {activeImages.length > 1 && (
                            <>
                              <button
                                type="button"
                                className="carousel-btn carousel-prev"
                                onClick={() =>
                                  setSlideIndex(
                                    (prev) =>
                                      (prev - 1 + activeImages.length) %
                                      activeImages.length
                                  )
                                }
                                aria-label="Foto Sebelumnya"
                              >
                                <ChevronLeft size={20} />
                              </button>
                              <button
                                type="button"
                                className="carousel-btn carousel-next"
                                onClick={() =>
                                  setSlideIndex(
                                    (prev) => (prev + 1) % activeImages.length
                                  )
                                }
                                aria-label="Foto Berikutnya"
                              >
                                <ChevronRight size={20} />
                              </button>
                            </>
                          )}
                        </div>
                        <p className="carousel-caption">
                          {activeImages[slideIndex].caption}
                        </p>
                        <div className="carousel-footer">
                          <span className="carousel-counter mono">
                            {slideIndex + 1} / {activeImages.length}
                          </span>
                          <div className="carousel-dots">
                            {activeImages.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                className={`carousel-dot ${
                                  idx === slideIndex ? "active" : ""
                                }`}
                                onClick={() => setSlideIndex(idx)}
                                aria-label={`Pilih foto ${idx + 1}`}
                              />
                            ))}
                          </div>
                        </div>
                        {activeImages.length > 1 && (
                          <div className="carousel-thumbs">
                            {activeImages.map((img, idx) => (
                              <button
                                key={idx}
                                type="button"
                                className={`carousel-thumb-btn ${
                                  idx === slideIndex ? "active" : ""
                                }`}
                                onClick={() => setSlideIndex(idx)}
                                aria-label={img.caption}
                                title={img.caption}
                              >
                                <img src={img.url} alt={img.caption} />
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="carousel-empty">
                        Belum ada foto dokumentasi di folder{" "}
                        <code>{selectedProject.folderName}/</code>. Tambahkan
                        file gambar (.jpg, .png, .webp) ke folder tersebut.
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      ) : (
      <main className="container main-stack">
        {/* Bento Hero Grid */}
        <section id="home" className="bento-grid">
          <div className="bento-card bento-hero">
            <div className="availability-pill mono">
              <span className="status-dot" />
              BMS / BAS · Site Supervisor &amp; Project Admin
            </div>
            <h1>Anshar Naufal Moeri</h1>
            <p className="bento-lead">
              Menghubungkan desain teknis dengan eksekusi presisi di lapangan—dari
              perakitan panel DDC, terminasi sensor, Testing &amp; Commissioning
              (IST), hingga document control lintas proyek.
            </p>
            <div className="bento-actions">
              <a href="#projects" className="btn btn-primary inline-icon">
                Lihat Dokumentasi <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="btn btn-outline">
                Hubungi Saya
              </a>
              <button
                type="button"
                className="btn btn-outline inline-icon"
                onClick={() => window.print()}
              >
                <Printer size={15} /> Cetak / Simpan PDF
              </button>
            </div>
          </div>

          <div className="bento-side">
            <div className="bento-card bento-mini">
              <span className="mini-label mono inline-icon">
                <MapPin size={13} /> LOKASI
              </span>
              <strong>Bintaro, Indonesia</strong>
              <p>Siap untuk proyek lapangan &amp; koordinasi tim.</p>
            </div>

            <div className="bento-card bento-mini">
              <span className="mini-label mono inline-icon">
                <GraduationCap size={14} /> PENDIDIKAN
              </span>
              <strong>S1 Teknik Elektro</strong>
              <p>Telkom University · 2021 – 2026</p>
            </div>
          </div>

          <div className="bento-card bento-pillar">
            <Cpu size={18} className="pillar-icon" />
            <h3>Panel DDC &amp; Sensor</h3>
            <p>Perakitan panel, penarikan kabel, dan terminasi presisi.</p>
          </div>

          <div className="bento-card bento-pillar">
            <Wrench size={18} className="pillar-icon" />
            <h3>Testing &amp; IST</h3>
            <p>Commissioning, integrasi sistem, dan preventive maintenance.</p>
          </div>

          <div className="bento-card bento-pillar">
            <FileCheck2 size={18} className="pillar-icon" />
            <h3>Document Control</h3>
            <p>Cross-check shop drawing dengan kondisi aktual lapangan.</p>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="block-section">
          <div className="block-head">
            <span className="mono block-kicker">01 / PENGALAMAN</span>
            <h2>Pengalaman Kerja</h2>
          </div>

          <div className="bento-card exp-card">
            <div className="exp-top">
              <div>
                <h3>PT. Gama Alfa Solusindo</h3>
                <p className="exp-sub">
                  Building Monitoring System (BMS) &amp; Building Automation
                  System (BAS)
                </p>
              </div>
              <span className="mono pill-date">Jan 2026 – Sekarang</span>
            </div>

            <div className="exp-roles">
              <div className="role-row">
                <div className="role-title">
                  <h4>Project Administrator</h4>
                  <span className="mono">Jun 2026 – Sekarang</span>
                </div>
                <ul>
                  <li>
                    Mengelola document control seluruh proyek yang berjalan,
                    memastikan kelengkapan dan keakuratan dokumen teknis.
                  </li>
                  <li>
                    Melakukan cross-check posisi sensor antara shop drawing
                    dengan kondisi aktual di lapangan untuk memastikan
                    kesesuaian instalasi.
                  </li>
                </ul>
              </div>

              <div className="role-row">
                <div className="role-title">
                  <h4>Site Supervisor</h4>
                  <span className="mono">Jan 2026 – Jun 2026</span>
                </div>
                <ul>
                  <li>
                    Melakukan penarikan kabel dan instalasi komponen sistem
                    BMS/BAS di lapangan sesuai spesifikasi teknis proyek.
                  </li>
                  <li>
                    Merakit panel DDC (Direct Digital Control) dan melakukan
                    terminasi sensor serta perangkat terkait dengan akurasi
                    tinggi.
                  </li>
                  <li>
                    Melaksanakan preventive maintenance berkala untuk memastikan
                    keandalan dan performa sistem berjalan optimal.
                  </li>
                  <li>
                    Melakukan Testing &amp; Commissioning serta IST (Integrated
                    Systems Testing) untuk memastikan seluruh sistem
                    terintegrasi dan berfungsi sesuai standar proyek.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bento-card exp-card">
            <div className="exp-top">
              <div>
                <h3>PT. Epcon Multi Guna</h3>
                <p className="exp-sub">Smart Home &amp; IoT Solutions</p>
              </div>
              <span className="mono pill-date">Apr 2024 – Agu 2024</span>
            </div>

            <div className="exp-roles">
              <div className="role-row">
                <div className="role-title">
                  <h4>Intern — Market Research</h4>
                  <span className="mono">Apr 2024 – Agu 2024</span>
                </div>
                <ul>
                  <li>
                    Melakukan riset pasar perangkat smart home dengan
                    mengumpulkan dan menganalisis data produk dari berbagai
                    sumber.
                  </li>
                  <li>
                    Membandingkan fitur dan spesifikasi produk kompetitor untuk
                    mengidentifikasi posisi pasar dan peluang diferensiasi.
                  </li>
                  <li>
                    Menyusun laporan riset beserta rekomendasi strategis yang
                    digunakan sebagai dasar pengambilan keputusan manajemen.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="block-section">
          <div className="block-head">
            <span className="mono block-kicker">02 / PROYEK</span>
            <h2>Proyek &amp; Dokumentasi</h2>
          </div>

          <div
            className="projects-carousel-wrapper"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onTouchStart={(e) => {
              setIsCarouselPaused(true);
              handleProjectTouchStart(e);
            }}
            onTouchEnd={(e) => {
              handleProjectTouchEnd(e);
              setIsCarouselPaused(false);
            }}
          >
            {PROJECTS.length > 1 && (
              <button
                type="button"
                className="projects-nav-btn projects-nav-prev"
                onClick={prevProjectSlide}
                aria-label="Proyek Sebelumnya"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div className="projects-carousel-viewport">
              <div
                className={`projects-track ${
                  isTrackTransitioning ? "is-animating" : ""
                }`}
                style={{ "--slide-index": projectSlideIndex }}
                onTransitionEnd={handleTrackTransitionEnd}
              >
                {trackProjects.map((project, idx) => (
                  <div key={`${project.id}-${idx}`} className="project-slide">
                    <article
                      className="bento-card project-card project-card-clickable"
                      onClick={() => openProjectPage(project)}
                    >
                <div className="project-thumb">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt={`Logo ${project.title}`}
                      className="project-logo-img"
                    />
                  ) : project.images.length > 0 ? (
                    <img
                      src={project.images[0].url}
                      alt={project.images[0].caption}
                      className="project-thumb-img"
                    />
                  ) : (
                    <span className="mono project-thumb-placeholder">
                      {project.thumb}
                    </span>
                  )}
                  <span className="project-photo-badge mono inline-icon">
                    <Camera size={12} /> {project.images.length}
                  </span>
                </div>

                <div className="project-body">
                  <div className="project-meta-top mono">
                    <span>{project.role}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  {project.jobdesk ? (
                    <div className="project-jobdesk-wrap">
                      <ul className="project-jobdesk">
                        {project.jobdesk.slice(0, 2).map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                      {project.jobdesk.length > 2 && (
                        <span className="project-more-hint mono">
                          +{project.jobdesk.length - 2} jobdesk lainnya
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="project-desc">{project.description}</p>
                  )}
                  <div className="project-footer">
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
                  </div>
                ))}
              </div>
            </div>

            {PROJECTS.length > 1 && (
              <button
                type="button"
                className="projects-nav-btn projects-nav-next"
                onClick={nextProjectSlide}
                aria-label="Proyek Berikutnya"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {PROJECTS.length > 1 && (
            <div className="projects-carousel-dots">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className={`carousel-dot ${
                    idx === projectSlideIndex % PROJECTS.length ? "active" : ""
                  }`}
                  onClick={() => {
                    setIsTrackTransitioning(true);
                    setProjectSlideIndex(idx);
                  }}
                  aria-label={`Tampilkan mulai proyek ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* Skills & Organization */}
        <section id="skills" className="block-section">
          <div className="block-head">
            <span className="mono block-kicker">03 / KEAHLIAN &amp; ORGANISASI</span>
            <h2>Kompetensi &amp; Kepemimpinan</h2>
          </div>

          <div className="skills-bento">
            <div className="bento-card">
              <h3 className="card-label mono">TEKNIS</h3>
              <div className="tag-cloud">
                <span>BMS / BAS</span>
                <span>Panel DDC</span>
                <span>Instalasi Sensor</span>
                <span>Penarikan Kabel</span>
                <span>Terminasi Komponen</span>
                <span>Preventive Maintenance</span>
                <span>Document Control</span>
                <span>Shop Drawing</span>
                <span>Microsoft Office</span>
              </div>
            </div>

            <div className="bento-card">
              <h3 className="card-label mono">SOFT SKILLS &amp; BAHASA</h3>
              <div className="tag-cloud">
                <span>Kepemimpinan</span>
                <span>Teamwork</span>
                <span>Adaptif</span>
                <span>Analitis</span>
                <span>Problem Solving</span>
                <span>Indonesia (Native)</span>
                <span>Inggris (Intermediate)</span>
              </div>
            </div>

            <div className="bento-card">
              <h3 className="card-label mono">ORGANISASI</h3>
              <div className="org-list">
                <div>
                  <strong>Kepala Departemen Logistik</strong>
                  <p>BPH KMTE · 2024 – 2025</p>
                </div>
                <div>
                  <strong>Kepala Divisi Logistik</strong>
                  <p>Parwis KMTE · 2023 – 2024</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="block-section">
          <div className="block-head">
            <span className="mono block-kicker">04 / KONTAK</span>
            <h2>Mari Terhubung</h2>
          </div>

          <div className="contact-bento">
            <div className="bento-card contact-links-card">
              <p className="contact-desc">
                Terbuka untuk diskusi proyek BMS/BAS, kolaborasi, maupun peluang
                karier baru.
              </p>
              <a
                href="mailto:ansharnaufalmoeri@gmail.com"
                className="contact-row"
              >
                <Mail size={16} />
                <span>ansharnaufalmoeri@gmail.com</span>
              </a>
              <a href="tel:+6281243488011" className="contact-row">
                <Phone size={16} />
                <span>+62 812-4348-8011</span>
              </a>
              <a
                href="https://linkedin.com/in/ansharnaufalmoeri"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <Globe size={16} />
                <span>linkedin.com/in/ansharnaufalmoeri</span>
              </a>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bento-card contact-form"
              noValidate
            >
              <div className="form-group">
                <label htmlFor="name">Nama</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Nama lengkap Anda"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="email@contoh.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tulis pesan Anda..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary inline-icon"
                disabled={isSending}
              >
                <Send size={15} /> {isSending ? "Mengirim..." : "Kirim Pesan"}
              </button>
              <p
                className={`form-status ${formStatus.type}`}
                aria-live="polite"
              >
                {formStatus.text}
              </p>
            </form>
          </div>
        </section>
      </main>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <span className="mono">
            &copy; {new Date().getFullYear()} Anshar Naufal Moeri
          </span>
          <span className="mono">Bintaro, Indonesia</span>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
