import { createFileRoute, Link } from "@tanstack/react-router";
import Header from "../components/Header";
import { useHelloQuery } from "@luobingo/shared";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const { data, isLoading } = useHelloQuery();

  return (
    <>
      <Header />
      <main className="demo-center">
        <Link to="/learn">Get Started</Link>
        {isLoading ? <p>Loading...</p> : <p>{data?.message}</p>}
      </main>
    </>
  );
}
