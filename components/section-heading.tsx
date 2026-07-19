import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = "left",
}) => {
  return (
    <div
      className={
        align === "center" ? "text-center" : "text-left"
      }
    >
      {eyebrow && (
        <div className="eyebrow mb-5">{eyebrow}</div>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-bone md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/60">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
