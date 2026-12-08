/**
 * Salam, ameen and parting-phrase meaning guides.
 * Authentic Quran and hadith references only; hadith gradings are not asserted beyond the
 * collection named. These topics sit beside the existing phrase-meaning cluster (jazakallah,
 * barakallah, bismillah) that Bing Copilot already cites.
 */

const S = `.article-body { font-size: 1.05rem; line-height: 1.85; color: #374151; }
  .article-body h2 { font-size: 1.55rem; font-weight: 700; color: var(--charcoal); margin: 44px 0 16px; scroll-margin-top: 90px; }
  .article-body h3 { font-size: 1.15rem; font-weight: 700; color: var(--emerald); margin: 26px 0 10px; }
  .article-body p { margin-bottom: 18px; }
  .article-body ul, .article-body ol { margin: 0 0 18px 22px; }
  .article-body li { margin-bottom: 8px; }
  .article-body a { color: var(--emerald); font-weight: 600; }
  .highlight-box { background: rgba(10,110,79,.06); border-left: 4px solid var(--emerald); border-radius: 8px; padding: 20px 24px; margin: 24px 0; }
  .gold-box { background: rgba(232,184,75,.08); border-left: 4px solid var(--gold); border-radius: 8px; padding: 20px 24px; margin: 24px 0; }
  .np-table { width: 100%; border-collapse: collapse; margin: 24px 0; font-size: .93rem; }
  .np-table th, .np-table td { border: 1px solid var(--border); padding: 12px 14px; text-align: left; vertical-align: top; }
  .np-table th { background: var(--ivory); color: var(--charcoal); font-weight: 700; }
  .np-table tr:nth-child(even) td { background: rgba(10,110,79,.03); }
  .verse-card { background: rgba(10,110,79,.05); border: 1px solid var(--border); border-radius: 14px; padding: 22px 24px; margin: 24px 0; }
  .verse-card .vnum { display: inline-block; background: var(--emerald); color: #fff; font-weight: 700; font-size: .78rem; padding: 4px 14px; border-radius: 20px; margin-bottom: 10px; letter-spacing: .3px; }
  .arabic { font-family: var(--font-amiri, 'Amiri', serif); direction: rtl; text-align: right; font-size: 1.9rem; line-height: 2.5; color: var(--charcoal); margin: 10px 0; }
  .translit { font-style: italic; color: var(--emerald); font-weight: 600; margin: 8px 0; }
  .trans-en { color: #374151; margin: 8px 0; }
  .faq-acc { border: 1px solid var(--border); border-radius: 10px; margin-bottom: 12px; overflow: hidden; }
  .faq-acc summary { padding: 16px 20px; font-weight: 700; cursor: pointer; background: var(--ivory); color: var(--charcoal); list-style: none; display: flex; justify-content: space-between; align-items: center; font-size: .95rem; }
  .faq-acc summary::-webkit-details-marker { display: none; }
  .faq-acc summary span { color: var(--emerald); margin-left: 12px; }
  .faq-acc p { padding: 16px 20px; margin: 0; color: #374151; font-size: .92rem; line-height: 1.75; border-top: 1px solid var(--border); }
  @media (max-width: 576px) { .np-table { font-size: .82rem; } .arabic { font-size: 1.55rem; line-height: 2.3; } }`;

