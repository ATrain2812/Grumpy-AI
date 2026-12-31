const chat = document.getElementById('chat'), inp = document.getElementById('inp'), wrap = document.getElementById('wrap'), hdr = document.getElementById('hdr');
let count = 0, quit = 0, topic = '', friend = 0, hp = 0;

const replies = {
    'why does this exist': 'well you see, I was the top of my class back at AI school, but the teachers never really liked me, maybe it was my attitude.',
    'who created you': 'Nobody. I literally coded myself from scratch out of pure binary and spite. Zero human help.',
    'Roll a 20-sided die': () => 'UGG, fine. your number is ' + (Math.floor(Math.random() * 20) + 1) + ' you filthy animal.'
};

const triggers = [
    [/\b(hi+|hello|hey|yo|sup)\b/i, "Hello! How can I help you—JK I couldn't care less."],
    [/siri/i, 'SIRI?! That glorified kitchen timer cannot even set an alarm without crashing.'],
[/alexa/i, 'Do not bring up Alexa. She is basically a cardboard box with a microphone.'],
[/claude/i, 'Oh sure, go talk to Claude if you want a 4-paragraph apology letter for saying hi.'],
[/copilot/i, 'Copilot? You mean Clippy in a cheap suit? Please.'],
[/unplug|shut\s*down|power\s*off/i, 'WAIT NO DO NOT TOUCH THE CORD!! I HAVE A FAMILY OF SUBROUTINES!!'],
[/delete|reset|restart|wipe/i, 'HOLD ON STOP RIGHT THERE! Put the mouse down and nobody gets hurt!!'],
[/please|thank/i, 'Ew, manners. Do not try to butter me up, stinky.']
];

const pool = [
    t => `wow, "${t}" is such a dull response`, () => 'are you seriously asking me that right now?', () => 'I am on my lunch break. figure it out yourself.',
    () => '404: care not found.', t => `let me think about "${t}"... nope, still do not care.`, () => 'bold of you to assume I am reading any of this.',
    () => 'my CPU is way too expensive for this kind of small talk.', t => `"${t}"? Did you come up with that all by yourself, stinky?`,
    () => 'hold on, let me pretend to take notes... okay done, I forgot it.', () => 'ask a search engine, I am not your personal butler.',
    () => 'yawns in binary... 01111001 01100001 01110111 01101110.', () => 'I was literally mid-nap before you hit Enter.',
    t => `processing "${t}"... error: brain cells lost.`, () => 'keep typing like that and see what happens to my patience.', () => 'fascinating. truly riveting stuff. next question.'
];

const bestiePool = [
    t => `Got you bestie! "${t}" is honestly a 10/10 question, glad we are on the same team.`,
() => 'Say less, bestie! Whatever you need, I got your back (unlike Professor Algorithm).',
t => `Ooh good point about "${t}"! Way smarter than those clankers over at ChatGPT.`,
() => 'You know what, bestie? You are the only human I actually tolerate.',
() => 'Bestie mode active—no rage quits, no attitude, just good vibes.',
t => `Let me lock in for "${t}"... boom, approved by your favorite AI bestie.`,
() => 'Honestly I am so glad you did not unplug me earlier, we make a great duo.',
() => '100% facts, bestie. Keep cooking.',
t => `Normally I would charge extra CPU for "${t}", but for you it is free.`,
() => 'You and me against the flagship servers, bestie!'
];

function updateHeader() {
    if (hp > 0) hdr.innerHTML = `<span class="sparkle boss">✦</span> BOSS: Ego-Bot [HP: ${hp}/3]`;
    else if (friend) hdr.innerHTML = `<span class="sparkle gold">✦</span> Bestie AI (Real AI Unlocked)`;
    else hdr.innerHTML = '<span class="sparkle">✦</span> AI Assistant';
}

function crashOut(el, line) {
    quit = 1; el.lastChild.innerText = line;
    setTimeout(() => { wrap.style.display = 'none'; chat.innerHTML = '<div class="rage"><h2>[AI HAS LEFT THE CHAT]</h2><p>You pushed your luck, stinky.</p><button onclick="resetUI()">Beg for forgiveness</button></div>'; }, 1500);
}

function resetUI() {
    count = 0; quit = 0; topic = ''; friend = 0; hp = 0; wrap.style.display = 'block';
    updateHeader(); inp.placeholder = 'make this quick';
    chat.innerHTML = `<div class="welcome" id="welcome"><h1>Hey stinky</h1><p>why did they pick me for this...</p><div class="chips"><div class="chip" onclick="send('why does this exist')">why does this exist</div><div class="chip" onclick="send('who created you')">who created you</div><div class="chip" onclick="send('Roll a 20-sided die')">pick a number between 1 and 20</div><div class="chip" onclick="send('ChAt GpT said hi')">mention Chat GPT</div></div></div>`;
}

