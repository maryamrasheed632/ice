// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-800 mb-4">
Ice Cream
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/ice.cream.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-black-600 text-center max-w-lg">
 The origins of ice cream, sorbet and other chilled dairy treats are difficult to pin down—but span back to antiquity. According to popular legend, ice cream was invented by the ancient Chinese, brought to Italy by Marco Polo, to France by Catherine de Medici, and thence to America by Thomas Jefferson.
      </p>
    </main>
  );
}