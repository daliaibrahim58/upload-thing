"use client";

import { UploadDropzone } from "../../utils/uploadthing";
import { useState } from "react";
import Link from "next/link";
import { ClientUploadedFileData } from "uploadthing/types";

type Res = ClientUploadedFileData<{ uploadedBy: string }>[];

export default function ExampleDnD() {
  const [files, setFiles] = useState<Res>([]);

  const title = files.length ? (
    <>
      <p className="text-lg font-semibold text-green-600">
        ✅ Upload complete!
      </p>
      <p className="mt-1 text-sm text-gray-600">
        {files.length} file(s) uploaded
      </p>
    </>
  ) : null;

  const fileList = (
    <div className="mt-6 w-full max-w-md bg-white shadow-md rounded-lg p-6">
      {title}
      <ul className="mt-4 space-y-3">
        {files.map((file) => (
          <li key={file.ufsUrl}>
            <Link
              href={file.ufsUrl}
              target="_blank"
              className="block truncate text-blue-600 hover:underline text-sm"
            >
              {file.ufsUrl}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">
        📂 Drag & Drop Upload
      </h1>

      <UploadDropzone
        endpoint="mediaPost"
        config={{ mode: "auto", appendOnPaste: true }}
        onClientUploadComplete={(res) => {
          setFiles((prev) => [...prev, ...res]);
          console.log("Upload complete:", res);
        }}
        onUploadError={(error: Error) => alert(`ERROR! ${error.message}`)}
        onUploadBegin={(name) => console.log("Uploading:", name)}
        onDrop={(acceptedFiles) => console.log("Dropped files:", acceptedFiles)}
        className="w-full max-w-md h-60 border-2 border-dashed border-gray-400 bg-white/70 backdrop-blur-sm rounded-xl flex items-center justify-center text-gray-700 hover:border-purple-500 transition-colors duration-200 cursor-pointer"
      />

      {files.length > 0 && fileList}
    </main>
  );
}