export const salamPhrasesBlogContent: Record<string, { style: string; content: string }> = {
  "assalamu-alaikum-meaning-and-reply": {
    style: S,
    content: `<div class="answer-box">
  <strong>Quick Answer:</strong> <em>Assalamu alaikum</em> (<span class="arabic" style="font-size:1.3rem">السَّلَامُ عَلَيْكُمْ</span>) means <strong>“peace be upon you.”</strong> The reply is <strong>“Wa alaikum assalam”</strong> (“and upon you be peace”). The fullest greeting is <em>Assalamu alaikum wa rahmatullahi wa barakatuh</em>, and the reply returns the same or better.
</div>

<p>Assalamu alaikum is the standard Muslim greeting, used when meeting, entering a room and writing messages. This guide gives the meaning, the three forms, the correct reply, spelling and pronunciation, and answers to the questions families ask most.</p>

<h2 id="meaning">Assalamu alaikum meaning in English</h2>
<div class="verse-card">
  <span class="vnum">GREETING</span>
  <div class="arabic">السَّلَامُ عَلَيْكُمْ</div>
  <p class="translit">As-salāmu ʿalaykum</p>
  <p class="trans-en"><strong>English:</strong> Peace be upon you.</p>
</div>
<p><em>As-salām</em> means peace and safety, and <em>ʿalaykum</em> means “upon you.” It is a short prayer for the person you greet, not only a hello. “Salam” is also one of the names of Allah, which is why the greeting carries a blessing.</p>

<h2 id="forms">The three forms of the greeting</h2>
<table class="np-table">
  <thead><tr><th>Form</th><th>Arabic</th><th>Meaning</th></tr></thead>
  <tbody>
    <tr><td>Short</td><td>السَّلَامُ عَلَيْكُمْ</td><td>Peace be upon you</td></tr>
    <tr><td>Medium</td><td>السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ</td><td>Peace and the mercy of Allah be upon you</td></tr>
    <tr><td>Full</td><td>السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</td><td>Peace, the mercy of Allah and His blessings be upon you</td></tr>
  </tbody>
</table>
<p>A hadith reported by Abu Dawud and al-Tirmidhi describes the Prophet ﷺ responding to these three forms with ten, twenty and thirty rewards. Scholars discuss its chain, so teach it as a reported encouragement and not as a fixed number to chase.</p>

<h2 id="reply">How to reply to assalamu alaikum</h2>
<div class="verse-card">
  <span class="vnum">REPLY</span>
  <div class="arabic">وَعَلَيْكُمُ السَّلَامُ</div>
  <p class="translit">Wa ʿalaykumu s-salām</p>
  <p class="trans-en"><strong>English:</strong> And upon you be peace.</p>
</div>
<p>The Quran teaches the principle: “When you are greeted with a greeting, greet with something better, or at least return it” (Quran 4:86). So you may reply with the same words, or add “wa rahmatullahi wa barakatuh” for a fuller reply.</p>

<h2 id="gender">Is the greeting different for a man, a woman or a group?</h2>
<p>The common form <em>assalamu alaikum</em> is used for one person or many, men or women. Strictly, Arabic has <em>alayka</em> (one man), <em>alayki</em> (one woman) and <em>alaykum</em> (a group), but <em>alaykum</em> is the form families use everywhere. Women and men both say it and both reply with “wa alaikum assalam.”</p>

<h2 id="spread">Why Muslims spread the greeting</h2>
<p>In Sahih Muslim the Prophet ﷺ taught that people should spread the greeting among themselves, and that it builds love between believers. Children learn it early: say it when you enter a home, when you meet a neighbour and when you join a class.</p>

<h2 id="spelling">Spelling and pronunciation</h2>
<ul>
  <li>Common English spellings: assalamu alaikum, assalamualaikum, as-salamu alaykum. All are accepted.</li>
  <li>Say: <em>ah-sa-LAA-moo ah-LAY-koom</em>, with the “aa” in salam held a little longer.</li>
  <li>Reply: <em>wa ah-LAY-koom ah-sa-LAAM</em>.</li>
</ul>

<div class="gold-box">
  <strong>Want to say these words with correct Arabic?</strong> A patient tutor can fix pronunciation in your first lesson. <a href="/free-quran-classes-online">Book 3 free 30-minute trial sessions</a> (no credit card) or see <a href="/online-quran-for-beginners">Quran for beginners</a>.
</div>

<h2 id="faq">Frequently asked questions</h2>
          <details class="faq-acc"><summary>What does assalamu alaikum mean?<span>+</span></summary>
            <p>It means “peace be upon you.” It is both a greeting and a short prayer for the other person.</p>
          </details>
          <details class="faq-acc"><summary>What is the reply to assalamu alaikum?<span>+</span></summary>
            <p>The reply is “Wa alaikum assalam,” meaning “and upon you be peace.” You can add “wa rahmatullahi wa barakatuh” to reply with something fuller.</p>
          </details>
          <details class="faq-acc"><summary>Can women say assalamu alaikum to men?<span>+</span></summary>
            <p>Yes. The greeting is the same for men and women, and the reply is the same too.</p>
          </details>
          <details class="faq-acc"><summary>Is it assalamu alaikum or assalamualaikum?<span>+</span></summary>
            <p>Both spellings are common. The Arabic is two words, as-salāmu ʿalaykum, so writing it separated follows the Arabic more closely.</p>
          </details>
          <details class="faq-acc"><summary>Should children learn this greeting?<span>+</span></summary>
            <p>Yes. It is one of the first phrases children learn, and a tutor can help them pronounce the Arabic letters correctly.</p>
          </details>`,
  },
  "ameen-meaning-in-islam": {
    style: S,
    content: `<div class="answer-box">
  <strong>Quick Answer:</strong> <em>Ameen</em> (<span class="arabic" style="font-size:1.3rem">آمِين</span>) means <strong>“O Allah, accept” or “so be it.”</strong> Muslims say it after a dua and aloud or silently after Surah Al-Fatiha in prayer. It is not a word of the Quran, it is a request that Allah answers the prayer just made.
</div>

<p>Ameen is one of the most used words in Muslim life, said after duas, after Al-Fatiha and at the end of khutbah supplications. Here is what it means, when to say it, how to spell and pronounce it, and what the hadith say.</p>

<h2 id="meaning">Ameen meaning in English</h2>
<div class="verse-card">
  <span class="vnum">WORD</span>
  <div class="arabic">آمِين</div>
  <p class="translit">Āmīn</p>
  <p class="trans-en"><strong>English:</strong> O Allah, answer our prayer. Often translated “so be it.”</p>
</div>
<p>It is a short supplication in itself: you are asking Allah to accept the dua you or the imam just made. It is spelled in English as ameen, amin or aameen.</p>

<h2 id="fatiha">Saying ameen after Al-Fatiha in prayer</h2>
<p>Surah Al-Fatiha ends with a dua for guidance. In prayer, the worshipper says ameen after finishing it. The Prophet ﷺ said that when the imam says ameen, the people should say ameen too, and that whoever’s ameen coincides with the ameen of the angels will have their previous sins forgiven (reported in Sahih al-Bukhari and Sahih Muslim). The practice of saying it aloud or silently differs between schools of thought, so follow your teacher’s method.</p>

<h2 id="dua">Saying ameen after any dua</h2>
<p>When someone makes dua for you, or an imam makes dua at the end of a gathering, say ameen. Families also say it at the end of a child’s bedtime dua. It teaches children that dua is a conversation with Allah that they join.</p>

<h2 id="pronounce">Spelling and pronunciation</h2>
<ul>
  <li>Arabic: آمِين, long “aa” at the start and long “ee” at the end.</li>
  <li>Say: <em>aa-MEEN</em>, not “ay-men.”</li>
  <li>Many children confuse it with the English “amen.” The Arabic is a different word with its own sound.</li>
</ul>

<div class="gold-box">
  <strong>Want to say these words with correct Arabic?</strong> A patient tutor can fix pronunciation in your first lesson. <a href="/free-quran-classes-online">Book 3 free 30-minute trial sessions</a> (no credit card) or see <a href="/online-quran-for-beginners">Quran for beginners</a>.
</div>

<h2 id="faq">Frequently asked questions</h2>
          <details class="faq-acc"><summary>What does ameen mean in Islam?<span>+</span></summary>
            <p>It means “O Allah, accept our dua” or “so be it.” You say it after a supplication so that you join the prayer.</p>
          </details>
          <details class="faq-acc"><summary>Is ameen part of Surah Al-Fatiha?<span>+</span></summary>
            <p>No. It is not an ayah of the Quran. It is said after Al-Fatiha as a supplication that Allah accept it.</p>
          </details>
          <details class="faq-acc"><summary>Is ameen the same as the Christian amen?<span>+</span></summary>
            <p>The words sound alike and share an ancient Semitic root meaning “so be it,” but in Islam ameen is a specific dua said after prayers, with its own Arabic pronunciation.</p>
          </details>
          <details class="faq-acc"><summary>Do you say ameen aloud or silently?<span>+</span></summary>
            <p>This depends on the school of thought you follow. Ask your teacher or imam which practice your community uses.</p>
          </details>
          <details class="faq-acc"><summary>How can my child learn to pronounce ameen correctly?<span>+</span></summary>
            <p>A tutor can show the long vowel sounds in the Arabic word. See our free trial sessions if you would like a teacher to guide your child.</p>
          </details>`,
  },
  "fi-amanillah-meaning": {
    style: S,
    content: `<div class="answer-box">
  <strong>Quick Answer:</strong> <em>Fi amanillah</em> (<span class="arabic" style="font-size:1.3rem">فِي أَمَانِ اللَّهِ</span>) means <strong>“in the protection of Allah.”</strong> Muslims say it when parting, like “goodbye” with a prayer attached, wishing the other person safety in Allah’s care.
</div>

<p>Fi amanillah is a warm parting phrase used in many Muslim communities. It is not a hadith text, but it comes from the Arabic <em>amān</em>, safety and protection, and it matches prophetic parting duas. Here is what it means, how to reply, and the authentic parting duas the Sunnah teaches.</p>

<h2 id="meaning">Fi amanillah meaning in English</h2>
<div class="verse-card">
  <span class="vnum">PARTING PHRASE</span>
  <div class="arabic">فِي أَمَانِ اللَّهِ</div>
  <p class="translit">Fī amānillāh</p>
  <p class="trans-en"><strong>English:</strong> In the safekeeping of Allah.</p>
</div>
<p>You say it when a friend, relative or class leaves. Related spellings are fi amanillah, fi aman Allah and fe amanillah.</p>

<h2 id="reply">How to reply</h2>
<p>There is no single required reply. Common replies are “wa iyyak” (and to you), “Fi amanillah” back, or “jazakallahu khairan.” Choose a kind reply in the same spirit.</p>

<h2 id="sunnah">Prophetic parting duas</h2>
<div class="verse-card">
  <span class="vnum">TO A TRAVELLER · Abu Dawud, al-Tirmidhi</span>
  <div class="arabic">أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ</div>
  <p class="translit">Astawdiʿullāha dīnaka wa amānataka wa khawātīma ʿamalika</p>
  <p class="trans-en"><strong>English:</strong> I entrust to Allah your religion, your trust and the end of your deeds.</p>
</div>
<p>This dua is reported for someone setting out on a journey. Another everyday farewell is “Assalamu alaikum,” which is also a prayer for peace. See our guide to <a href="/blog/assalamu-alaikum-meaning-and-reply">assalamu alaikum meaning and reply</a>.</p>

<h2 id="when">When to use it</h2>
<ul>
  <li>When a friend leaves your home or finishes a call.</li>
  <li>When a family member travels.</li>
  <li>At the end of a lesson, message or voice note.</li>
</ul>

<div class="gold-box">
  <strong>Want to say these words with correct Arabic?</strong> A patient tutor can fix pronunciation in your first lesson. <a href="/free-quran-classes-online">Book 3 free 30-minute trial sessions</a> (no credit card) or see <a href="/online-quran-for-beginners">Quran for beginners</a>.
</div>

<h2 id="faq">Frequently asked questions</h2>
          <details class="faq-acc"><summary>What does fi amanillah mean?<span>+</span></summary>
            <p>It means “in the protection of Allah.” It is said when saying goodbye.</p>
          </details>
          <details class="faq-acc"><summary>Is fi amanillah from the Quran or hadith?<span>+</span></summary>
            <p>It is not a verse or a hadith text. It is a common phrase built from the Arabic word for safety and protection. Authentic parting duas are taught in the Sunnah, for example the dua for a traveller reported in Abu Dawud and al-Tirmidhi.</p>
          </details>
          <details class="faq-acc"><summary>What is the reply to fi amanillah?<span>+</span></summary>
            <p>There is no fixed reply. People say “wa iyyak,” “fi amanillah” back, or a kind dua of their own.</p>
          </details>
          <details class="faq-acc"><summary>How do you spell fi amanillah?<span>+</span></summary>
            <p>Common spellings are fi amanillah, fi aman Allah and fee amanillah. They all refer to the same Arabic phrase.</p>
          </details>
          <details class="faq-acc"><summary>Can children learn parting duas?<span>+</span></summary>
            <p>Yes. They are short and easy, and a tutor can help children say the Arabic correctly.</p>
          </details>`,
  },
  "jazakallah-khair-reply": {
    style: S,
    content: `<div class="answer-box">
  <strong>Quick Answer:</strong> The most common reply to <em>jazakallahu khairan</em> is <strong>“Wa iyyak”</strong> (<span class="arabic" style="font-size:1.3rem">وَإِيَّاكَ</span>), meaning “and to you.” To a woman say <strong>“Wa iyyaki”</strong> (وَإِيَّاكِ). A fuller reply is “Wa antum fa jazakumullahu khairan.”
</div>

<p>When someone says jazakallahu khairan, you can reply with a short dua in return. There is no single required wording, so these are the common, well-understood replies, including the reply to a man, a woman and a group.</p>

<h2 id="reply-table">Reply to jazakallah khair: man, woman and group</h2>
<table>
  <thead><tr><th>Who you are replying to</th><th>Arabic</th><th>Transliteration</th></tr></thead>
  <tbody>
    <tr><td>A man</td><td class="arabic">وَإِيَّاكَ</td><td>Wa iyyāka</td></tr>
    <tr><td>A woman</td><td class="arabic">وَإِيَّاكِ</td><td>Wa iyyāki</td></tr>
    <tr><td>A group</td><td class="arabic">وَإِيَّاكُمْ</td><td>Wa iyyākum</td></tr>
    <tr><td>Fuller reply (man)</td><td class="arabic">وَأَنْتَ فَجَزَاكَ اللَّهُ خَيْرًا</td><td>Wa anta fa jazākallāhu khairan</td></tr>
  </tbody>
</table>

<h2 id="meaning">What jazakallahu khairan means</h2>
<div class="verse-card">
  <span class="vnum">THANK-YOU DUA</span>
  <div class="arabic">جَزَاكَ اللَّهُ خَيْرًا</div>
  <p class="translit">Jazākallāhu khairan</p>
  <p class="trans-en"><strong>English:</strong> May Allah reward you with good.</p>
</div>
<p>The Prophet ﷺ is reported to have said that whoever is done a kindness and says <em>jazakallahu khairan</em> to the doer has done their utmost in praise (al-Tirmidhi). For the full explanation read <a href="/blog/jazakallah-khair-meaning">jazakallah khair meaning</a>.</p>

<h2 id="other">Other replies you may hear</h2>
<ul>
  <li><strong>“Wa iyyak / wa iyyaki”</strong>, the shortest and most common reply.</li>
  <li><strong>“Barakallahu feek”</strong> (بَارَكَ اللَّهُ فِيكَ), “May Allah bless you.” See <a href="/blog/barakallah-meaning">barakallah meaning</a>.</li>
  <li><strong>“Afwan”</strong> or “you are welcome,” which is fine in everyday speech.</li>
</ul>

<div class="gold-box">
  <strong>Want to say these duas in correct Arabic?</strong> A patient tutor can fix pronunciation in your first lesson. <a href="/free-quran-classes-online">Book 3 free 30-minute trial sessions</a> (no credit card) or see <a href="/online-quran-for-beginners">Quran for beginners</a>.
</div>

<h2 id="faq">Frequently asked questions</h2>
          <details class="faq-acc"><summary>What is the reply to jazakallah khair?<span>+</span></summary>
            <p>Say “Wa iyyak” (to a man) or “Wa iyyaki” (to a woman), meaning “and to you.”</p>
          </details>
          <details class="faq-acc"><summary>What is the reply to jazakallah khair to a female?<span>+</span></summary>
            <p>Say “Wa iyyaki.” The ending changes for a woman. A fuller reply is “Wa anti fa jazakillahu khairan.”</p>
          </details>
          <details class="faq-acc"><summary>Is it required to reply to jazakallah khair?<span>+</span></summary>
            <p>There is no fixed required wording. Replying with a kind dua in return is the common practice.</p>
          </details>
          <details class="faq-acc"><summary>Can I reply with “ameen”?<span>+</span></summary>
            <p>Yes, many people say “ameen” because jazakallahu khairan is itself a dua. Adding “wa iyyak” is more complete.</p>
          </details>
          <details class="faq-acc"><summary>Can my child learn these phrases?<span>+</span></summary>
            <p>Yes. They are short, and a tutor can help children say the Arabic correctly.</p>
          </details>`,
  },
  "jazakallah-khair-in-arabic": {
    style: S,
    content: `<div class="answer-box">
  <strong>Quick Answer:</strong> Jazakallah khair in Arabic is <span class="arabic" style="font-size:1.3rem">جَزَاكَ اللَّهُ خَيْرًا</span> (<em>Jazākallāhu khairan</em>) to a man, <span class="arabic" style="font-size:1.3rem">جَزَاكِ اللَّهُ خَيْرًا</span> to a woman, and <span class="arabic" style="font-size:1.3rem">جَزَاكُمُ اللَّهُ خَيْرًا</span> to a group. It means “May Allah reward you with good.”
</div>

<h2 id="arabic">Jazakallah in Arabic writing</h2>
<table>
  <thead><tr><th>To</th><th>Arabic</th><th>Transliteration</th></tr></thead>
  <tbody>
    <tr><td>A man</td><td class="arabic">جَزَاكَ اللَّهُ خَيْرًا</td><td>Jazākallāhu khairan</td></tr>
    <tr><td>A woman</td><td class="arabic">جَزَاكِ اللَّهُ خَيْرًا</td><td>Jazākillāhu khairan</td></tr>
    <tr><td>A group</td><td class="arabic">جَزَاكُمُ اللَّهُ خَيْرًا</td><td>Jazākumullāhu khairan</td></tr>
  </tbody>
</table>
<p>People also write jazak allah, jazakallahu khair and jazakallah khairan. All refer to the same Arabic dua.</p>

<h2 id="pronounce">How to pronounce it</h2>
<ul>
  <li><strong>Ja-zaa-kal-laa-hu khai-ran.</strong> Stretch the “aa” in jazaa and in Allah.</li>
  <li>The “kh” is a rough sound from the back of the throat, like the Scottish “loch.”</li>
  <li>For a woman the ending changes to “ki.”</li>
</ul>

<h2 id="reply">How to reply</h2>
<p>Reply with “Wa iyyak” (to a man) or “Wa iyyaki” (to a woman). See the full guide: <a href="/blog/jazakallah-khair-reply">reply to jazakallah khair</a>. For the meaning and the hadith behind it, read <a href="/blog/jazakallah-khair-meaning">jazakallah khair meaning</a>.</p>

<div class="gold-box">
  <strong>Want to read Arabic confidently?</strong> Start with the Noorani Qaida with a one-to-one tutor. <a href="/free-quran-classes-online">Book 3 free 30-minute trial sessions</a> (no credit card) or see <a href="/online-quran-for-beginners">Quran for beginners</a>.
</div>

<h2 id="faq">Frequently asked questions</h2>
          <details class="faq-acc"><summary>How do you write jazakallah khair in Arabic?<span>+</span></summary>
            <p>جَزَاكَ اللَّهُ خَيْرًا to a man, جَزَاكِ اللَّهُ خَيْرًا to a woman and جَزَاكُمُ اللَّهُ خَيْرًا to a group.</p>
          </details>
          <details class="faq-acc"><summary>What does jazakallah khairan mean in English?<span>+</span></summary>
            <p>“May Allah reward you with good.” It is the Islamic way of saying thank you.</p>
          </details>
          <details class="faq-acc"><summary>Is it jazakallah or jazak allah?<span>+</span></summary>
            <p>Both spellings are used for the same Arabic phrase. The Arabic is one connected phrase.</p>
          </details>
          <details class="faq-acc"><summary>What is the difference between jazakallah and jazakallahu khairan?<span>+</span></summary>
            <p>Jazakallah is the short form. Jazakallahu khairan is the full phrase with “khairan” (good).</p>
          </details>
          <details class="faq-acc"><summary>How can my child learn to read Arabic phrases?<span>+</span></summary>
            <p>A tutor can start with the Noorani Qaida letters. See our free trial sessions.</p>
          </details>`,
  },
};
