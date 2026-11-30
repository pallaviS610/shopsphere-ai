import AssistantChat from "@/features/ai-assistant/AssistantChat";

export const metadata = {
  title: "Shopping Assistant | ShopSphere",
  description: "Get help finding products with ShopSphere's shopping assistant.",
};

export default function AssistantPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <AssistantChat />
    </main>
  );
}