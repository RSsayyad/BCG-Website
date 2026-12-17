import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";

// Data files
import { servicesData } from "../data/services";
import { industriesData } from "../data/industries";
import { insightsData } from "../data/insights";

// Pages & Components
import Button from "../components/Button";
import Logo from "../components/Logo";
import Services from "../pages/Services";
import Industries from "../pages/Industries";
import Approach from "../pages/Approach";
import Insights from "../pages/Insights";
import Careers from "../pages/Careers";
import Contact from "../pages/Contact";
import App from "../App";

describe("BCG Website Data Integrity", () => {
  it("should have all 7 client-editable services defined", () => {
    expect(servicesData.length).toBe(7);
  });

  it("should have all 8 industry categories defined", () => {
    expect(industriesData.length).toBe(8);
  });
});

describe("BCG Services Accordion Test Plan", () => {
  it("should expand details when clicking service row '03'", async () => {
    render(
      <MemoryRouter initialEntries={["/services"]}>
        <Services />
      </MemoryRouter>
    );

    // Initial state: detailed description should not be visible
    expect(screen.queryByText(/We provide market entry, expansion, and customer strategy support/i)).not.toBeInTheDocument();

    // Click '03' / 'MARKET & GROWTH STRATEGY' header row
    const serviceTitle = screen.getByText("MARKET & GROWTH STRATEGY");
    fireEvent.click(serviceTitle);

    // After click: detailed description should be visible
    expect(screen.getByText(/We provide market entry, expansion, and customer strategy support/i)).toBeInTheDocument();
  });
});

describe("BCG Industries Page Test Plan", () => {
  it("should render the grid panels with correct industry taglines", () => {
    render(
      <MemoryRouter>
        <Industries />
      </MemoryRouter>
    );

    expect(screen.getByText("Financial Services")).toBeInTheDocument();
    expect(screen.getByText("Navigating regulatory evolution and digital acceleration.")).toBeInTheDocument();
    expect(screen.getByText("Startups & SMEs")).toBeInTheDocument();
  });
});

describe("BCG Approach Stages Test Plan", () => {
  it("should transition content when clicking '03 STRATEGIZE' and '05 GROW'", () => {
    render(
      <MemoryRouter>
        <Approach />
      </MemoryRouter>
    );

    // Initial active stage: '01' / 'DISCOVER'
    expect(screen.getByText("Immersion & diagnostic analysis")).toBeInTheDocument();

    // Click stage 3: 'STRATEGIZE'
    const strategizeTab = screen.getByRole("heading", { name: "STRATEGIZE" });
    fireEvent.click(strategizeTab);

    // Details should update to Strategize
    expect(screen.getByText("3-Year Growth Roadmap Design")).toBeInTheDocument();

    // Click stage 5: 'GROW'
    const growTab = screen.getByRole("heading", { name: "GROW" });
    fireEvent.click(growTab);

    // Details should update to Grow
    expect(screen.getByText("Full-Scale Department Rollouts")).toBeInTheDocument();
  });
});

describe("BCG Insights Article Drawer Test Plan", () => {
  it("should open and close the reading drawer panel", async () => {
    render(
      <MemoryRouter>
        <Insights />
      </MemoryRouter>
    );

    // Click on article
    const articleLink = screen.getByText("THE FUTURE OF BUSINESS TRANSFORMATION");
    fireEvent.click(articleLink);

    // Check if the reading drawer overlay opens
    expect(screen.getByText("6 MIN READ")).toBeInTheDocument();
    expect(screen.getByText("Strategy Practice Group")).toBeInTheDocument();

    // Click Close 'X' button
    const closeBtn = screen.getByRole("button");
    fireEvent.click(closeBtn);

    // Check if drawer closes (text is removed)
    await waitFor(() => {
      expect(screen.queryByText("6 MIN READ")).not.toBeInTheDocument();
    });
  });
});

describe("BCG Careers Apply Modal Test Plan", () => {
  it("should open CV application modal, fill out form, and verify submission success", async () => {
    render(
      <MemoryRouter>
        <Careers />
      </MemoryRouter>
    );

    // Click 'Apply Now' on 'Digital Platform Analyst'
    const applyButtons = screen.getAllByRole("button", { name: /Apply Now/i });
    fireEvent.click(applyButtons[2]); // Third button is 'Digital Platform Analyst'

    // Modal should open
    expect(screen.getByText("Submit Candidacy")).toBeInTheDocument();

    // Fill in input fields
    const nameInput = screen.getByLabelText(/Full Name \*/i);
    const emailInput = screen.getByLabelText(/Email Address \*/i);
    
    fireEvent.change(nameInput, { target: { value: "Rohit Sharma" } });
    fireEvent.change(emailInput, { target: { value: "rohit@bcg.com" } });

    // Mock resume file upload
    const fileInput = screen.getByTestId ? screen.getByTestId("cv-file-input") : document.getElementById("cv-file-input");
    const file = new File(["dummy content"], "rohit_resume.pdf", { type: "application/pdf" });
    fireEvent.change(fileInput, { target: { files: [file] } });

    // Click submit
    const submitBtn = screen.getByRole("button", { name: /Submit Candidacy/i });
    fireEvent.click(submitBtn);

    // Verify submission success state
    await waitFor(() => {
      expect(screen.getByText("CV Submitted Successfully")).toBeInTheDocument();
    }, { timeout: 2000 });

    // Close modal
    const closeSuccessBtn = screen.getByRole("button", { name: /Close Window/i });
    fireEvent.click(closeSuccessBtn);

    expect(screen.queryByText("CV Submitted Successfully")).not.toBeInTheDocument();
  });
});

describe("BCG Contact Details Test Plan", () => {
  it("should verify static corporate contact placeholders", () => {
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

    expect(screen.getByText("[OFFICE ADDRESS]")).toBeInTheDocument();
    expect(screen.getByText("[EMAIL ADDRESS]")).toBeInTheDocument();
    expect(screen.getByText("[PHONE NUMBER]")).toBeInTheDocument();
  });
});

describe("BCG Responsive Mobile Menu Test Plan", () => {
  it("should open hamburger panel and verify link accordions & navigation", async () => {
    // Render complete app shell
    render(<App />);

    // Hamburger button should be in the DOM (hidden on desktop, but accessible to fireEvent)
    const hamburgerBtn = screen.getByLabelText("Open Menu");
    fireEvent.click(hamburgerBtn);

    // Fullscreen menu is open: check header logo and Close 'X' button
    expect(screen.getByRole("button", { name: "" })).toBeInTheDocument(); // boxed close X button has no text label but has icon

    // Toggle 'SERVICES' accordion expansion inside mobile menu
    const mobileServicesTab = screen.getByText("SERVICES");
    fireEvent.click(mobileServicesTab);

    // Sub-services list should expand and be visible
    expect(screen.getByText("View All Services")).toBeInTheDocument();
    expect(screen.getByText("BUSINESS TRANSFORMATION")).toBeInTheDocument();

    // Click 'CONTACT US' link in menu to navigate and verify it closes menu
    const contactLink = screen.getByText("CONTACT US");
    fireEvent.click(contactLink);

    // Expect navigation to contact page
    expect(screen.getByText("Let's start a conversation.")).toBeInTheDocument();
  });
});
