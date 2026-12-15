import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/learn")({
  component: learn,
});

function learn() {
  return (
    <div className="flex flex-col items-center p-8 text-center">
      <div className="rounded-2xl p-6">
        <h1 className="mb-2 text-2xl font-bold">Lessons Under Development</h1>
        <p className="mb-6 opacity-80">Check demo exercises.</p>
        <div className="flex flex-col justify-center gap-4 w-full max-w-xs mx-auto">
          <Link to="/demo" className="w-full">
            <Button variant="primary" className="w-full">
              Start
            </Button>
          </Link>
          <Link to="/buttons" className="w-full">
            <Button variant="secondary" className="w-full">
              Buttons page
            </Button>
          </Link>
          <Link to="/test" className="w-full">
            <Button variant="destructive" className="w-full">
              Test page
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
