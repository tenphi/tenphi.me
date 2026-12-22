import { tasty } from '@tenphi/tasty';
import type { CollectionEntry } from 'astro:content';
import readingTime from 'reading-time';
import { formatDate, isoDate } from '../lib/format-date';

const List = tasty({
  as: 'div',
  styles: {
    display: 'flex',
    flow: 'column',
    border: '1bw solid #border bottom',
  },
});

const Post = tasty({
  as: 'article',
  styles: {
    position: 'relative',
    display: 'grid',
    gridColumns: {
      '': '19x minmax(0, 1fr)',
      '@mobile': 'minmax(0, 1fr)',
    },
    gap: {
      '': '4x',
      '@mobile': '1x',
    },
    padding: '3.5x 0',
    border: '1bw solid #border top',

    Meta: {
      viewTransitionName: '$meta-transition',
      display: 'flex',
      flow: {
        '': 'column',
        '@mobile': 'row',
      },
      gap: {
        '': '.25x',
        '@mobile': '1.5x',
      },
      // Sits on the title's first line.
      padding: {
        '': '.5x top',
        '@mobile': '0',
      },
      preset: 'nav',
      color: '#text-soft',
    },
    Body: {
      display: 'flex',
      flow: 'column',
      gap: '1x',
      width: 'max 80x',
    },
    Title: {
      viewTransitionName: '$title-transition',
      preset: 'h3',
    },
    TitleLink: {
      $: 'Title > a',
      color: {
        '': '#text',
        ':hover': '#accent-text',
      },
      textDecoration: 'none',
      transition: 'color',
    },
    // The whole row opens the post.
    HitArea: {
      $: 'Title > a::after',
      content: '""',
      position: 'absolute',
      inset: 0,
    },
    Description: {
      preset: 't2',
      color: '#text-soft',
    },
  },
  elements: {
    Meta: 'div',
    Body: 'div',
    Title: 'h3',
    Description: 'p',
  },
});

interface PostListProps {
  posts: CollectionEntry<'blog'>[];
}

/** Posts one under another, split by hairlines. */
export default function PostList({ posts }: PostListProps) {
  return (
    <List>
      {posts.map(({ id, body, data }) => (
        <Post
          key={id}
          tokens={{
            '$meta-transition': `meta-${id}`,
            '$title-transition': `title-${id}`,
          }}
        >
          <Post.Meta>
            <time dateTime={isoDate(data.date)}>{formatDate(data.date)}</time>
            <span>{readingTime(body ?? '').text}</span>
          </Post.Meta>
          <Post.Body>
            <Post.Title>
              <a href={`/blog/${id}`}>{data.title}</a>
            </Post.Title>
            <Post.Description>{data.description}</Post.Description>
          </Post.Body>
        </Post>
      ))}
    </List>
  );
}
