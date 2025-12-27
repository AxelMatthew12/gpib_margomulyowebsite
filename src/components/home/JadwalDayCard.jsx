import React from "react";

export default function JadwalDayCard({ day }) {
  return (
    <div className="rounded-3xl border border-blue-gray-50 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col gap-2 border-b border-blue-gray-50 px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-gray-900">{day.dateLabel}</p>
          <p className="text-sm text-blue-gray-500">{day.occasion}</p>
        </div>

        <span className="w-fit rounded-full border border-blue-gray-100 px-3 py-1 text-xs font-semibold text-blue-gray-700">
          Jadwal Resmi
        </span>
      </div>

      <div className="divide-y divide-blue-gray-50">
        {day.items.map((it, i) => (
          <div
            key={i}
            className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="min-w-0">
              <h3 className="text-xl font-extrabold text-blue-gray-900 sm:text-2xl">
                {it.leader}
              </h3>
              {it.role && <p className="mt-1 text-sm text-blue-gray-500">{it.role}</p>}

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {it.theme && (
                  <div className="rounded-2xl bg-blue-gray-50/40 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-gray-500">
                      Tema Ibadah
                    </p>
                    <p className="mt-1 text-sm font-semibold text-blue-gray-800">{it.theme}</p>
                  </div>
                )}

                {it.reading && (
                  <div className="rounded-2xl bg-blue-gray-50/40 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-gray-500">
                      Bacaan Alkitab
                    </p>
                    <p className="mt-1 text-sm font-semibold text-blue-gray-800">{it.reading}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-4xl font-light tracking-tight text-blue-gray-900 sm:text-5xl">
                {it.time}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-gray-500">
                WIB
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
