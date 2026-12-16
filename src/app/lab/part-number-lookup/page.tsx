import { Demo, labMeta } from "@/components/lab/layout";
import { Lookup } from "@/components/lab/lookup";
export const metadata = labMeta(2);
export default function Page() {
  return (
    <Demo index={2}>
      <Lookup />
    </Demo>
  );
}
