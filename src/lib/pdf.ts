import jsPDF from "jspdf";

export const exportPDF = (
  title: string,
  content: string
) => {
  const pdf = new jsPDF();

  pdf.text(title, 10, 10);

  pdf.text(content, 10, 30);

  pdf.save("LifeOS_Report.pdf");
};