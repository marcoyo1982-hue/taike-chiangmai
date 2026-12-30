import Image from "next/image";
import { site } from "@/data/site";

export default function AboutMe() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">

        {/* 左邊照片 */}
        <div className="flex justify-center">
          <Image
            src="/images/about/taike-v2.jpg"
            alt="台客 Marco"
            width={420}
            height={460}
            className="h-[520px] w-full rounded-3xl object-cover object-top shadow-xl"
          />
        </div>

        {/* 右邊文字 */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            ABOUT ME
          </p>

          <h2 className="mt-4 text-5xl font-bold leading-tight text-gray-900">
            我是台客 Marco，
            <br />
            在清邁生活 8 年的台灣房產顧問
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-600">
            台客在清邁是專門服務台灣人的清邁生活與房產品牌，由 Marco 經營。
            我在清邁生活 8 年，並在當地成立公司，協助華人朋友處理清邁房產買賣、
            法規諮詢與後續代管，讓你買房之後不變成海外房產孤兒。
          </p>

          <p className="mt-4 text-lg leading-9 text-gray-600">
            我曾接受 TVBS《全球 Focus》專訪，也受工商時報平面報導專訪，
            分享台灣人到清邁置產與長住的實際經驗。
          </p>

          <p className="mt-4 text-lg leading-9 text-gray-600">
            除了房產，我每天把看到的清邁分享給台灣人：從街邊小吃、特色咖啡館，
            到在地生活與文化差異。這個網站的文章，都是我親自吃過、走過、查證過的紀錄。
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">

            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-stone-100 p-4 text-center transition hover:bg-emerald-600 hover:text-white"
            >
              📘 Facebook
            </a>

            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-stone-100 p-4 text-center transition hover:bg-emerald-600 hover:text-white"
            >
              📷 Instagram
            </a>

            <a
              href={site.threads}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-stone-100 p-4 text-center transition hover:bg-emerald-600 hover:text-white"
            >
              🧵 Threads
            </a>

            <a
              href={site.lineCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-stone-100 p-4 text-center transition hover:bg-emerald-600 hover:text-white"
            >
              💬 LINE 社群
            </a>

          </div>

        </div>

      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-10 px-6 md:grid-cols-2">
        <div>
          <h3 className="text-3xl font-bold text-gray-900">台客在清邁提供什麼服務？</h3>
          <ul className="mt-6 space-y-4 text-lg leading-9 text-gray-600">
            <li>🏠 清邁公寓買賣諮詢：依預算、自住或長住用途，比較建案與生活圈</li>
            <li>📋 購屋法規諮詢：外國人配額、付款流程、交屋前確認事項</li>
            <li>🔑 房產代管：交屋後的出租與管理協助</li>
            <li>🍜 清邁生活攻略：美食、交通、景點與長住資訊</li>
          </ul>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-gray-900">怎麼聯絡台客在清邁？</h3>
          <p className="mt-6 text-lg leading-9 text-gray-600">
            LINE ID：angra308（WeChat ID 同為 angra308）
            <br />
            Facebook 粉專「台客在清邁」、Instagram 與 Threads 帳號都是
            taiwanese_in_chiangmai。
          </p>
        </div>
      </div>
    </section>
  );
}
