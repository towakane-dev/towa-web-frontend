interface SeatLegendProps {
  selectedCount: number;
}

export function SeatLegend({ selectedCount }: SeatLegendProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-on-surface-variant">
      <span className="flex items-center gap-1.5 font-label-sm text-label-sm">
        <span className="h-3.5 w-3.5 rounded-t-md border-b-2 border-on-surface bg-on-surface" />
        Tersedia
      </span>
      <span className="flex items-center gap-1.5 font-label-sm text-label-sm">
        <span className="h-3.5 w-3.5 rounded-t-md border-b-2 border-surface-container-highest bg-surface-container-highest" />
        Terisi
      </span>
      <span className="flex items-center gap-1.5 font-label-sm text-label-sm">
        <span className="h-3.5 w-3.5 rounded-t-md border-b-2 border-primary bg-primary" />
        Pilihanmu
      </span>
      {selectedCount > 0 && (
        <span className="font-label-sm text-label-sm font-bold text-primary">
          {selectedCount} kursi
        </span>
      )}
    </div>
  );
}
