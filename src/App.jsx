import { useEffect, useState } from "react";

const PROJECTS = [
  {
    id: 1,
    category: "bms",
    thumb: "British School Jakarta",
    title: "British School Jakarta, Middle Years",
    role: "Site Supervisor",
    jobdesk: [
      "Merakit panel DDC (Direct Digital Control) dan melakukan terminasi sensor serta perangkat terkait dengan akurasi tinggi.",
      "Melakukan Testing & Commissioning serta IST (Integrated Systems Testing) untuk memastikan seluruh sistem terintegrasi dan berfungsi sesuai standar proyek.",
    ],
    tags: ["BMS / BAS", "Panel DDC", "Testing & Commissioning", "IST"],
  },
  {
    id: 2,
    category: "bms",
    thumb: "Proyek Document Control",
    title: "Document Control & Cross-Check Shop Drawing",
    description:
      "Pengelolaan dokumen teknis lintas proyek serta verifikasi posisi sensor antara shop drawing dengan kondisi aktual di lapangan.",
    tags: ["Document Control", "Shop Drawing"],
  },
];

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState({ text: "", type: "" });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const filteredProjects = PROJECTS.filter(
    (project) => filter === "all" || project.category === filter
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus({
        text: "Harap lengkapi semua kolom.",
        type: "error",
      });
      return;
    }
    setFormStatus({
      text: `Terima kasih, ${name.trim()}! Pesan Anda siap dikirim (simulasi).`,
      type: "success",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-container">
          <a href="#home" className="logo">
            Anshar<span>.</span>
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {[
              ["#home", "Beranda"],
              ["#about", "Profil"],
              ["#experience", "Pengalaman"],
              ["#projects", "Proyek"],
              ["#skills", "Keahlian"],
              ["#education", "Pendidikan"],
              ["#contact", "Kontak"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              onClick={toggleTheme}
              className="icon-btn"
              aria-label="Ganti Tema"
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </button>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="icon-btn menu-btn"
              aria-label="Buka Menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero-content">
          <p className="hero-greeting">Halo, saya</p>
          <h1 className="hero-title">Anshar Naufal Moeri</h1>
          <h2 className="hero-subtitle">
            Site Supervisor &amp; Project Administrator · Building Automation
            System
          </h2>
          <p className="hero-desc">
            Profesional di bidang Building Monitoring System (BMS) dan Building
            Automation System (BAS) dengan pengalaman langsung di lapangan
            maupun administrasi proyek. Berdomisili di Bintaro, Indonesia.
          </p>
          <div className="hero-buttons">
            <a href="#experience" className="btn btn-primary">
              Lihat Pengalaman
            </a>
            <a href="#contact" className="btn btn-outline">
              Hubungi Saya
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">Profil Singkat</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Profesional di bidang Building Monitoring System (BMS) dan
                Building Automation System (BAS) dengan pengalaman langsung di
                lapangan maupun administrasi proyek. Terampil dalam instalasi,
                penarikan kabel, perakitan panel DDC, serta document control
                lintas proyek.
              </p>
              <p>
                Mampu bekerja secara mandiri maupun dalam tim, beradaptasi cepat
                pada peran ganda, dan memastikan kesesuaian antara desain teknis
                dengan kondisi aktual di lapangan.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <h3>BMS/BAS</h3>
                <p>Fokus Bidang</p>
              </div>
              <div className="stat-card">
                <h3>S1</h3>
                <p>Teknik Elektro</p>
              </div>
              <div className="stat-card">
                <h3>Bintaro</h3>
                <p>Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Pengalaman Kerja</h2>

          <div className="timeline">
            <article className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3>PT. Gama Alfa Solusindo</h3>
                  <p className="company-sub">
                    Building Monitoring System (BMS) &amp; Building Automation
                    System (BAS)
                  </p>
                </div>
                <span className="timeline-date">Jan 2026 – Sekarang</span>
              </div>

              <div className="role-block">
                <div className="role-header">
                  <h4>Project Administrator</h4>
                  <span>Jun 2026 – Sekarang</span>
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

              <div className="role-block">
                <div className="role-header">
                  <h4>Site Supervisor</h4>
                  <span>Jan 2026 – Jun 2026</span>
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
            </article>

            <article className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3>PT. Epcon Multi Guna</h3>
                  <p className="company-sub">Smart Home &amp; IoT Solutions</p>
                </div>
                <span className="timeline-date">Apr 2024 – Agu 2024</span>
              </div>

              <div className="role-block">
                <div className="role-header">
                  <h4>Intern — Market Research</h4>
                  <span>Apr 2024 – Agu 2024</span>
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
            </article>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Proyek yang Pernah Dikerjakan</h2>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              Semua
            </button>
            <button
              className={`filter-btn ${filter === "bms" ? "active" : ""}`}
              onClick={() => setFilter("bms")}
            >
              BMS / BAS
            </button>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-thumb">{project.thumb}</div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  {project.role && (
                    <p className="project-role">{project.role}</p>
                  )}
                  {project.jobdesk ? (
                    <ul className="project-jobdesk">
                      {project.jobdesk.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{project.description}</p>
                  )}
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href="#contact">Detail Proyek</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Keahlian</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Teknis</h3>
              <div className="skill-tags">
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
            <div className="skill-card">
              <h3>Soft Skills</h3>
              <div className="skill-tags">
                <span>Kepemimpinan</span>
                <span>Teamwork</span>
                <span>Adaptif</span>
                <span>Analitis</span>
                <span>Problem Solving</span>
              </div>
            </div>
            <div className="skill-card">
              <h3>Bahasa</h3>
              <div className="skill-tags">
                <span>Bahasa Indonesia (Native)</span>
                <span>
                  Bahasa Inggris (Intermediate — Listening &amp; Reading
                  proficient)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Organization Section */}
      <section id="education" className="section">
        <div className="container">
          <h2 className="section-title">Pendidikan &amp; Organisasi</h2>
          <div className="edu-org-grid">
            <div className="edu-card">
              <span className="badge">Pendidikan</span>
              <h3>S1 Teknik Elektro</h3>
              <p className="edu-place">Telkom University</p>
              <p className="edu-date">2021 – 2026</p>
            </div>

            <div className="edu-card">
              <span className="badge">Organisasi</span>
              <h3>Kepala Departemen Logistik</h3>
              <p className="edu-place">
                BPH KMTE – Keluarga Mahasiswa Teknik Elektro
              </p>
              <p className="edu-date">2024 – 2025</p>
            </div>

            <div className="edu-card">
              <span className="badge">Organisasi</span>
              <h3>Kepala Divisi Logistik</h3>
              <p className="edu-place">Parwis KMTE – Parade Wisuda KMTE</p>
              <p className="edu-date">2023 – 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-alt">
        <div className="container contact-container">
          <h2 className="section-title">Hubungi Saya</h2>
          <p className="contact-desc">
            Terbuka untuk diskusi proyek BMS/BAS, kolaborasi, maupun peluang
            karier.
          </p>

          <div className="contact-info-grid">
            <a
              href="mailto:ansharnaufalmoeri@gmail.com"
              className="contact-info-card"
            >
              <span>Email</span>
              <strong>ansharnaufalmoeri@gmail.com</strong>
            </a>
            <a href="tel:+6281243488011" className="contact-info-card">
              <span>Telepon / WhatsApp</span>
              <strong>+62 812-4348-8011</strong>
            </a>
            <a
              href="https://linkedin.com/in/ansharnaufalmoeri"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <span>LinkedIn</span>
              <strong>linkedin.com/in/ansharnaufalmoeri</strong>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="contact-form" noValidate>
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
                rows="5"
                placeholder="Tulis pesan Anda..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Kirim Pesan
            </button>
            <p className={`form-status ${formStatus.type}`} aria-live="polite">
              {formStatus.text}
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p>
            &copy; {new Date().getFullYear()} Anshar Naufal Moeri · Bintaro,
            Indonesia.
          </p>
          <div className="social-links">
            <a href="mailto:ansharnaufalmoeri@gmail.com">Email</a>
            <a
              href="https://linkedin.com/in/ansharnaufalmoeri"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
