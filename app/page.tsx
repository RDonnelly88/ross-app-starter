import { Spark } from "@/components/spark";
import { MAIN, PageHead } from "@/components/ui";
import { ABOUT, NAME } from "@/lib/site";

export default function Home() {
  return (
    <main className={MAIN}>
      <PageHead title={NAME} help={ABOUT} />
      <Spark />
    </main>
  );
}
