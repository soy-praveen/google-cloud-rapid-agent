import type { ActivityItem } from "@/types/dashboard";

type ActivityTimelineProps = {
  items: ActivityItem[];
};

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <div className="relative space-y-5 pl-12">
      <span className="absolute bottom-3 left-5 top-0 w-[3px] rounded-full bg-ink" />
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <article key={item.id} className="relative rounded-doodle-sm border-[3px] border-ink bg-panel-white p-4 shadow-hard">
            <span
              className={`absolute -left-[3.05rem] top-4 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-ink ${
                index === 0 ? "bg-neon" : "bg-panel-white"
              }`}
            >
              {index === 0 ? <span className="h-2 w-2 rounded-full bg-ink" /> : null}
            </span>
            <div className="flex gap-3">
              <Icon aria-hidden className="mt-1 text-neon-dark" size={28} strokeWidth={2.7} />
              <div>
                <h3 className="font-body text-base font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 font-body text-sm leading-6 text-muted-ink">
                  {item.description}
                </p>
                <p className="mt-2 font-body text-xs font-bold text-outline-olive">
                  {item.timestamp}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
