"use client";

import { UploadButton } from "../../utils/uploadthing";
import { useState } from "react";
import Link from "next/link";
import { ClientUploadedFileData } from "uploadthing/types";

type Res = ClientUploadedFileData<{ uploadedBy: string }>[];

export default function ExampleUploader() {
  const [images, setImages] = useState<Res>([]);

  const title = images.length ? (
    <>
      <p className="text-lg font-semibold text-green-600">
        ✅ Upload complete!
      </p>
      <p className="mt-1 text-sm text-gray-600">
        {images.length} file(s) uploaded
      </p>
    </>
  ) : null;

  const imgList = (
    <div className="mt-6 w-full max-w-md bg-white shadow-md rounded-lg p-6">
      {title}
      <ul className="mt-4 space-y-3">
        {images.map((image) => (
          <li key={image.ufsUrl}>
            <Link
              href={image.ufsUrl}
              target="_blank"
              className="block truncate text-blue-600 hover:underline text-sm"
            >
              {image.ufsUrl}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">
        📤 Upload Your Images
      </h1>

      <UploadButton
        endpoint="imageUploader"
        onClientUploadComplete={(res: Res) => {
          if (res) {
            setImages(res);
            const json = JSON.stringify(res);
            console.log("Files: ", json);
          }
        }}
        onUploadError={(error: Error) => {
          alert(`ERROR! ${error.message}`);
        }}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200"
      />

      {images.length > 0 && imgList}
    </main>
  );
}
