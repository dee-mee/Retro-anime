/**
 * Season 1. Fifteen episodes, each a cutscene played the first time its moment comes round
 * in the game: a new game, the first Evolution Fruit, the beast, each region reached or
 * cleared, the classmates met again. Every episode opens on its title card and ends on a
 * "next time" preview, the way a TV anime does.
 *
 * `when` names the moment (see `Episodes.reach`); `scene` is a cutscene script (scenes.js).
 */
export const SEASON = [
  {
    no: 1,
    when: 'start',
    title: 'I Was the Extra One',
    teaser: 'Thirty heroes went to the Royal Capital. One went into the forest.',
    scene: [
      { bg: 'classroom', fx: 'rain' },
      { text: 'Seiran High School. Class 2-B. Sixth period — and the rain will not stop.' },
      { left: 'teacher', who: 'teacher', text: 'Eyes on the board, please. Hikaru, that means you too.' },
      { right: 'hikaru', exprs: { right: 'happy' }, who: 'hikaru', expr: 'happy', text: 'Relax, sensei. I already know the answer. I always do.' },
      { left: 'ayane', who: 'ayane', text: '(…{name}, in the back row, is drawing in the margin again. Nobody ever talks to {name}.)' },
      { left: 'hero', right: null, who: 'hero', text: '(Just three more minutes. Then home, then sleep. Same as every day.)' },
      { fx: 'circle', text: 'Then the floor begins to glow. A golden magic circle spreads under all thirty-one desks.' },
      { left: 'daigo', right: 'hikaru', exprs: { left: 'surprised', right: 'surprised' }, who: 'daigo', expr: 'surprised', text: 'Wh— what the hell?! The floor’s on fire! No — it’s light!' },
      { who: 'hikaru', expr: 'surprised', text: 'Everyone, stay calm! Get to the door!' },
      { fx: 'shake', who: 'ayane', expr: 'surprised', left: 'ayane', right: null, text: 'The door won’t open! {name}! Take my hand—!' },
      { fx: 'flash', bg: 'summon', left: null, right: null, center: null, text: 'Screams. White light. The feeling of falling through the sky forever.' },
      { fx: 'circle', off: true },
      { bg: 'goddess', fx: 'sparkle' },
      { center: 'goddess', exprs: { center: 'happy' }, who: 'goddess', expr: 'happy', text: 'Heroes of another world… welcome to Altheria. I am Celestia, goddess of this land.' },
      { who: 'goddess', text: 'The Demon Lord stirs. Thirty heroes, just as the prophecy fore—' },
      { who: 'goddess', expr: 'surprised', text: '…Thirty-one?' },
      { left: 'hikaru', who: 'hikaru', expr: 'happy', text: 'Ha! It’s the class ghost. Nobody even noticed you were in the room, {name}.' },
      { who: 'goddess', expr: 'sad', text: 'Oh dear. One extra. There is no place for you in the prophecy, I am afraid. And no blessings left to give.' },
      { left: 'ayane', who: 'ayane', expr: 'sad', text: 'Wait! You can’t just— {name}!!' },
      { left: null, who: 'system', text: 'Class 2-B: 30 Heroes registered. Destination: Royal Capital.  ──  1 Extra: no destination found.' },
      { fx: 'flash', bg: 'forest', center: null, text: 'You wake up alone, on wet moss, under trees as tall as buildings.' },
      { fx: 'sparkle', off: true },
      { left: 'hero', exprs: { left: 'surprised' }, who: 'hero', expr: 'surprised', text: 'Where… is this? Hello? HELLO?!' },
      { who: 'system', text: 'Location: the Forbidden Forest. Monster strength: ×100. Recommended level: 80.  Your level: 1.' },
      { who: 'hero', expr: 'sad', text: 'Level… one. No skills. A rusty sword somebody dropped. And I haven’t eaten since lunch.' },
      { who: 'hero', expr: 'determined', text: 'Fine. If nobody’s coming for me… then I’ll survive on my own.' },
      { text: 'Above you, hanging from a crooked tree, a strange fruit is glowing like a little sun.' },
    ],
  },
  {
    no: 2,
    when: 'fruit',
    title: 'The Fruit That Changed Everything',
    teaser: 'Something in the dark is hungry too. Will {name} share the last fruit?',
    scene: [
      { bg: 'forest', fx: 'sparkle' },
      { left: 'hero', who: 'hero', expr: 'surprised', text: 'It’s… sweet. Like honey and sunlight. And — whoa —' },
      { fx: 'flash', who: 'system', text: 'Evolution Fruit consumed. All stats have increased dramatically.' },
      { who: 'system', text: 'Race: Human → Evolved Human. Skill acquired: Fireball.' },
      { left: 'hero', exprs: { left: 'happy' }, who: 'hero', expr: 'happy', text: 'My body feels light. Stronger. Is this… what a blessing feels like?' },
      { who: 'system', text: 'Warning: your growth rate is no longer within normal human parameters.' },
      { who: 'hero', expr: 'determined', text: 'Heh. So the goddess forgot me. Then this forest will be my blessing.' },
      { text: 'Somewhere nearby, something whimpers. A thin, starving sound — like a child crying in the dark.' },
    ],
  },
  {
    no: 3,
    when: 'tamed',
    title: 'A Beast Named {pet}',
    teaser: 'The ground shakes. The lord of the forest has smelled the fruit.',
    scene: [
      { bg: 'night', fx: 'sparkle' },
      { text: 'By the fire that night, the little beast eats from your hand, then curls up against your leg.' },
      { left: 'hero', who: 'hero', expr: 'happy', text: '{pet}. That’s your name now. You and me — we’re both the ones nobody wanted, huh?' },
      { who: 'pet', text: 'Kyuu… kyuu!' },
      { who: 'system', text: 'A bond has formed. {pet} has joined your party. Title acquired: Beast Whisperer.' },
      { who: 'hero', expr: 'sad', text: 'I wonder if Ayane’s okay. If any of them even think about me…' },
      { fx: 'shake', text: 'BOOM. BOOM. The trees bend. Something enormous is walking toward the light of your fire.' },
      { who: 'pet', text: 'Grrrrr…!' },
      { who: 'hero', expr: 'determined', text: 'Stay behind me, {pet}. This time, I’m not running.' },
    ],
  },
  {
    no: 4,
    when: 'forest-clear',
    title: 'Lord of the Forbidden Forest',
    teaser: 'A village, a guild, and a crystal that measures what you are.',
    scene: [
      { bg: 'battle', fx: 'speed' },
      { left: 'hero', exprs: { left: 'determined' }, who: 'hero', expr: 'determined', text: 'HAAAAAAH!!' },
      { fx: 'flash', text: 'The Forest Lord crashes down, and the whole forest falls silent.' },
      { fx: 'speed', off: true, bg: 'forest' },
      { who: 'system', text: 'Forest Lord defeated. Level up! Level up! Level up! Title acquired: The Extra One.' },
      { who: 'hero', expr: 'happy', text: 'We… we did it, {pet}! We actually did it!' },
      { fx: 'sparkle', text: 'At the heart of the woods, the old stone circle hums awake. A portal — pointing toward the human lands.' },
      { who: 'hero', text: 'The Royal Capital is somewhere out there. Hikaru, Ayane, Daigo… the whole class.' },
      { who: 'hero', expr: 'determined', text: 'Let’s go and show them what the “extra one” turned into.' },
    ],
  },
  {
    no: 5,
    when: 'arrive:meadows',
    title: 'Welcome to the Adventurers’ Guild!',
    teaser: 'Old faces at the Watchtower. Not all of them are happy to see you.',
    scene: [
      { bg: 'village', fx: 'petals' },
      { text: 'Windmills. Cherry blossoms. Bread baking somewhere. After the forest, Haru Village feels like a dream.' },
      { left: 'hero', who: 'hero', expr: 'happy', text: 'People… real people! And it smells like food!' },
      { right: 'genzo', who: 'genzo', text: 'Ho! A traveller in strange clothes, walking out of the Forbidden Forest? Either you are very lucky, or very dangerous.' },
      { who: 'genzo', expr: 'happy', text: 'Either way — the Adventurers’ Guild will want to meet you. Ask for Mika.' },
      { bg: 'guild', fx: 'petals', off: true },
      { right: 'mika', exprs: { right: 'happy' }, who: 'mika', expr: 'happy', text: 'Welcome to the Adventurers’ Guild! Here to register? Just put your hand on the measuring crystal~' },
      { who: 'mika', text: 'Everybody starts at Rank F, don’t worry. Even the Chosen Heroes had to— huh?' },
      { fx: 'flash', who: 'mika', expr: 'surprised', text: 'The crystal… is glowing? It’s never done THAT before!' },
      { who: 'hero', expr: 'surprised', text: 'Is that bad? Should I let go?' },
      { who: 'mika', expr: 'happy', text: 'N-no! It’s fine! Probably! Ahaha… Anyway! Your guild card! Rank F, for now.' },
      { who: 'mika', text: 'Oh, by the way — the Kingdom’s thirty summoned Heroes are training at the Old Watchtower. You dress a bit like them, actually.' },
      { who: 'hero', expr: 'determined', text: '…Class 2-B.' },
    ],
  },
  {
    no: 6,
    when: 'meet-classmates',
    title: 'Class 2-B, Reunited',
    teaser: 'Ayane has made a choice. Hikaru will never forgive it.',
    scene: [
      { bg: 'tower' },
      { left: 'hero', right: 'hikaru', exprs: { right: 'surprised' }, who: 'hikaru', expr: 'surprised', text: '{name}?! You’re ALIVE?' },
      { who: 'hikaru', text: 'The goddess said the extra one was… well. Never mind what she said.' },
      { center: 'daigo', who: 'daigo', expr: 'happy', text: 'Heh! The class ghost survived the Forbidden Forest? Bet you hid in a tree the whole time.' },
      { who: 'hero', text: 'Something like that.' },
      { center: null, right: 'ayane', exprs: { right: 'happy' }, who: 'ayane', expr: 'happy', text: '{name}!! I knew it! I told everyone you couldn’t just vanish!' },
      { who: 'ayane', expr: 'sad', text: 'I asked the goddess to send me after you. She said no. I’m… I’m sorry.' },
      { who: 'hero', expr: 'happy', text: 'You don’t need to be sorry, Ayane. You were the only one who reached for my hand.' },
      { right: 'hikaru', who: 'hikaru', expr: 'determined', text: 'Tch. Touching. Listen, {name} — I’m the Chosen Hero. Stay out of the way of the real heroes.' },
      { who: 'hikaru', text: 'And keep your “glowing crystal” rumours to yourself. That thing’s obviously broken.' },
      { left: null, right: null, text: '(He was always the star. Funny — he looks nervous.)' },
    ],
  },
  {
    no: 7,
    when: 'recruit:ayane',
    title: 'The Sage Who Chose the Extra One',
    teaser: 'A slime the size of a castle. The meadows hold their breath.',
    scene: [
      { bg: 'tower', fx: 'petals' },
      { left: 'hero', right: 'ayane', exprs: { right: 'determined' }, who: 'ayane', expr: 'determined', text: 'I’ve decided. I’m coming with you, {name}.' },
      { who: 'hero', expr: 'surprised', text: 'But the Heroes’ party — the Kingdom —' },
      { who: 'ayane', expr: 'happy', text: 'The Kingdom has twenty-nine other heroes. You have one sage. That seems fairer.' },
      { center: 'hikaru', who: 'hikaru', expr: 'hurt', text: 'Ayane! You’re throwing away your place for… for HIM?' },
      { who: 'ayane', text: 'I’m not throwing anything away, Hikaru. I’m choosing.' },
      { center: null, who: 'system', text: 'Ayane (Sage) has joined your party.' },
      { who: 'ayane', expr: 'happy', text: 'Hehe. Don’t make that face. I’ll heal you, you’ll protect me. Deal?' },
      { who: 'hero', expr: 'happy', text: '…Deal.' },
    ],
  },
  {
    no: 8,
    when: 'clear:meadows',
    title: 'King of Slimes',
    teaser: 'Poison in the river of the elves — and the mark of the Demon Lord upon it.',
    scene: [
      { bg: 'battle', fx: 'speed' },
      { left: 'hero', who: 'hero', expr: 'determined', text: 'This is it — the last hit!' },
      { fx: 'flash', text: 'The King Slime bursts into a rain of glittering jelly. The whole meadow cheers.' },
      { fx: 'speed', off: true, bg: 'village', fx2: 'petals' },
      { fx: 'petals' },
      { right: 'mika', who: 'mika', expr: 'happy', text: 'Rank up, rank up! You’re officially the talk of the guild, {name}!' },
      { who: 'mika', text: 'And — um — a letter came. The road south, to the Whispering Jungle, is open. The elves are asking for help.' },
      { right: 'genzo', who: 'genzo', text: 'The Heroes went south too. But the elves asked for you. By name.' },
      { who: 'hero', expr: 'happy', text: 'Then I’d better not keep them waiting.' },
    ],
  },
  {
    no: 9,
    when: 'arrive:jungle',
    title: 'The Poisoned River',
    teaser: 'Two suns, one oasis, and sand that breathes.',
    scene: [
      { bg: 'jungle' },
      { text: 'Thick heat. Birdsong. And a river that runs the wrong colour — a sick, glowing violet.' },
      { right: 'lyra', who: 'lyra', expr: 'determined', text: 'Stop there, human. …You have the scent of the Forbidden Forest on you.' },
      { left: 'hero', who: 'hero', text: 'I lived there for a while. Long story. I hear your river needs help.' },
      { who: 'lyra', expr: 'surprised', text: 'You survived the Forbidden Forest and lived? Then perhaps the spirits were right to whisper your name.' },
      { who: 'lyra', expr: 'sad', text: 'Something is poisoning the water. The Demon Lord’s mark is carved on the rocks upstream. The children are falling ill.' },
      { who: 'hero', expr: 'determined', text: 'Then we find whatever’s doing it, and we stop it.' },
    ],
  },
  {
    no: 10,
    when: 'arrive:desert',
    title: 'Sands of Two Suns',
    teaser: 'A kingdom of snow under siege, and a princess with a sword.',
    scene: [
      { bg: 'desert' },
      { text: 'Endless dunes beneath two suns. A caravan city clings to its oasis like a jewel.' },
      { right: 'zahra', who: 'zahra', expr: 'happy', text: 'So YOU are the one the jungle sings about. I am Zahra, master of this guild. Sit. Drink. Then we talk business.' },
      { left: 'hero', who: 'hero', text: 'Business?' },
      { who: 'zahra', text: 'No caravan has crossed the trade road in weeks. The sand itself is hunting them. Clear the road and the whole city will remember you.' },
      { who: 'zahra', expr: 'determined', text: 'Oh — and your old friends, the Chosen Heroes? They came through last month. They turned back at the first sandstorm.' },
      { who: 'hero', expr: 'determined', text: 'Then I’ll go further than they did.' },
    ],
  },
  {
    no: 11,
    when: 'arrive:tundra',
    title: 'The Princess of Snowhold',
    teaser: 'Hikaru stands before a Titan alone. Will the Chosen Hero fall?',
    scene: [
      { bg: 'snow', fx: 'snow' },
      { text: 'Snow and banners. Snowhold Keep is besieged by the Demon Lord’s vanguard.' },
      { right: 'freya', who: 'freya', expr: 'determined', text: 'Halt! State your name and your sword, stranger — we have no bread for spies.' },
      { left: 'hero', who: 'hero', text: '{name}. Adventurer, Rank — well. Ranked. I came to help.' },
      { who: 'freya', expr: 'surprised', text: 'The one from the jungle? From the desert? …The one the Heroes call “the extra”?' },
      { who: 'freya', expr: 'happy', text: 'Then the extra one is the only one who came. Welcome to Snowhold. I am Freya — and I will fight at your side.' },
    ],
  },
  {
    no: 12,
    when: 'clear:tundra',
    title: 'Hikaru’s Pride',
    teaser: 'Ash falls like snow. At the edge of the Demon Lord’s domain, another otherworlder waits.',
    scene: [
      { bg: 'battle', fx: 'speed' },
      { text: 'The Titan shatters like a glacier. And there, half-buried in the snow behind it, is a familiar face.' },
      { fx: 'speed', off: true, bg: 'snow' },
      { fx: 'snow' },
      { left: 'hero', right: 'hikaru', exprs: { right: 'hurt' }, who: 'hikaru', expr: 'hurt', text: 'Ngh… Don’t… don’t look at me like that.' },
      { who: 'hero', expr: 'surprised', text: 'Hikaru! You came here alone? Where’s your party?' },
      { who: 'hikaru', expr: 'sad', text: 'They went home to the Capital. I didn’t. I had to beat it first. Before you did.' },
      { who: 'hikaru', expr: 'sad', text: 'I’m the Chosen Hero. The goddess picked ME. So why… why is it always you, now?' },
      { who: 'hero', text: 'Because I didn’t have a choice, Hikaru. You did. You could still go home.' },
      { who: 'hero', expr: 'happy', text: 'Or you could stand up, and we could finish this together.' },
      { who: 'hikaru', expr: 'determined', text: '…Tch. Just this once. Don’t get used to it, ghost.' },
      { right: 'freya', who: 'freya', text: 'The Demon Lord’s domain lies beyond the ash. End this, both of you.' },
    ],
  },
  {
    no: 13,
    when: 'arrive:volcanic',
    title: 'Another Otherworlder',
    teaser: 'Zarvok, the Demon Lord. The reason all of you were summoned.',
    scene: [
      { bg: 'volcano' },
      { text: 'Ash falls like snow. This is the Demon Lord’s domain. At the Last Bastion, Saint Aria waits — and someone else.' },
      { right: 'kaito', who: 'kaito', expr: 'happy', text: 'Yo! Black hair, school uniform, terrible luck — you’re from Japan too, aren’t you?' },
      { left: 'hero', who: 'hero', expr: 'surprised', text: 'You’re… another summoned student?' },
      { who: 'kaito', text: 'Summoned ten years ago. Different prophecy, same goddess. They called me “the spare” back then.' },
      { center: 'luna', who: 'luna', expr: 'sad', text: 'And I am the witch who sold her magic to the Demon Lord to keep him alive. Don’t look at me like that. It was worth it.' },
      { who: 'kaito', expr: 'determined', text: 'Zarvok’s curse is killing her. Help me break it, and I’ll help you end him. The spare and the extra. Deal?' },
      { who: 'hero', expr: 'determined', text: 'Deal.' },
    ],
  },
  {
    no: 14,
    when: 'clear:volcanic',
    title: 'Demon Lord Zarvok',
    teaser: 'Final episode — a home above the clouds.',
    scene: [
      { bg: 'battle', fx: 'speed' },
      { center: 'demon', exprs: { center: 'determined' }, who: 'demon', expr: 'determined', text: 'Thirty heroes. Thirty-one. Thirty thousand. It makes no difference. This world belongs to me.' },
      { left: 'hero', who: 'hero', expr: 'determined', text: 'It belongs to the people who live in it. Haru Village. The elves. The caravans. Snowhold.' },
      { right: 'ayane', who: 'ayane', expr: 'determined', text: 'And to the ones who were thrown away!' },
      { right: 'hikaru', who: 'hikaru', expr: 'determined', text: 'Go, {name}! I’ve got your back — for real this time!' },
      { fx: 'flash', who: 'hero', expr: 'determined', text: 'This is for everyone you hurt — HAAAAAAH!!' },
      { fx: 'shake', center: 'demon', exprs: { center: 'hurt' }, who: 'demon', expr: 'hurt', text: 'Impossible… a human… with no blessing…' },
      { fx: 'flash', center: null, left: null, right: null, bg: 'goddess', text: 'Zarvok falls. The sky cracks open with light, and a familiar voice calls your name.' },
      { fx: 'speed', off: true },
      { fx: 'sparkle' },
      { center: 'goddess', who: 'goddess', expr: 'sad', text: '{name}. I gave you nothing. And you saved my world anyway.' },
      { who: 'goddess', expr: 'happy', text: 'I can send you home now, if you wish. Or… there is a place in the sky that has been waiting for someone like you.' },
    ],
  },
  {
    no: 15,
    when: 'arrive:sanctuary',
    title: 'A Slow Life Above the Clouds',
    teaser: '',
    scene: [
      { bg: 'sky', fx: 'petals' },
      { text: 'The Goddess Sanctuary floats above the clouds. Wind chimes. Sunlight. Nothing is trying to kill you.' },
      { left: 'hero', who: 'hero', expr: 'happy', text: 'So this is what peace feels like.' },
      { right: 'ayane', who: 'ayane', expr: 'happy', text: 'Mika is opening a potion shop up here. Tetsu wants a forge. Hikaru says he’s “just visiting”.' },
      { center: 'hikaru', who: 'hikaru', expr: 'happy', text: 'I AM just visiting. …For a while. Maybe a long while.' },
      { center: null, who: 'pet', text: 'Kyuu~!' },
      { center: 'goddess', who: 'goddess', expr: 'happy', text: 'You did it, {name}. Rest. Build. Live the life you were never given.' },
      { text: 'You were the extra one. The one with no blessing and no place in the prophecy.' },
      { text: 'This time, you are living a life you chose.' },
      { card: 'SEASON 1', sub: 'END — thank you for watching!', hold: 3600 },
    ],
  },
]

