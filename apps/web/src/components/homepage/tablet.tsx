import type { ReactNode } from "react";

export interface TabletProps {
  children?: ReactNode;
}

export default function Tablet({ children }: TabletProps) {
  return (
    <div className="w-full h-[200px] flex-1 flex flex-col">
      {children ?? "Hi this is tablet"}
    </div>
  );
}
