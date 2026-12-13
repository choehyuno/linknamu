"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

type ClickCount = { id: string; clicks: number };

export default function LinkList({ links }: Props) {
  // 서버에서 받은 클릭 수 (받기 전에는 비어 있어 0회로 보입니다)
  const [serverCounts, setServerCounts] = useState<Record<string, number>>({});
  // 이 화면에서 누른 횟수. 서버 값이 늦게 도착해도 덮어써지지 않도록 따로 더합니다.
  const [localClicks, setLocalClicks] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`클릭 수 조회 실패 (${res.status})`);
        return res.json() as Promise<ClickCount[]>;
      })
      .then((data) => {
        setServerCounts(Object.fromEntries(data.map((item) => [item.id, item.clicks])));
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        // 조회에 실패해도 링크는 그대로 쓸 수 있도록 0회 표시를 유지합니다.
        console.error(err);
      });

    return () => controller.abort();
  }, []);

  const handleClick = (id: string) => {
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={(serverCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0)}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
