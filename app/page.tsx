export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF7] flex items-center justify-center">
      <div className="text-center">
        <p className="text-[#2C5F7A] text-sm font-medium tracking-[3px] uppercase mb-4"
           style={{ fontFamily: "var(--font-raleway)" }}>
          Lima · Ica · Nazca
        </p>
        <h1 className="text-5xl font-bold text-[#1E1E1E] mb-2"
            style={{ fontFamily: "var(--font-playfair)" }}>
          MJ Peru Tours
        </h1>
        <p className="text-[#8A8178] text-lg mt-4"
           style={{ fontFamily: "var(--font-raleway)" }}>
          Coming soon — Private guided experiences in Peru
        </p>
        <div className="mt-8 w-16 h-[2px] bg-[#B85C38] mx-auto"></div>
      </div>
    </main>
  )
}