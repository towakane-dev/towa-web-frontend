"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  Location01Icon,
  Navigation01Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import { formatRupiah } from "@/lib/format";
import type { CinemaSchedule, ScheduleDate } from "../types";

const STUDIO_TABS = ["Semua Studio", "IMAX 3D", "Regular 2D", "Velvet Class"];
const WEEKDAY_LABELS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function getWeekdayLabel(date: string, label: string) {
  if (label === "HARI INI") return "TODAY";

  const parsedDate = new Date(`${date}T12:00:00`);
  return Number.isNaN(parsedDate.getTime())
    ? label.slice(0, 3)
    : WEEKDAY_LABELS[parsedDate.getDay()];
}

function isShowtimePast(date: string | undefined, time: string) {
  if (!date) return false;

  const [hours, minutes] = time.split(":").map(Number);
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date)
  ) {
    return false;
  }

  const showtime = new Date(
    `${date}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00+07:00`,
  );

  return !Number.isNaN(showtime.getTime()) && showtime.getTime() <= Date.now();
}

interface MovieDetailScheduleProps {
  cinemas?: CinemaSchedule[];
  dates?: ScheduleDate[];
  onSelectShowtime?: (
    showtimeId: string,
    cinemaId: string,
    time: string,
    price: number,
  ) => void;
}

export function MovieDetailSchedule({
  cinemas = [],
  dates = [],
  onSelectShowtime,
}: MovieDetailScheduleProps) {
  const [activeDateIndex, setActiveDateIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("Semua Studio");
  const [selectedShowtimeId, setSelectedShowtimeId] = useState<string | null>(
    null,
  );

  const handleShowtimeClick = (
    cinema: CinemaSchedule,
    showtimeId: string,
    time: string,
  ) => {
    setSelectedShowtimeId(showtimeId);
    if (onSelectShowtime) {
      onSelectShowtime(showtimeId, cinema.id, time, cinema.price);
    }
  };

  const handleDateChange = (index: number) => {
    setActiveDateIndex(index);
    setSelectedShowtimeId(null);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedShowtimeId(null);
  };

  const filteredCinemas = cinemas.filter((cinema) => {
    if (activeTab === "Semua Studio") return true;
    if (activeTab === "IMAX 3D" && cinema.type === "IMAX") return true;
    if (activeTab === "Velvet Class" && cinema.type === "PREMIERE") return true;
    if (activeTab === "Regular 2D" && cinema.type === "REGULAR") return true;
    return false;
  });
  const activeDate = dates[activeDateIndex]?.date;
  const cinemasForDate = filteredCinemas
    .map((cinema) => ({
      ...cinema,
      showtimes: cinema.showtimes.filter(
        (showtime) => !showtime.date || showtime.date === activeDate,
      ),
    }))
    .filter((cinema) => cinema.showtimes.length > 0);

  return (
    <section className="mt-8">
      {/* Header and City selector */}
      <div className="mb-3 flex items-center justify-between px-gutter">
        <div className="flex items-center gap-1.5">
          <HugeiconsIcon
            icon={Calendar03Icon}
            size={22}
            className="text-primary"
            strokeWidth={2}
          />
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
            Pilih Jadwal &amp; Bioskop
          </h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-0.5 rounded-full bg-surface-container-low px-2.5 py-1 font-body-sm text-body-sm text-on-surface-variant transition-colors hover:bg-surface-container"
        >
          <HugeiconsIcon icon={Location01Icon} size={15} strokeWidth={2} />
          <span>Jakarta</span>
        </button>
      </div>

      {/* Date Strip Selector */}
      <div className="flex gap-2 overflow-x-auto px-gutter pb-1 no-scrollbar">
        {dates.map((d, index) => {
          const isActive = index === activeDateIndex;
          return (
            <button
              key={d.label + d.day}
              type="button"
              onClick={() => handleDateChange(index)}
              className={`flex h-[54px] min-w-[68px] shrink-0 flex-col items-center justify-center rounded-sm border px-2 transition-colors cursor-pointer ${
                isActive
                  ? "border-primary bg-primary text-on-primary"
                  : "border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
              }`}
            >
              <span className="font-label-md text-label-md font-bold leading-tight">
                {d.day} {d.month}
              </span>
              <span
                className={`mt-0.5 font-label-sm text-label-sm uppercase leading-tight ${
                  isActive ? "text-on-primary/80" : "text-on-surface-variant"
                }`}
              >
                {getWeekdayLabel(d.date, d.label)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Format Tabs */}
      <div className="flex gap-2 overflow-x-auto mt-3 pb-1 px-gutter no-scrollbar">
        {STUDIO_TABS.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label-md text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? "bg-on-surface text-on-primary"
                  : "bg-surface-container-lowest text-on-surface hover:bg-surface-container"
              }`}
            >
              {tab === "IMAX 3D" && (
                <span className="w-2 h-2 rounded-full bg-primary" />
              )}
              <span>{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Cinema Schedules List */}
      <div className="px-gutter mt-4 flex flex-col gap-3">
        {cinemasForDate.map((cinema) => (
          <div
            key={cinema.id}
            className="relative overflow-hidden rounded-xl border border-outline-variant/70 bg-surface p-4"
          >
            {/* Top Theater Header */}
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {cinema.name}
                  </h3>
                  <span
                    className={`rounded px-1.5 py-0.5 font-label-sm text-label-sm font-bold ${cinema.typeBadgeClass}`}
                  >
                    {cinema.type}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm mt-0.5">
                  <HugeiconsIcon icon={Navigation01Icon} size={14} />
                  <span>
                    {cinema.distance} • {cinema.address}
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">
                  Harga Tiket
                </span>
                <span className="font-label-lg text-label-lg font-bold text-primary">
                  {formatRupiah(cinema.price)}
                </span>
              </div>
            </div>

            {/* Time Badges Grid */}
            <div className="grid grid-cols-4 gap-2 mt-3.5">
              {cinema.showtimes.map((st) => {
                const isSelected = selectedShowtimeId === st.id;
                const isPast = isShowtimePast(st.date ?? activeDate, st.time);
                if (st.isSoldOut || isPast) {
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled
                      className="py-2 rounded-xl bg-surface-container-highest text-on-surface-variant/60 line-through font-label-md text-label-md font-medium text-center cursor-not-allowed"
                    >
                      {st.time}
                    </button>
                  );
                }

                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleShowtimeClick(cinema, st.id, st.time)}
                    className={`py-2 rounded-xl font-label-md text-label-md font-bold text-center transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-on-primary shadow-[0_4px_12px_rgba(187,0,22,0.3)] ring-2 ring-primary ring-offset-2 scale-[1.02]"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {st.time}
                  </button>
                );
              })}
            </div>

            
          </div>
        ))}
        {cinemasForDate.length === 0 && (
          <div className="rounded-2xl bg-surface-container-lowest p-5 text-center text-body-md text-on-surface-variant shadow-sm">
            Belum ada jadwal tayang untuk film ini.
          </div>
        )}
      </div>

      {/* Cinema Tip / Mascot Delight Note */}
      <div className="px-gutter mt-4 mb-2">
        <div className="bg-surface-container-low p-3 rounded-2xl flex items-center gap-3 border border-gray-100/50">
          <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0 text-secondary">
            <HugeiconsIcon icon={Ticket02Icon} size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-body-sm text-body-sm text-on-surface font-medium leading-snug">
              Tip Asyik: Kursi baris{" "}
              <span className="font-bold text-primary">F dan G</span> di studio
              IMAX memberikan jarak pandang 100% optimal tanpa lelah leher!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieDetailSchedule;
