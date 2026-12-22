export function ParallaxParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient soft color orbs drifting like the reference aurora/floating motion */}
      <div className="absolute top-[10%] left-[4%] w-28 h-28 rounded-full bg-[#C4061C]/[0.07] blur-2xl animate-float-circle" />
      <div className="absolute top-[20%] right-[8%] w-48 h-48 rounded-full bg-[#0E8A3D]/[0.07] blur-3xl animate-float-vertical" />
      <div className="absolute bottom-[16%] left-[22%] w-36 h-36 rounded-full bg-[#D85E00]/[0.07] blur-2xl animate-float-horizontal" />

      {/* Crisp small soda droplet circles echoing the floating fruit/fizz particles */}
      <span className="absolute top-[16%] left-[48%] w-3.5 h-3.5 rounded-full bg-[#C4061C]/20 animate-float-vertical" />
      <span className="absolute top-[30%] left-[56%] w-2.5 h-2.5 rounded-full bg-[#0E8A3D]/25 animate-float-circle" />
      <span className="absolute top-[62%] left-[44%] w-4 h-4 rounded-full border border-[#2C0C18]/15 animate-float-horizontal" />
      <span className="absolute top-[22%] right-[32%] w-3 h-3 rounded-full bg-[#D85E00]/25 animate-float-vertical" />
      <span className="absolute bottom-[26%] right-[38%] w-2.5 h-2.5 rounded-full bg-[#C4061C]/20 animate-float-circle" />
      <span className="absolute top-[48%] left-[8%] w-3 h-3 rounded-full border border-[#C4061C]/25 animate-float-vertical" />
      <span className="absolute bottom-[14%] left-[12%] w-2 h-2 rounded-full bg-[#0E8A3D]/30 animate-float-horizontal" />
    </div>
  );
}
