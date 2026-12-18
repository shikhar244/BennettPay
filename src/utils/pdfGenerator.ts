import { jsPDF } from 'jspdf';
import {
  computeFinancialTotals,
  formatINRForPDF,
  groupTransactionsBySemester,
} from '../data/bennettData';
import { BennettPayStore, UnifiedTransaction } from '../types/finance';

export type StatementType =
  | 'university'
  | 'internship'
  | 'eced'
  | 'summary';

let cachedLogoDataUrl: string | null = null;
if (typeof window !== 'undefined') {
  fetch('/assets/aistudio/image_2c7b1d9a.png')
    .then((res) => (res.ok ? res.blob() : null))
    .then((blob) => {
      if (!blob) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          cachedLogoDataUrl = reader.result;
        }
      };
      reader.readAsDataURL(blob);
    })
    .catch(() => {
      // Fallback monogram used automatically if image is not preloaded
    });
}

function drawHeader(doc: jsPDF, title: string, docRef: string): number {
  // Deep Navy Header Band
  doc.setFillColor(16, 27, 53);
  doc.rect(0, 0, 210, 34, 'F');

  // Cyan bottom accent line
  doc.setFillColor(53, 185, 233);
  doc.rect(0, 34, 210, 1.5, 'F');

  // Logo Crest Container
  if (cachedLogoDataUrl) {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(14, 7.5, 17, 17, 2.5, 2.5, 'F');
    doc.addImage(cachedLogoDataUrl, 'PNG', 15, 8.5, 15, 15);
  } else {
    doc.setFillColor(40, 85, 199);
    doc.roundedRect(14, 8, 16, 16, 2.5, 2.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('BP', 22, 18.5, { align: 'center' });
  }

  // Brand Title & Tagline
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('BennettPay', 36, 14.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(53, 185, 233);
  doc.text('Move with Times', 36, 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(200, 214, 240);
  doc.text('Your University. Your Payments. One Dashboard.', 36, 25.5);

  // Right Document Meta
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(title, 196, 15.5, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(200, 214, 240);
  doc.text(`Ref: ${docRef}`, 196, 21.5, { align: 'right' });
  doc.text(`Generated: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}`, 196, 26.5, {
    align: 'right',
  });

  return 44;
}

function drawStudentBlock(doc: jsPDF, store: BennettPayStore, y: number): number {
  const { student } = store;
  doc.setFillColor(244, 246, 250);
  doc.setDrawColor(220, 226, 236);
  doc.roundedRect(14, y, 182, 30, 2, 2, 'FD');

  doc.setTextColor(16, 27, 53);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('STUDENT DETAILS', 19, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);

  doc.text('Student Name:', 19, y + 14);
  doc.text('Enrollment No:', 19, y + 20);
  doc.text('Roll Number:', 19, y + 26);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 27, 53);
  doc.text(student.name, 48, y + 14);
  doc.text(student.enrollmentNumber, 48, y + 20);
  doc.text(student.universityRollNumber, 48, y + 26);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text('Program:', 112, y + 14);
  doc.text('Batch / Intake:', 112, y + 20);
  doc.text('Current Term:', 112, y + 26);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 27, 53);
  doc.text(student.programCode, 140, y + 14);
  doc.text(`${student.batch} (${student.intake})`, 140, y + 20);
  doc.text(student.currentSemester, 140, y + 26);

  return y + 38;
}

function drawFooter(doc: jsPDF): void {
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 280, 196, 280);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'BennettPay Student Financial Portal · Electronic Record Summary · Generated for Student Reference',
      14,
      286,
    );
    doc.text(`Page ${i} of ${pageCount}`, 196, 286, { align: 'right' });
  }
}

