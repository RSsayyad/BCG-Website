import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, X, FileText, CheckCircle } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";

export default function Careers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  
  const [cvForm, setCvForm] = useState({
    name: "",
    email: "",
    role: "",
    resume: null,
    fileName: "",
    message: ""
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    {
      title: "Senior Strategy Advisor",
      practice: "STRATEGY & GOVERNANCE",
      location: "MUMBAI, INDIA (HYBRID)",
      experience: "7 - 10 YEARS",
      description: "Looking for an experienced strategy advisor to lead board-level diagnostics, design organizational operating structures, and coach client transition teams through complex merger integrations."
    },
    {
      title: "Business Transformation Consultant",
      practice: "OPERATIONAL EXCELLENCE",
      location: "MUMBAI, INDIA (ON-SITE)",
      experience: "4 - 6 YEARS",
      description: "Seeking a consultant with a strong background in lean operations, procurement audits, and workflow stress testing. Experience in heavy manufacturing or retail logistics is a plus."
    },
    {
      title: "Digital Platform Analyst",
      practice: "DIGITAL TRANSFORMATION",
      location: "MUMBAI, INDIA (HYBRID)",
      experience: "2 - 4 YEARS",
      description: "Seeking an analyst to support data architecture audits, map customer journey configurations, and manage deployment tracking interfaces for generative AI pilots."
    }
  ];

  const handleOpenModal = (roleTitle = "") => {
    setCvForm((prev) => ({ ...prev, role: roleTitle }));
    setSelectedRole(roleTitle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsSubmitted(false);
    setCvForm({
      name: "",
      email: "",
      role: "",
      resume: null,
      fileName: "",
      message: ""
    });
    setErrors({});
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCvForm((prev) => ({
        ...prev,
        resume: file,
        fileName: file.name
      }));
      if (errors.resume) {
        setErrors((prev) => ({ ...prev, resume: "" }));
      }
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!cvForm.name.trim()) tempErrors.name = "Name is required";
    if (!cvForm.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(cvForm.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!cvForm.role) tempErrors.role = "Please select a target position";
    if (!cvForm.resume) tempErrors.resume = "Please upload your CV (PDF or DOCX)";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <PageTransition>
      <div>
        
        {/* 1. HERO HEADER */}
        <section
          className="section-padding"
          style={{
            position: "relative",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">CAREERS</span>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                maxWidth: "900px",
                lineHeight: "1.15",
                marginTop: "1rem",
                color: "var(--color-white)"
              }}
            >
              Build the future of advisory with us.
            </h1>
            <p style={{ marginTop: "1.5rem", fontSize: "1.25rem", color: "var(--color-white)", maxWidth: "600px", lineHeight: "1.7", opacity: 0.9 }}>
              Join a team that believes in solving complex problems with absolute clarity, curiosity and purpose.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2.5rem" }}>
              <Button onClick={() => handleOpenModal("")} variant="primary">
                Send Your CV
              </Button>
            </div>
          </div>
        </section>

        {/* 2. THE BCG CULTURE / PHILOSOPHY */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            <div className="split-layout">
              <div>
                <span className="section-tag">OUR VALUES</span>
                <h2 style={{ marginTop: "1rem" }}>What we look for in our team</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                {[
                  { title: "Intellectual Rigor", desc: "We base our strategic advice on quantitative diagnostics and detailed client analysis. Slides must represent reality, not fluff." },
                  { title: "Commercial Intuition", desc: "We design structures that solve client margin and valuation issues directly. Strategic ideas must yield balance sheet returns." },
                  { title: "Extreme Accountability", desc: "We work on-site alongside executives to implement pilot structures. We co-own execution checkpoints." }
                ].map((val, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--color-off-white)", display: "flex", alignItems: "center", justifyCenter: "center", flexShrink: 0, color: "var(--color-accent-gold)", fontWeight: "600", fontSize: "0.85rem", justifyContent: "center" }}>
                      {idx + 1}
                    </div>
                    <div>
                      <h4 style={{ fontFamily: "var(--font-sans)", fontSize: "1.05rem", fontWeight: "600", textTransform: "uppercase", marginBottom: "5px" }}>
                        {val.title}
                      </h4>
                      <p style={{ fontSize: "0.95rem", color: "var(--color-dark-gray)" }}>
                        {val.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. CURRENT OPPORTUNITIES */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-off-white)", borderTop: "1px solid var(--color-light-gray)" }}>
          <div className="container">
            <span className="section-tag">OPEN ROLES</span>
            <h2 style={{ marginBottom: "4rem", marginTop: "1rem" }}>Current Opportunities</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {roles.map((role, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "var(--color-white)",
                    padding: "2.5rem",
                    border: "1px solid var(--color-light-gray)",
                    display: "grid",
                    gridTemplateColumns: "1.5fr 2fr 1fr",
                    gap: "2.5rem",
                    alignItems: "center"
                  }}
                  className="role-row-responsive"
                >
                  {/* Title & practice */}
                  <div>
                    <span style={{ fontSize: "0.7rem", color: "var(--color-accent-gold)", fontWeight: "600", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                      {role.practice}
                    </span>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", textTransform: "uppercase", marginTop: "5px" }}>
                      {role.title}
                    </h3>
                    <div style={{ display: "flex", gap: "15px", fontSize: "0.75rem", color: "var(--color-medium-gray)", marginTop: "8px", fontWeight: "500" }}>
                      <span>{role.location}</span>
                      <span>•</span>
                      <span>EXP: {role.experience}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <p style={{ fontSize: "0.95rem", color: "var(--color-dark-gray)", lineHeight: "1.6" }}>
                      {role.description}
                    </p>
                  </div>

                  {/* CTA button */}
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button onClick={() => handleOpenModal(role.title)} variant="secondary" showArrow={false}>
                      Apply Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SEND CV APPLICATION MODAL */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100vh",
                backgroundColor: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(4px)",
                zIndex: 1000,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px"
              }}
              onClick={handleCloseModal}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  width: "100%",
                  maxWidth: "580px",
                  backgroundColor: "var(--color-white)",
                  padding: "3rem 2.5rem",
                  position: "relative",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.15)"
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close X */}
                <button
                  onClick={handleCloseModal}
                  style={{
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    border: "1px solid var(--color-light-gray)",
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "var(--transition-fast)"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-black)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--color-light-gray)"}
                >
                  <X size={18} />
                </button>

                {isSubmitted ? (
                  <div style={{ textAlign: "center", padding: "2rem 0" }}>
                    <CheckCircle size={48} style={{ color: "var(--color-accent-gold)", marginBottom: "1.5rem" }} />
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", marginBottom: "1rem" }}>
                      CV Submitted Successfully
                    </h3>
                    <p style={{ color: "var(--color-medium-gray)", fontSize: "0.95rem", marginBottom: "2rem" }}>
                      Our talent acquisition panel will evaluate your academic history, experience credentials, and get in touch if there is an alignment.
                    </p>
                    <Button onClick={handleCloseModal} variant="primary" showArrow={false}>
                      Close Window
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.75rem", marginBottom: "2rem", textTransform: "uppercase" }}>
                      Submit Candidacy
                    </h3>

                    {/* Inputs */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                      
                      {/* Name */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "0.7rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-dark-gray)" }}>
                          Full Name *
                        </label>
                        <input
                          type="text"
                          style={{ padding: "10px", border: "1px solid var(--color-light-gray)", outline: "none", fontFamily: "var(--font-sans)" }}
                          value={cvForm.name}
                          onChange={(e) => {
                            setCvForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                          }}
                        />
                        {errors.name && <span style={{ fontSize: "0.75rem", color: "#d32f2f" }}>{errors.name}</span>}
                      </div>

                      {/* Email */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "0.7rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-dark-gray)" }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          style={{ padding: "10px", border: "1px solid var(--color-light-gray)", outline: "none", fontFamily: "var(--font-sans)" }}
                          value={cvForm.email}
                          onChange={(e) => {
                            setCvForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                        />
                        {errors.email && <span style={{ fontSize: "0.75rem", color: "#d32f2f" }}>{errors.email}</span>}
                      </div>

                      {/* Role selection */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "0.7rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-dark-gray)" }}>
                          Target Role *
                        </label>
                        <select
                          style={{ padding: "10px", border: "1px solid var(--color-light-gray)", outline: "none", fontFamily: "var(--font-sans)", backgroundColor: "white" }}
                          value={cvForm.role}
                          onChange={(e) => {
                            setCvForm((prev) => ({ ...prev, role: e.target.value }));
                            if (errors.role) setErrors((prev) => ({ ...prev, role: "" }));
                          }}
                        >
                          <option value="">-- Select Target Position --</option>
                          <option value="General Candidacy">General Candidacy (No specific role)</option>
                          {roles.map((r, i) => (
                            <option key={i} value={r.title}>{r.title}</option>
                          ))}
                        </select>
                        {errors.role && <span style={{ fontSize: "0.75rem", color: "#d32f2f" }}>{errors.role}</span>}
                      </div>

                      {/* File upload trigger */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "0.7rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-dark-gray)" }}>
                          Attach CV (PDF, DOCX) *
                        </label>
                        <div
                          style={{
                            border: "1px dashed var(--color-medium-gray)",
                            padding: "1.5rem",
                            textAlign: "center",
                            cursor: "pointer",
                            backgroundColor: "var(--color-off-white)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "8px"
                          }}
                          onClick={() => document.getElementById("cv-file-input").click()}
                        >
                          <FileText size={28} style={{ color: "var(--color-medium-gray)" }} />
                          <span style={{ fontSize: "0.85rem", color: "var(--color-medium-gray)" }}>
                            {cvForm.fileName ? cvForm.fileName : "Click to select or drop resume here"}
                          </span>
                          <input
                            type="file"
                            id="cv-file-input"
                            style={{ display: "none" }}
                            accept=".pdf,.docx,.doc"
                            onChange={handleFileChange}
                          />
                        </div>
                        {errors.resume && <span style={{ fontSize: "0.75rem", color: "#d32f2f" }}>{errors.resume}</span>}
                      </div>

                    </div>

                    <div style={{ marginTop: "2rem" }}>
                      <Button type="submit" disabled={isSubmitting} variant="primary" style={{ width: "100%" }}>
                        {isSubmitting ? "Uploading CV..." : "Submit Candidacy"}
                      </Button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .role-row-responsive {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .role-row-responsive div:last-child {
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
