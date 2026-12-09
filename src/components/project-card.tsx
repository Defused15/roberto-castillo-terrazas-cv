import type React from 'react';
import Image from 'next/image';
import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardTitle,
} from './ui/card';
import {Badge} from './ui/badge';
import {GitHubIcon} from './icons';
import {track} from '@/lib/analytics';

interface Props {
  title: string;
  description: string;
  tags: readonly string[];
  link?: string;
  linkLabel?: string;
  githubLink?: string;
  githubLabel?: string;
  /** Extra line under the description, e.g. the live test badge. */
  footer?: React.ReactNode;
  /** A real screenshot of the project; screen only, the printed CV stays text. */
  image?: {src: string; alt: string};
}

function getCleanLink(link: string) {
  return link.replace(/^https?:\/\//i, '').replace(/^www\./i, '');
}

export function ProjectCard({
  title,
  description,
  tags,
  link,
  linkLabel,
  githubLink,
  githubLabel = 'GitHub repo',
  footer,
  image,
}: Props) {
  const printedLink = linkLabel || (link && getCleanLink(link));

  return (
    <Card className="flex flex-col overflow-hidden border border-muted p-3">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={960}
          height={600}
          sizes="(min-width: 768px) 360px, 100vw"
          className="mb-3 aspect-[16/10] w-full rounded-sm border object-cover object-top print:hidden"
        />
      ) : null}
      <CardHeader>
        <div className="space-y-1">
          <CardTitle>
            <div className="inline-flex items-center gap-2">
              {link ? (
                <a
                  href={link}
                  onClick={() => track('project_link', {project: title})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {title}
                </a>
              ) : (
                title
              )}
              {githubLink && (
                <a
                  href={githubLink}
                  onClick={() => track('project_repo', {project: title})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-xs font-normal text-muted-foreground transition-colors hover:text-foreground hover:underline"
                >
                  <GitHubIcon className="size-3" />
                  <span>{githubLabel}</span>
                </a>
              )}
            </div>
          </CardTitle>

          {printedLink ? (
            <div className="hidden text-xs underline print:block">
              {printedLink}
            </div>
          ) : null}

          <CardDescription className="print:text-[10px]">
            {description}
          </CardDescription>
          {footer}
        </div>
      </CardHeader>

      <CardContent className="mt-auto flex">
        <div className="mt-2 flex flex-wrap gap-1">
          {tags.map(tag => (
            <Badge
              className="print:px-1 print:py-0.5 print:text-[8px] print:leading-tight"
              size="sm"
              variant="secondary"
              key={tag}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
