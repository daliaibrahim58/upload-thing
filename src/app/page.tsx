import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="flex gap-8 ">
          <Link href="/upload-button">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-green-700">
              Upload Button
            </button>
          </Link>
          <Link href="/upload-dnd">
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Upload Drag n Drop
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
