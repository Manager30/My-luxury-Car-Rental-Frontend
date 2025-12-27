import { jsPDF } from "jspdf";
import "jspdf-autotable";

export const generateInvoice = (booking, car, user) => {
  const doc = new jsPDF();
  const date = new Date().toLocaleDateString();

  // --- Theme Colors ---
  const gold = [251, 191, 36];
  const darkBlue = [15, 23, 42];

  // --- Header Section ---
  doc.setFillColor(...darkBlue);
  doc.rect(0, 0, 210, 40, "F");
  
  doc.setTextColor(...gold);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("DRIVELUXE SOVEREIGN FLEET", 15, 25);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text("Official Rental Receipt", 165, 25);

  // --- Client & Account Info ---
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.text("BILL TO:", 15, 55);
  doc.setFont("helvetica", "normal");
  doc.text(`${user.fullName}`, 15, 62);
  doc.text(`Account: ${user.accountNumber}`, 15, 69);
  doc.text(`Email: ${user.email}`, 15, 76);

  doc.text("INVOICE DETAILS:", 130, 55);
  doc.text(`Date: ${date}`, 130, 62);
  doc.text(`Booking ID: ${booking._id.substring(0, 12).toUpperCase()}`, 130, 69);
  doc.text(`Status: CONFIRMED`, 130, 76);

  // --- Table Section ---
  doc.autoTable({
    startY: 90,
    head: [["Vehicle Description", "Category", "Rate", "Total"]],
    body: [
      [
        `${car.name}`,
        `${car.category}`,
        `$${car.price}/day`,
        `$${booking.totalPrice}`
      ]
    ],
    headStyles: { fillColor: darkBlue, textColor: gold },
    alternateRowStyles: { fillColor: [245, 245, 245] },
  });

  // --- Footer / Summary ---
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.setFont("helvetica", "bold");
  doc.text(`TOTAL AMOUNT PAID (WALLET): $${booking.totalPrice}`, 130, finalY);

  doc.setFontSize(10);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(100, 100, 100);
  doc.text("Thank you for choosing DriveLuxe. Drive safely.", 15, finalY + 30);

  // --- Save the PDF ---
  doc.save(`DriveLuxe_Invoice_${booking._id.substring(0, 6)}.pdf`);
};