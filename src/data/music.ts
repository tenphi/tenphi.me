/** Lilium, the one piece on the hobbies page, and its two editions. */
export const lilium = {
  title: 'Lilium',
  subtitle: 'The opening theme of Elfen Lied',
  about:
    'Lilium was written as sacred music. I keep coming back to it, and I have made two editions: one for solo guitar, and one for choir.',
  credits: [
    { role: 'Music', text: 'Kayo Konishi & Yukio Kondo (MOKA☆)' },
    {
      role: 'From',
      text: 'the anime Elfen Lied (2004), based on the manga by Lynn Okamoto',
    },
    {
      role: 'Guitar arrangement and tablature',
      text: 'Daniel Asbun',
      href: 'https://www.youtube.com/MrAsbun',
    },
    {
      role: 'Choir arrangement, transcription and editing',
      text: 'Andrey Yamanov',
    },
  ],
  guitar: {
    title: 'Solo classical guitar',
    facts: ['Standard notation and tablature', 'E minor'],
    about:
      'Daniel Asbun’s arrangement lets the guitar carry all of it: the melody sings on top while the accompaniment flows underneath, from gentle open arpeggios in the verses to running sixteenths and shimmering triplets in the Kyrie.',
    details: [
      'The full arrangement and tablature by Daniel Asbun, transcribed note for note.',
      'Dynamics throughout, from a hushed pp in the middle section to an f at the second Kyrie, with crescendos and diminuendos that follow the shape of the song.',
      'Gentle tempo flexibility: rit. and a tempo at the joins between sections, and a fermata on the final chord.',
      'A few quick rolled chords for a more natural, guitaristic sound.',
      'One small voicing change in bar 35: the bass moves from G to F♯ on beat 4.',
    ],
    /**
     * The score's path in `public/`, such as '/music/lilium-guitar.pdf'. The
     * download button shows once it's set.
     */
    pdf: undefined as string | undefined,
  },
  choir: {
    title: 'Choir and classical guitar',
    facts: ['Soprano, alto, tenor, bass and guitar', 'about 3:40'],
    about:
      'My arrangement for four voices, over Daniel Asbun’s guitar part. The score plays in the browser on MuseScore.',
    href: 'https://musescore.com/user/211876/scores/2985881',
  },
};
