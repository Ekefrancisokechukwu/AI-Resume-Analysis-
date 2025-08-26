"use client";

import { Upload as UploadIcon } from "lucide-react";

const Upload = () => {
  return (
    <div className="">
      <div className="w-[35rem] mx-auto">
        <div className="bg-white relative group rounded-3xl  h-[13rem] p-4  mt-10 shadow">
          <input
            type="file"
            accept="application/pdf,.doc,.docx"
            className="absolute inset-0 opacity-0"
          />
          <div className=" border-dashed border grid place-items-center border-gray-200 h-full rounded-xl w-full">
            <div>
              <div className="grid place-items-center">
                <UploadIcon className="text-neutral-400 group-hover:opacity-100 transition-opacity duration-300 opacity-50" />
              </div>
              <p className="text-neutral-400 mt-4">
                Drag and Drop files here or click to upload
              </p>
            </div>
          </div>
        </div>

        <button className="w-full font-semibold bg-radial-[at_52%_-52%] from-zinc-950/70 to-zinc-950/95 shadow-md inset-shadow-2xs inset-shadow-white/25 transition-[filter] duration-200 hover:brightness-125 active:brightness-95  border-zinc-950 border px-5 text-sm  py-1 h-9 inline-flex items-center justify-center mt-5 text-neutral-300 rounded-lg">
          Start Analyzing
        </button>
      </div>
    </div>
  );
};
export default Upload;