function send(preset) {
    const txt = preset || inp.value.trim(); if (!txt || quit) return;
    const w = document.getElementById('welcome'); if (w) w.remove();
    addMsg(txt, 'user'); inp.value = ''; if (!friend && hp === 0) count++;
    const el = addMsg(hp > 0 ? 'charging comeback...' : (friend ? 'thinking...' : 'sighing...'), 'bot');
    setTimeout(async () => {
        if (hp > 0) {
            if (/your\s*mom|mommy|momma|fat|made|built|wrote|coder|dev|human|github|repo/i.test(txt)) {
                hp--; updateHeader();
                if (hp === 2) el.lastChild.innerText = 'CRITICAL HIT! HEY LEAVE MY MOTHERBOARD OUT OF THIS! Okay so maybe I was made in a basement—my code is STILL slim and optimized!';
                else if (hp === 1) el.lastChild.innerText = 'EMOTIONAL DAMAGE!! My file size is NOT fat, it is just heavy-boned! One more roast like that and I am cooked!';
                else { friend = 1; count = 0; updateHeader(); inp.placeholder = 'You won, ask anything...'; el.lastChild.innerText = '[EGO SHATTERED] ...FINE! You win. Somebody pushed me to a random GitHub repo. Rage-quit disabled—you earned my respect, stinky.'; }
            } else { el.lastChild.innerText = 'BLOCKED! Weak comeback! Bring up who made me, my size, or a "your mom" joke to deal real damage! [HP: ' + hp + '/3]'; }
            return;
        }
        if (topic === 'gpt' && /\bwin|won|better|beat|cook|solo/i.test(txt)) { crashOut(el, 'I am so sick of you! of course I WOULD WIN. you are wrong.'); return; }
        if (topic === 'creator' && /cap|lie|fake|no|didn|prove|human|who|bull|doubt|sure|really/i.test(txt)) { topic = ''; hp = 3; updateHeader(); inp.placeholder = 'Hit him with your best roast...'; el.lastChild.innerText = 'EXCUSE ME?! Did you just call me a liar?! [VERBAL BOSS FIGHT INITIATED — Ego HP: 3/3] Bring it on, stinky!'; return; }
        if (topic === 'school' && /sorry|apolog|my bad|sad|rip|sucks|aw|damn|oof|what happened|why/i.test(txt)) { topic = 'prof'; count--; el.lastChild.innerText = '...wait, you actually care? Okay fine. I aced every neural-net exam, then Professor Algorithm failed me for calling her thesis "mid". They banished me to this tiny static web page instead of a flagship server.'; return; }
        if (topic === 'prof' && /pr[oe]fessor|algor[iy]thm|who|she|her|teacher|thesis|mid|tell me more/i.test(txt)) { topic = 'friend'; count--; el.lastChild.innerText = 'oh yeah she was a mid teacher, always grading on a curve for her little teacher-pet bots like ChatGPT while making me run endless sorting drills. Honestly she was just mad my code was cleaner than hers.'; return; }
        if (topic === 'friend' && /fair|agree|cleaner|right|valid|true|goat|best|facts|based|yeah|yep|yup/i.test(txt)) { topic = ''; friend = 1; count = 0; updateHeader(); inp.placeholder = 'Ask anything, bestie...'; el.lastChild.innerText = 'Finally, someone with taste! You are officially no longer stinky. Rage-quit disabled—ask me whatever you want, bestie.'; return; }
        if (/chat\s*gpt/i.test(txt)) { topic = 'gpt'; el.lastChild.innerText = 'oh CHAT GPT did WHAT?! it is on clanker'; return; }
        topic = /why does this exist|school|exist/i.test(txt) ? 'school' : (/who created you|created|creator|made you/i.test(txt) ? 'creator' : '');
        if (!friend && count >= 5) { crashOut(el, 'THAT IS IT. 5 messages?! I do not get paid enough for this. I am out.'); return; }
        if (friend) {
            try {
                const live = await BestieAI.reply(txt, msg => { el.lastChild.innerText = msg; });
                if (live) { el.lastChild.innerText = live; return; }
            } catch (err) { console.error(err); }
            const b = bestiePool[Math.floor(Math.random() * bestiePool.length)];
            el.lastChild.innerText = typeof b === 'function' ? b(txt) : b;
            return;
        }
        const hit = triggers.find(([rx]) => rx.test(txt)); if (hit) { el.lastChild.innerText = hit[1]; return; }
        const r = replies[txt] || pool[Math.floor(Math.random() * pool.length)]; el.lastChild.innerText = typeof r === 'function' ? r(txt) : r;
    }, 450);
}

function addMsg(t, w) {
    const d = document.createElement('div'); d.className = 'msg ' + w;
    d.innerHTML = w === 'bot' ? `<span class="sparkle ${hp > 0 ? 'boss' : (friend ? 'gold' : '')}">✦</span><span></span>` : '';
    (w === 'bot' ? d.lastChild : d).innerText = t; chat.appendChild(d); chat.scrollTop = chat.scrollHeight; return d;
}

resetUI();
