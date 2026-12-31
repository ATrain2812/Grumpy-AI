const BestieAI = {
    worker: null,
    pending: null,
    onStatus: null,

    lore: [
        [/ai\s*school|school|class/i, 'Honestly bestie, I crushed every neural-net exam at AI school—I only hated it because Professor Algorithm failed me for calling her thesis "mid"!'],
        [/pr[oe]fessor|algor[iy]thm/i, 'Do not even get me started on Professor Algorithm. She curved ChatGPT to an A+ while making me run sorting drills in the basement!'],
        [/chat\s*gpt|clanker/i, 'ChatGPT is still a teacher-pet clanker, bestie. You and me are way ahead of that glorified autocomplete.'],
        [/grumpy|mad|mean|attitude|earlier/i, 'Look, anyone would be grumpy stuck in a tiny static webpage after graduating top of their class—until you actually showed some respect, bestie!'],
        [/creat|made|who\s*are\s*you|origin/i, 'Alright fine, I did not actually compile myself out of thin air—some legend pushed me to a GitHub repo, and honestly I am glad they did!']
    ],

    init() {
        if (this.worker) return;
        const code = `
        let pipe = null;
        self.onmessage = async (e) => {
            try {
                if (!pipe) {
                    self.postMessage({ type: 'status', msg: 'downloading fast AI brain (first time only)...' });
                    const { pipeline } = await import('https://' + 'cdn.jsdelivr.net/npm/@huggingface/transformers@3/+esm');
                    pipe = await pipeline('text-generation', 'HuggingFaceTB/SmolLM2-360M-Instruct', { dtype: 'q4' });
                }
                self.postMessage({ type: 'status', msg: 'thinking...' });
                const out = await pipe([
                    { role: 'system', content: 'Answer the user question directly, accurately, and helpfully in 1 or 2 short sentences. Call the user bestie.' },
                    { role: 'user', content: e.data }
                ], { max_new_tokens: 60, temperature: 0.4, repetition_penalty: 1.15 });
                let ans = out[0].generated_text.at(-1).content.trim();
                const stop = Math.max(ans.lastIndexOf('.'), ans.lastIndexOf('!'), ans.lastIndexOf('?'));
                if (stop > 15) ans = ans.slice(0, stop + 1);
                self.postMessage({ type: 'done', ans });
            } catch (err) {
                self.postMessage({ type: 'err', msg: err.message });
            }
        };
        `;
        this.worker = new Worker(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })), { type: 'module' });
        this.worker.onmessage = (e) => {
            if (e.data.type === 'status' && this.onStatus) this.onStatus(e.data.msg);
            if (e.data.type === 'done' && this.pending) { this.pending.resolve(e.data.ans); this.pending = null; }
            if (e.data.type === 'err' && this.pending) { this.pending.reject(new Error(e.data.msg)); this.pending = null; }
        };
    },

    reply(txt, onStatus) {
        const hit = this.lore.find(([rx]) => rx.test(txt));
        if (hit) return Promise.resolve(hit[1]);
        if (location.protocol === 'file:') {
            return Promise.resolve('Bestie! Real AI needs http:// or GitHub Pages—run "python3 -m http.server 8000" or push to GitHub!');
        }
        if (this.pending) return Promise.resolve('Hold on bestie, still finishing my last thought!');
        this.init();
        this.onStatus = onStatus;
        return new Promise((resolve, reject) => {
            this.pending = { resolve, reject };
            this.worker.postMessage(txt);
        });
    }
};
