import type { SVGProps } from "react";
import {
  SiExpress,
  SiGit,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRender,
  SiResend,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  LuBot,
  LuBraces,
  LuCreditCard,
  LuDatabase,
  LuFileSearch,
  LuGauge,
  LuGitBranch,
  LuLayers,
  LuSearch,
  LuSparkles,
  LuWebhook,
} from "react-icons/lu";
import type { SkillIcon } from "../content";

/** OpenRouter mark, exported from the Figma file (no Simple Icons equivalent). */
export function OpenRouterIcon({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.778 1.84399V3.76299C16.3987 3.74566 16.0193 3.73499 15.64 3.73099C15.168 3.72566 14.6963 3.73799 14.225 3.76799C12.295 3.89399 10.202 4.49599 8.076 6.00499C5.165 8.07099 5.345 7.95499 3.936 8.75499C3.54 8.97799 2.594 9.32899 1.751 9.55299C0.910003 9.77799 -0.00199672 9.88599 3.28357e-06 9.88599V14.115C3.28357e-06 14.115 0.768003 14.223 1.61 14.448C2.452 14.672 3.399 15.023 3.795 15.247C5.205 16.045 5.023 15.93 7.935 17.997C10.061 19.506 12.155 20.107 14.083 20.233C14.963 20.291 15.799 20.274 16.638 20.238V22.156L23.86 17.988L16.638 13.818V15.994C15.778 16.032 15.027 16.059 14.36 16.015C12.996 15.925 11.943 15.658 10.381 14.55C8.137 12.957 7.515 12.523 6.701 12.042C7.59 11.524 8.15 11.136 10.523 9.45199C12.083 8.34299 13.137 8.07499 14.501 7.98599C15.168 7.94199 15.919 7.96899 16.779 8.00599V10.182L24 6.01399L16.778 1.84399Z" />
    </svg>
  );
}

/**
 * Text arrow (← / →) drawn from Geist Medium's own glyph, so it looks the same on
 * every device and can be centred on the cap height. Sizes with the text (em units).
 */
export function Arrow({ dir = "right", className = "" }: { dir?: "left" | "right"; className?: string }) {
  return (
    <svg
      viewBox="0 0 71 62.2"
      width="0.71em"
      height="0.622em"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d={
          dir === "left"
            ? "M43.6 62.2H31.1L0 31.1L31 0H43.5L12.5 31L43.6 62.2ZM71 25.9V36.3H6.1V25.9H71Z"
            : "M27.4 62.2L58.5 31L27.5 0H40L71 31.1L39.9 62.2H27.4ZM0 25.9H64.9V36.3H0V25.9Z"
        }
      />
    </svg>
  );
}

type IconProps = { size?: number; className?: string };

export function SkillGlyph({ icon, size = 16, className }: IconProps & { icon: SkillIcon }) {
  const p = { size, className, "aria-hidden": true as const };
  switch (icon) {
    case "typescript": return <SiTypescript {...p} />;
    case "javascript": return <SiJavascript {...p} />;
    case "python": return <SiPython {...p} />;
    case "database": return <LuDatabase {...p} />;
    case "nodejs": return <SiNodedotjs {...p} />;
    case "nestjs": return <SiNestjs {...p} />;
    case "express": return <SiExpress {...p} />;
    case "braces": return <LuBraces {...p} />;
    case "jwt": return <SiJsonwebtokens {...p} />;
    case "webhook": return <LuWebhook {...p} />;
    case "layers": return <LuLayers {...p} />;
    case "gauge": return <LuGauge {...p} />;
    case "card": return <LuCreditCard {...p} />;
    case "resend": return <SiResend {...p} />;
    case "filesearch": return <LuFileSearch {...p} />;
    case "openrouter": return <OpenRouterIcon size={size} className={className} />;
    case "gemini": return <SiGooglegemini {...p} />;
    case "sparkles": return <LuSparkles {...p} />;
    case "bot": return <LuBot {...p} />;
    case "search": return <LuSearch {...p} />;
    case "postgresql": return <SiPostgresql {...p} />;
    case "redis": return <SiRedis {...p} />;
    case "supabase": return <SiSupabase {...p} />;
    case "git": return <SiGit {...p} />;
    case "branch": return <LuGitBranch {...p} />;
    case "render": return <SiRender {...p} />;
    case "react": return <SiReact {...p} />;
    case "tailwind": return <SiTailwindcss {...p} />;
    case "html": return <SiHtml5 {...p} />;
  }
}
