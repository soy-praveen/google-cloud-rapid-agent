import { Mic, Phone, Video } from "lucide-react";

type VideoMockProps = {
  recording: boolean;
};

export function VideoMock({ recording }: VideoMockProps) {
  return (
    <section className="relative min-h-[430px] overflow-hidden rounded-doodle border-[3px] border-ink bg-[#17282b] shadow-hard-lg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(255,220,160,0.42),transparent_24%),linear-gradient(120deg,#18373d_0%,#102226_48%,#5f4e3d_100%)]" />
      <div className="absolute left-8 top-8 space-y-3 opacity-35">
        <div className="h-20 w-28 rounded-doodle-sm border-2 border-neon/70" />
        <div className="h-2 w-24 rounded-full bg-neon/50" />
        <div className="h-2 w-16 rounded-full bg-neon/30" />
      </div>
      <div className="absolute right-10 top-10 h-24 w-36 rounded-doodle-sm border-2 border-paper/40 bg-paper/10" />

      <div className="absolute left-6 top-6 z-10 flex items-center gap-3 rounded-doodle-sm border-[3px] border-ink bg-panel-white px-4 py-3 font-body text-base font-extrabold text-ink shadow-hard">
        <span className="h-3 w-3 rounded-full bg-[#c91d1d]" />
        {recording ? "Recording" : "Ready"}
      </div>

      <div className="absolute bottom-0 left-1/2 h-[360px] w-[330px] -translate-x-1/2">
        <div className="absolute left-1/2 top-0 h-36 w-40 -translate-x-1/2 rounded-[45%] border-[4px] border-ink bg-[#2b1d19]" />
        <div className="absolute left-1/2 top-20 h-40 w-36 -translate-x-1/2 rounded-full border-[4px] border-ink bg-[#9f603d]" />
        <div className="absolute left-[39%] top-[8.3rem] h-4 w-8 rounded-full border-[3px] border-ink bg-paper/70" />
        <div className="absolute right-[39%] top-[8.3rem] h-4 w-8 rounded-full border-[3px] border-ink bg-paper/70" />
        <div className="absolute left-[39%] top-[9.8rem] h-2 w-2 rounded-full bg-ink" />
        <div className="absolute right-[39%] top-[9.8rem] h-2 w-2 rounded-full bg-ink" />
        <div className="absolute left-1/2 top-[12.5rem] h-3 w-14 -translate-x-1/2 rounded-b-full border-b-[4px] border-ink" />
        <div className="absolute bottom-0 left-1/2 h-36 w-64 -translate-x-1/2 rounded-t-[5rem] border-[4px] border-ink bg-[#3c6471]" />
        <div className="absolute bottom-0 left-1/2 h-28 w-32 -translate-x-1/2 rounded-t-[4rem] border-x-[4px] border-t-[4px] border-ink bg-[#f0ddbf]" />
      </div>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-5">
        <button className="flex h-16 w-16 items-center justify-center rounded-full border-[4px] border-ink bg-panel-white shadow-hard transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_0_#1b1c12]" type="button" aria-label="Toggle microphone">
          <Mic aria-hidden size={28} strokeWidth={3} />
        </button>
        <button className="flex h-16 w-16 items-center justify-center rounded-full border-[4px] border-ink bg-[#c91d1d] text-white shadow-hard transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_0_#1b1c12]" type="button" aria-label="End call">
          <Phone aria-hidden size={28} strokeWidth={3} />
        </button>
      </div>
      <Video className="absolute bottom-8 right-8 text-paper/40" size={36} strokeWidth={2.5} />
    </section>
  );
}
