import { site } from "@/data/site";

type PdfDownloadProps = {
  pdf: string;
  pdfs?: {
    label: string;
    path: string;
  }[];
};

export default function PdfDownload({}: PdfDownloadProps) {
  return (
    <section className="mt-20">
      <h2 className="text-3xl font-bold">建案完整型錄</h2>
      <p className="mt-4 leading-7 text-gray-600">
        完整型錄、最新價格表與可售戶別檔案較大，加 LINE ID：angra308
        索取，我直接傳給你，順便幫你確認目前可售戶型。
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <a
          href={site.personalLine}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-emerald-600 px-8 py-4 text-white"
        >
          加 LINE 索取型錄（angra308）
        </a>
      </div>
    </section>
  );
}
