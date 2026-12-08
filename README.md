# Lumi: web prototype

A playable prototype of **Lumi**, a tablet game for non-speaking children and young people with special needs.
It focuses on routines, communication and emotional regulation, with three modes: **Solo**, **Together** and **Grown-ups**.

It is plain HTML, CSS and JavaScript. There is nothing to install and no build step.

## Home language (Chinese, Malay, Tamil)

Grown-ups › Sensory › **Home language**. Pick 华文, Bahasa Melayu or தமிழ் and:

- the talk board, feelings and My day show the home-language word under each English word
- Lumi speaks English, the home language, or both (English first, then the home language)
- **Change words** lets a family use its own words (for example 婆婆 instead of 奶奶 for Grandma); photo words in Activities get their own translation box
- the screen says whether this tablet has a voice for the language. Without one, the words still show and Lumi speaks English (add voices in the iPad's Settings › Accessibility › Spoken Content › Voices, or Android's Text-to-speech settings)

The talk board reads a message word by word, which suits Chinese and Malay well; Tamil word order differs, so the Phrases folder (whole sentences) sounds more natural. All translations (`js/lang.js`) should be checked by a native speaker before a real release, Tamil especially.

## Ready for the App Store and Google Play

- **Nothing loads from the internet.** The font is kept in the app (`css/fonts.css`; put `Nunito-Variable.ttf` in `fonts/`, see `fonts/README.txt`; without it Lumi uses the tablet's own rounded font).
- **Online features are off until a grown-up turns them on:** the microphone in Chat (behind a grown-ups-only check, `A.parentGate` in `js/store.js`) and live bus times (needs a relay link).
- **Privacy:** Grown-ups › Child › Privacy says what Lumi keeps (everything stays on the tablet). `privacy.html` is the privacy policy to host and link from the stores (fill in your email).
- **Tap instead of drag** and **High contrast** (Grown-ups › Sensory), for children who find dragging hard or need stronger outlines. In Learn, "Do it with me" helps with any step, including press-and-hold.
- **Reminders wait** until a story or lesson step is finished.
- **The native app** (iPad, iPhone, Android) is in `../app` (Capacitor). `js/native.js` adds the native voice on Android, timetable reminders as notifications when Lumi is closed (Grown-ups › Child › Reminders when Lumi is closed), the Android back button, and the splash screen; in a browser it does nothing. See `../app/STORE-GUIDE.md` and `../app/store/listing.md`; App Store screenshots are in `../app/store/screenshots/`.

## App icon

Grown-ups › Child › **App icon**: choose the picture for Lumi on the tablet's home screen from twelve designs (Lumi's face, Peekaboo, Little light, Hello wave, Wordmark, Talk and feel, Wonder, Cosy blanket, Sunny day, Glow on teal, Moon and spark, Corner peek) or the original. The choice belongs to the tablet, not to one child. It changes the browser tab icon, the iPad/iPhone home-screen icon and the install icons (including Android's round "maskable" icon). A home-screen icon is copied when Lumi is added, so if Lumi is already on the home screen, remove it and add it again. The pictures are `icons/app-<name>-180|192|512.png` and `app-<name>-mask-512.png` (`js/appicons.js`).

## Learn with Lumi (real-life lessons)

Fun › **Learn**. Every built-in lesson is now a real place the child acts out with Lumi, on the story engine (`js/learn-*.js`), instead of tapping a picture:

- **Brush teeth** (`learn-teeth.js`): pull the step stool to the sink, turn on the tap and wet the brush, press and hold for a pea of toothpaste, then the mirror view: brush the top teeth, the bottom teeth, the back teeth and the tongue (Lumi counts to ten), spit, rinse with the cup, put the brush back and turn off the tap, and smile in the mirror. The mouth is friendly: teeth inside the mouth, the tongue behind the bottom teeth.
- **Wash hands** and **Use the toilet** (`learn-bath.js`), **Get dressed** and **Pack my bag** (`learn-bedroom.js`), **Buy food at the canteen**, **Make a sandwich** and **Do the laundry** (`learn-life.js`). Teens' "Order at the hawker centre" opens the hawker story.

How every lesson helps a child who has never done the task and is scared to try:

- **Watch, then do.** Lumi shows each new step first with a see-through hand (after the words are read), then the child tries. Grown-ups › Sensory › "Lumi shows each step first" turns this off.
- **Show me** is always in the bar: tap it to see the step again. After that, **Do it with me** does the step together with Lumi, so nobody gets stuck.
- One small action per step, written in the bar as well as spoken, big things to drag, nothing timed and nothing marked wrong. Easy has fewer steps; Medium and Challenge add steps (like the back teeth and the tongue).
- The cards say how many small steps a lesson has.
- At the end: **Try it for real**. When the child really does it, they tap "I did it for real" for a star (logged for grown-ups, and it counts towards the skill badges).

Lessons a grown-up makes with photos (Grown-ups › Activities) still use the simple photo player.

## Gentler pace

- **My day** shows the one thing to do now in words in the bar ("Tap the curtains."), not only spoken.
- Little ones see just **Now** and **Next** at the top of My day, not a long list of jobs.
- Badges and streak celebrations wait until the child has finished the step (or the story or game), so they never pop up in the middle of a task.
- In stories and lessons, the hint hand waits longer, so it never rushes in on top of Lumi showing the step.

## Waiting game

Fun › Games › **Waiting game**. Gentle practice for waiting: the child picks the bus, food cooking or a queue. A timer ring empties while the bus drives closer, the pot steams or the queue gets shorter, and Lumi waits calmly with them, saying what helps. While waiting they can breathe, count, squeeze, or look around (find three things in the picture). "It's too hard" is always there: the first time Lumi helps wait just 5 more seconds, the second time the wait ends kindly. Waits start short (Easy 10 s, Medium 20 s, Challenge 30 s) and grow by 5 seconds each time the child waits all the way (`js/waitgame.js`).

## More than one child on a tablet

Grown-ups › Child › **Children on this tablet**: add a child (they go through setup), switch, or remove. Each child has their own Lumi, timetable, words, stories, stars and progress. When there is more than one, Lumi opens on **Who is playing?** and the menu shows a Switch chip. Voice recordings and uploaded music are shared. Backups save the child who is playing (`js/profiles.js`).

## Feelings and breaks over time

Grown-ups › **Progress** › Feelings and breaks: a week at a glance (feelings with the hard ones ringed, breaks, waiting practice, and what was different about each day: occasional timetable steps, Coming up events, plan changes, journal notes), with earlier weeks one tap away. Below it, Lumi points out patterns from the last four weeks in plain words, such as harder days with a certain step, school days compared with days off, plan changes, the time of day and activity most breaks happen in, harder weekdays, and what helps most while waiting. Every feeling, break and change is now kept with its time and place (`js/feelchart.js`).

## Story adventures (interactive real-life practice)

Fun › Stories. Each story is a set of scenes the child acts out with Lumi, with guidance at every step: Lumi says what is happening and what to do, the guide hand shows where, and wrong tries get a kind hint instead of a "no". Choices carry through the story.

- **Lunch at the hawker centre:** choose what helps with the noise (headphones really go on), chope a free table by dragging the tissue packet (busy and already-choped tables explain why not), pick a stall, wait in the queue and step forward when it moves, order from the menu (one dish is sold out), say the order with a talk card, pay by cash, card or phone, carry the tray to your table, eat, take the tissue back and return the tray.
- **Dentist, Haircut (with the mirror view), Polyclinic, Supermarket, MRT, Birthday party, New teacher, Fire drill, Asking for help at work:** the same kind of hands-on scenes for each place.
- Everyone in the stories is a full-body character (`js/people.js`): parents, grandparents, teachers, dentist, doctor, hairdresser, hawker uncle and aunty, cashier, MRT staff and more.
- Payments use one guided step for all stories (`SX.payStep`): cash (drag notes and coins until it adds up, then take the change), card (tap on the reader) or phone (scan the QR code).

Code: the engine is `js/stories.js` (the `A.SX` helpers are explained at the top); each story is its own file (`js/story-hawker.js`, `js/story-care.js`, `js/story-out.js`, `js/story-school.js`, `js/story-life.js`).

## No emoji: drawn pictures everywhere

Lumi shows no emoji. Every picture (talk board, stories, games, settings) is a drawing with soft shading (`js/pics.js` and `js/pics-food.js`, `js/pics-things.js`, `js/pics-symbols.js`). If an emoji is still written somewhere in the data, `js/pics.js` swaps it for its drawing the moment it appears on screen. To add a picture: `LP.add('<emoji or name>', { label: 'Apple', svg: '...48 x 48 drawing...' })`.

## Coming up stories (social stories)

Grown-ups › **Coming up** prepares a child for something new or different. Pick a ready-made story (dentist, doctor, haircut, new school, visitors, birthday party, a new place, change of plan, or your own), set the date and time, edit the sentences and add real photos.

- From a few days before (3 days, 1 week or 2 weeks), Lumi's home screen shows a countdown: "3 sleeps until Dentist", with a moon for each sleep. Tapping it opens the story.
- The story reader: a countdown cover, the grown-up's pages read aloud by Lumi, then "How do you feel about it?" (happy, worried, scared) and "I'm ready". The answer shows in Progress.
- On the day the event joins My day at its time, with the story ready to read before going (it can be turned off per story).

Code: `js/comingup.js`; the stories live in `state.comingUp`.

## Backup and use without internet

Grown-ups › Child › **Backup and offline**.

- **Save a backup** downloads one file (`lumi-backup-<name>-<date>.json`) with progress, timetable, words, stories, settings and photos. **Restore from a backup** loads it on this or another tablet (it asks first, because it replaces everything). Voice recordings and your own music are not included.
- **Use without internet:** when Lumi is opened from a web address (not by double-clicking the file), `sw.js` keeps every file on the tablet, so Lumi opens and works with no Wi-Fi. Add it to the home screen (iPad: Safari › Share › Add to Home Screen; Android: browser menu › Install app) and it opens full-screen with its own icon (`manifest.webmanifest`, `icons/`). A free way to host it is GitHub Pages: upload the `web` folder to a repository and turn on Pages.
- When you add or rename a file, add it to the list in `sw.js` and change `VERSION` there, so tablets pick up the new version (it shows the next time Lumi is opened).

## Lumi's rug and floors

Lumi never stands on a plain flat floor. Floors have soft floorboards, and wherever Lumi stands on a floor (menu, home, chat, room, games) a cute rug is laid under his feet, with his pets on it too. The wake-up game's "slide Lumi onto the rug" uses the same rug.

- `js/rugs.js` draws the rugs and places one under Lumi after every screen is drawn. Screens where Lumi is not on the floor (in bed, in the bath, at the table) get no rug.
- Rugs: Cloud (free), Bear, Flower, Stripy, Starry and Rainbow. The child buys and chooses them in **Lumi's room > Rugs** (`state.rug`, `state.rugs`).

## Move with Lumi (movement breaks)

The Break screen now has a **Move** button next to Music and Quiet. Breathing stays the default; Move swaps the middle of the screen for a short set of moves Lumi does with the child.

- **Pick:** Calm moves (slow stretches) or Energy moves (jumps and shakes). Grown-ups can lock it to one kind.
- **Go:** one move at a time, 3 for Little ones and 4 for everyone else, with a big picture, one short line, counting dots and Lumi doing the move.
- **Lumi shows how:** during a move Lumi gets arms and legs and acts it out in time with the count: arms swing up for jumping jacks, knees lift for marching, he tips side to side for a neck roll, presses on a wall for wall pushes, and sits on a chair for seated moves. Dotted arrows show which way to move. (The figure is drawn in `figureHtml` and moved frame by frame in `frame()`; each move's pose is in `POSES`.) Skip and Stop are always there. Nothing is timed against the child.
- **By age:** Little ones get animal moves (cat stretch, bear walk, bunny hops, starfish). Primary gets simple stretches and jumps. Secondary gets neck rolls, shoulder shrugs and jacks.
- **Seated:** every move has a chair version for children who use a wheelchair or need to stay seated.
- **Grown-ups > Break:** turn Move on or off, choose Calm, Energy or "Let the child choose", and switch on seated moves.

Code: `js/movebreak.js` (moves and steps), hooked into the Break screen in `js/kid.js`; styles are the `.mv-*` rules in `css/styles.css`.

## Chat with Lumi

A **Chat** button on Lumi's room at home opens a chat where the child talks to Lumi and Lumi talks back.
- **Picture chat** (everyone): picture buttons in groups (Feelings, I want, Ask Lumi, Fun). Little ones get one row of big pictures. Lumi asks questions too ("How are you today?") with picture answers.
- **Voice** (Primary and Teens by default; Grown-ups > Sensory can switch it on or off): a microphone button. Lumi understands simple words, and praises any sound it hears without words ("I heard you! Can you say it again?").
- **Keyboard** (Teens): type a message.
- Some replies lead somewhere: the calm corner, My day ("What's next?" shows the next step), games, stories, a break, or a big "I need help" card to show a grown-up.
- Everything Lumi says is written in `js/chat.js` (no AI, so grown-ups know exactly what Lumi can say). Voice uses the browser's speech service (Chrome or Safari) and needs the internet; picture chat works offline.

## Two-player games (with Lumi, or Together)

Each age group gets its own set of turn-taking games. The same game is played in two places:
**Fun > Games > With Lumi** (Lumi is the second player and takes its own turns) and **Together mode**
(the grown-up, sibling or friend is the second player on the same tablet). Grown-ups can switch each game
off in Grown-ups > Activities > Games. Easy, Medium and Challenge change the number of choices, rounds and hints.

| Age group | Games |
|---|---|
| Little ones | More, please! (ask for more on a tiny talk strip), Copy me, Peekaboo Lumi, Breathe together (both hold to grow the balloon), Feed the animals |
| Primary | Hawker uncle (order, serve, pay, say thank you), Find it, Music echo, Lumi says, Hide Lumi (yes/no questions), Build it together |
| Teens | Plan our outing, Would you rather?, Our silly story, Shop and pay, How would you feel?, Phone practice |

Code: `js/teamgames.js` (the shared frame and helpers), `js/tg-little.js`, `js/tg-primary.js`, `js/tg-teen.js`
(the games), with styles in `css/teamgames.css` and `css/tg-*.css`.

## How the age groups and difficulty levels differ

**Age group** (Grown-ups > Child) loads a whole pack and changes how Lumi looks and feels:

| | Little ones (3-6) | Primary (7-12) | Teens (13-18) |
|---|---|---|---|
| Look | Soft and round, big rounded buttons, Peach cream colours | Soft and round, Meadow colours | Soft and round, low-colour Stone colours, squarer buttons, no bouncing |
| Home | Extra-big pictures, time only (no date), stars but no streaks | Pictures and labels, stars and streaks | A few words under each button, "done today" instead of stars |
| Fun | Games, Stories, Learn, Pet, Dress up (no room shop) | Everything | Games, Stories, Learn |
| My day | 3 big step cards, no times or extra labels, picture-only Skip | 4 step cards with times | 5 smaller step cards, steps are task checklists with timers |
| Talk board | Starts on Easy (12 buttons) | Medium (24) | Challenge (35 + keyboard and an Out and about folder) |

**Difficulty** (Easy, Medium, Challenge) can be changed on its own, for any age:

| | Easy | Medium | Challenge |
|---|---|---|---|
| Talk board | 12 buttons | 24 buttons | 35 buttons and a keyboard |
| Feelings | 2 choices | 4 | 5 |
| Games | 3 pairs, 4-piece jigsaws, slower bubbles | 6 pairs, 6-piece jigsaws | 8 pairs, 9-piece jigsaws, no picture guide |
| Tutorials | Fewer steps, less rubbing | All main steps | Every step |
| My day games | Shorter: 2 foods at breakfast, 2 dishes at lunch and dinner, half the teeth already clean, 2 taps instead of 3, less rubbing and holding | The full game | The full game, more rubbing and holding, no glowing hints, and a teddy at meals that Lumi must not eat |

## Reading time and bath time in My day

- **Bath and shower** end with pyjamas: after drying off with the towel, the child slides the pyjamas onto Lumi. Bedtime starts with Lumi already in pyjamas (story, lights off, blanket).
- **Reading** lets the child pick *My own book* (Lumi reads on the beanbag, then the child reads a real book) or *Today's Lumi story* (a different story from the Stories shelf each day, or *Pick another story*). At "The end" the child taps *Back to My day* and the reading step is ticked off. Grown-ups set this in Settings > Play and breaks: *Child chooses*, *Their own book* or *A Lumi story*.

## One icon style

Every picture icon in the app (child screens, the talk board, the calm corner, games, rewards and the grown-up screens) is drawn the same way as the My day step icons: a soft dark outline, bright flat colours and a small white shine. Plain control marks (back, close, plus, minus, tick, arrows, pause) stay as simple rounded strokes so buttons stay calm.

## Run it

**Easiest:** double-click `web/index.html`. It opens in your browser and works straight away.

**In VS Code (recommended while you edit):**

1. In VS Code, choose **File › Open Folder** and open the `lumi\web` folder.
2. Open the Extensions panel (Ctrl+Shift+X), search for **Live Server** (by Ritwick Dey) and install it.
3. Click **Go Live** in the bottom-right status bar. The game opens in your browser and reloads every time you save a file.

**On a tablet:** with Live Server running, open `http://<your-laptop's-IP>:5500` in the tablet's browser while both are on the same Wi-Fi.
(Find your IP by typing `ipconfig` in a terminal and looking for "IPv4 Address".)

Use Chrome or Edge for Lumi's voice. Sound and voice only start after the first tap (browsers require that).

## How it is organised

| Area | What it does |
|---|---|
| First-run setup | A grown-up picks the age group (3–6, 7–12, 13–18), difficulty, the child's name and the colours. |
| Art style and colours | Lumi has one art style, **Soft and round**, everywhere. Grown-ups choose the colours (11 sets, including the calm "Soft (low colour)" and "Stone") at setup or any time in Grown-ups › Child. Each age group starts with its own colours. |
| Stars | Stars you earn and the stars you tap in the routine are glossy golden stars. |
| Main menu | **Play** (Solo), **Together** (with a grown-up, sibling or friend) and **Grown-ups** (press and hold). The menu is personal: the sky follows the real time of day (morning, afternoon, evening, a starry night with a sleepy Lumi), Lumi greets the child by name, the child's photo hangs on the wall, a speech bubble shows what is next today (tap to hear it), and tapping Lumi (here and on the Home screen) makes Lumi do a trick: a jump, a turn-around, a wiggle dance, a squishy bounce, a star jump with sparkles or a big hug with hearts, each with its own happy sound and line. The pet joins in, and at night Lumi does slower, sleepy tricks. The Play card shows little pictures of what is inside, and the Together card shows the child and their grown-up's photos. Photos are added in Grown-ups › Child. |
| Pause | The round **Pause** button (top right) is on every child screen. It opens **Keep going**, **Start again** and **Exit**, and lets the child pick Lumi's voice (Lumi, Girl, Boy, Grown-up, Robot). |
| Real time | Lumi reads the tablet's own clock, date and time zone. The time on screen updates by itself, the timetable follows it, and a new day starts at midnight. |
| Streaks | Do a few things with Lumi each day (the daily goal) to keep the flame going, like Duolingo. Lumi's shield saves the streak if a day is missed, and rest days never break it. Tap the flame to see the week and badges. |
| Badges | New skills earn a badge with a celebration: first checklist, first words, Teeth hero, Story explorer, 7 day streak and more. |
| Guide | The next button always glows. If the child waits, a tapping hand appears and Lumi says what to do. **Hint** shows it straight away. |
| Back | The arrow at the top-left goes back one screen. |
| Reminders | A small banner slides in: the next timetable step is soon, time for a break, drink some water. It never stops play. |

### Solo mode (home)

The home screen has only **Go** and four big tiles: **My day**, **Talk**, **Calm** and **Fun**. Fun holds Games, Stories, Learn, Pet, Dress up and Room.

| Tile | What to try |
|---|---|
| **Go** | Plays the part of today's real timetable that matches the clock. Before some steps there is a **Before you go** checklist (toilet, shoes, bag, water bottle, bus card…). Tick each one, then **Ready**. Steps can have surprise changes (bus late, rain), with **Help** to name the feeling, say it and calm down. Every step is played with Lumi, then **Your turn!** to do it for real (see below). There is no star tapping. |
| **Day** | What is happening now, what is next (and what to bring), and today's whole timetable. |
| **Talk** | An AAC-style board: a message bar, core words that never move, Fitzgerald Key colours, folders (Feelings, Phrases, Food, Play, Places, People, My words) and a keyboard on Challenge. 12, 24 or 35 buttons depending on difficulty. |
| **Calm** | Balloon breathing, squeeze, count, bells, plus calming music: Lullaby, Ocean waves, Soft rain, Floating, and **My music** (a song a grown-up uploaded). |
| **Play** | Bubbles (calm), Match (memory), Jigsaw, Sort it (everyday things) and What next? (patterns). No timers, no losing. |
| **Stories** | Story adventures with Lumi in places children really go: the dentist, a haircut, the supermarket, a birthday party, a new teacher, the polyclinic (queue number, doctor, pharmacy), lunch at the hawker centre (chope a seat, sold out, tray return), a fire drill at school, taking the MRT, taking the bus (check the number, wave it down, press the bell), the library (quiet voice, self-check machine), getting a vaccination (count 1-2-3, plaster, sticker), thunder (close the window, a cosy corner), a swimming lesson (free cubicle, shower, one step at a time) and what to do if you get lost (stay put, find someone who works there, show the card). Read aloud, with "What could Lumi do?" choices and things to tap. |
| **Learn** | Guided tutorials where Lumi does each step with the child: Brush teeth, Wash hands, Get dressed, Pack my bag, plus any the grown-ups made with their own photos. Tap, press and hold, rub with a finger, pick the right thing, or tap **I did it** after doing it for real. |
| **Room** | Buy things for Lumi's room with stars, then drag anything (and Lumi, with the rug and pet) to wherever the child likes. The last thing moved goes in front, Undo puts the last move back, and the room looks the same on the home screen. A soft music-box tune plays in the room and in Dress up (the music button turns it off; quiet mode and Sounds off keep it silent). |
| **Pet** | Unlocks after buying a pet in the Room. Feed, play, wash (rub) and put to sleep, like a Tamagotchi. It never gets sick; it just looks a bit sad until someone cares for it. The puppy and kitten also walk with Lumi on every child screen (home, the day's games, stories, calm corner), and wait outside during toilet and bath time. Grown-ups can turn this off in Settings › Play and breaks. |
| **Me / Room / Shop** | Dress up Lumi, draw a T-shirt, buy room items and clothes with stars. |

### Now & Next board (My day › Now & Next timer)

Two big pictures, **Now** and **Next** (for example "Now: teeth, Next: iPad"), and a timer the child can understand without numbers. Grown-ups choose the look: **Colour circle** (a pie of colour that slowly disappears), **Sand timer**, or **Lumi's walk** (Lumi walks along stepping stones to the Next picture). Lumi says "5 more minutes" and "1 more minute" with a soft chime, then "Time for iPad!". The timer keeps going if the child leaves the screen, and a gentle banner appears when time is up. It starts from today's timetable; grown-ups press and hold **Change** to pick anything for Now and Next (including fun things like iPad, playground, snack or a hug), the length and the timer look.

### Sensory quick-start

Five questions for grown-ups (sounds, movement, Lumi talking, processing time, busy colours) set the sound, animation, voice, pace and colours automatically, with a plain-English summary of what changed. Find it in Grown-ups › Sensory, or on the first setup screen.

### Familiar voice

Grown-ups › Sensory › **Your own voice for Lumi**: record key lines in your own voice (hello, well done, the timer lines, break, calm, and one line for every step in your timetable). When Lumi says one of those lines, your child hears you instead of the tablet voice. Recordings stay on the tablet (browser storage) and are never uploaded.

### Age packs

Choosing an age group (in setup, or Grown-ups › Child) loads a pack. Age sets the look, Lumi's words and the topics; difficulty stays a separate setting so it can match the child's ability (for example the Teens look on Easy). Grown-ups can still change anything afterwards.

| | Little ones (3–6) | Primary (7–12) | Teens (13–18) |
|---|---|---|---|
| Look | Soft and round, Peach cream colours, Easy, slow gentle voice, big Lumi | Meadow colours, Medium | Stone colours, Challenge, Calm grown-up voice, small Lumi |
| Example timetable | Kindergarten day: toilet, nap, bath, early bedtime | School day with the bus and checklists | Shower, MRT to school, laundry, homework, pack for tomorrow; weekends with chores, the hawker centre and cooking |
| Routine steps | Hands-on games with Lumi | Hands-on games with Lumi, live bus times | Task checklists with timers (bus step keeps live times) |
| Tutorials | Use the toilet, teeth, hands, get dressed | Canteen, pack my bag, teeth, hands, get dressed | Laundry, make a sandwich, order at the hawker centre, pack my bag, teeth, hands |
| Stories | Dentist, haircut, supermarket, party, new teacher, polyclinic, hawker centre, fire drill, bus, library, vaccination, thunder, swimming, getting lost | All of those plus Taking the MRT | Dentist, haircut, supermarket, polyclinic, hawker centre, fire drill, Taking the MRT, Asking for help at work, bus, library, vaccination, thunder, getting lost |
| Talk board | 12 buttons | 24 buttons | 35 buttons, keyboard and an **Out and about** folder ("Can you say that again?", "Please wait, I'm typing", "I use this app to talk", "How much is it?", "I am lost"…) |
| Rewards | Stars, stickers, pet, room | Streaks, badges, pet, room | "Done today" and streaks; pet, dress up and room hidden |
| Lumi says | "Yay! You did it!" | "Well done!" | "Done. Nice work." |

In Grown-ups › Child, changing the age loads the pack's look and activities straight away, then offers its example timetable separately (it replaces the current one, so it asks first). Grown-ups › Sensory has **How routine steps work**: Play with Lumi first, or Task checklist.

### Hands-on routine steps (play it with Lumi, then do it for real)

| Step | What the child does |
|---|---|
| Wake up | Tap the curtains to let the sun in, pull the blanket down, slide Lumi out of bed onto the rug. |
| Get dressed | Tap the wardrobe: the doors swing open and Lumi walks over. Tap Lumi to put the pyjamas in the laundry basket, then help Lumi choose a shirt, shorts and socks. Each one floats out of the wardrobe onto Lumi, and Lumi does a twirl at the end. |
| Teeth | Tap the toothpaste, brush the soft food bits off Lumi's big smile (foam appears as they brush), tap the cup to rinse. Then **Brush with Lumi**: a gentle 2-minute timer with music that says when to move to the bottom teeth, the insides and the tongue. |
| Breakfast | Slide toast, egg, banana and milk to Lumi's mouth until Lumi's tummy is full. |
| Bus | A bus stop with an arrival board. With live times on, it shows the real minutes for your bus (from LTA DataMall, the same data the MyTransport.SG app uses), plus the next bus, how full it is, single or double deck, and wheelchair access. The bus drives closer as the minutes go down. Lumi gives gentle reminders at the right moments: check your bag (10 min), time to walk to the stop (based on your walking time), stand behind the line (5 min), get your card ready (2 min). While waiting, the child picks a waiting game in the bottom bar: **Cars** (find the red car) or **Bubbles** (pop bubbles while Lumi counts). If the bus is late, Lumi says so calmly, offers an optional one-tap "How do you feel?" (Okay, Worried, Cross), then goes straight to **Play while we wait** with the new countdown, instead of a long feelings detour. When the bus arrives, they tap their card on the reader. Without live times it runs a short practice countdown. |

| Every other step | Toilet, nap, bedtime, bath, shower, school, lunch, dinner, homework, reading, play, park, tablet time, therapy, MRT, dentist, haircut, laundry, tidy my room, cooking, hawker centre, pack for tomorrow and work training each have their own scene of 2 to 4 actions with Lumi: tap (lamp, gate, swing), slide (food to Lumi's mouth, toys into the box, clothes into the machine), rub (scrub, wipe, stir, write) and press and hold (a slow breath, "open wide"). Grown-ups' own steps get a short "do it together" version with their photo. |

Every drag can also be done with a simple tap. A small **Skip** button goes straight to "Your turn". Grown-ups can switch these games off in Sensory.

### Break button

A **Break** button (an open hand) sits next to Pause on every child screen. It stops everything and opens a quiet break space: Lumi breathes slowly with the child ("Breathe in… breathe out"), with **Music**, **Quiet** (dims the screen and mutes all sound) and **Show a grown-up** (a big "I need a break" card with three soft notes). **I'm ready** goes back to exactly where they were. Each break is logged in Progress, never as a problem.

### Voices

Pick **who speaks** (Lumi, Girl, Boy, Grown-up woman, Grown-up man, Friendly robot) and **how it sounds** (Gentle, Calm and slow, Cheerful, Slow and clear, Quiet). Tapping one plays a short sample. The choices are in Grown-ups › Sensory, and in the child's Pause menu (if "Child can choose the voice" is on). Voice pace (Slow to Quick) still sets the overall speed. All voices are gentle and speak one sentence at a time; Lumi picks the best "natural" voice installed on the tablet and never uses the joke voices.

### Together mode

| Activity | What it does |
|---|---|
| Take turns | "Your turn to choose a card" → do the challenge → "Your turn, Mum!" invites the partner. Tick **We are using real cards** to play with a physical deck. |
| What could I say? | Everyday scenario cards (sharing a toy, a jar that won't open, food you don't like, a loud room…). Pick a picture response, see what happens, then try another way. |
| Feelings and help | The child shows how they feel and what would help (quiet time, help, move, hug, music, break…). The grown-up gets ideas, a jump counter and a break timer. Then: "How do you feel now?" |
| Team mission | Collect 3 stars together: ask for something, put a routine in order taking turns, and choose what helps Lumi calm down. Attempts count, not speed. |

### Grown-ups (press and hold the lock)

| Tab | What it does |
|---|---|
| Timetable | The weekly timetable. Steps have times, a name, what Lumi says, surprise changes, stars and a **Before this step** checklist (pick items or type your own). |
| Activities | Target skills (they get a star on the child's screens), which tiles, games and tutorials the child sees, **our own activities** (step-by-step tutorials with your photos) and talk-board words with photos. |
| Child | Name, age group, difficulty, usual Together partner, streak daily goal and rest days, **bus times** (live arrival times for the Bus step), **colours** (11 sets, including a low-colour "Soft" option), real-life goal. |
| Sensory | Hands-on routine games and the Break button (on or off), reduce animation, text size, sounds, Lumi's voice (and whether the child may change it), voice pace, music volume, upload the child's favourite song, guide hand, reminders. |
| Progress | How the child is doing: plain-English insights, right-first-try accuracy, how often the guide hand was needed (independence), minutes using Lumi, daily goals and streak, then this week's activity compared with last week, charts, skills, feelings shared and recent activity. |
| Journal | An observation journal: date and time, how the child was, tags (routine, meltdown, win…), notes, a photo and today's Lumi summary. Filter by tag, copy or download to share with teachers and therapists. |

Progress is saved in the browser on this device. Uploaded music is stored in the browser too (IndexedDB).

### Setting up live bus times

LTA DataMall's Bus Arrival API needs a free AccountKey, and it does not answer web pages on a tablet directly, so Lumi asks a tiny relay:

1. Get an AccountKey at https://datamall.lta.gov.sg (Request for API Access).
2. In Cloudflare (free): Workers & Pages › Create Worker, paste `tools/bus-relay-worker.js`, Deploy.
3. In the worker's Settings › Variables and secrets, add a secret `LTA_KEY` with your AccountKey.
4. In Lumi: Grown-ups › Child › Bus times. Turn on live times, enter the bus stop number (5 digits, printed on the bus stop sign) and bus number, paste the worker link, then tap **Check bus times now**.

## Files

```
web/
  index.html        the page
  css/styles.css    colours (brand tokens at the top) and every screen's layout
  js/icons.js       icons, including the colour pictures (teeth, breakfast, school, checklist things)
  js/lumi.js        draws Lumi, feeling faces and every item
  js/agepacks.js    age packs: Little ones, Primary, Teens (timetables, tutorials, stories, task lists, tone)
  js/data.js        all the content: steps, timetables, checklist things, talk words, games, tutorials, scenarios, missions, themes
  js/audio.js       calming music made live in the browser, and "My music"
  js/app.js         core: setup, menu, home, timetable game, checklist, feelings, calm, rewards, room, dress up, reminders
  js/kid.js         pause menu, Break button and break space, voices, the live clock, streaks, skill badges, "My stars" screen
  js/nownext.js     Now & Next board with kid-friendly timers
  js/familiar.js    record Lumi's lines in a grown-up's own voice
  js/quickstart.js  sensory quick-start questions
  js/daygames.js    the scene engine and a Lumi scene for every other part of the day
  js/routinegames.js hands-on routine steps: wake up, brush teeth, breakfast, bus (live LTA bus times)
  js/aac.js         the AAC talk board
  js/play.js        the Play area games
  js/learn.js       Learn with Lumi hub, and the simple photo player for grown-ups' own lessons
  js/learn-*.js     the real-life lessons: teeth, bath (hands, toilet), bedroom (dress, pack), life (canteen, sandwich, laundry)
  js/pet.js         the Pet corner, and the pets that walk with Lumi
  js/rugs.js        Lumi's rug under his feet on every floor, and the rugs in Lumi's room
  js/together.js    Together mode
  js/stories.js     story adventures
  js/caregiver.js   Grown-ups tabs (activities, child, sensory, progress, journal)
  js/pics.js        drawn pictures in place of emoji (shading toolkit + the emoji swapper)
  js/pics-*.js      the pictures: food and nature, things and places, symbols, faces and actions
  js/people.js      full-body people (parents, teachers, dentist, hawker uncle...)
  js/stories.js     the interactive story engine (A.SX)
  js/story-life.js  stories: taking the bus, the library, a vaccination, thunder, swimming lesson, if I get lost
  js/story-*.js     the stories: hawker centre, care (dentist, haircut, polyclinic), outings, school and work
  js/native.js      native app extras (Android voice, notifications, back button); nothing in a browser
  js/store.js       grown-ups-only check, privacy summary
  js/appicons.js    choose the app icon (Grown-ups › Child)
  js/profiles.js    more than one child on a tablet (Who is playing?)
  js/waitgame.js    the Waiting game
  js/feelchart.js   Progress: feelings and breaks over time, and patterns
  js/lang.js        home language: Chinese, Malay and Tamil words and voice
  js/comingup.js    Coming up stories (social stories) with a countdown, in My day on the day
  js/offline.js     backup and restore, and installing Lumi to work without internet
  js/main.js        starts the app
tools/
  bus-relay-worker.js  a tiny Cloudflare Worker that fetches LTA bus arrival times for Lumi
```

### Common changes

- **Add a routine step:** add it to `STEPS` in `js/data.js`.
- **Add a checklist thing:** add it to `CHECK_ITEMS` in `js/data.js` and draw its icon in `js/icons.js`.
- **Add a talk word:** add it to a folder in `WORDS` in `js/data.js` (`t` is its Fitzgerald colour type).
- **Add a tutorial:** add it to `LEARN` in `js/data.js` (`act` is tap, hold, rub, pick or done).
- **Add a scenario card or mission:** edit `SCENARIOS` or `MISSIONS` in `js/data.js`.
- **Add a story:** add it to `STORIES` in `js/data.js` (scenes: home, waiting, dentist, barber, shop, party, classroom).
- **Add a badge:** add it to `SKILL_BADGES` in `js/data.js`.
- **Change what the guide hand points at:** edit `GUIDE` in `js/app.js` (or `A.GUIDE.<screen>` in the feature files).
- **Change colours or themes:** edit the tokens at the top of `css/styles.css` and `THEMES` in `js/data.js`.

Some pictures (food, people, places, toys) use emoji as placeholders. For a real release, swap them for a proper symbol set such as ARASAAC or Mulberry Symbols (both free to use).

In the browser console, `LumiDebug.state` shows the saved progress and `LumiDebug.go('cgProgress')` jumps to a screen.

---
# Lumi: web prototype

A playable prototype of **Lumi**, a tablet game for non-speaking children and young people with special needs.
It focuses on routines, communication and emotional regulation, with three modes: **Solo**, **Together** and **Grown-ups**.

It is plain HTML, CSS and JavaScript. There is nothing to install and no build step.

## For grown-ups: week at a glance, shared plans, play time (js/plus.js, js/sharing.js, js/qr.js)

- **Setup in 3 steps.** The first steps are: About your child (age, name, how Lumi says the name, an optional photo), then Sound and look (sounds On/Soft/Off, Lumi talks or not, celebrations, difficulty, colours), then What Lumi helps with.
- **This week at a glance.** Overview and the top of Progress show four big numbers with how they changed from last week: games played, feelings shared, routine steps and talk messages. Below them is a 7-day strip. A bigger dot means more was done that day, and the face shows the feeling shared most that day.
- **Plans shared with school.** Use Timetable › **Share**.
  - It turns the day into a QR code and a link, marked as shared by Home, School or Therapy. The other tablet's camera opens the link.
  - After the Grown-ups password, Lumi shows the steps and asks which days to put them on (or Today only), and whether to replace that day's steps or keep them too.
  - Shared steps say "From School" in the timetable.
  - There is no server: the whole plan is packed into the link. Photos stay on the tablet that made them.
  - **Got a plan from someone?** accepts a pasted link or code.
  - Links point to Lumi's own web address, or to `A.HOME_URL` (GitHub Pages) when Lumi is opened as a file or inside another page.
- **Move to a new tablet.** Child › Backup has three buttons:
  - **Send to another tablet** opens the tablet's share sheet (AirDrop, Nearby Share, WhatsApp, email).
  - Backups now include voice recordings and the uploaded song. You can turn this off.
  - **Go back to an earlier day**: Lumi keeps a copy of the last 3 days on the tablet, plus one from just before a restore, in case something is changed by mistake.
  - Overview reminds you when there has been no backup for a month.
- **Celebrations.** Sensory › Sound › **Celebrations**:
  - **Big** is the usual.
  - **Small** turns off confetti and sparkle animation and softens the chimes.
  - **None** turns off the pop-ups too and makes the chimes quiet. Stars and badges still count.
- **Play time.** Sensory › **Play time** sets minutes for each sitting (15–60) and Lumi's bedtime and wake-up time.
  - Two minutes before the end, Lumi says so. Then Lumi rests on a night-sky screen.
  - Games, stories and Fun wait, but **Talk, Calm and My day always stay open**, so a child can still communicate and follow their routine.
  - A grown-up presses and holds the lock (then enters the password) to add 10 or 30 minutes or remove the limit until tomorrow.
  - Only time spent playing counts. A new sitting starts after 30 minutes away.
- **Say it like this.** Lumi's voice section, and Child › Name, fix how the tablet voice says names and local words (Xin → Shin, kopi → koh pee). The words on screen don't change.
- **English accent.** Choose Best on this tablet, Singapore, British, American, Australian or Indian. Lumi prefers a Singapore English voice when the tablet has one. Accents without a voice on this tablet are shown faded.

## Hawker uncle: a real food stall (js/tg-primary.js)

Games › With Lumi › **Hawker uncle** (Primary). The child is the uncle first, then the customer, then the uncle again.

1. **Order:** the customer picks from the menu (two dishes on Hard).
2. **Eat here or take away?** The uncle asks by tapping the question; the customer answers ("Take away" is "dabao").
3. **Anything else?** (Medium and Hard) The customer can ask for one thing to be left out, like "No chilli", or say "That's all". The ticket shows it, and the uncle gets a kind reminder if they reach for it.
4. **Cook it the way a stall really does**, one job at a time (dots show how many jobs are left):

| Dish | Jobs |
|---|---|
| Chicken rice | scoop the rice from the pot, chop the chicken, slice the cucumber, put chicken, cucumber and chilli on the plate |
| Fried noodles | wash the vegetables, cut them, fry the noodles in the wok, add fishcake, egg and spring onion |
| Roti prata | spread the dough, cook it on the hot pan, cut it, add a bowl of curry |
| Kaya toast | toast the bread on the grill, spread the kaya, cut it, add the soft eggs and soy sauce |
| Ice kachang | shave the ice, add red and green syrup, sweet corn and red beans |
| Milo | scoop the powder, pour the hot water, stir, add ice |

5. **Pack the order.**
   - To eat here: put it on the tray, then add a spoon and fork (or a straw).
   - To take away: put it in the box (or cup), close the lid, add a spoon and a chilli packet (or a straw), then put it in the bag and tie it.
6. **Pay and say thank you**, then swap jobs.

**The pictures:**
- Kopitiam plates with the green rim, and steel bowls. The rice pot has a wooden paddle, and there is a kopi pot with a long spout.
- Shiny steel spoons and forks lie on a paper napkin, and the straw is striped and bendy.
- The chilli packet has zigzag ends. Takeaway boxes close with a red rubber band, drinks get a sealed cup, and it all goes in a "THANK YOU" bag that gets tied.
- The tool under the finger matches the job: a ladle, a spatula, a butter knife, an ice shaver, a spoon or a hand.

Every job works with a finger (rub round and round, slide along the dotted lines) or with taps, so switch and keyboard users can play too. Easy has fewer jobs; Hard has two dishes and coins. When Lumi is the uncle, Lumi does each job slowly so the child can watch.

## Out and about, Support Passport, ready routines, switch access

The rest of the product review.

- **Out and about** (My card › Out and about): one screen for outings with eight big buttons. *Toilet* and *Too loud* show a big card to show someone (Too loud also offers cover my ears, headphones, a quiet place, breathe). *Wait with me* waits 1, 3 or 5 minutes, or "until my turn", with breathe / count / squeeze / look around. *What's next* opens Now & Next. *I'm lost* shows "Please call Mum" and the phone number in big type, if grown-ups added them. There are also *A break*, *Talk* (opens the talk board on the Out words) and *My card*. Code: `js/toolkit.js`.
- **Support Passport** (Grown-ups › Support › Support Passport): a one-page About me for school, therapists, relief staff and family. It is made from the Support page: how I communicate, how to help me, what helps me, things I find hard, things I might say, and my grown-up. Tick what to include. The name and phone number are left out unless ticked. Then *Print or save as PDF*, *Save a copy* (an HTML file), or *Show full screen* on the tablet.
- **Ready routines** (Timetable › Routines): add a whole routine to the chosen day in one tap: School morning, After school, Evening and bed, Weekend outing, Therapy day, or Dentist or doctor. Each comes with its before-you-go items (bag, water bottle, bus card…). *Replace day* swaps the day for the routine; tap twice to confirm. *Save Monday* keeps one of your own days as a routine to reuse.
- **Stories to keep** (Grown-ups › Coming up › New story): personal stories with no date that stay in Stories under "Made for Mia". There are five to start from: All about me, When I feel angry, Taking turns, Visiting family, and A different toilet. Add real photos and use the sentence starters ("I will…", "I can…", "Other people…", "It is okay to…", "If I feel worried, I can…"). Any dated story can become a story to keep, and the other way round. Coming-up stories show on the same shelf while their countdown is on.
- **Switch access** (Grown-ups › Sensory › Switch access):
  - *One switch*: an orange frame moves from button to button. Press the switch, or Space, to choose.
  - *Two switches*: Space or → moves the frame, Enter chooses.
  - The main choices come first and the top bar comes last. Pop-ups are scanned on their own.
  - Grown-ups pages and the press-and-hold Grown-ups button are never scanned.
  - Choose the speed, and whether Lumi says each button's name. Turning it on also turns on *Tap instead of drag*.
  - Code: `js/access.js`.
- **Home language**: the new phrases, cards, Not yet choices, calm menu, Out and about buttons and Here words now have Chinese, Malay and Tamil. They show under the English, and Lumi says them. Please ask a native speaker to check them before a real release.
- **Screen readers**: every button and field on every screen now has a name (checked with a script). Tested in a browser only. Still to try with VoiceOver and TalkBack on a real tablet, and with real switches.

## Support without taking control (js/support.js)

Built from a product review: the child always has a clear next step, a way to say something, a way to pause or change direction, and a choice about how much help they want.

- **Not yet** (My day, on the side rail, and in Now & Next): *More time* (waits calmly, with or without a countdown, then "Ready when you are"), *A break*, *Help me* (a big "I need help with teeth" card with three soft notes), *Do it later* (swaps with the next step; on the last step, *Not today*). Never counted as a fail.
- **Together** sits next to the done button after each real-life step ("I'm up!", "Done"…). Grown-ups see how many steps were done on their own and how many together.
- **Transitions** (Grown-ups › Now & Next): warnings 5 and 1 minute, 1 minute, or none; Lumi warns with a chime and words, a chime, words, the picture only (the Next card glows), or nothing; and a **No countdown** look where Lumi just says "First this, then that".
- **Talk board**: a quick-phrase strip that speaks with one tap ("I need a break", "Help me, please", "Please wait", "I don't like this", "Something hurts", "I want to go home", editable), **Again / Slow / Stop / Show** for the message (Show puts it big on the screen to show someone), a **Here** folder with words for Home, School, Out, Clinic, Meal and Play (it guesses from the step the child is on; core words stay put), and fix-it phrases in Phrases ("That's not what I meant", "Show me the choices again", "One question at a time, please", "Please wait, I'm thinking", "Can you say that again?", "I meant…").
- **My card** (Talk board › My card): big cards to show someone ("I need quiet", "Please give me space", "Please find my grown-up" with their name and number…), the quick phrases, Now & Next, and, if grown-ups allow it, **About me**: how I talk, what helps me, what I don't like, how to help me, my grown-up.
- **Break space**: the child's own calm menu (squeeze, water, a quiet space, a hug, my grown-up, headphones, favourite toy, count) as picture prompts, **Show a card** to choose which card to show, and after **I'm ready**: *Carry on*, *Do it later / Something else*, *Do it together* or *Finish for now*.
- **Feelings**: *Not sure* and *Skip* are always there; nobody has to name a feeling to get a break.
- **Together mode**: before an activity, short tips for the grown-up (give time, show it once, few words, two choices, every way of answering counts) and the child picks *Show me*, *Together*, *Help me* or *My turn*. "Don't show tips again" turns them off.
- **Grown-ups › Support** (on the Overview): quick phrases, the calm menu, the cards (plus your own), About me, how long More time lasts, and switches for Not yet, Together and the tips.
- **Progress** now opens with **What helped this week**, strengths first: steps done on their own and together, steps getting easier (together before, on their own now), what the child asked for when not ready, what they chose after a break, their favourite calm supports and cards. It says plainly that these are observations, not a test.
- **Share a report**: choose what to include (In short, What helped, Practice numbers, Feelings, What they told Lumi, What they say helps, Notes from home) before printing or downloading.

## Lumi's title page and story (js/intro.js)

The app opens on Lumi's title page every time: **Play** goes to the home page and **Lumi's story** plays the story, so the child can watch it whenever they like. The first time, there is only **Start**, which plays the story.

- Full-screen pictures with one short line each: "Lumi lived in the sky." "Lumi wanted a friend." … "Lumi found you!" "Hi! I am Lumi, your buddy."
- **The child chooses twice and the story follows:** how Lumi comes down (star, rainbow or cloud) and how Lumi says hi (wave, dance or hug). That is nine different tellings.
- The first time, Lumi asks **What is your name?** and greets the child by name ("Hello, Mia!"). Watching again skips the name.
- The child sets the pace: nothing moves on until they tap. Every line has a speaker button, and **Skip** is in the corner.

## My day scenes look real (js/daygames.js)
Each day task is drawn on one fixed stage that scales to fit any screen, so nothing slides or floats on tall or wide tablets. Things sit where they would in real life: Lumi sits in the bath water, the tap and shower pipe are fixed to the wall, the sink has a stand, lamps and books are on a bedside table, the stove and food are on a kitchen counter, the noodle stall reaches the floor with the uncle behind the counter, the train stops at the platform edge, and teachers, therapists and dentists stand on the floor. A soft shadow, gentle light and floorboards add depth without extra clutter.

## Music corner (js/music.js)

Fun › **Music**. Six instruments to play, and two ways to practise rhythm.

The instruments look like the real thing, with soft shading: a drum kit with chrome rims, tuning bolts, shells and cymbal stands; a xylophone nailed onto a wooden frame; a piano with a wooden case, red felt and glossy black keys; a ukulele with a sound hole, bridge, fretboard and tuning pegs (it keeps its shape on any screen); a kompang with brass tacks and a wooden frame; and painted shakers with wooden handles.

- **Instruments**: drums (boom, tap, tom, tss, ting), xylophone, piano (with black keys), ukulele (four strings), kompang (dum in the middle, tak at the edge) and shakers. A pad sounds the moment a finger lands, several fingers can play at once, and sliding a finger across the xylophone, piano or ukulele plays each note in turn.
- **Play**: free play. **Beat** switches on a soft backing beat (slow, medium or fast) with four lights that take turns, so the child can play along.
- **Keep the beat**: a steady tick and four lights. Tap any pad in time; each tap that lands on the beat fills a star. Taps that miss cost nothing. Easy is 60 beats a minute with a wide window, Hard is 100 with a narrow one.
- **Copy me**: Lumi plays a short rhythm, shown as dots (a big dot is a long sound, small dots are quick ones). The child plays it back. Only the pattern is judged, not the speed, so a child who taps slowly still gets it right. After one miss Lumi plays it again; after a second try the game moves on with "Good try!". Four rhythms, then stars.
- Three volume steps; the level (one, two or three stars) sits under the instrument list. Leaving the corner stops the beat. All sounds are made by the app (Web Audio): no sound files, works offline.

Why rhythm: school drumming programmes for autistic pupils have reported better timing and dexterity, and better concentration and following of instructions, after ten weeks of short sessions. Steady, predictable beats are also calming for many children.

## Art studio (js/art.js)

Fun › **Art**. Drawing and colouring build hand control and give children who speak few words a way to show what they feel.

- **Colour in**: six pages drawn in Lumi's style (Lumi, an MRT train, a bowl of noodles, a flower, a fish tank, a house under a rainbow). Pick a crayon, tap a part to fill it, with a soft 3D shade. With **Colour dots** on, each part shows a dot of a colour it could be, and the guide hand points at the matching crayon and then the dot. Any colour is fine; nothing is ever wrong. Undo, start again, Save.
- **Paint**: a sheet of paper for a finger. Brush (three sizes), rainbow brush, glitter, five stamps (star, heart, flower, paw, Lumi) in any colour, eraser, undo, start again. **Idea** suggests something to paint ("Paint how you feel today").
- **My art**: saved pictures hang in wooden frames (up to 12). Tap one to see it big; Lumi says what she likes about it.
- Up to 3 stars a day for finished pages and saved paintings.
- **Pencil case** (top of the crayons): more art materials to buy with stars. Star glitter pen (4), neon marker (3), watercolour (4), shiny metal pen (5), chalk (3), and More stamps (5: rocket, sun, car, cat, rainbow). Tap once to see the price, tap again to buy. Each material works for colouring in (a glitter fill sparkles with little stars, metal shines, neon glows, chalk is dusty, watercolour is soft) and for painting (the glitter pen leaves a trail of stars).
- **Frames for Lumi's room**: Room > Art sells six frames: wooden (3), white (3), rainbow (5), gold (6), round flower frame (5) and a standing easel (6). A new frame shows the newest picture straight away. Tap a frame in the room, then the palette button, to choose a different picture; or in My art tap **Hang in room** and pick the frame. Frames move, grow, shrink, turn and go away like everything else in the room, and show on the home screen too.

## Lumi's garden (js/garden.js)

Fun › **Garden**. Gardening practises following steps in order and waiting for something to grow, and touching and smelling plants is gentle sensory play.

- Four wooden planters in two rows. Tap an empty one and pick a seed: tomato, strawberry, carrot or sunflower.
- Planting is the same four picture steps every time, shown like a timetable: **Dig** (spade), **Seed** (seed packet), **Cover** (pat the soil three times), **Water** (watering can). A sprout pops up.
- Plants grow while their soil is wet (dark). Dry soil turns light and cracked, the plant droops and a water drop shows it is thirsty. Weeds pop up (tap to pull them into the green bin), a snail may climb the leaves (tap it and it goes gently to the grass), and a bee visits the flowers (tap it: bees help flowers turn into fruit).
- Tap a plant to touch and smell it: Lumi says how the leaves feel and smell.
- Pick ripe tomatoes and strawberries one by one, pull the carrot with three tugs, collect the sunflower's seeds. Everything goes in the basket, which keeps count.
- Plants grow one step while the child is away for a few hours, then wait, thirsty. Plants never die.
- Tools work by tapping (tap a tool, then a planter) or by dragging the tool onto a planter.

## "Go!" games (js/games-fun.js)

A fifth shelf in Games. Each game is built on a kind of play that research and practice guides say children, and autistic children especially, choose most: things that answer at once when touched, things that roll, spin and drop, a moment of waiting before something happens, catching and collecting, lining things up, and trains.

- **Ball run** (cause and effect): tap a pipe, the ball rolls down. Every bridge slopes downhill one way; a ball that reaches a bridge's high end rolls down it to the next pipe, and a ball passing its low end keeps falling. Which pipe leads to the star cup? Hard has five pipes and seven bridges.
- **Go fishing** (catching): pull the hook down onto a swimming fish. Medium: one colour only. Hard: in number order.
- **Blow the balloon** (waiting, then whoosh): pump the balloon up to the ring and let it go; it whizzes round. Too much air and it sighs back down. Nothing ever pops.
- **Spin the windmill** (round and round): spin the sails with a finger (or tap them). The wire to the houses glows while the sails turn, the battery fills, and each full battery lights a house on the hill.
- **Build the train** (lining up, counting): put the carriages in order behind the engine; the train then drives off the way the engine faces. Hard counts in twos.

- **Rhythm kitchen** (js/rhythm-kitchen.js; cook to the beat with a crew, in the spirit of party-game rhythm kitchens):
  - **The crew:** the child cooks in a row of four chefs in chef's hats: the child, Lumi, and Lumi's friends Momo (pink) and Kiwi (green). Each has a station on one long counter in a tiled kitchen.
  - **How it plays:** notes slide to a ring, and the child taps anywhere on the beat. On every note the whole crew cooks together, and each chef gets a pop-up: "Perfect!", "Nice!" or "Good!" for the child, "Nice!" or "Great!" for the friends.
  - **Courses:** chop the carrots, butter the toast, stir the soup (Medium and Hard), flip the prata, serve the plates (Hard). Each station changes as it cooks: the carrot gets shorter, the butter spreads, the soup swirls, the prata turns golden, the plate fills up.
  - **Ta-da!** Each course ends on a gold star note, and every chef holds up what they made.
  - **Cooking meter:** a fork-and-knife meter on the right fills with every good tap. Then lunch is set out on the counter, and the crew cheers with one to three chef hats.
  - **Nothing is lost:** a missed note just floats past and the friends keep cooking. Space or Enter also plays, for a keyboard or switch.

All six have Easy, Medium and Hard, no losing and no clock, and can be switched off one by one in Grown-ups › Activities.

## Adventure games (js/games-adventure.js)

A sixth shelf in Games, in the spirit of the classic run-and-jump, kart and party-board games. The worlds and pictures are Lumi's own.

- **Lumi's run** (run and jump): Lumi runs by itself and one tap anywhere jumps. Hop the bushes, collect the stars, reach home. Medium adds gaps and floating ledges. Hard adds sleepy snails to bounce on and a second jump in the air.
- **Lumi's kart** (steer): two big arrows move the kart between three lanes; we see Lumi from behind, driving up the road. Collect stars, drive round the cones, roll over a yellow pad to zoom. The arrow keys work too.
- **Star path** (a board game): roll the dice and hop along the path to home. Stars are collected on star spaces and a spring bounces Lumi two more. On Easy, Lumi hops and counts aloud. On Medium the child counts the steps and taps where Lumi lands (after two misses the steps are numbered). Hard rolls two dice and adds them.

Kept gentle on purpose: no lives, no timer, no losing. A bush only stops Lumi until the child jumps. A fall into a gap puts Lumi straight back on the path, standing still until the child taps. A cone only slows the kart for a moment, and the finish line is reached even with no steering.

## Full screen

The app fills the whole window with no bars at any tablet or laptop shape (app.js `fit()` reshapes the stage from about square to very wide). On a tablet browser, the first tap on Play also asks the browser to hide its bars. Installed to the home screen, it opens full screen already.

## Stories: "You choose!" (js/story-paths.js)

Every story has two places where the child decides what happens next: which drink Lumi gets, how Lumi says hello, what goes in the cosy corner, which way out of the station. Each choice opens its own short scene where the child does the thing they chose (drags it to Lumi, or taps to do it). Nothing is a wrong answer.

- "You did it!" shows **Your story this time** (the choices as pictures) and stars for how many of the story's ways the child has found, so playing again is a reason to choose something new. Choices not tried yet are marked **New**, and the story shelf shows the count (for example 3/6).
- The ways found are kept in `state.storyPaths`. To add a fork to a story: `fork(storyId, afterStepId, { key, q, opts })` in js/story-paths.js. A step with `when(st)` is only part of the story when the child chose that way.

## Set up around each child: "What should Lumi help with?"

Lumi is for children and youths with a range of special needs, not only non-verbal children. Grown-ups pick one or more focus areas, by need rather than diagnosis (nothing is shown to the child): Communicating, Feelings and calm, Routines and getting ready, Sensory comfort, Going out and new places, Focus and waiting, Everyday life skills, Friends and turn-taking, Easier touch. It is step 2 of first-run setup and on Grown-ups › Overview (`js/focus.js`). Each focus:

- puts its home button first and stars its skills on the child's screens,
- lists its stories and lessons first, marked "For Mia",
- turns on settings that usually help when it is added (for example Sensory comfort: less movement, quieter music, a calmer voice; Easier touch: tap instead of drag, bigger text), and says what it changed,
- adds one number to Overview and Progress (for example "12 talk-board messages this week").

**Grown-ups** opens on an Overview: the child, what Lumi helps with, big buttons for every task (Timetable, Coming up, Activities, Sensory, Progress, Notes, Child, Back to Lumi) and this week at a glance. The other pages keep the everyday settings in view and fold the rest into closed sections (tap to open; they stay open while you use them).

## Made easier for grown-ups

- **Getting started** (Overview): five steps that tick themselves (choose a focus, check the timetable, add a family word, try a story, set sound and reminders). Each one opens its page. The list hides itself when all five are done, or tap Hide.
- **Share a report** (Overview or Progress): one page for a teacher, therapist or doctor, for the last 7 or 30 days. It has what Lumi helps with, a short summary, practice numbers, feelings, what the child told Lumi before and after stories, what helps them, and notes from home. **Print or save as PDF**, or **Download as a file** (an HTML page that opens on any device).
- **Grown-ups password**: Grown-ups always asks for a password. The first time it is opened, the grown-up makes one up (at least 4 letters or numbers, typed twice); after that it is asked every time Grown-ups is opened from the child's screens. Change it in Child › Grown-ups lock. **Forgot password?** asks a sum written in words and then lets you choose a new one, so nobody is locked out. Only a scrambled form is kept on the tablet (`state.lock.hash`), never the password itself. An earlier 4-digit PIN carries over as the password.
- **Timetable**: one **Copy day** button (pick the days, or Weekdays / Weekend / Every day). On today's day, **Today only** changes the plan just for today (a dentist visit, a public holiday) without touching the usual week; tomorrow goes back to normal, or tap Undo today's changes. Drag a step by its dots to move it (the times stay put and the steps swap into them), or use Earlier / Later in the Step panel.
- **Progress** starts with three plain sentences (days used, feelings shared, stories practised and whether the child felt better afterwards). The charts are folded underneath in "Charts and details".

## Games: four shelves, three levels each

Fun › Games has 17 games on four shelves, so a child sees at most 7 cards at a time. The shelves are tabs in the same style as the room's tabs:

| Shelf | Games |
| --- | --- |
| **Calm** | Bubbles, Copy the tune, Catch stars, Waiting game |
| **Think** | Match, Jigsaw, What next?, Feed Lumi (apples, bananas, biscuits, carrots, bread), Way home, Find it |
| **Everyday** | Sort it, Weather, Lumi's kitchen, Go shopping, Cross the road, Tell the time, Zip and button |
| **With Lumi** | the turn-taking games (Hawker uncle, I spy, Music echo...) |

Grown-ups › Activities lists the game switches under the same shelf names.

Every game has **Easy**, **Medium** and **Hard** buttons (one, two or three stars) in its top bar. A game opens at the level the grown-ups chose; the child can change it, and each game remembers its own level (`state.gameLevels`). Finishing a game offers **Harder** next to Again. No timers end a game and nothing is lost.

### Everyday games (js/games-life.js)

These are done with the hands, not by pressing "next":

| Game | What the child does | Easy | Medium | Hard |
| --- | --- | --- | --- | --- |
| Lumi's kitchen | Rub the carrot under the tap, slice along dotted lines, stir the wok in circles, drag the noodles to Lumi's bowl. A step strip shows what is done and what is next | chop, stir, serve | wash first | find 3 things from the recipe card, two vegetables to chop |
| Go shopping | Drag what is on the list into the basket, then drag coins and notes onto the tray | 2 things at $1, pay with $1 coins | 3 things, $1 coins and $2 notes, exact money | 4 things with 50¢ prices, $5 notes, gets change |
| Cross the road | Press the crossing button, wait for the green man, look, then press and hold Walk | one "look both ways" | look right, left, right in order | a zebra crossing with no lights: wait until the cars stop |
| Tell the time | Turn the clock's hands with a finger to the time of something in Lumi's day | o'clock, short hand only | half past, both hands | quarter past and quarter to, words only |
| Zip and button | Pull the zip up, drag buttons into their holes, push the buckle together, pull the laces tight | zip and 2 buttons | 3 buttons and a buckle | 4 buttons from the top down, plus laces |

Walking too early in Cross the road, the wrong coin, or a button in the wrong hole gets a short spoken reason and another go. The chopping board is shared with **Hawker uncle** through `A.KITCHEN` (see *Hawker uncle: a real food stall* above). In Lumi's kitchen the dry noodles are picked from the fridge and the bowl Lumi gets holds the same noodles and vegetables that were chopped and fried.

### The other games (js/play.js, js/games-more.js)

| Game | What the child does | Easy | Medium | Hard |
| --- | --- | --- | --- | --- |
| Feed Lumi | Drag (or tap) food to Lumi's plate, the number Lumi asks for | 1 to 3 of one food | 2 to 5, with a wrong food in the tray | two foods at once |
| Copy the tune | Lumi rings bells; ring them back in order | 3 bells | 4 bells | 5 bells, quicker |
| Way home | Slide Lumi through a maze to the house | 4 × 3 maze | 6 × 4 with bonus stars | 8 × 5, collect all stars first |
| Catch stars | Move Lumi to catch falling stars | slow, catch 8 | faster, catch 12 | fastest, dodge raindrops, catch 15 |
| Find it | Find the thing Lumi names in a room. Pictures, the clock and lights hang on the wall; furniture, toys, pets and clothes are on the floor | 4 big things, picture shown | 8 things | 12 small things (dropped clothes lie at an angle), word only |
| Weather | Drag the right clothes onto Lumi | 1 thing, 2 choices | 2 things, 4 choices | 2 things, 6 choices |

Bubbles (Hard: pop only the colour Lumi names), Match (3, 6 or 8 pairs), Jigsaw (4, 6 or 9 pieces), Sort it, What next? and the Waiting game (10, 20 or 30 seconds) have levels too.

Lists that scroll (stories, lessons, the shops, dress-up rows) leave room around their tiles, so the yellow guide glow and selected rings are never cut off.

## Lumi's room: wallpaper and floors (js/roomstyle.js)

- **Walls tab** (the paint roller): 8 wallpapers (cream, stripy, spotty, sky, rainbow, leafy, purple, night sky) and 6 floors (wood, pale wood, tiles, green, pink and blue carpet). Cream walls and the wood floor are free; the others cost 2 to 6 stars. The choice also shows at home and beside the games. Saved in `state.roomStyle`.

## Lumi's room: turn things and take them out

Tap anything in the room and the bar under the shop shows five buttons: smaller, bigger, **turn** (an eighth of the way round each tap, `state.roomRot`), **take out** (the red bin, `state.roomAway`) and done. A thing that is taken out is not lost and costs nothing to bring back: its shop tile says **Put back**. Undo works for turning and taking out too. Lumi can be made bigger or smaller but stays upright and stays in the room.

## Lumi's room: bigger or smaller

In Lumi's room, tap anything (or Lumi) and big **−** and **+** buttons appear under the shop. Each thing can be made smaller or bigger in 8 steps (half size to just over double); it grows from where it stands, so its feet stay on the floor. Sizes are saved with the room (`state.roomSize`) and show on the home screen too. Undo puts back the last move or size change. Tap the tick to put the buttons away. Owned things tapped in the shop are picked too.

The room shop now has 20 things: a clock, teddy bear, fairy lights, balloons, toy box, desk, bed, tulips, a little tree, a big plant and a bird, as well as the first nine. The clothes shop adds star clips, a bow tie, bunny slippers, a bead necklace, a beanie, sneakers, a balloon, a sun hat, bunny ears and a guitar. Bags no longer draw a strap across Lumi's front.

## Fits any screen

Lumi fills the whole screen on any device held sideways: phones, iPads (any size), Android tablets, laptops and big monitors, with no black bars. It is designed on a 1194 × 834 landscape "stage"; `fit()` in `js/app.js` keeps that height (or width) and stretches the other side to match the screen's shape, so the flexible screens simply grow. The story and lesson pictures are scaled to use the space too (`fitScene()` in `js/stories.js`): on a wide screen such as a phone or a 16:9 laptop the picture fills the height and the words move into a column beside it. The notch and home bar are kept clear, and the strip around them takes the colour of the current screen. Held upright, a phone shows "Turn me sideways" (the buttons would be too small). A tablet held upright, or fixed upright on a wheelchair or stand, shows the whole app centred, with the screen's colour above and below; so does a desktop window narrower than it is tall.

## Colouring pictures in groups

Art › Colour in now has 18 pictures in seven groups:

| Group | Pictures |
|---|---|
| Lumi | Lumi, Flower |
| Animals | Fish tank, Cat, Butterfly |
| Places | Rainbow house, Playground, Beach |
| Transport | MRT train, Bus, Aeroplane |
| Toys | Teddy bear, Blocks and ball, Kite |
| Home things | Teapot and cup, Washing machine |
| Food | Noodles, Ice cream |

- **The side** shows only the group of the picture being coloured, so there are never too many choices on screen.
- **More pictures** opens a tab for every group, with big pictures to choose from.
- **Every picture** works with Colour dots, the pencil case materials, Save and My art, like the first six.
- **The new pictures** are in `js/art-pages.js`.

## Everyday use (from the AAC playtest review)

- **Going out**: a big button next to Go on the home screen opens Out and about in one tap.
  - It now has 12 needs: food, drink, more, finished, toilet, too loud, a break, help, stop, wait with me, what's next and I'm lost. Talk and My card are in its top bar.
  - Each need shows a big card the grown-up can read, and Lumi says it.
  - While Out and about is open, the screen stays still and Lumi's chimes are soft. Grown-ups › Sensory can turn this off.
- **One tap for quiet**: the Pause menu has *Turn sound off*. It switches off Lumi's voice, chimes and music together, and the same button turns them back on.
- **Tomorrow**: My day has a *Tomorrow* button. It shows tomorrow's plan in pictures and anything coming up, with a Read button, so the child can get ready the night before.
- **Asking is noted, not scored**: Grown-ups › Progress › *What helped this week* now shows *Asked for what they needed*, for example a break (4), help (2), stop (1). It counts asking for a break, help, stop, too loud, the toilet, food or a drink, from anywhere in Lumi.
- **A steady talk board**: Grown-ups › Sensory › *Talk board folders* hides folders the child doesn't use. Core always stays first, in the same place.
- **A gentle buzz when tapping**: an option for Android tablets that can vibrate. It's off at first.
- **Helping your child talk**: four short tips on Grown-ups › Support:
  - show, don't ask;
  - offer two choices;
  - wait;
  - answer every try.
- **Already in Lumi**, as the review suggested:
  - offline use;
  - the Grown-ups gate (hold, then a password);
  - a Break button on every screen;
  - tap instead of drag;
  - upright tablets;
  - real photos and names;
  - familiar recorded voices;
  - the dentist and other Coming up stories with your own photos;
  - Now & Next;
  - no scores or "wrong" answers;
  - the routine builder and ready routines;
  - privacy (everything stays on the device).

## Guidance: first time, or when the child asks

Lumi doesn't keep pointing. The guide hand, the glow and "Tap here" only come in two cases:
- the **first time** a child meets something: a screen, a step in a game, or a page in a story or lesson;
- when the child taps **Hint**, the yellow bulb next to "Hear it". It's now on every screen that can guide.

After that, the child is free to look, choose and take their time. In lessons, Lumi also shows ("Watch me") each step only the first time; "Show me" is always there.

After a wrong try, Lumi still says a gentle word ("Tap a face first"), but the hand doesn't come unless the child asks.

Grown-ups › Sensory › *When Lumi shows what to tap* has three choices:
- *First time + Hint* (the default);
- *Every time* (after a pause, as before);
- *Only on Hint*.

*Show the first-time help again* resets it, for example for a new child.

## Calm corner: stars, narrators, music

What helps children with autism and other special needs calm down:
- slow breathing with a longer breath out;
- counting slowly;
- deep pressure and squeezing;
- low light and quiet;
- soft, slow, repetitive music with no surprises;
- a calm adult (or Lumi) doing it with them.

The calm corner already had Balloon, Squeeze, Count and Bells. It now also has:

- **Count the stars** (`js/calmplus.js`): a night sky. One star comes out at a time; tap it and Lumi says the number with a soft note. If the child only watches, the star lights up by itself, so there's no wrong way. Ten stars join into a heart. *10 → 1* counts down instead (counting slowly down from 10 is a calming strategy used in schools).
- **Who reads to me?** (`js/narrator.js`; Calm corner › Voice, or Pause › Choose a voice): the child picks the narrator they like:
  - 12 narrators: Lumi, a girl, a boy, a grown-up woman, a grown-up man, Grandma, Grandpa, a teacher, Storyteller Owl, Big Bear, Little Star and a friendly robot.
  - Tapping one says hello in that voice. "How it sounds" (gentle, calm and slow, cheerful, slow and clear, quiet) works with any narrator.
  - On a tablet with several voices, each narrator uses a different one, plus its own pitch and speed.
  - Grown-ups › Sensory › *Voices on this device* lets grown-ups try every English voice and use one as the *Tablet voice* narrator.
- **Three new calm tunes** (`js/audio.js`), written for Lumi and made live in the browser, so there are no music files and nothing is copied:
  - *Starlight*: a kalimba tune at 60 beats a minute.
  - *Rocking boat*: a music-box waltz at 54.
  - *Quiet forest*: a slow flute over warm chords and a soft breeze, at 50.

  Each is a short tune played again and again, soft and low, with no drums and no words. The tune the child picks last in the calm corner also plays in the break space, Lumi's room, the pet corner and at bedtime.
- **Words come first**: whenever a narrator, a grown-up's recording or the home language is speaking, all music (including "My music") drops to a quarter and its bright notes soften. It comes back slowly once the words end, so the music never talks over Lumi.

## Words never overlap

These checks keep words readable on any screen, at any text size and in any home language.

- **Every button and text box** (`js/fittext.js`): after each draw, any button or box whose words don't fit is made a little smaller, step by step, down to 70%. When the words fit, nothing changes. Short labels like "I did it!" and times stay on one line.
- **Story pictures** (`declutter()` in `js/stories.js`):
  - A choice panel or the "And you?" row that covers a sign moves to the other side, or higher or lower, whichever is clearest.
  - A speech bubble that covers a sign or another bubble slides to the nearest clear spot.
  - Speech bubbles fit their words, so "Waaah!" never breaks onto two lines.
- **Line breaks**: short labels are balanced across their lines, and longer text avoids a single word on its own line.
- **Talk board folders** keep their size, and the column scrolls if a home language and Extra large text make it too long.
- **Tested** with a script that looks at every screen, game, My day step, story and lesson step, and pop-up. It checks for:
  - words on top of other words;
  - words partly hidden behind a button or picture;
  - words cut off or spilling out of their button;
  - a lonely bit on the last line.

  It ran on 4:3 iPads, 1194 × 834, 16:10 and 16:9 laptops, phones held sideways (iPhone, Android) and an ultra-wide monitor. It covered all three age groups, text sizes up to Extra large, and Chinese, Malay and Tamil.
- **One style everywhere.** A style check reads every word on every screen: its font, size, weight and colour, and whether it sits on a picture or on other words.
  - **One font:** Nunito, in bold weights only (700 to 900), so every screen reads the same.
  - **One type scale:** 15, 16, 18, 20, 22, 24, 26, 28, 30, 34, 40, 46, 56 and 64 (on the 1194 x 834 stage). Nothing is smaller than 15. Odd sizes in between (11 to 14, 17, 19, 21 and so on) were moved to the nearest step.
  - **Sentence case:** labels are no longer in small capitals, so short labels read like every other label.
  - **Readable colours:** a word in a category colour (a game's kind, a talk board folder) uses a deeper shade of that colour so it can be read. Faint words (empty message, locked badges, empty basket) are dark enough to read too.
  - **Card titles match:** the titles on the Games, Stories and Learn cards are all the same size.
  - **No words on pictures:** the small pictures on the Stories cards show the place only, without tiny answer buttons or speech bubbles on top.
- **Buttons never sit on top of each other.** A second script taps its way through every screen and checks that no two buttons overlap, that nothing falls off the screen, and that every game opens.
  - **The top row makes room for Break and Pause.** If the Back, Say and Hint buttons and the tabs need more room, the tabs get a little narrower first. If that is still not enough, they move to a row of their own.
  - **The drum kit keeps its shape** on wide phones, so the drums never pile up or fall off the bottom.
  - **I spy spreads things out**, so a finger never touches two at once.
  - **Reminders on the talk boards** pop up at the bottom, so they never cover the message or the Clear button.

## Home language (Chinese, Malay, Tamil)

Grown-ups › Sensory › **Home language**. Pick 华文, Bahasa Melayu or தமிழ் and:

- the talk board, feelings and My day show the home-language word under each English word
- Lumi speaks English, the home language, or both (English first, then the home language)
- **Change words** lets a family use its own words (for example 婆婆 instead of 奶奶 for Grandma); photo words in Activities get their own translation box
- the screen says whether this tablet has a voice for the language. Without one, the words still show and Lumi speaks English (add voices in the iPad's Settings › Accessibility › Spoken Content › Voices, or Android's Text-to-speech settings)

The talk board reads a message word by word, which suits Chinese and Malay well; Tamil word order differs, so the Phrases folder (whole sentences) sounds more natural. All translations (`js/lang.js`) should be checked by a native speaker before a real release, Tamil especially.

## Ready for the App Store and Google Play

- **Nothing loads from the internet.** The font is kept in the app (`css/fonts.css`; put `Nunito-Variable.ttf` in `fonts/`, see `fonts/README.txt`; without it Lumi uses the tablet's own rounded font).
- **Online features are off until a grown-up turns them on:** the microphone in Chat (behind a grown-ups-only check, `A.parentGate` in `js/store.js`) and live bus times (needs a relay link).
- **Privacy:** Grown-ups › Child › Privacy says what Lumi keeps (everything stays on the tablet). `privacy.html` is the privacy policy to host and link from the stores (fill in your email).
- **Tap instead of drag** and **High contrast** (Grown-ups › Sensory), for children who find dragging hard or need stronger outlines. In Learn, "Do it with me" helps with any step, including press-and-hold.
- **Reminders wait** until a story or lesson step is finished.
- **The native app** (iPad, iPhone, Android) is in `../app` (Capacitor). `js/native.js` adds the native voice on Android, timetable reminders as notifications when Lumi is closed (Grown-ups › Child › Reminders when Lumi is closed), the Android back button, and the splash screen; in a browser it does nothing. See `../app/STORE-GUIDE.md` and `../app/store/listing.md`; App Store screenshots are in `../app/store/screenshots/`.

## App icon

Grown-ups › Child › **App icon**: choose the picture for Lumi on the tablet's home screen from twelve designs (Lumi's face, Peekaboo, Little light, Hello wave, Wordmark, Talk and feel, Wonder, Cosy blanket, Sunny day, Glow on teal, Moon and spark, Corner peek) or the original. The choice belongs to the tablet, not to one child. It changes the browser tab icon, the iPad/iPhone home-screen icon and the install icons (including Android's round "maskable" icon). A home-screen icon is copied when Lumi is added, so if Lumi is already on the home screen, remove it and add it again. The pictures are `icons/app-<name>-180|192|512.png` and `app-<name>-mask-512.png` (`js/appicons.js`).

## Learn with Lumi (real-life lessons)

Fun › **Learn**. Every built-in lesson is now a real place the child acts out with Lumi, on the story engine (`js/learn-*.js`), instead of tapping a picture:

- **Brush teeth** (`learn-teeth.js`): pull the step stool to the sink, turn on the tap and wet the brush, press and hold for a pea of toothpaste, then the mirror view: brush the top teeth, the bottom teeth, the back teeth and the tongue (Lumi counts to ten), spit, rinse with the cup, put the brush back and turn off the tap, and smile in the mirror. The mouth is friendly: teeth inside the mouth, the tongue behind the bottom teeth.
- **Wash hands** and **Use the toilet** (`learn-bath.js`), **Get dressed** and **Pack my bag** (`learn-bedroom.js`), **Buy food at the canteen**, **Make a sandwich** and **Do the laundry** (`learn-life.js`). Teens' "Order at the hawker centre" opens the hawker story.

How every lesson helps a child who has never done the task and is scared to try:

- **Watch, then do.** Lumi shows each new step first with a see-through hand (after the words are read), then the child tries. Grown-ups › Sensory › "Lumi shows each step first" turns this off.
- **Show me** is always in the bar: tap it to see the step again. After that, **Do it with me** does the step together with Lumi, so nobody gets stuck.
- One small action per step, written in the bar as well as spoken, big things to drag, nothing timed and nothing marked wrong. Easy has fewer steps; Medium and Challenge add steps (like the back teeth and the tongue).
- The cards say how many small steps a lesson has.
- At the end: **Try it for real**. When the child really does it, they tap "I did it for real" for a star (logged for grown-ups, and it counts towards the skill badges).

Lessons a grown-up makes with photos (Grown-ups › Activities) still use the simple photo player.

## Gentler pace

- **My day** shows the one thing to do now in words in the bar ("Tap the curtains."), not only spoken.
- Little ones see just **Now** and **Next** at the top of My day, not a long list of jobs.
- Badges and streak celebrations wait until the child has finished the step (or the story or game), so they never pop up in the middle of a task.
- In stories and lessons, the hint hand waits longer, so it never rushes in on top of Lumi showing the step.

## Waiting game

Fun › Games › **Waiting game**. Gentle practice for waiting: the child picks the bus, food cooking or a queue. A timer ring empties while the bus drives closer, the pot steams or the queue gets shorter, and Lumi waits calmly with them, saying what helps. While waiting they can breathe, count, squeeze, or look around (find three things in the picture). "It's too hard" is always there: the first time Lumi helps wait just 5 more seconds, the second time the wait ends kindly. Waits start short (Easy 10 s, Medium 20 s, Challenge 30 s) and grow by 5 seconds each time the child waits all the way (`js/waitgame.js`).

## More than one child on a tablet

Grown-ups › Child › **Children on this tablet**: add a child (they go through setup), switch, or remove. Each child has their own Lumi, timetable, words, stories, stars and progress. When there is more than one, Lumi opens on **Who is playing?** and the menu shows a Switch chip. Voice recordings and uploaded music are shared. Backups save the child who is playing (`js/profiles.js`).

## Feelings and breaks over time

Grown-ups › **Progress** › Feelings and breaks: a week at a glance (feelings with the hard ones ringed, breaks, waiting practice, and what was different about each day: occasional timetable steps, Coming up events, plan changes, journal notes), with earlier weeks one tap away. Below it, Lumi points out patterns from the last four weeks in plain words, such as harder days with a certain step, school days compared with days off, plan changes, the time of day and activity most breaks happen in, harder weekdays, and what helps most while waiting. Every feeling, break and change is now kept with its time and place (`js/feelchart.js`).

## Story adventures (interactive real-life practice)

Fun › Stories. Each card shows a real scene from its story (with Lumi and the people in it) and the first words of the story; the list scrolls. Learn with Lumi's lesson cards work the same way. Each story is a set of scenes the child acts out with Lumi, with guidance at every step: Lumi says what is happening and what to do, the guide hand shows where, and wrong tries get a kind hint instead of a "no". Choices carry through the story.

- **Lunch at the hawker centre:** choose what helps with the noise (headphones really go on), chope a free table by dragging the tissue packet (busy and already-choped tables explain why not), pick a stall, wait in the queue and step forward when it moves, order from the menu (one dish is sold out), say the order with a talk card, pay by cash, card or phone, carry the tray to your table, eat, take the tissue back and return the tray.
- **Dentist, Haircut (with the mirror view), Polyclinic, Supermarket, MRT, Birthday party, New teacher, Fire drill, Asking for help at work:** the same kind of hands-on scenes for each place.
- Everyone in the stories is a full-body character (`js/people.js`): parents, grandparents, teachers, dentist, doctor, hairdresser, hawker uncle and aunty, cashier, MRT staff and more.
- Payments use one guided step for all stories (`SX.payStep`): cash (drag notes and coins until it adds up, then take the change), card (tap on the reader) or phone (scan the QR code).

**Doing it for Lumi, then for me.** Every story and every Learn lesson links Lumi's practice to the child's own life (`js/story-me.js`):

- **Before:** at home, Lumi asks "Have you been to the dentist?" (Yes / Not yet / Not sure; for lessons: By myself / With help / Not yet) and "How do you feel about going to the dentist?" (Happy, Okay, Worried, Scared). Lumi says how he feels too, often the same ("I feel a bit worried too. You can help me.").
- **During:** tap Lumi any time and he answers: how he feels now, and thank you for helping. "What could help Lumi?" is no longer just a tap: the child gives the idea to Lumi (drags it to him; headphones go on his head), or breathes slowly with him (tap the circle: in for 3 seconds, out for 3, twice; Lumi's body breathes too). Then Lumi asks "And you? What helps you?".
- **After:** "Now it's your turn, Mia!" The child drags four pictures into order (First, Next, Then, Last) to make their own plan for when they do it, Lumi reads the plan back, and the child says how they feel now. Lumi compares: "Before, you felt worried. Now you feel okay. Practising helps!"
- **For the grown-ups:** Grown-ups › Progress › "What Mia told Lumi" lists each story with the feeling before and after, whether the child has done it, and what the child says helps them.

To add this to a new story, give it a line in `ME` in `js/story-me.js` (the question, the feeling words, and four plan pictures in order).

Code: the engine is `js/stories.js` (the `A.SX` helpers are explained at the top); each story is its own file (`js/story-hawker.js`, `js/story-care.js`, `js/story-out.js`, `js/story-school.js`, `js/story-life.js`), and `js/story-me.js` adds the before and after steps.

## No emoji: drawn pictures everywhere

Lumi shows no emoji. Every picture (talk board, stories, games, settings) is a drawing with soft shading (`js/pics.js` and `js/pics-food.js`, `js/pics-things.js`, `js/pics-symbols.js`). If an emoji is still written somewhere in the data, `js/pics.js` swaps it for its drawing the moment it appears on screen. To add a picture: `LP.add('<emoji or name>', { label: 'Apple', svg: '...48 x 48 drawing...' })`.

## Coming up stories (social stories)

Grown-ups › **Coming up** prepares a child for something new or different. Pick a ready-made story (dentist, doctor, haircut, new school, visitors, birthday party, a new place, change of plan, or your own), set the date and time, edit the sentences and add real photos. Or make a **story to keep** (no date): All about me, When I feel angry, Taking turns, Visiting family, A different toilet. It stays in Stories under "Made for Mia".

- From a few days before (3 days, 1 week or 2 weeks), Lumi's home screen shows a countdown: "3 sleeps until Dentist", with a moon for each sleep. Tapping it opens the story.
- The story reader: a countdown cover, the grown-up's pages read aloud by Lumi, then "How do you feel about it?" (happy, worried, scared) and "I'm ready". The answer shows in Progress.
- On the day the event joins My day at its time, with the story ready to read before going (it can be turned off per story).

Code: `js/comingup.js`; the stories live in `state.comingUp`.

## Backup and use without internet

Grown-ups › Child › **Backup and offline**.

- **Save a backup** downloads one file (`lumi-backup-<name>-<date>.json`) with progress, timetable, words, stories, settings and photos. **Restore from a backup** loads it on this or another tablet (it asks first, because it replaces everything). Voice recordings and your own music are not included.
- **Use without internet:** when Lumi is opened from a web address (not by double-clicking the file), `sw.js` keeps every file on the tablet, so Lumi opens and works with no Wi-Fi. Add it to the home screen (iPad: Safari › Share › Add to Home Screen; Android: browser menu › Install app) and it opens full-screen with its own icon (`manifest.webmanifest`, `icons/`). A free way to host it is GitHub Pages: upload the `web` folder to a repository and turn on Pages.
- When you add or rename a file, add it to the list in `sw.js` and change `VERSION` there, so tablets pick up the new version (it shows the next time Lumi is opened).

## Lumi's rug and floors

Lumi never stands on a plain flat floor. Floors have soft floorboards, and wherever Lumi stands on a floor (menu, home, chat, room, games) a cute rug is laid under his feet, with his pets on it too. The wake-up game's "slide Lumi onto the rug" uses the same rug.

- `js/rugs.js` draws the rugs and places one under Lumi after every screen is drawn. Screens where Lumi is not on the floor (in bed, in the bath, at the table) get no rug.
- Rugs: Cloud (free), Bear, Flower, Stripy, Starry and Rainbow. The child buys and chooses them in **Lumi's room > Rugs** (`state.rug`, `state.rugs`).

## Move with Lumi (movement breaks)

The Break screen now has a **Move** button next to Music and Quiet. Breathing stays the default; Move swaps the middle of the screen for a short set of moves Lumi does with the child.

- **Pick:** Calm moves (slow stretches) or Energy moves (jumps and shakes). Grown-ups can lock it to one kind.
- **Go:** one move at a time, 3 for Little ones and 4 for everyone else, with a big picture, one short line, counting dots and Lumi doing the move.
- **Lumi shows how:** during a move Lumi gets arms and legs and acts it out in time with the count: arms swing up for jumping jacks, knees lift for marching, he tips side to side for a neck roll, presses on a wall for wall pushes, and sits on a chair for seated moves. Dotted arrows show which way to move. (The figure is drawn in `figureHtml` and moved frame by frame in `frame()`; each move's pose is in `POSES`.) Skip and Stop are always there. Nothing is timed against the child.
- **By age:** Little ones get animal moves (cat stretch, bear walk, bunny hops, starfish). Primary gets simple stretches and jumps. Secondary gets neck rolls, shoulder shrugs and jacks.
- **Seated:** every move has a chair version for children who use a wheelchair or need to stay seated.
- **Grown-ups > Break:** turn Move on or off, choose Calm, Energy or "Let the child choose", and switch on seated moves.

Code: `js/movebreak.js` (moves and steps), hooked into the Break screen in `js/kid.js`; styles are the `.mv-*` rules in `css/styles.css`.

## Chat with Lumi

A **Chat** button on Lumi's room at home opens a chat where the child talks to Lumi and Lumi talks back.
- **Picture chat** (everyone): picture buttons in groups (Feelings, I want, Ask Lumi, Fun). Little ones get one row of big pictures. Lumi asks questions too ("How are you today?") with picture answers.
- **Voice** (Primary and Teens by default; Grown-ups > Sensory can switch it on or off): a microphone button. Lumi understands simple words, and praises any sound it hears without words ("I heard you! Can you say it again?").
- **Keyboard** (Teens): type a message.
- Some replies lead somewhere: the calm corner, My day ("What's next?" shows the next step), games, stories, a break, or a big "I need help" card to show a grown-up.
- Everything Lumi says is written in `js/chat.js` (no AI, so grown-ups know exactly what Lumi can say). Voice uses the browser's speech service (Chrome or Safari) and needs the internet; picture chat works offline.

## Two-player games (with Lumi, or Together)

Each age group gets its own set of turn-taking games. The same game is played in two places:
**Fun > Games > With Lumi** (Lumi is the second player and takes its own turns) and **Together mode**
(the grown-up, sibling or friend is the second player on the same tablet). Grown-ups can switch each game
off in Grown-ups > Activities > Games. Easy, Medium and Challenge change the number of choices, rounds and hints.

| Age group | Games |
|---|---|
| Little ones | More, please! (ask for more on a tiny talk strip), Copy me, Peekaboo Lumi, Breathe together (both hold to grow the balloon), Feed the animals |
| Primary | Hawker uncle (order, eat here or take away, cook, pack, pay, say thank you), I spy (things stand on the ground and match the place: no sun or bus in the kitchen), Music echo, Lumi says, Hide Lumi (yes/no questions), Build it together |
| Teens | Plan our outing, Would you rather?, Our silly story, Shop and pay, How would you feel?, Phone practice |

Code: `js/teamgames.js` (the shared frame and helpers), `js/tg-little.js`, `js/tg-primary.js`, `js/tg-teen.js`
(the games), with styles in `css/teamgames.css` and `css/tg-*.css`.

## How the age groups and difficulty levels differ

**Age group** (Grown-ups > Child) loads a whole pack and changes how Lumi looks and feels:

| | Little ones (3-6) | Primary (7-12) | Teens (13-18) |
|---|---|---|---|
| Look | Soft and round, big rounded buttons, Peach cream colours | Soft and round, Meadow colours | Soft and round, low-colour Stone colours, squarer buttons, no bouncing |
| Home | Extra-big pictures, time only (no date), stars but no streaks | Pictures and labels, stars and streaks | A few words under each button, "done today" instead of stars |
| Fun | Games, Stories, Learn, Pet, Dress up (no room shop) | Everything | Games, Stories, Learn |
| My day | 3 big step cards, no times or extra labels, picture-only Skip | 4 step cards with times | 5 smaller step cards, steps are task checklists with timers |
| Talk board | Starts on Easy (12 buttons) | Medium (24) | Challenge (35 + keyboard and an Out and about folder) |

**Difficulty** (Easy, Medium, Challenge) can be changed on its own, for any age:

| | Easy | Medium | Challenge |
|---|---|---|---|
| Talk board | 12 buttons | 24 buttons | 35 buttons and a keyboard |
| Feelings | 2 choices | 4 | 5 |
| Games | 3 pairs, 4-piece jigsaws, slower bubbles | 6 pairs, 6-piece jigsaws | 8 pairs, 9-piece jigsaws, no picture guide |
| Tutorials | Fewer steps, less rubbing | All main steps | Every step |
| My day games | Shorter: 2 foods at breakfast, 2 dishes at lunch and dinner, half the teeth already clean, 2 taps instead of 3, less rubbing and holding | The full game | The full game, more rubbing and holding, no glowing hints, and a teddy at meals that Lumi must not eat |

## Reading time and bath time in My day

- **Bath and shower** end with pyjamas: after drying off with the towel, the child slides the pyjamas onto Lumi. Bedtime starts with Lumi already in pyjamas (story, lights off, blanket).
- **Reading** lets the child pick *My own book* (Lumi reads on the beanbag, then the child reads a real book) or *Today's Lumi story* (a different story from the Stories shelf each day, or *Pick another story*). At "The end" the child taps *Back to My day* and the reading step is ticked off. Grown-ups set this in Settings > Play and breaks: *Child chooses*, *Their own book* or *A Lumi story*.

## One font, words that fit

Everything in Lumi uses one font, Nunito (in `fonts/`, free under the SIL Open Font License), so every device shows the same letters. Words drawn inside pictures (a BUS STOP sign, a shop name, a cubby label) are checked after each screen is drawn (`fitSvgText` in `js/app.js`): if they are too wide or tall for their sign on that device, they are made a little smaller so there is always a margin around them. Buttons, chips and tabs keep their padding and never get squeezed.

## One icon style

Every picture icon in the app (child screens, the talk board, the calm corner, games, rewards and the grown-up screens) is drawn the same way as the My day step icons: a soft dark outline, bright flat colours and a small white shine. Plain control marks (back, close, plus, minus, tick, arrows, pause) stay as simple rounded strokes so buttons stay calm.

## Run it

**Easiest:** double-click `web/index.html`. It opens in your browser and works straight away.

**In VS Code (recommended while you edit):**

1. In VS Code, choose **File › Open Folder** and open the `lumi\web` folder.
2. Open the Extensions panel (Ctrl+Shift+X), search for **Live Server** (by Ritwick Dey) and install it.
3. Click **Go Live** in the bottom-right status bar. The game opens in your browser and reloads every time you save a file.

**On a tablet:** with Live Server running, open `http://<your-laptop's-IP>:5500` in the tablet's browser while both are on the same Wi-Fi.
(Find your IP by typing `ipconfig` in a terminal and looking for "IPv4 Address".)

Use Chrome or Edge for Lumi's voice. Sound and voice only start after the first tap (browsers require that).

## How it is organised

| Area | What it does |
|---|---|
| First-run setup | A grown-up picks the age group (3–6, 7–12, 13–18), difficulty, the child's name and the colours. |
| Art style and colours | Lumi has one art style, **Soft and round**, everywhere. Grown-ups choose the colours (11 sets, including the calm "Soft (low colour)" and "Stone") at setup or any time in Grown-ups › Child. Each age group starts with its own colours. |
| Stars | Stars you earn and the stars you tap in the routine are glossy golden stars. |
| Main menu | **Play** (Solo), **Together** (with a grown-up, sibling or friend) and **Grown-ups** (press and hold). The menu is personal: the sky follows the real time of day (morning, afternoon, evening, a starry night with a sleepy Lumi), Lumi greets the child by name, the child's photo hangs on the wall, a speech bubble shows what is next today (tap to hear it), and tapping Lumi (here and on the Home screen) makes Lumi do a trick: a jump, a turn-around, a wiggle dance, a squishy bounce, a star jump with sparkles or a big hug with hearts, each with its own happy sound and line. The pet joins in, and at night Lumi does slower, sleepy tricks. The Play card shows little pictures of what is inside, and the Together card shows the child and their grown-up's photos. Photos are added in Grown-ups › Child. |
| Pause | The round **Pause** button (top right) is on every child screen. It opens **Keep going**, **Start again** and **Exit**, and lets the child pick Lumi's voice (Lumi, Girl, Boy, Grown-up, Robot). |
| Real time | Lumi reads the tablet's own clock, date and time zone. The time on screen updates by itself, the timetable follows it, and a new day starts at midnight. |
| Streaks | Do a few things with Lumi each day (the daily goal) to keep the flame going, like Duolingo. Lumi's shield saves the streak if a day is missed, and rest days never break it. Tap the flame to see the week and badges. |
| Badges | New skills earn a badge with a celebration: first checklist, first words, Teeth hero, Story explorer, 7 day streak and more. |
| Guide | The next button always glows. If the child waits, a tapping hand appears and Lumi says what to do. **Hint** shows it straight away. |
| Back | The arrow at the top-left goes back one screen. |
| Reminders | A small banner slides in: the next timetable step is soon, time for a break, drink some water. It never stops play. |

### Solo mode (home)

The home screen has only **Go** and four big tiles: **My day**, **Talk**, **Calm** and **Fun**. Fun holds Games, Stories, Learn, Pet, Dress up and Room.

| Tile | What to try |
|---|---|
| **Go** | Plays the part of today's real timetable that matches the clock. Before some steps there is a **Before you go** checklist (toilet, shoes, bag, water bottle, bus card…). Tick each one, then **Ready**. Steps can have surprise changes (bus late, rain), with **Help** to name the feeling, say it and calm down. Every step is played with Lumi, then **Your turn!** to do it for real (see below). There is no star tapping. |
| **Day** | What is happening now, what is next (and what to bring), and today's whole timetable. |
| **Talk** | An AAC-style board: a message bar, core words that never move, Fitzgerald Key colours, folders (Feelings, Phrases, Food, Play, Places, People, My words) and a keyboard on Challenge. 12, 24 or 35 buttons depending on difficulty. |
| **Calm** | Balloon breathing, squeeze, count, bells, plus calming music: Lullaby, Ocean waves, Soft rain, Floating, and **My music** (a song a grown-up uploaded). |
| **Play** | Bubbles (calm), Match (memory), Jigsaw, Sort it (everyday things) and What next? (patterns). No timers, no losing. |
| **Stories** | Story adventures with Lumi in places children really go: the dentist, a haircut, the supermarket, a birthday party, a new teacher, the polyclinic (queue number, doctor, pharmacy), lunch at the hawker centre (chope a seat, sold out, tray return), a fire drill at school, taking the MRT, taking the bus (check the number, wave it down, press the bell), the library (quiet voice, self-check machine), getting a vaccination (count 1-2-3, plaster, sticker), thunder (close the window, a cosy corner), a swimming lesson (free cubicle, shower, one step at a time) and what to do if you get lost (stay put, find someone who works there, show the card). Read aloud, with "What could Lumi do?" choices and things to tap. |
| **Learn** | Guided tutorials where Lumi does each step with the child: Brush teeth, Wash hands, Get dressed, Pack my bag, plus any the grown-ups made with their own photos. Tap, press and hold, rub with a finger, pick the right thing, or tap **I did it** after doing it for real. |
| **Room** | Buy things for Lumi's room with stars, then drag anything (and Lumi, with the rug and pet) to wherever the child likes. The last thing moved goes in front, Undo puts the last move back, and the room looks the same on the home screen. A soft music-box tune plays in the room and in Dress up (the music button turns it off; quiet mode and Sounds off keep it silent). |
| **Pet** | Unlocks after buying a pet in the Room. Care is hands-on, like a Tamagotchi. **Feed:** drag food into the bowl and the pet trots over to eat. **Play:** drag the toy and let go to throw it; the pet runs to fetch it, and tapping the pet tickles it. **Wash:** a bath, with soap to rub on (bubbles), the shower to rinse and a towel to dry, one tool at a time. **Sleep:** drag the pet onto its bed, drag the blanket over it, tap the lamp; the room goes dark and a lullaby plays while the sleep bar fills (tap the pet or Wake up). The fish has its own version: drop food in the tank, move a finger on the glass for it to follow, wipe the green off with a sponge, turn off the tank light. Tap instead of drag works for all of it. It never gets sick; it just looks a bit sad until someone cares for it. The puppy and kitten also walk with Lumi on every child screen (home, the day's games, stories, calm corner), and wait outside during toilet and bath time. Grown-ups can turn this off in Settings › Play and breaks. |
| **Me / Room / Shop** | Dress up Lumi, draw a T-shirt, buy room items and clothes with stars. |

### Now & Next board (My day › Now & Next timer)

Two big pictures, **Now** and **Next** (for example "Now: teeth, Next: iPad"), and a timer the child can understand without numbers. Grown-ups choose the look: **Colour circle** (a pie of colour that slowly disappears), **Sand timer**, or **Lumi's walk** (Lumi walks along stepping stones to the Next picture). Lumi says "5 more minutes" and "1 more minute" with a soft chime, then "Time for iPad!". The timer keeps going if the child leaves the screen, and a gentle banner appears when time is up. It starts from today's timetable; grown-ups press and hold **Change** to pick anything for Now and Next (including fun things like iPad, playground, snack or a hug), the length and the timer look.

### Sensory quick-start

Five questions for grown-ups (sounds, movement, Lumi talking, processing time, busy colours) set the sound, animation, voice, pace and colours automatically, with a plain-English summary of what changed. Find it in Grown-ups › Sensory, or on the first setup screen.

### Familiar voice

Grown-ups › Sensory › **Your own voice for Lumi**: record key lines in your own voice (hello, well done, the timer lines, break, calm, and one line for every step in your timetable). When Lumi says one of those lines, your child hears you instead of the tablet voice. Recordings stay on the tablet (browser storage) and are never uploaded.

### Age packs

Choosing an age group (in setup, or Grown-ups › Child) loads a pack. Age sets the look, Lumi's words and the topics; difficulty stays a separate setting so it can match the child's ability (for example the Teens look on Easy). Grown-ups can still change anything afterwards.

| | Little ones (3–6) | Primary (7–12) | Teens (13–18) |
|---|---|---|---|
| Look | Soft and round, Peach cream colours, Easy, slow gentle voice, big Lumi | Meadow colours, Medium | Stone colours, Challenge, Calm grown-up voice, small Lumi |
| Example timetable | Kindergarten day: toilet, nap, bath, early bedtime | School day with the bus and checklists | Shower, MRT to school, laundry, homework, pack for tomorrow; weekends with chores, the hawker centre and cooking |
| Routine steps | Hands-on games with Lumi | Hands-on games with Lumi, live bus times | Task checklists with timers (bus step keeps live times) |
| Tutorials | Use the toilet, teeth, hands, get dressed | Canteen, pack my bag, teeth, hands, get dressed | Laundry, make a sandwich, order at the hawker centre, pack my bag, teeth, hands |
| Stories | Dentist, haircut, supermarket, party, new teacher, polyclinic, hawker centre, fire drill, bus, library, vaccination, thunder, swimming, getting lost | All of those plus Taking the MRT | Dentist, haircut, supermarket, polyclinic, hawker centre, fire drill, Taking the MRT, Asking for help at work, bus, library, vaccination, thunder, getting lost |
| Talk board | 12 buttons | 24 buttons | 35 buttons, keyboard and an **Out and about** folder ("Can you say that again?", "Please wait, I'm typing", "I use this app to talk", "How much is it?", "I am lost"…) |
| Rewards | Stars, stickers, pet, room | Streaks, badges, pet, room | "Done today" and streaks; pet, dress up and room hidden |
| Lumi says | "Yay! You did it!" | "Well done!" | "Done. Nice work." |

In Grown-ups › Child, changing the age loads the pack's look and activities straight away, then offers its example timetable separately (it replaces the current one, so it asks first). Grown-ups › Sensory has **How routine steps work**: Play with Lumi first, or Task checklist.

### Hands-on routine steps (play it with Lumi, then do it for real)

| Step | What the child does |
|---|---|
| Wake up | Tap the curtains to let the sun in, pull the blanket down, slide Lumi out of bed onto the rug. |
| Get dressed | Tap the wardrobe: the doors swing open and Lumi walks over. Tap Lumi to put the pyjamas in the laundry basket, then help Lumi choose a shirt, shorts and socks. Each one floats out of the wardrobe onto Lumi, and Lumi does a twirl at the end. |
| Teeth | Tap the toothpaste, brush the soft food bits off Lumi's big smile (foam appears as they brush), tap the cup to rinse. Then **Brush with Lumi**: a gentle 2-minute timer with music that says when to move to the bottom teeth, the insides and the tongue. |
| Breakfast | Slide toast, egg, banana and milk to Lumi's mouth until Lumi's tummy is full. |
| Bus | A bus stop with an arrival board. With live times on, it shows the real minutes for your bus (from LTA DataMall, the same data the MyTransport.SG app uses), plus the next bus, how full it is, single or double deck, and wheelchair access. The bus drives closer as the minutes go down. Lumi gives gentle reminders at the right moments: check your bag (10 min), time to walk to the stop (based on your walking time), stand behind the line (5 min), get your card ready (2 min). While waiting, the child picks a waiting game in the bottom bar: **Cars** (find the red car) or **Bubbles** (pop bubbles while Lumi counts). If the bus is late, Lumi says so calmly, offers an optional one-tap "How do you feel?" (Okay, Worried, Cross), then goes straight to **Play while we wait** with the new countdown, instead of a long feelings detour. When the bus arrives, they tap their card on the reader. Without live times it runs a short practice countdown. |

| Every other step | Toilet, nap, bedtime, bath, shower, school, lunch, dinner, homework, reading, play, park, tablet time, therapy, MRT, dentist, haircut, laundry, tidy my room, cooking, hawker centre, pack for tomorrow and work training each have their own scene of 2 to 4 actions with Lumi: tap (lamp, gate, swing), slide (food to Lumi's mouth, toys into the box, clothes into the machine), rub (scrub, wipe, stir, write) and press and hold (a slow breath, "open wide"). Grown-ups' own steps get a short "do it together" version with their photo. |

Every drag can also be done with a simple tap. A small **Skip** button goes straight to "Your turn". Grown-ups can switch these games off in Sensory.

### Break button

A **Break** button (an open hand) sits next to Pause on every child screen. It stops everything and opens a quiet break space: Lumi breathes slowly with the child ("Breathe in… breathe out"), with **Music**, **Quiet** (dims the screen and mutes all sound) and **Show a grown-up** (a big "I need a break" card with three soft notes). **I'm ready** goes back to exactly where they were. Each break is logged in Progress, never as a problem.

### Voices

Pick **who speaks** (Lumi, Girl, Boy, Grown-up woman, Grown-up man, Friendly robot) and **how it sounds** (Gentle, Calm and slow, Cheerful, Slow and clear, Quiet). Tapping one plays a short sample. The choices are in Grown-ups › Sensory, and in the child's Pause menu (if "Child can choose the voice" is on). Voice pace (Slow to Quick) still sets the overall speed. All voices are gentle and speak one sentence at a time; Lumi picks the best "natural" voice installed on the tablet and never uses the joke voices.

### Together mode

| Activity | What it does |
|---|---|
| Take turns | "Your turn to choose a card" → do the challenge → "Your turn, Mum!" invites the partner. Tick **We are using real cards** to play with a physical deck. |
| What could I say? | Everyday scenario cards (sharing a toy, a jar that won't open, food you don't like, a loud room…). Pick a picture response, see what happens, then try another way. |
| Feelings and help | The child shows how they feel and what would help (quiet time, help, move, hug, music, break…). The grown-up gets ideas, a jump counter and a break timer. Then: "How do you feel now?" |
| Team mission | Collect 3 stars together: ask for something, put a routine in order taking turns, and choose what helps Lumi calm down. Attempts count, not speed. |

### Grown-ups (press and hold the lock)

| Tab | What it does |
|---|---|
| Timetable | The weekly timetable. Steps have times, a name, what Lumi says, surprise changes, stars and a **Before this step** checklist (pick items or type your own). |
| Activities | Target skills (they get a star on the child's screens), which tiles, games and tutorials the child sees, **our own activities** (step-by-step tutorials with your photos) and talk-board words with photos. |
| Child | Name, age group, difficulty, usual Together partner, streak daily goal and rest days, **bus times** (live arrival times for the Bus step), **colours** (11 sets, including a low-colour "Soft" option), real-life goal. |
| Sensory | Hands-on routine games and the Break button (on or off), reduce animation, text size, sounds, Lumi's voice (and whether the child may change it), voice pace, music volume, upload the child's favourite song, guide hand, reminders. |
| Progress | How the child is doing: plain-English insights, right-first-try accuracy, how often the guide hand was needed (independence), minutes using Lumi, daily goals and streak, then this week's activity compared with last week, charts, skills, feelings shared and recent activity. |
| Journal | An observation journal: date and time, how the child was, tags (routine, meltdown, win…), notes, a photo and today's Lumi summary. Filter by tag, copy or download to share with teachers and therapists. |

Progress is saved in the browser on this device. Uploaded music is stored in the browser too (IndexedDB).

### Setting up live bus times

LTA DataMall's Bus Arrival API needs a free AccountKey, and it does not answer web pages on a tablet directly, so Lumi asks a tiny relay:

1. Get an AccountKey at https://datamall.lta.gov.sg (Request for API Access).
2. In Cloudflare (free): Workers & Pages › Create Worker, paste `tools/bus-relay-worker.js`, Deploy.
3. In the worker's Settings › Variables and secrets, add a secret `LTA_KEY` with your AccountKey.
4. In Lumi: Grown-ups › Child › Bus times. Turn on live times, enter the bus stop number (5 digits, printed on the bus stop sign) and bus number, paste the worker link, then tap **Check bus times now**.

## Files

```
web/
  index.html        the page
  css/styles.css    colours (brand tokens at the top) and every screen's layout
  js/icons.js       icons, including the colour pictures (teeth, breakfast, school, checklist things)
  js/lumi.js        draws Lumi, feeling faces and every item
  js/agepacks.js    age packs: Little ones, Primary, Teens (timetables, tutorials, stories, task lists, tone)
  js/data.js        all the content: steps, timetables, checklist things, talk words, games, tutorials, scenarios, missions, themes
  js/audio.js       calming music made live in the browser, and "My music"
  js/app.js         core: setup, menu, home, timetable game, checklist, feelings, calm, rewards, room, dress up, reminders
  js/kid.js         pause menu, Break button and break space, voices, the live clock, streaks, skill badges, "My stars" screen
  js/nownext.js     Now & Next board with kid-friendly timers
  js/familiar.js    record Lumi's lines in a grown-up's own voice
  js/quickstart.js  sensory quick-start questions
  js/daygames.js    the scene engine and a Lumi scene for every other part of the day
  js/routinegames.js hands-on routine steps: wake up, brush teeth, breakfast, bus (live LTA bus times)
  js/aac.js         the AAC talk board
  js/play.js        the Play area games
  js/learn.js       Learn with Lumi hub, and the simple photo player for grown-ups' own lessons
  js/learn-*.js     the real-life lessons: teeth, bath (hands, toilet), bedroom (dress, pack), life (canteen, sandwich, laundry)
  js/pet.js         the Pet corner, and the pets that walk with Lumi
  js/rugs.js        Lumi's rug under his feet on every floor, and the rugs in Lumi's room
  js/together.js    Together mode
  js/stories.js     story adventures
  js/caregiver.js   Grown-ups tabs (activities, child, sensory, progress, journal)
  js/pics.js        drawn pictures in place of emoji (shading toolkit + the emoji swapper)
  js/pics-*.js      the pictures: food and nature, things and places, symbols, faces and actions
  js/people.js      full-body people (parents, teachers, dentist, hawker uncle...)
  js/stories.js     the interactive story engine (A.SX)
  js/story-life.js  stories: taking the bus, the library, a vaccination, thunder, swimming lesson, if I get lost
  js/story-me.js    before and after every story and lesson: "Have you...? How do you feel?", tap Lumi, "Now it's your turn" plan
  js/story-*.js     the stories: hawker centre, care (dentist, haircut, polyclinic), outings, school and work
  js/native.js      native app extras (Android voice, notifications, back button); nothing in a browser
  js/store.js       grown-ups-only check, privacy summary
  js/appicons.js    choose the app icon (Grown-ups › Child)
  js/profiles.js    more than one child on a tablet (Who is playing?)
  js/waitgame.js    the Waiting game
  js/feelchart.js   Progress: feelings and breaks over time, and patterns
  js/focus.js       what Lumi helps with (focus areas) and the Grown-ups Overview
  js/grownups-plus.js  Getting started, Share a report, Grown-ups lock, the plain-sentence Progress summary
  js/games-more.js  six more Play games (Feed Lumi, Copy the tune, Way home, Catch stars, Find it, Weather)
  js/games-life.js  the Everyday games (kitchen, shopping, road, clock, zip and button) and A.KITCHEN
  js/roomstyle.js   wallpaper and floors for Lumi's room
  js/intro.js       Lumi's title page and story, with two choices (css/intro.css)
  js/story-paths.js "You choose!" forks for every story
  js/music.js       the Music corner: six instruments, Keep the beat, Copy me (css/music.css)
  js/art.js         the Art studio: Colour in, Paint, My art (css/art.css)
  js/garden.js      Lumi's garden: plant, look after and pick (css/garden.css)
  js/support.js     Not yet, Together check-in, My card, calm menu, Support page, What helped (css/support.css)
  js/toolkit.js     Out and about, Support Passport, ready routines (css/toolkit.css)
  js/access.js      switch access (one or two switches, scanning)
  js/fittext.js     makes words a little smaller when they would not fit their button or box
  js/calmplus.js    Count the stars (calm corner) (css/calmplus.css)
  js/narrator.js    Who reads to me? narrator picker, voices on this device
  js/everyday.js    Tomorrow on My day, asking counted in Progress, gentle buzz, hiding talk folders
  js/art-pages.js   12 more colouring pictures and the picture groups
  js/games-fun.js   five "Go!" games (css/games-fun.css)
  js/rhythm-kitchen.js  Rhythm kitchen, the sixth (css/rhythm-kitchen.css)
  js/games-adventure.js Lumi's run, Lumi's kart, Star path (css/games-adventure.css)
  js/lang.js        home language: Chinese, Malay and Tamil words and voice
  js/comingup.js    Coming up stories (social stories) with a countdown, in My day on the day
  js/offline.js     backup and restore (with recordings and music), send to another tablet, restore points, installing Lumi to work without internet
  js/plus.js        week at a glance, celebrations, play time and rest screen, say-it-like and accents, 3-step setup, Overview nudges
  js/sharing.js     share a day's plan as a link and QR code, and add a plan someone shared
  js/qr.js          a small offline QR code maker
  js/main.js        starts the app
tools/
  bus-relay-worker.js  a tiny Cloudflare Worker that fetches LTA bus arrival times for Lumi
```

### Common changes

- **Add a routine step:** add it to `STEPS` in `js/data.js`.
- **Add a checklist thing:** add it to `CHECK_ITEMS` in `js/data.js` and draw its icon in `js/icons.js`.
- **Add a talk word:** add it to a folder in `WORDS` in `js/data.js` (`t` is its Fitzgerald colour type).
- **Add a tutorial:** add it to `LEARN` in `js/data.js` (`act` is tap, hold, rub, pick or done).
- **Add a scenario card or mission:** edit `SCENARIOS` or `MISSIONS` in `js/data.js`.
- **Add a story:** add it to `STORIES` in `js/data.js` (scenes: home, waiting, dentist, barber, shop, party, classroom).
- **Add a badge:** add it to `SKILL_BADGES` in `js/data.js`.
- **Change what the guide hand points at:** edit `GUIDE` in `js/app.js` (or `A.GUIDE.<screen>` in the feature files).
- **Change colours or themes:** edit the tokens at the top of `css/styles.css` and `THEMES` in `js/data.js`.

Some pictures (food, people, places, toys) use emoji as placeholders. For a real release, swap them for a proper symbol set such as ARASAAC or Mulberry Symbols (both free to use).

In the browser console, `LumiDebug.state` shows the saved progress and `LumiDebug.go('cgProgress')` jumps to a screen.
