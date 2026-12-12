export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 제목 앞에 표시할 이모지 (선택) */
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 경로 또는 next.config에 허용된 외부 URL. 비워두면 이름 첫 글자가 표시됩니다. */
  imageUrl?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 실제 정보·사진·링크로 바꿔주세요.
export const profile: Profile = {
  name: "최현호",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "/profile.jpg",
  links: [
    { id: "github", emoji: "🐙", title: "깃허브", url: "https://github.com/choehyuno/" },
    { id: "blog", emoji: "✍️", title: "블로그", url: "https://www.instagram.com/choehyuno/" },
    { id: "email", emoji: "📬", title: "이메일", url: "mailto:choehyuno@gmail.com" },
  ],
};
