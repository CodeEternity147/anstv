import type { MouseEventHandler } from "react";
import { Icon } from "@/components/icons";

const resumeFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeS0acTbngHoRga5OeEXQjv7Z5BnpG4od4h2TfVm6dORS_-jw/viewform";

export function ResumeCta({
  className,
  onClick,
}: {
  className: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a
      className={`button button-indigo ${className}`}
      href={resumeFormUrl}
      onClick={onClick}
      rel="noopener noreferrer"
      target="_blank"
    >
      Submit Your Resume <Icon className="size-4" name="arrow" />
    </a>
  );
}
