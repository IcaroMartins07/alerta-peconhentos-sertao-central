import type { Metadata } from "next";
import { ChatArea } from "./_componentes/ChatArea";
export const metadata: Metadata = { title: "Dúvidas sobre animais" };
export default function Page(): React.JSX.Element {
  return <ChatArea />;
}
