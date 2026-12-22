import { tasty } from '@tenphi/tasty';

// Tags are quiet text: they describe, they don't act.
const TagsEl = tasty({
  as: 'p',
  styles: {
    preset: 't3',
    color: '#text-soft',
  },
});

export default function Tags({ tags }: { tags: string[] }) {
  return <TagsEl>{tags.join(', ')}</TagsEl>;
}
