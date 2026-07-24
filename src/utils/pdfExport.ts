import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Captures the target resume element (#printable-resume-paper) and exports it as a clean PDF file.
 */
export async function exportResumeToPdf(
  elementId: string = 'printable-resume-paper',
  filename: string = 'Resume.pdf'
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Resume container element not found for export');
  }

  // Temporary style adjustments for high-fidelity capture
  const originalShadow = element.style.boxShadow;
  const originalBorder = element.style.border;
  element.style.boxShadow = 'none';
  element.style.border = 'none';

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // 2x DPI for crisp text
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: element.classList.contains('bg-slate-950') ? '#020617' : '#ffffff',
      windowWidth: element.scrollWidth || 800,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);

    // Standard A4 dimensions in mm
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Additional pages if needed
    while (heightLeft >= 8) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(filename);
  } finally {
    // Restore original inline styles
    element.style.boxShadow = originalShadow;
    element.style.border = originalBorder;
  }
}

/**
 * Triggers native browser print dialog, with graceful error fallback.
 */
export function triggerBrowserPrint(): void {
  try {
    window.print();
  } catch (err) {
    console.warn('Browser window.print() failed or was blocked in iframe:', err);
    alert('Print dialog was blocked by browser iframe settings. Downloading PDF directly instead!');
    exportResumeToPdf('printable-resume-paper', 'Resume.pdf');
  }
}
