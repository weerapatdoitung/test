import { createUploadthing, type FileRouter } from "uploadthing/next";
 
const f = createUploadthing();
 
export const ourFileRouter = {
  // สร้าง Route สำหรับอัปโหลดรูปภาพ
  imageUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .onUploadComplete(async ({ metadata, file }) => {
      // โค้ดส่วนนี้จะทำงานเมื่ออัปโหลดเสร็จ (บน Server)
      console.log("Upload complete for userId:", metadata);
      console.log("file url", file.url);
 
      // ส่ง URL กลับไปให้หน้าเว็บ
      return { uploadedBy: "user", url: file.url };
    }),
} satisfies FileRouter;
 
export type OurFileRouter = typeof ourFileRouter;