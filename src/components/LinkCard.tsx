"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 화면에 보여 줄 클릭 수 */
  clicks: number;
  /** 클릭이 기록될 때 호출됩니다. (화면의 숫자를 바로 1 올리기 위해) */
  onClick?: () => void;
};

export default function LinkCard({ link, clicks, onClick }: Props) {
  // 새 탭이 열리는 것을 막지 않도록 sendBeacon으로 클릭을 조용히 기록합니다.
  const recordClick = () => {
    onClick?.();
    const url = `/api/clicks/${encodeURIComponent(link.id)}`;
    if (!navigator.sendBeacon?.(url)) {
      fetch(url, { method: "POST", keepalive: true }).catch(() => {});
    }
  };

  // mailto: 링크는 새 탭 대신 메일 앱을 바로 엽니다.
  const isExternal = !link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={recordClick}
      onAuxClick={(e) => e.button === 1 && recordClick()}
      className="relative flex w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-14 py-[1.125rem] text-center text-[0.97rem] font-medium shadow-[0_1px_2px_rgba(120,70,40,0.06),0_10px_30px_-14px_rgba(120,70,40,0.3)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_1px_2px_rgba(120,70,40,0.06),0_14px_34px_-14px_rgba(120,70,40,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      {link.emoji && (
        <span aria-hidden className="absolute left-5 text-lg">
          {link.emoji}
        </span>
      )}
      {link.title}
      <span className="absolute right-5 text-xs font-normal tabular-nums text-stone-400 dark:text-stone-500"
      >
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
