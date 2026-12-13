import { culturas } from "@/data/culturas";
import { Linea } from "@/components/Linea";
import { Pie } from "@/components/Pie";
import { Portada } from "@/components/Portada";

export default function Page() {
  return (
    <main>
      <Portada />
      <Linea culturas={culturas} />
      <Pie />
    </main>
  );
}
