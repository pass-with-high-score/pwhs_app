import { OfficialGithubIcon } from "./BrandIcons";

interface GithubIconProps {
  size?: number;
  className?: string;
}

export default function GithubIcon({ size = 16, className }: GithubIconProps) {
  return <OfficialGithubIcon size={size} className={className} />;
}
