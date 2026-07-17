export function SkeletonCard() {
  return (
    <div className="bg-tape border border-line rounded-[14px] overflow-hidden animate-pulse">
      <div className="aspect-[16/10] bg-line/60" />
      <div className="p-[18px] space-y-3">
        <div className="h-3 w-16 bg-line rounded" />
        <div className="h-5 w-3/4 bg-line rounded" />
        <div className="h-3 w-1/2 bg-line rounded mt-4" />
      </div>
    </div>
  );
}
