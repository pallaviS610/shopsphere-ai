
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAssistantResponse } from "@/services/assistantService";
import { formatInr } from "@/lib/currency";

const STARTER_PROMPTS = [
  "Show me smartphones under 30000",
  "Find highly rated headphones",
  "Show me laptops",
];

const STORAGE_KEY = "shopsphere-assistant-session";

const INITIAL_MESSAGE = {
  role: "assistant",
  text: "Hi! I'm your ShopSphere shopping assistant. Tell me what you're looking for!",
};

export default function AssistantChat() {
  const [input, setInput] = useState("");
  const [previousIntent, setPreviousIntent] = useState(null);
  const [previousProducts, setPreviousProducts] = useState([]);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Session restoration runs after mounting because sessionStorage
  // is only available in the browser. The state updates are intentional.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const savedSession = sessionStorage.getItem(STORAGE_KEY);

      if (savedSession) {
        const session = JSON.parse(savedSession);

        if (Array.isArray(session.messages)) {
          setMessages(session.messages);
        }

        setPreviousIntent(session.previousIntent ?? null);
        setPreviousProducts(
          Array.isArray(session.previousProducts)
            ? session.previousProducts
            : []
        );
      }
    } catch (error) {
      console.error("Could not restore assistant session:", error);
    }

    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!hydrated) return;

    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          messages,
          previousIntent,
          previousProducts,
        })
      );
    } catch (error) {
      console.error("Could not save assistant session:", error);
    }
  }, [messages, previousIntent, previousProducts, hydrated]);

  function handleClearChat() {
    if (loading) return;

    setMessages([INITIAL_MESSAGE]);
    setPreviousIntent(null);
    setPreviousProducts([]);
    setInput("");

    sessionStorage.removeItem(STORAGE_KEY);
  }

  async function sendMessage(message) {
    const text = message.trim();

    if (!text || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await getAssistantResponse(
        text,
        previousIntent,
        previousProducts
      );

      if (response.intent) {
        setPreviousIntent(response.intent);
        setPreviousProducts(response.products);
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: response.message,
          products: response.products,
        },
      ]);
    } catch (error) {
      console.error("Assistant chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSend(event) {
    event.preventDefault();
    await sendMessage(input);
  }

  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col rounded-xl border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b pb-3">
        <div>
          <h1 className="text-2xl font-bold">ShopSphere Assistant</h1>
          <p className="text-sm text-gray-500">
            Rule-based shopping assistant
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearChat}
          disabled={loading || messages.length === 1}
          className="shrink-0 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear Chat
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto py-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[95%] rounded-xl p-3 ${
              message.role === "user"
                ? "ml-auto bg-blue-600 text-white"
                : "mr-auto bg-gray-100 text-gray-900"
            }`}
          >
            <p className="whitespace-pre-line">{message.text}</p>

            {message.products?.length > 0 && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {message.products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="rounded-lg border bg-white p-3 text-gray-900 transition hover:shadow-md"
                  >
                    <div className="relative mb-2 h-40 w-full">
                      <Image
                        src={product.thumbnail || product.images?.[0]}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 90vw, 300px"
                        className="object-contain"
                      />
                    </div>

                    <h3 className="font-semibold">{product.title}</h3>

                    <p className="mt-1 font-medium text-indigo-600">
                      {formatInr(product.price)}
                    </p>

                    <p className="text-sm text-gray-600">
                      Rating: {product.rating ?? "Not available"} ⭐
                    </p>

                    <p className="mt-2 text-sm text-indigo-600">
                      View Product →
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        {messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-600">
              Try asking:
            </p>

            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-indigo-200 px-3 py-2 text-sm text-indigo-700 transition hover:bg-indigo-50 disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <p className="text-sm text-gray-500">
            Finding products...
          </p>
        )}
      </div>

      <form onSubmit={handleSend} className="flex gap-2 border-t pt-3">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Tell me what you're looking for..."
          className="min-w-0 flex-1 rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}
