import { Demo, labMeta } from "@/components/lab/layout";
import { Catalog } from "@/components/lab/catalog";
export const metadata = labMeta(0);
export default function Page() {
  return (
    <Demo index={0}>
      <Catalog />
    </Demo>
  );
}
