import html2pdf from "html2pdf.js";
import { ResumeData } from "@/types/resume";

export const exportToPDF = (resumeData: ResumeData) => {
  // Create a temporary container
  const container = document.createElement("div");
  container.id = "pdf-export-container";
  document.body.appendChild(container);

  // Clone the preview content
  const previewElement = document.querySelector(".max-w-3xl");
  if (!previewElement) {
    console.error("Preview element not found");
    return;
  }

  const clonedContent = previewElement.cloneNode(true) as HTMLElement;
  container.appendChild(clonedContent);

  // Configure PDF options
  const options = {
    margin: 0.5,
    filename: `${resumeData.personalInfo.fullName || "resume"}.pdf`,
    image: { type: "jpeg" as const, quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" as const },
  };

  // Generate PDF
  html2pdf()
    .set(options)
    .from(container)
    .save()
    .then(() => {
      // Clean up
      document.body.removeChild(container);
    })
    .catch((error: Error) => {
      console.error("Error generating PDF:", error);
      document.body.removeChild(container);
    });
};
