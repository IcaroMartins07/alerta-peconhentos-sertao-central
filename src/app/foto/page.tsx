import type { Metadata } from "next";
import { PhotoArea } from "./_componentes/PhotoArea";
export const metadata: Metadata = { title: "Identificação educativa por foto" };
export default function Page(): React.JSX.Element {
  return <PhotoArea />;
}
