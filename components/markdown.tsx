import type { Element, Root } from 'hast'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeRaw from 'rehype-raw'
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { ResponsiveImage } from '@/components/responsive-image'

// Preserve existing linked figures and make local diagrams inspectable at full resolution.
function linkFigures() {
  function visit(parent: Root | Element) {
    parent.children.forEach((child, index) => {
      if (child.type !== 'element' || child.tagName === 'a') return
      const src = child.properties.src
      if (child.tagName === 'img' && typeof src === 'string' && src.startsWith('/images/')) {
        parent.children[index] = {
          type: 'element', tagName: 'a',
          properties: { href: src, className: ['full-figure'], title: 'Open full-size image' },
          children: [child],
        }
      } else visit(child)
    })
  }
  return visit
}

function fallbackImageAlt(src?: string) {
  if (!src) return 'Content image'

  const rawName = src.split('/').pop()?.split('?')[0]?.split('#')[0] ?? 'content-image'
  const withoutExtension = rawName.replace(/\.[a-z0-9]+$/i, '')
  const cleaned = withoutExtension.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()

  if (!cleaned) return 'Content image'
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
}

function resolveImageAlt(alt: string | undefined, src?: string) {
  const normalized = alt?.trim()
  if (normalized && !/^(alt[_ -]?text|image)$/i.test(normalized)) return normalized
  return fallbackImageAlt(src)
}

export function Markdown({ content, className }: { content: string; className?: string }) {
  return (
    <div className={`prose prose-neutral max-w-none ${className ?? ''}`.trim()}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[
          rehypeRaw,
          linkFigures,
          rehypeKatex,
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: 'append' }],
        ]}
        components={{
          iframe: (props) => (
            <div className="media-frame my-8 aspect-video">
              <iframe {...props} title={props.title || 'Embedded content'} className="h-full w-full" />
            </div>
          ),
          img: (props) => (
            <ResponsiveImage
              src={typeof props.src === 'string' ? props.src : ''}
              alt={resolveImageAlt(props.alt, typeof props.src === 'string' ? props.src : undefined)}
              className="my-8 h-auto w-full"
              sizes="(max-width: 1024px) 92vw, 64rem"
              loading="lazy"
            />
          ),
          a: (props) => <a {...props} target={String(props.href).startsWith('http') ? '_blank' : undefined} rel="noreferrer" />,
          h1: (props) => <h2 {...props} className="group scroll-mt-28" />,
          h2: (props) => <h2 {...props} className="group scroll-mt-28" />,
          h3: (props) => <h3 {...props} className="group scroll-mt-28" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
