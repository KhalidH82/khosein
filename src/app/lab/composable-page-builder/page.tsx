import { Demo, labMeta } from "@/components/lab/layout";
import { Builder } from "@/components/lab/builder";
export const metadata = labMeta(1);
export default function Page() {
  return (
    <Demo index={1}>
      <Builder />
    </Demo>
  );
}
