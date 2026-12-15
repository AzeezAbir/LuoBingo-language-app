import { Button } from "../components/ui/button";
import { createFileRoute } from "@tanstack/react-router";

import Close from "../components/B/Close";


export const Route = createFileRoute("/buttons")({
  component: RouteComponent,
});

// show added or removed code lines in agy

function RouteComponent() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="flex items-center gap-2 text-xl font-bold">
        <Close />
        Buttons
      </h1>
      <div className="p-4 space-y-4 flex flex-col w-full max-w-[280px] gap-4 items-stretch justify-center">
        <Button variant="default" className="w-full">Default</Button>
        <Button variant="primary" className="w-full">Primary</Button>
        <Button variant="secondary" className="w-full">Secondary</Button>
        <Button variant="destructive" className="w-full">Destructive</Button>
        <Button variant="outline" className="w-full">Primary Outline</Button>
        <Button variant="disabled" disabled className="w-full">Disabled</Button>
        <Button variant="link" className="w-full">Link</Button>
        <Button variant="premium" className="w-full">Premium</Button>
        <Button variant="card" className="w-full">Card</Button>
      </div>
    </div>
  );
}
