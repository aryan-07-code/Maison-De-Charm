export default function ProductLoading() {
  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-pulse">
        <div className="lg:col-span-6 aspect-[4/5] rounded-t-[7rem] rounded-b-2xl bg-surface-container-low" />
        <div className="lg:col-span-6 space-y-4 pt-4">
          <div className="h-4 w-32 rounded-full bg-surface-container" />
          <div className="h-10 w-3/4 rounded-xl bg-surface-container" />
          <div className="h-6 w-1/2 rounded-xl bg-surface-container-low" />
          <div className="h-24 w-full rounded-2xl bg-surface-container-low" />
          <div className="h-12 w-full rounded-full bg-surface-container" />
        </div>
      </div>
    </main>
  );
}
