import AppShell from "@/components/AppShell";
import { PennywiseProvider } from "@/lib/store";

export default function Home() {
  return (
    <PennywiseProvider>
      <AppShell />
    </PennywiseProvider>
  );
}