function drawTableHeader(
  doc: jsPDF,
  y: number,
  columns: { label: string; x: number; align?: 'left' | 'right' }[],
): number {
  doc.setFillColor(16, 27, 53);
  doc.rect(14, y, 182, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  columns.forEach((col) => {
    doc.text(col.label, col.x, y + 5.5, { align: col.align ?? 'left' });
  });
  return y + 8;
}

export function generateStatementPDF(type: StatementType, store: BennettPayStore): string {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const totals = computeFinancialTotals(store);

  if (type === 'university') {
    let y = drawHeader(doc, 'UNIVERSITY FEE STATEMENT', 'BP-UNIV-2026');
    y = drawStudentBlock(doc, store, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(16, 27, 53);
    doc.text('Semester-Wise University Payment Ledger (Semesters 1 - 5)', 14, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(
      'Note: Recorded figures represent general university payment ledger entries and are not exclusively tuition.',
      14,
      y,
    );
    y += 7;

    y = drawTableHeader(doc, y, [
      { label: 'Semester', x: 17 },
      { label: 'Date', x: 42 },
      { label: 'Description', x: 74 },
      { label: 'Status', x: 150 },
      { label: 'Amount', x: 193, align: 'right' },
    ]);

    const groups = groupTransactionsBySemester(store.universityTransactions);
    groups.forEach((group) => {
      group.transactions.forEach((txn, idx) => {
        if (y > 262) {
          doc.addPage();
          y = 20;
        }
        doc.setFillColor(idx % 2 === 0 ? 255 : 249, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
        doc.rect(14, y, 182, 7.5, 'F');
        doc.setDrawColor(235, 240, 245);
        doc.line(14, y + 7.5, 196, y + 7.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(16, 27, 53);
        doc.text(txn.semesterLabel, 17, y + 5);
        doc.text(txn.displayDate, 42, y + 5);
        const desc = txn.description.length > 44 ? `${txn.description.slice(0, 41)}...` : txn.description;
        doc.text(desc, 74, y + 5);
        doc.setTextColor(22, 163, 74);
        doc.setFont('helvetica', 'bold');
        doc.text(txn.status, 150, y + 5);
        doc.setTextColor(16, 27, 53);
        doc.text(formatINRForPDF(txn.amount), 193, y + 5, { align: 'right' });
        y += 7.5;
      });

      // Semester subtotal row
      doc.setFillColor(239, 244, 255);
      doc.rect(14, y, 182, 7.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(40, 85, 199);
      doc.text(`${group.label} Subtotal (${group.transactions.length} transactions)`, 17, y + 5);
      doc.text(formatINRForPDF(group.total), 193, y + 5, { align: 'right' });
      y += 9;
    });

    y += 3;
    doc.setFillColor(16, 27, 53);
    doc.roundedRect(14, y, 182, 12, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text('TOTAL RECORDED UNIVERSITY PAYMENTS', 19, y + 7.5);
    doc.text(formatINRForPDF(totals.universityTotal), 191, y + 7.5, { align: 'right' });

    drawFooter(doc);
    const filename = `BennettPay_University_Fee_Statement_${store.student.enrollmentNumber}.pdf`;
    doc.save(filename);
    return filename;
  }

  if (type === 'eced') {
    let y = drawHeader(doc, 'ECED COURSE FEE STATEMENT', store.eced.documentNumber);
    y = drawStudentBlock(doc, store, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(16, 27, 53);
    doc.text(store.eced.courseName, 14, y);
    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`Document Number: ${store.eced.documentNumber}`, 14, y);
    doc.text(`Document Date: ${store.eced.documentDate}`, 90, y);
    doc.setTextColor(22, 163, 74);
    doc.setFont('helvetica', 'bold');
    doc.text(`Status: ${store.eced.status}`, 196, y, { align: 'right' });
    y += 9;

    y = drawTableHeader(doc, y, [
      { label: 'Sr. No.', x: 17 },
      { label: 'Fee Component', x: 40 },
      { label: 'Status', x: 140 },
      { label: 'Amount', x: 193, align: 'right' },
    ]);

    store.eced.breakdown.forEach((item, idx) => {
      doc.setFillColor(255, 255, 255);
      doc.rect(14, y, 182, 9, 'F');
      doc.setDrawColor(230, 235, 242);
      doc.line(14, y + 9, 196, y + 9);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(16, 27, 53);
      doc.text(`0${idx + 1}`, 17, y + 6);
      doc.text(item.label, 40, y + 6);
      doc.setTextColor(22, 163, 74);
      doc.setFont('helvetica', 'bold');
      doc.text('PAID', 140, y + 6);
      doc.setTextColor(16, 27, 53);
      doc.text(formatINRForPDF(item.amount), 193, y + 6, { align: 'right' });
      y += 9;
    });

    y += 6;
    const summaryRows = [
      { label: 'Total Payable', value: formatINRForPDF(store.eced.totalPayable), color: [16, 27, 53] as const },
      { label: 'Paid Amount', value: formatINRForPDF(store.eced.paidAmount), color: [22, 163, 74] as const },
      { label: 'Remaining Amount', value: formatINRForPDF(store.eced.remainingAmount), color: [16, 27, 53] as const },
    ];
    summaryRows.forEach((row) => {
      doc.setFillColor(244, 246, 250);
      doc.rect(110, y, 86, 9, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.rect(110, y, 86, 9, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(row.label, 114, y + 6);
      doc.setTextColor(row.color[0], row.color[1], row.color[2]);
      doc.text(row.value, 192, y + 6, { align: 'right' });
      y += 9;
    });

    drawFooter(doc);
    const filename = `BennettPay_ECED_Statement_${store.eced.documentNumber}.pdf`;
    doc.save(filename);
    return filename;
  }

  if (type === 'internship') {
    let y = drawHeader(doc, 'INTERNSHIP FEE RECEIPT', store.internship.id);
    y = drawStudentBlock(doc, store, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(16, 27, 53);
    doc.text('Internship Payment Confirmation Receipt', 14, y);
    y += 8;

    const details = [
      ['Internship Subject', store.internship.subject],
      ['Semester', store.internship.semester],
      ['Transaction ID', store.internship.id],
      ['Document Number', store.internship.documentNumber],
      ['Payment Date', store.internship.paymentDate],
      ['Payment Time', store.internship.paymentTime],
      ['Amount Paid', formatINRForPDF(store.internship.paymentAmount)],
      ['Payment Status', store.internship.status],
    ];

    details.forEach(([k, v], idx) => {
      doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
      doc.rect(14, y, 182, 10, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.line(14, y + 10, 196, y + 10);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(k, 18, y + 6.5);

      doc.setFont('helvetica', 'bold');
      if (k === 'Payment Status') {
        doc.setTextColor(22, 163, 74);
      } else {
        doc.setTextColor(16, 27, 53);
      }
      doc.text(v, 192, y + 6.5, { align: 'right' });
      y += 10;
    });

    drawFooter(doc);
    const filename = `BennettPay_Internship_Receipt_${store.student.enrollmentNumber}.pdf`;
    doc.save(filename);
    return filename;
  }

  // Complete Financial Summary
  let y = drawHeader(doc, 'COMPLETE FINANCIAL SUMMARY', 'BP-SUMMARY-2026');
  y = drawStudentBlock(doc, store, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(16, 27, 53);
  doc.text('Consolidated Fee & Payment Summary', 14, y);
  y += 6;

  y = drawTableHeader(doc, y, [
    { label: 'Fee Category', x: 17 },
    { label: 'Reference / Term', x: 78 },
    { label: 'Status', x: 132 },
    { label: 'Recorded Paid', x: 193, align: 'right' },
  ]);

  const summaryLedgers = [
    [
      'University Payment Ledger',
      'Semesters 1 - 5 (12 txns)',
      'PAID',
      formatINRForPDF(totals.universityTotal),
    ],
    [
      'ECED Extra Course Fee',
      `Doc ${store.eced.documentNumber} (${store.eced.documentDate})`,
      store.eced.status,
      formatINRForPDF(totals.ecedPaid),
    ],
    [
      'Internship Fee',
      `${store.internship.semester} (${store.internship.paymentDate})`,
      store.internship.status,
      formatINRForPDF(totals.internshipPaid),
    ],
  ];

  summaryLedgers.forEach(([cat, ref, status, amt], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
    doc.rect(14, y, 182, 9.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 9.5, 196, y + 9.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(16, 27, 53);
    doc.text(cat, 17, y + 6.2);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(ref, 78, y + 6.2);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(
      status.includes('PAID') ? 22 : 194,
      status.includes('PAID') ? 163 : 65,
      status.includes('PAID') ? 74 : 12,
    );
    doc.text(status, 132, y + 6.2);
    doc.setTextColor(16, 27, 53);
    doc.text(amt, 193, y + 6.2, { align: 'right' });
    y += 9.5;
  });

  y += 6;
  doc.setFillColor(16, 27, 53);
  doc.roundedRect(14, y, 182, 13, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text('TOTAL RECORDED PAYMENTS (ALL VERIFIED LEDGERS)', 19, y + 8);
  doc.text(formatINRForPDF(totals.combinedRecordedPayments), 191, y + 8, { align: 'right' });
  y += 18;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(16, 27, 53);
  doc.text('Semester-Wise University Ledger Breakdown', 14, y);
  y += 5;

  const groups = groupTransactionsBySemester(store.universityTransactions);
  groups.forEach((g, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.rect(14, y, 182, 8.5, 'F');
    doc.setDrawColor(230, 235, 242);
    doc.line(14, y + 8.5, 196, y + 8.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(16, 27, 53);
    doc.text(`${g.label} (${g.academicTerm})`, 17, y + 5.8);
    doc.text(`${g.transactions.length} transactions`, 105, y + 5.8);
    doc.setFont('helvetica', 'bold');
    doc.text(formatINRForPDF(g.total), 193, y + 5.8, { align: 'right' });
    y += 8.5;
  });

  drawFooter(doc);
  const filename = `BennettPay_Complete_Financial_Summary_${store.student.enrollmentNumber}.pdf`;
  doc.save(filename);
  return filename;
}

export function generateSingleTransactionPDF(
  txn: UnifiedTransaction,
  store: BennettPayStore,
): string {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = drawHeader(doc, 'TRANSACTION RECEIPT', txn.id);
  y = drawStudentBlock(doc, store, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(16, 27, 53);
  doc.text('Individual Transaction Verification Record', 14, y);
  y += 8;

  const rows = [
    ['Transaction ID', txn.id],
    ['Document Number', txn.documentNumber],
    ['Category', txn.category],
    ['Semester', txn.semester],
    ['Payment Date', txn.displayDate],
    ['Description', txn.description],
    ['Amount', formatINRForPDF(txn.amount)],
    ['Payment Status', txn.status],
  ];

  rows.forEach(([k, v], idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
    doc.rect(14, y, 182, 10, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 10, 196, y + 10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(k, 18, y + 6.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(k === 'Payment Status' ? 22 : 16, k === 'Payment Status' ? 163 : 27, k === 'Payment Status' ? 74 : 53);
    const val = v.length > 64 ? `${v.slice(0, 61)}...` : v;
    doc.text(val, 192, y + 6.5, { align: 'right' });
    y += 10;
  });

  drawFooter(doc);
  const filename = `BennettPay_Receipt_${txn.id}.pdf`;
  doc.save(filename);
  return filename;
}
