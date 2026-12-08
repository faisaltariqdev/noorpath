import NativeLanguageLanding, { nativeMetadata } from "@/components/NativeLanguageLanding";
import { getNativePage } from "@/data/nativeLanguagePages";

export const revalidate = false;

const page = getNativePage("/clases-de-coran-online");

export const metadata = nativeMetadata(page);

export default function Page() {
  return <NativeLanguageLanding page={page} />;
}
