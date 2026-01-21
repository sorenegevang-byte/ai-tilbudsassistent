"use client";

import { useState } from "react";
import Image from "next/image";

export default function NewOfferPage() {
  const [images, setImages] = useState<File[]>([]);
  const maxImages = 5;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const uploaded = Array.from(e.target.files);
    const remainingSlots = maxImages - images.length;

    const selected = uploaded.slice(0, remainingSlots);
    setImages(prev => [...prev, ...selected]);
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-3xl mx-auto space-y-8">

        <header>
          <h1 className="text-3xl font-bold">Nyt tilbud – Step 1</h1>
          <p className="text-neutral-400 mt-1">
            Indtast kundeoplysninger og projektinformation.
          </p>
        </header>

        <div className="space-y-6">

          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Kundeinformation</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Kundenavn"
                className="w-full rounded-md bg-neutral-800 px-4 py-2 outline-none focus:ring-2 focus:ring-green-500" />

              <input type="text" placeholder="Adresse"
                className="w-full rounded-md bg-neutral-800 px-4 py-2 outline-none focus:ring-2 focus:ring-green-500" />

              <input type="email" placeholder="Email"
                className="w-full rounded-md bg-neutral-800 px-4 py-2 outline-none focus:ring-2 focus:ring-green-500" />

              <input type="tel" placeholder="Telefonnummer"
                className="w-full rounded-md bg-neutral-800 px-4 py-2 outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">Projektbeskrivelse</h2>

            <textarea
              placeholder="Beskriv projektet..."
              rows={5}
              className="w-full rounded-md bg-neutral-800 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">Upload billeder (max 5)</h2>

            <label className="flex w-full cursor-pointer flex-col items-center justify-center rounded-md border border-neutral-700 bg-neutral-900 py-8 text-neutral-400 hover:bg-neutral-800 transition">
              <span>Klik for at uploade billeder</span>
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>

            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                {images.map((img, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={URL.createObjectURL(img)}
                      alt={`Upload ${index}`}
                      width={200}
                      height={200}
                      className="rounded-md object-cover h-32 w-full"
                    />

                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-black/60 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition"
                    >
                      Fjern
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="pt-6">
          <a
            href="/new/step2"
            className="inline-block bg-green-600 hover:bg-green-700 transition text-black font-semibold px-6 py-3 rounded-md"
          >
            Næste →
          </a>
        </div>
      </div>
    </div>
  );
}
