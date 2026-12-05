"use client"

import { FileDropzone } from "@/components/ui/file-dropzone"

export default function FileDropzoneDemo() {
  return (
    <FileDropzone
      className="w-full max-w-md"
      accept="image/*,.pdf"
      maxSize={5 * 1024 * 1024}
      maxFiles={4}
      hint="PNG, JPG or PDF up to 5 MB"
      onFilesChange={(files) => console.log(files)}
    />
  )
}
