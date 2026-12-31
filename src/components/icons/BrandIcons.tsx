import {
  siCloudflare,
  siFdroid,
  siGithub,
  siGoogleplay,
  siSentry,
  siX,
} from "simple-icons";

interface IconProps {
  size?: number;
  className?: string;
  color?: string;
}

function SimpleIcon({
  path,
  title,
  size = 16,
  className,
  color = "currentColor",
}: IconProps & { path: string; title: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      role="img"
      aria-label={title}
    >
      <path d={path} />
    </svg>
  );
}

export function SentryIcon({ size = 20, className, color }: IconProps) {
  return (
    <SimpleIcon
      path={siSentry.path}
      title={siSentry.title}
      size={size}
      className={className}
      color={color ?? `#${siSentry.hex}`}
    />
  );
}

export function CloudflareIcon({ size = 24, className, color }: IconProps) {
  return (
    <SimpleIcon
      path={siCloudflare.path}
      title={siCloudflare.title}
      size={size}
      className={className}
      color={color ?? `#${siCloudflare.hex}`}
    />
  );
}

export function GooglePlayIcon({ size = 15, className, color }: IconProps) {
  return (
    <SimpleIcon
      path={siGoogleplay.path}
      title={siGoogleplay.title}
      size={size}
      className={className}
      color={color ?? "currentColor"}
    />
  );
}

export function FDroidIcon({ size = 15, className, color }: IconProps) {
  return (
    <SimpleIcon
      path={siFdroid.path}
      title={siFdroid.title}
      size={size}
      className={className}
      color={color ?? "currentColor"}
    />
  );
}

export function XIcon({ size = 14, className, color }: IconProps) {
  return (
    <SimpleIcon
      path={siX.path}
      title={siX.title}
      size={size}
      className={className}
      color={color ?? "currentColor"}
    />
  );
}

export function OfficialGithubIcon({ size = 16, className, color }: IconProps) {
  return (
    <SimpleIcon
      path={siGithub.path}
      title={siGithub.title}
      size={size}
      className={className}
      color={color ?? "currentColor"}
    />
  );
}
