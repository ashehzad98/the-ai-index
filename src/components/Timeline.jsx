import { Fragment } from "react";
import { timelineData } from "../data/timelineData";
import TimelineCard from "./TimelineCard";

export default function Timeline() {
  const items = [...timelineData].reverse();

  return (
    <div className="max-w-[820px] mx-auto px-6 pb-28">
      {items.map((item, index) => (
        <Fragment key={item.id}>
          <TimelineCard item={item} index={index} />

          {index < items.length - 1 && (
            <div className="flex justify-center">
              <div
                className="w-px h-10"
                style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.04))" }}
              />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
