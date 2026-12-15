import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import Header from "../components/Header";
import Tablet from "../components/homepage/tablet";
import { useHelloQuery } from "@luobingo/shared";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const { data, isLoading } = useHelloQuery();
  const styles: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
  };

  return (
    <>
      <Header />
      <main className="demo-center">
        <ol style={styles}>
          <li>
            <Link to="/learn">Get Started</Link>
          </li>

          <li>{isLoading ? <p>Loading...</p> : <p>{data?.message}</p>}</li>
          <li>
            <Tablet />
          </li>
        </ol>
      </main>
    </>
  );
}