export const episodeByWhen = (when) => SEASON.find((e) => e.when === when)

/** Watches for the story's moments and plays each episode the first time its moment comes. */
export class Episodes {
  constructor(game, player, save, persist) {
    this.game = game
    this.player = player
    this.save = save
    this.persist = persist
    this.queue = Promise.resolve()
    save.episodes ||= {}
  }

  seen(no) {
    return Boolean(this.save.episodes[no])
  }

  /** Something happened in the story. If an episode is waiting for it, play it (once). */
  reach(when) {
    const ep = episodeByWhen(when)
    if (!ep || this.seen(ep.no)) return Promise.resolve(false)
    this.save.episodes[ep.no] = Date.now()
    this.persist(true)
    return this.play(ep.no)
  }

  /** Play an episode, queued behind any that is already playing. */
  play(no) {
    const run = async () => {
      const ep = SEASON.find((e) => e.no === no)
      if (!ep) return false
      const game = this.game
      const wasPaused = game.paused
      game.paused = true
      game.ui.closeDialog()
      const next = SEASON.find((e) => e.no === no + 1)
      const steps = [{ card: `EPISODE ${ep.no}`, sub: ep.title }, ...ep.scene]
      if (next) steps.push({ card: 'NEXT TIME', sub: `Episode ${next.no} — ${next.title}`, hold: 2200 }, { text: next.teaser })
      await this.player.play(steps)
      game.paused = wasPaused
      return true
    }
    this.queue = this.queue.then(run, run)
    return this.queue
  }
}
