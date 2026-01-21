"use client";

import { useCallback } from "react";

export default function Step5Page() {
  const handleDownloadPDF = useCallback(async () => {
    // Vi loader html2pdf kun i browseren (ikke på serveren)
    const element = document.getElementById("pdf-content");
    if (!element) return;

    const html2pdf = (await import("html2pdf.js")).default;

    const opt = {
      margin:       10,
      filename:     "tilbud.pdf",
      image:        { type: "jpeg", quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  }, []);

  // Dummy-data – samme stil som i Step 4
  const customer = {
    name: "Anders Hansen",
    address: "Lyngbyvej 12, 2100 København Ø",
    email: "anders@example.com",
    phone: "2888 1122",
  };

  const projectDescription =
    "Udskiftning af vægge, spartling og maling af 3 rum. Inkluderer oprydning og bortskaffelse.";

  const tasks = [
    "Nedrivning af eksisterende materialer",
    "Opsætning af nye gipsvægge",
    "Spartling og maling",
    "Bortskaffelse og oprydning",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <header className="space-y-1">
          <h1 className="text-3xl font-bold">Step 5 – Generér PDF</h1>
          <p className="text-neutral-400">
            Tjek tilbuddet igennem og download det som PDF.
          </p>
        </header>

        {/* Preview-område – det er DETTE der bliver til PDF */}
        <div
          id="pdf-content"
          className="bg-white text-black rounded-lg shadow-lg p-8 space-y-6"
        >
          {/* Logo / toptekst */}
          <div className="flex justify-between items-start gap-4 border-b border-neutral-300 pb-4">
            <div>
              <h2 className="text-2xl font-bold">Tilbud</h2>
              <p className="text-sm text-neutral-600">Dato: 01-02-2026</p>
            </div>
            <div className="text-right text-sm text-neutral-700">
              <p><strong>AI Tilbudsassistent</strong></p>
              <p>Håndværkervej 10</p>
              <p>2100 København Ø</p>
              <p>info@tilbudsassistent.dk</p>
            </div>
          </div>

          {/* Kundeinfo */}
          <section className="space-y-1">
            <h3 className="text-lg font-semibold">Kunde</h3>
            <p>{customer.name}</p>
            <p>{customer.address}</p>
            <p>{customer.email}</p>
            <p>{customer.phone}</p>
          </section>

          {/* Projektbeskrivelse */}
          <section className="space-y-2">
            <h3 className="text-lg font-semibold">Projektbeskrivelse</h3>
            <p className="text-sm leading-relaxed">
              {projectDescription}
            </p>
          </section>

          {/* Arbejdsposter */}
          <section className="space-y-2">
            <h3 className="text-lg font-semibold">Arbejdsopgaver</h3>
            <ul className="list-disc ml-5 space-y-1 text-sm">
              {tasks.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </section>

          {/* Forbehold / noter – placeholder */}
          <section className="space-y-2">
            <h3 className="text-lg font-semibold">Forbehold</h3>
            <p className="text-sm">
              Tilbuddet er baseret på de oplyste forhold. Ændringer i omfang, skjulte skader
              eller uforudsete forhold kan medføre regulering af prisen.
            </p>
          </section>

          {/* Footer */}
          <footer className="border-t border-neutral-300 pt-4 text-xs text-neutral-600 flex justify-between">
            <span>Tilbuddet er gyldigt i 30 dage.</span>
            <span>CVR: 12 34 56 78</span>
          </footer>
        </div>

        {/* Knapper */}
        <div className="flex justify-between pt-4">
          <a
            href="/new/step4"
            className="bg-neutral-800 hover:bg-neutral-700 px-6 py-3 rounded-md text-white"
          >
            ← Tilbage
          </a>

          <button
            onClick={handleDownloadPDF}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-md text-black font-semibold"
          >
            Download PDF
          </button>
        </div>

      </div>
    </div>
  );
}
