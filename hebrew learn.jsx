import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Trophy, 
  ChevronRight, 
  Star, 
  Home, 
  CheckCircle2,
  RefreshCw,
  Mic,
  Play,
  Square,
  Music,
  Check,
  X,
  Info,
  HelpCircle,
  LayoutGrid,
  RotateCcw,
  Eye,
  Search,
  CloudLightning,
  Map,
  Dices,
  SkipForward
} from 'lucide-react';

// --- נתונים קבועים ---

const letters = [
  { 
    id: 'samech', char: 'ס', name: 'סמך', color: 'bg-blue-400', cue: '👄😁', cueDesc: 'חִיּוּךְ רָחָב',
    guide: {
      position: "חיוך רחב, שיניים סגורות (בלי שהלשון תצא ביניהן).",
      tongue: "קצה הלשון נח מאחורי השיניים התחתונות.",
      air: "האוויר שיוצא הוא אוויר קר. זרם דק ומרכזי שיוצא מהשיניים.",
      tip: "קראו לזה 'צליל הנחש'. אם הלשון יוצאת החוצה, הזכירו לילד שהנחש נשאר בתוך הבית (השיניים)."
    }
  },
  { 
    id: 'zayin', char: 'ז', name: 'זין', color: 'bg-yellow-400', cue: '🐝', cueDesc: 'דְּבוֹרָה מְזַמְזֶמֶת',
    guide: {
      position: "בדיוק כמו ה-ס' (חיוך רחב, שיניים סגורות).",
      tongue: "מאחורי השיניים התחתונות.",
      air: "ההבדל הוא הרטט! ה-ז' היא צליל 'קולי'.",
      tip: "בקשו מהילד לשים יד על הגרון ולהרגיש את ה'מנוע' עובד כשהוא מזמזם כמו דבורה."
    }
  },
  { 
    id: 'shin', char: 'ש', name: 'שין', color: 'bg-red-400', cue: '👄⭕', cueDesc: 'פֶּה עָגֹול ("ששש...")',
    guide: {
      position: "שפתיים עגולות ומושטות קדימה (כמו נשיקה רחבה). שיניים כמעט סגורות.",
      tongue: "הלשון עולה למעלה לכיוון החיך העליון (אך לא נוגעת).",
      air: "האוויר שיוצא הוא אוויר חם. אפשר לשים יד מול הפה ולהרגיש חום.",
      tip: "בקשו מהילד לעשות 'ששש...' כאילו הוא משתיק מישהו."
    }
  },
  { 
    id: 'tsadi', char: 'צ', name: 'צדי', color: 'bg-green-400', cue: '👄🤫', cueDesc: 'צְלִיל קָצָר',
    guide: {
      position: "דומה ל-ס', אבל מופק כפרץ אוויר קצר וחד.",
      tongue: "קצה הלשון נוגע בחיך מאחורי השיניים העליונות ומתנתק בבת אחת.",
      air: "פיצוץ קטן של אוויר.",
      tip: "בקשו מהילד להגיד 'ט' ואז מיד 'ס'. ט-ס... טס... צ!"
    }
  }
];

const difficulties = [
  { id: 'syllables', name: 'הברות', icon: '🎵', desc: 'חימום קולי' },
  { id: 'level1', name: 'מילים - התחלה', icon: '🐣', desc: 'הצליל בהתחלה' },
  { id: 'level2', name: 'מילים - סוף', icon: '🐥', desc: 'הצליל בסוף' },
  { id: 'phrases', name: 'צירופי מילים', icon: '👯', desc: 'שתי מילים יחד' },
  { id: 'challenging', name: 'מילים קשות', icon: '🧐', desc: 'צליל כפול' },
  { id: 'sentences', name: 'משפטים', icon: '💬', desc: 'דיבור רציף' }
];

const contentMap = {
  samech: {
    syllables: [{ text: 'סָ' }, { text: 'סוֹ' }, { text: 'סִי' }, { text: 'סֶ' }, { text: 'סֻ' }],
    level1: [{ text: 'סַבָּא' }, { text: 'סַל' }, { text: 'סֻלָּם' }, { text: 'סוּס' }, { text: 'סָלָט' }, { text: 'סַכִּין' }, { text: 'סִירָה' }, { text: 'סִנָּר' }, { text: 'סַבּוֹן' }, { text: 'סַפְסָל' }, { text: 'סִינַי' }, { text: 'סַפְרָן' }],
    level2: [{ text: 'כּוֹס' }, { text: 'מָטוֹס' }, { text: 'קִרְקָס' }, { text: 'פָּנָס' }, { text: 'תִּירָס' }, { text: 'פִּינְקָס' }, { text: 'טֶקֶס' }, { text: 'כַּרְטִיס' }, { text: 'מִכְנָס' }, { text: 'נַנָּס' }],
    phrases: [{ text: 'סַבָּא בָּא' }, { text: 'סַל גָּדוֹל' }, { text: 'סוּס רָץ' }, { text: 'סָלָט טָעִים' }, { text: 'כּוֹס מַיִם' }, { text: 'פָּנָס מֵאִיר' }, { text: 'סֻלָּם גָּבוֹהַּ' }],
    challenging: [{ text: 'סוּס' }, { text: 'סַפְסָל' }, { text: 'סַסְגּוֹנִי' }, { text: 'סִלְסִלָּה' }, { text: 'סִמְסוּם' }],
    sentences: [{ text: 'סַבָּא סוֹפֵר סֻכָּרִיּוֹת בַּסַּל' }, { text: 'הַסּוּס סָוחֵב סַל עִם סָלָט' }, { text: 'סָמִי שָׂם סַבּוֹן בַּכִּיור' }, { text: 'הַמָּטוֹס טָס בַּשָּׁמַיִם הַסְּגוֹלִים' }]
  },
  zayin: {
    syllables: [{ text: 'זָ' }, { text: 'זוֹ' }, { text: 'זִי' }, { text: 'זֶ' }, { text: 'זֻ' }],
    level1: [{ text: 'זְבוּב' }, { text: 'זַיִת' }, { text: 'זָהָב' }, { text: 'זָנָב' }, { text: 'זָמִיר' }, { text: 'זַחַל' }, { text: 'זֶבְרָה' }, { text: 'זְמַן' }, { text: 'זוּג' }, { text: 'זִכָּרוֹן' }, { text: 'זָר' }],
    level2: [{ text: 'אַרְגָּז' }, { text: 'בֶּרֶז' }, { text: 'חִלָּזוֹן' }, { text: 'תַּפּוּז' }, { text: 'אָרוּז' }, { text: 'חָרוּז' }, { text: 'רֶמֶז' }, { text: 'בַּרְוָז' }, { text: 'מַעוֹז' }, { text: 'זִיז' }],
    phrases: [{ text: 'זְבוּב קָטָן' }, { text: 'זַיִת יָרֹק' }, { text: 'בֶּרֶז רָטֹוב' }, { text: 'זָהָב נוֹצֵץ' }, { text: 'זֶבְרָה זְרִיזָה' }, { text: 'חָרוּז יָפֶה' }],
    challenging: [{ text: 'זִמְזוּם' }, { text: 'מִזְוָדָה' }, { text: 'זִגְזוּג' }, { text: 'זִיגְזָג' }, { text: 'זָזְתָה' }],
    sentences: [{ text: 'הַזֶּבְרָה זָלְלָה זַיִת יָרֹק' }, { text: 'זְבוּב זִמְזֵם בְּתוֹךְ הָאַרְגָּז' }, { text: 'חָזִי הֵבִיא מִזְוָדָה זְהוּבָּה' }, { text: 'הַחִלָּזוֹן זָחַל עַל הַזְּכוּכִית' }]
  },
  shin: {
    syllables: [{ text: 'שָׁ' }, { text: 'שׁוֹ' }, { text: 'שִׁי' }, { text: 'שֶׁ' }, { text: 'שֻׁ' }],
    level1: [{ text: 'שָׁלוֹם' }, { text: 'שֶׁמֶשׁ' }, { text: 'שִׁיר' }, { text: 'שָׁפָן' }, { text: 'שַׁבָּת' }, { text: 'שָׁעוֹן' }, { text: 'שׁוּעָל' }, { text: 'שְׁמִיכָה' }, { text: 'שׁוֹקוֹ' }, { text: 'שַׁמֶּנֶת' }, { text: 'שֶׁלֶג' }],
    level2: [{ text: 'אֵשׁ' }, { text: 'חָמֵשׁ' }, { text: 'נָחָשׁ' }, { text: 'דְּבַשׁ' }, { text: 'כְּבִישׁ' }, { text: 'פַּטִּישׁ' }, { text: 'רַעַשׁ' }, { text: 'מִגְרָשׁ' }, { text: 'חָדָשׁ' }, { text: 'מִשְׁמֵשׁ' }],
    phrases: [{ text: 'שֶׁמֶשׁ חַמָּה' }, { text: 'שִׁיר שָׂמֵחַ' }, { text: 'שָׁפָן קָטָן' }, { text: 'שַׁבָּת שָׁלוֹם' }, { text: 'שׁוֹקוֹ חַם' }, { text: 'שָׁעוֹן חָדָשׁ' }],
    challenging: [{ text: 'שֶׁמֶשׁ' }, { text: 'שִׁשָּׁה' }, { text: 'שׁוֹשָׁן' }, { text: 'שִׁמְשִׁיָּה' }, { text: 'שִׁקְשׁוּק' }, { text: 'שִׁשִּׁים' }],
    sentences: [{ text: 'שִׁירָה שָׁרָה שִׁיר שָׂמֵחַ' }, { text: 'שִׁשָּׁה שְׁפַנִּים שְׁמֵנִים שָׁתוּ שׁוֹקוֹ' }, { text: 'שָׁלוֹם לַשֶּׁמֶשׁ הַשּׁוֹקַעַת' }, { text: 'שָׁמַרְנוּ שׁוֹקוֹלַד בַּשַּׁקִּית' }]
  },
  tsadi: {
    syllables: [{ text: 'צָ' }, { text: 'צוֹ' }, { text: 'צִי' }, { text: 'צֶ' }, { text: 'צֻ' }],
    level1: [{ text: 'צָב' }, { text: 'צַלַּחַת' }, { text: 'צִפּוֹר' }, { text: 'צַעֲצוּעַ' }, { text: 'צָהֹב' }, { text: 'צְחוֹק' }, { text: 'צַמָּה' }, { text: 'צֶבַע' }, { text: 'צִנְצֶנֶת' }, { text: 'צְדָפִים' }],
    level2: [{ text: 'עֵץ' }, { text: 'מוֹצֵץ' }, { text: 'עָצִיץ' }, { text: 'קִבּוּץ' }, { text: 'חֵץ' }, { text: 'קָפַץ' }, { text: 'רָחַץ' }, { text: 'נִצְנץ' }, { text: 'קוֹרֵץ' }, { text: 'חָמֵץ' }],
    phrases: [{ text: 'צָב אִטִּי' }, { text: 'עָצִיץ פּוֹרֵחַ' }, { text: 'צִפּוֹר שָׁרָה' }, { text: 'צַלַּחַת צְהֻבָּה' }, { text: 'צַעֲצוּעַ צִבְעוֹנִי' }, { text: 'צַמָּה אֲרוּכָּה' }],
    challenging: [{ text: 'עָצִיץ' }, { text: 'חֲצוֹצְרָה' }, { text: 'נִצְנָץ' }, { text: 'צִנְצֶנֶת' }, { text: 'פִּצְפּוּץ' }, { text: 'צַפְצָפָה' }],
    sentences: [{ text: 'הַצָּב רָץ לַצַּלַּחַת הַצְּהֻבָּה' }, { text: 'צִפּוֹר מְצַיֶּצֶת בְּצַמֶּרֶת הָעֵץ' }, { text: 'צִיַּרְתִּי צִיּוּר עִם צְבָעִים' }, { text: 'נִגַּנְתִּי בַּחֲצוֹצְרָה בַּקִּבּוּץ' }]
  }
};

const detectiveGameData = [
  { img: '☀️', correct: 'שֶׁמֶשׁ', wrong: 'סֶמֶס', label: 'שמש' },
  { img: '🐢', correct: 'צָב', wrong: 'זָב', label: 'צב' },
  { img: '🧺', correct: 'סַל', wrong: 'שַׁל', label: 'סל' },
  { img: '🐍', correct: 'נָחָשׁ', wrong: 'נָחָס', label: 'נחש' },
  { img: '🐎', correct: 'סוּס', wrong: 'שׁוּשׁ', label: 'סוס' },
  { img: '🪜', correct: 'סֻלָּם', wrong: 'תֻלָּם', label: 'סולם' },
  { img: '🐝', correct: 'זְבוּב', wrong: 'סְבוּב', label: 'זבוב' },
  { img: '🦷', correct: 'שֵׁן', wrong: 'סֵן', label: 'שן' },
  { img: '🌳', correct: 'עֵץ', wrong: 'עֵס', label: 'עץ' },
  { img: '🍼', correct: 'מוֹצֵץ', wrong: 'מוֹסֵס', label: 'מוצץ' },
  { img: '🍊', correct: 'תַּפּוּז', wrong: 'תַּפּוּס', label: 'תפוז' },
  { img: '🕰️', correct: 'שָׁעוֹן', wrong: 'סָאוֹן', label: 'שעון' },
  { img: '🧥', correct: 'סְוֶודֶר', wrong: 'שְׁוֶודֶר', label: 'סוודר' },
  { img: '🪑', correct: 'סַפְסָל', wrong: 'שַׁפְשָׁל', label: 'ספסל' }
];

const minimalPairsData = [
  { img: '☀️', word1: 'שֶׁמֶשׁ', word2: 'סֶמֶס', correct: 'שֶׁמֶשׁ' },
  { img: '🐢', word1: 'צָב', word2: 'זָב', correct: 'צָב' },
  { img: '🧺', word1: 'סַל', word2: 'שַׁל', correct: 'סַל' },
  { img: '🐎', word1: 'סוּס', word2: 'שׁוּשׁ', correct: 'סוּס' },
  { img: '🦷', word1: 'שֵׁן', word2: 'סֵן', correct: 'שֵׁן' },
  { img: '🐝', word1: 'זְבוּב', word2: 'סְבוּב', correct: 'זְבוּב' },
  { img: '👣', word1: 'שָׁם', word2: 'סָם', correct: 'שָׁם' },
  { img: '🪴', word1: 'עָצִיץ', word2: 'עָסִיס', correct: 'עָצִיץ' },
  { img: '👠', word1: 'צַעַד', word2: 'סַעַד', correct: 'צַעַד' }
];

const offlineTasks = [
  { title: "חפשו את המטמון", task: "צאו לטיול בבית ומצאו 3 דברים שמתחילים באות שתרגלתם היום. צלמו אותם או הביאו אותם לאמא/אבא." },
  { title: "סלפי מראה", task: "עמדו מול המראה והוציאו לשון ארוכה. עכשיו הכניסו אותה 'הביתה' וסגרו את השיניים חזק. תגידו את הצליל 5 פעמים ובדקו שהלשון לא בורחת החוצה." },
  { title: "הלוחש לסוסים", task: "נסו להגיד את כל המילים שתרגלתם היום בלחש, כאילו אתם מגלים סוד. הלחש עוזר להרגיש את זרם האוויר יוצא מהפה." },
  { title: "ציור קסמים", task: "ציירו על דף ציור גדול שמופיעים בו לפחות שני דברים עם האות שלכם (למשל: סוס וסולם). ספרו לאמא מה ציירתם." },
  { title: "המורה לדיבור", task: "הושיבו בובה או את אחד ההורים, ולמדו אותם איך שמים את הלשון נכון כדי להגיד את הצליל. אם הם טועים - תקנו אותם!" },
  { title: "תזמורת הפה", task: "נסו להשמיע את הצליל שלכם יחד עם מחיאת כף או קפיצה. פעם אחת חזק ופעם אחת חלש." },
  { title: "בועות סבון", task: "נסו להגיד את הצליל 'ס' ארוך ורציף בזמן שאתם עושים תנועה של הפרחת בועות סבון באוויר." }
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const App = () => {
  const [view, setView] = useState('home'); 
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [sessionContent, setSessionContent] = useState([]); 
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState(null); 
  const [showGuide, setShowGuide] = useState(false);
  const [guideLetter, setGuideLetter] = useState(null);
  const [gameItems, setGameItems] = useState([]);
  const [currentOfflineTask, setCurrentOfflineTask] = useState(0);

  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startPractice = (diff) => {
    if (!selectedLetter) return;
    setSelectedDifficulty(diff);
    const allItems = contentMap[selectedLetter.id][diff.id];
    const itemsForSession = diff.id === 'syllables' ? allItems : shuffleArray(allItems).slice(0, 5);
    setSessionContent(itemsForSession);
    setCurrentIndex(0);
    setScore(0);
    setView('practice');
  };

  const startDetectiveGame = () => {
    const shuffled = shuffleArray(detectiveGameData).slice(0, 6).map(item => {
      const isCorrectDisplay = Math.random() > 0.5;
      return {
        ...item,
        displayWord: isCorrectDisplay ? item.correct : item.wrong,
        isTrulyCorrect: isCorrectDisplay
      };
    });
    setGameItems(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setView('detective');
  };

  const startPairsGame = () => {
    const shuffled = shuffleArray(minimalPairsData).slice(0, 6).map(item => ({
      ...item,
      options: shuffleArray([item.word1, item.word2])
    }));
    setGameItems(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setView('pairs');
  };

  const nextOfflineTask = () => {
    let nextIdx = Math.floor(Math.random() * offlineTasks.length);
    while(nextIdx === currentOfflineTask) {
        nextIdx = Math.floor(Math.random() * offlineTasks.length);
    }
    setCurrentOfflineTask(nextIdx);
  };

  const handleNext = (correct) => {
    if (correct) { 
      setScore(prev => prev + 1); 
      setStars(prev => prev + 1); 
      setFeedback('success'); 
      setTimeout(() => setFeedback(null), 800); 
    }
    if (currentIndex < sessionContent.length - 1) { 
      setCurrentIndex(prev => prev + 1); 
      setRecordedUrl(null); 
    } else { 
      setView('summary'); 
    }
  };

  const handleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];
        mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
        mediaRecorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
          setRecordedUrl(URL.createObjectURL(blob));
        };
        mediaRecorder.start();
        setIsRecording(true);
      } catch (err) { console.error(err); }
    }
  };

  const currentItem = sessionContent[currentIndex] || null;

  return (
    <div className="h-[100dvh] w-full bg-slate-50 font-sans text-right flex flex-col select-none overflow-hidden" dir="rtl">
      {/* Header */}
      <header className="h-14 bg-white shadow-sm px-4 flex justify-between items-center shrink-0 z-20 border-b">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg text-white shadow-md"><CloudLightning size={18} /></div>
          <h1 className="text-base font-black text-slate-800 tracking-tight">סוֹדוֹת הַצְּלִילִים</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-yellow-100 text-yellow-700 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-bold border border-yellow-200 text-xs">
            <Star size={14} fill="currentColor" /><span>{stars}</span>
          </div>
          <button onClick={() => { setView('home'); setSelectedLetter(null); setSelectedDifficulty(null); setRecordedUrl(null); }} className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"><Home size={20} /></button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center p-4 overflow-y-auto">
        
        {/* Home View */}
        {view === 'home' && (
          <div className="w-full max-w-sm flex flex-col gap-4 animate-in fade-in my-auto pb-4">
            <h2 className="text-xl font-black text-slate-800 text-center">מָה נְתַרְגֵּל הַיּוֹם?</h2>
            <div className="grid grid-cols-2 gap-3">
              {letters.map((letter) => (
                <button 
                  key={letter.id} 
                  onClick={() => { setSelectedLetter(letter); setView('levels'); }} 
                  className={`${letter.color} rounded-[2rem] shadow-xl active:scale-95 transition-all aspect-square flex flex-col items-center justify-center text-white border-b-4 border-black/10 relative overflow-hidden`}
                >
                  <span className="text-6xl font-black leading-none">{letter.char}</span>
                  <span className="text-xs font-bold opacity-90 mt-1 text-center">הָאוֹת {letter.name}</span>
                  <div className="absolute top-2 left-2 text-xl opacity-40">{letter.cue}</div>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button onClick={startDetectiveGame} className="bg-indigo-100 text-indigo-700 p-4 rounded-3xl font-black text-sm flex items-center justify-center gap-2 border-2 border-indigo-200 shadow-sm text-center">
                <Search size={18} /> <span>משימת בַּלָּשׁ</span>
              </button>
              <button onClick={startPairsGame} className="bg-purple-100 text-purple-700 p-4 rounded-3xl font-black text-sm flex items-center justify-center gap-2 border-2 border-purple-200 shadow-sm text-center">
                <Music size={18} /> <span>זוּגוֹת מִילִּים</span>
              </button>
            </div>
            <button onClick={() => { setView('offlineTasks'); nextOfflineTask(); }} className="w-full bg-green-100 text-green-700 p-4 rounded-3xl font-black text-sm flex items-center justify-center gap-2 border-2 border-green-200 shadow-sm text-center text-center">
                <Map size={18} /> <span>משימות בַּבַּיִת</span>
            </button>
            <button onClick={() => { setGuideLetter(null); setShowGuide(true); }} className="w-full bg-slate-100 text-slate-700 p-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 border border-slate-200">
                <HelpCircle size={16} /> <span>מַדְרִיךְ לַהוֹרֶה</span>
            </button>
          </div>
        )}

        {/* Detective View */}
        {view === 'detective' && gameItems[currentIndex] && (
          <div className="w-full max-w-sm flex flex-col gap-4 animate-in zoom-in-95 my-auto pb-4 text-center">
             <button onClick={() => setView('home')} className="self-start font-bold text-indigo-600 text-xs flex items-center gap-1 text-right"><ChevronRight size={16} className="rotate-180" /> חֲזָרָה</button>
             <div className="bg-white p-6 rounded-[2.5rem] shadow-xl flex flex-col items-center gap-6 border-b-8 border-indigo-100 text-center">
                <div className="flex items-center gap-2 text-indigo-500 font-black text-sm"><Search size={18} /> משימת הַבַּלָּשׁ</div>
                <h3 className="text-lg font-black text-slate-400">האם המילה כתובה נכון?</h3>
                <div className="text-8xl p-6 bg-slate-50 rounded-full shadow-inner">{gameItems[currentIndex].img}</div>
                <div className="text-4xl font-black text-slate-800 bg-yellow-50 px-6 py-2 rounded-2xl border-2 border-dashed border-yellow-200 tracking-widest">{gameItems[currentIndex].displayWord}</div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  <button onClick={() => {
                    if (gameItems[currentIndex].isTrulyCorrect) {
                      setScore(s => s + 1); setStars(s => s + 1);
                      setFeedback('success');
                      setTimeout(() => {
                        setFeedback(null);
                        if (currentIndex < gameItems.length - 1) setCurrentIndex(i => i + 1);
                        else setView('summary');
                      }, 800);
                    } else setFeedback('retry');
                  }} className="bg-green-100 p-5 rounded-2xl text-xl font-black active:bg-green-200 border-b-4 border-green-200 text-center flex flex-col items-center gap-1">
                    <Check size={24} /> <span>נָכוֹן!</span>
                  </button>
                  <button onClick={() => {
                    if (!gameItems[currentIndex].isTrulyCorrect) {
                      setScore(s => s + 1); setStars(s => s + 1);
                      setFeedback('success');
                      setTimeout(() => {
                        setFeedback(null);
                        if (currentIndex < gameItems.length - 1) setCurrentIndex(i => i + 1);
                        else setView('summary');
                      }, 800);
                    } else setFeedback('retry');
                  }} className="bg-red-100 p-5 rounded-2xl text-xl font-black active:bg-red-200 border-b-4 border-red-200 text-center flex flex-col items-center gap-1">
                    <X size={24} /> <span>יֵשׁ טָעוּת</span>
                  </button>
                </div>
                {feedback === 'success' && <div className="text-green-500 font-black animate-bounce text-xl text-center w-full">בַּלָּשׁ מְצֻויָּן! 🎉</div>}
                {feedback === 'retry' && <div className="text-red-400 font-black animate-shake text-lg text-center w-full">תִּסְתַּכֵּל שׁוּב...</div>}
             </div>
          </div>
        )}

        {/* Pairs View */}
        {view === 'pairs' && gameItems[currentIndex] && (
          <div className="w-full max-w-sm flex flex-col gap-4 animate-in zoom-in-95 my-auto pb-4">
             <button onClick={() => setView('home')} className="self-start font-bold text-indigo-600 text-xs flex items-center gap-1 text-right"><ChevronRight size={16} className="rotate-180" /> חֲזָרָה</button>
             <div className="bg-white p-6 rounded-[2.5rem] shadow-xl flex flex-col items-center gap-6 border-b-8 border-indigo-100 text-center">
                <div className="flex items-center gap-2 text-purple-500 font-black text-sm"><Music size={18} /> זוּגוֹת מִילִּים</div>
                <h3 className="text-lg font-black text-slate-400">אֵיזוֹ מִילָּה מַתְאִימָה לַצִּיּוּר?</h3>
                <div className="text-8xl p-6 bg-slate-50 rounded-full shadow-inner">{gameItems[currentIndex].img}</div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  {gameItems[currentIndex].options.map(opt => (
                    <button key={opt} onClick={() => {
                      if (opt === gameItems[currentIndex].correct) {
                        setScore(s => s + 1); setStars(s => s + 1);
                        setFeedback('success');
                        setTimeout(() => {
                          setFeedback(null);
                          if (currentIndex < gameItems.length - 1) setCurrentIndex(i => i + 1);
                          else setView('summary');
                        }, 800);
                      } else setFeedback('retry');
                    }} className="bg-slate-100 p-5 rounded-2xl text-2xl font-black active:bg-indigo-50 border-b-4 border-slate-200 text-center">{opt}</button>
                  ))}
                </div>
                {feedback === 'success' && <div className="text-green-500 font-black animate-bounce text-xl text-center w-full">נָכוֹן מְאֹד! 🎉</div>}
                {feedback === 'retry' && <div className="text-red-400 font-black animate-shake text-lg text-center w-full">אוֹי, נְנַסֶּה שׁוּב?</div>}
             </div>
          </div>
        )}

        {/* Offline Tasks View */}
        {view === 'offlineTasks' && (
          <div className="w-full max-w-sm flex flex-col gap-4 animate-in slide-in-from-bottom-8 my-auto pb-4">
             <button onClick={() => setView('home')} className="self-start font-bold text-green-600 text-xs flex items-center gap-1 text-right"><ChevronRight size={16} className="rotate-180" /> חֲזָרָה</button>
             <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-b-8 border-green-100 text-center">
                <div className="text-6xl mb-4 text-center">🏆</div>
                <h2 className="text-2xl font-black text-green-600 mb-2 text-center">{offlineTasks[currentOfflineTask].title}</h2>
                <p className="text-slate-600 font-medium text-lg leading-relaxed mb-8 text-center">{offlineTasks[currentOfflineTask].task}</p>
                <div className="flex flex-col gap-3">
                  <button onClick={() => setView('home')} className="w-full bg-green-500 text-white p-5 rounded-3xl font-black text-xl shadow-lg active:scale-95 transition-all text-center">סִיַּימְתִּי!</button>
                  <button onClick={nextOfflineTask} className="flex items-center justify-center gap-2 text-green-600 font-bold text-sm bg-green-50 p-3 rounded-2xl border border-green-100">
                    <SkipForward size={18} /> מְשִׂימָה הַבָּאָה
                  </button>
                </div>
             </div>
          </div>
        )}

        {/* Levels Selection */}
        {view === 'levels' && selectedLetter && (
          <div className="w-full max-w-sm flex flex-col gap-4 animate-in zoom-in-95 my-auto pb-4">
            <div className="flex justify-between items-center">
              <button onClick={() => setView('home')} className="font-bold text-indigo-600 text-xs flex items-center gap-1 text-right text-right"><ChevronRight size={16} className="rotate-180" /> חֲזָרָה</button>
              <button onClick={() => { setGuideLetter(selectedLetter); setShowGuide(true); }} className="flex items-center gap-1 text-slate-500 font-bold text-xs bg-slate-100 px-2 py-1 rounded-full border border-slate-200 shadow-sm text-right"><Info size={14} /> אֵיךְ אוֹמְרִים?</button>
            </div>
            <div className="text-center">
              <div className={`w-14 h-14 ${selectedLetter.color} rounded-2xl mx-auto flex items-center justify-center text-white text-2xl font-black shadow-lg mb-2 text-center`}>{selectedLetter.char}</div>
              <h2 className="text-xl font-black text-slate-800 leading-none text-center">בְּחַר דַּרְגַּת קוֹשִׁי</h2>
              <p className="text-slate-400 text-sm font-bold mt-1 text-center">{selectedLetter.cueDesc}</p>
            </div>
            <div className="space-y-2">
              {difficulties.map((diff) => (
                <button key={diff.id} onClick={() => startPractice(diff)} className="w-full bg-white p-3 rounded-2xl shadow-sm border-2 border-slate-50 flex items-center justify-between group active:bg-indigo-50 transition-all text-center">
                  <div className="flex items-center gap-3 w-full">
                    <span className="text-3xl bg-slate-50 p-2 rounded-xl">{diff.icon}</span>
                    <div className="text-right flex-1">
                      <div className="font-black text-lg text-slate-800 leading-none text-right">{diff.name}</div>
                      <div className="text-slate-400 text-[10px] font-bold mt-0.5 text-right">{diff.desc}</div>
                    </div>
                    <ChevronRight size={18} className="text-slate-200" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Practice Session */}
        {view === 'practice' && currentItem && (
          <div className="w-full max-w-sm flex flex-col gap-3 animate-in slide-in-from-left-4 my-auto pb-2">
            <div className="flex justify-between items-center mb-1 text-right text-right">
              <button onClick={() => setView('levels')} className="font-bold text-indigo-600 text-[10px] flex items-center gap-1"><ChevronRight size={14} className="rotate-180" /> חֲזָרָה</button>
              <span className="text-slate-300 text-[10px] font-black uppercase text-left">{currentIndex + 1} מִתּוֹך {sessionContent.length}</span>
            </div>
            
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${((currentIndex + 1) / sessionContent.length) * 100}%` }}></div>
            </div>

            <div className={`bg-white rounded-[2.5rem] shadow-xl p-4 flex flex-col items-center justify-between min-h-[360px] border-b-8 transition-all duration-300 relative ${feedback === 'success' ? 'border-green-400 bg-green-50 scale-105' : 'border-indigo-100'} text-center`}>
              <div className="text-slate-300 text-[10px] font-black uppercase mt-1 w-full text-center">{selectedDifficulty.name}</div>

              <div className={`font-black text-slate-800 text-center leading-tight w-full ${selectedDifficulty.id === 'sentences' || selectedDifficulty.id === 'phrases' ? 'text-3xl px-4' : 'text-6xl'}`}>
                {currentItem.text}
              </div>

              <div className="flex flex-col items-center gap-4 w-full pb-2 text-center">
                <div className="flex gap-4 items-center justify-center bg-slate-50 p-4 rounded-[2rem] w-full border border-slate-100 text-center shadow-inner">
                  <button onClick={handleRecording} className={`p-5 rounded-full shadow-lg active:scale-95 transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-white border-2 border-indigo-100 text-indigo-500'}`}>
                    {isRecording ? <Square size={24} /> : <Mic size={24} />}
                  </button>
                  {recordedUrl && (
                    <button onClick={() => new Audio(recordedUrl).play()} className="p-5 rounded-full bg-green-500 text-white shadow-lg animate-in zoom-in text-center">
                      <Play size={24} />
                    </button>
                  )}
                  <span className="text-[10px] font-bold text-slate-400 uppercase flex-1 text-center text-center">הַקְלִיטוּ וְהַקְשִׁיבוּ</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-2 text-center">
              <button onClick={() => handleNext(false)} className="bg-white border-2 border-red-50 text-red-400 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-sm text-center"><X size={18} /> שׁוּב</button>
              <button onClick={() => handleNext(true)} className="bg-green-500 text-white py-3 rounded-2xl font-black text-sm shadow-md border-b-4 border-green-700 active:border-b-0 active:translate-y-1 flex items-center justify-center gap-2 text-center">
                <Check size={18} /> הִצְלַחְתִּי!
              </button>
            </div>
          </div>
        )}

        {/* Summary View */}
        {view === 'summary' && (
          <div className="w-full max-w-sm flex flex-col items-center justify-center gap-6 animate-in zoom-in duration-500 text-center my-auto pb-6 text-center">
            <div className="bg-white p-8 rounded-full shadow-2xl border-8 border-yellow-50 relative text-center">
              <Trophy size={80} className="text-yellow-400" />
              <div className="absolute -top-2 -right-2 bg-green-500 text-white p-2 rounded-full shadow-lg animate-bounce"><CheckCircle2 size={24} /></div>
            </div>
            <div className="space-y-1 text-center">
              <h2 className="text-3xl font-black text-slate-800 text-center w-full">כָּל הַכָּבוֹד, אַלּוּף!</h2>
              <p className="text-lg text-slate-500 font-bold text-center w-full">סִיַּמְתָּ אֶת הַתִּרְגּוּל בְּהַצְלָחָה</p>
            </div>
            <div className="bg-white rounded-[2rem] p-6 shadow-md grid grid-cols-2 gap-4 w-full text-center">
              <div><div className="text-3xl font-black text-indigo-600 text-center">{score}</div><div className="text-slate-400 text-[10px] font-bold uppercase text-center">הַצְלָחוֹת בסבב</div></div>
              <div className="border-r-2 border-slate-50 text-center"><div className="text-3xl font-black text-yellow-500 text-center">{stars}</div><div className="text-slate-400 text-[10px] font-bold uppercase text-center">כּוֹכָבִים סה"כ</div></div>
            </div>
            
            <div className="flex flex-col gap-3 w-full mt-4 text-center">
              {selectedLetter && (
                <button onClick={() => setView('levels')} className="w-full bg-indigo-600 text-white p-4 rounded-3xl font-black text-lg shadow-xl active:translate-y-1 border-b-4 border-indigo-900 active:border-b-0 flex items-center justify-center gap-2 text-center">
                  <RotateCcw size={20} /> <span>בחר רמה אחרת לאות {selectedLetter.char}</span>
                </button>
              )}
              <button onClick={() => { setView('home'); setSelectedLetter(null); setSelectedDifficulty(null); }} className="w-full bg-slate-200 text-slate-700 p-4 rounded-3xl font-black text-lg shadow-md active:translate-y-1 flex items-center justify-center gap-2 text-center">
                <LayoutGrid size={20} /> <span>חזרה לתפריט הראשי</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Parent Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200 overflow-hidden text-right text-right">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl flex flex-col max-h-[90dvh] overflow-hidden">
            <header className="p-6 border-b flex justify-between items-center bg-slate-50 shrink-0">
              <h2 className="text-xl font-black text-slate-800 w-full text-right">מַדְרִיךְ לַהוֹרֶה 💡</h2>
              <button onClick={() => setShowGuide(false)} className="bg-white p-2 rounded-full shadow-sm hover:bg-slate-100 transition-colors"><X size={20} /></button>
            </header>
            <div className="flex-1 p-6 overflow-y-auto space-y-6 text-right text-right" dir="rtl">
              {!guideLetter ? (
                <>
                  <div className="bg-indigo-50 p-4 rounded-2xl space-y-3">
                    <h4 className="font-black text-indigo-700 underline text-lg text-right text-right">איך לתרגל נכון?</h4>
                    <ul className="text-sm space-y-3 list-disc list-inside leading-relaxed text-right text-right">
                      <li><strong>סדר מומלץ:</strong> מומלץ להתחיל עם <strong>ס'</strong>, להמשיך ל-<strong>ז'</strong>, אחר כך <strong>ש'</strong> ולבסוף <strong>צ'</strong>.</li>
                      <li><strong>תרגלו קצת כל יום:</strong> 5-10 דקות ביום עדיפות בהרבה על שעה פעם בשבוע. המוח לומד הכי טוב במנות קטנות.</li>
                      <li><strong>הקלטה והקשבה:</strong> זהו הכלי החשוב ביותר. בקשו מהילד להקליט את עצמו, להקשיב, ולנסות להבין אם הוא מצליח להפיק את הצליל נכון.</li>
                      <li><strong>חיזוקים חיוביים:</strong> תנו כוכב וחיזוק חיובי גם אם הצליל לא מושלם - אנחנו בונים ביטחון.</li>
                      <li><strong>הכללה:</strong> בצעו משימה אחת מ"משימות בבית" בכל יום כדי להעביר את הדיבור הנכון לחיים האמיתיים.</li>
                    </ul>
                  </div>
                  <p className="font-black text-slate-800 border-t pt-4 text-right">הנחיות ספציפיות לפי אותיות (מסודר לפי התקדמות):</p>
                  <div className="grid grid-cols-2 gap-3">
                    {letters.map(l => (
                      <button key={l.id} onClick={() => { setGuideLetter(l); }} className={`${l.color} p-4 rounded-2xl text-white font-black text-xl shadow-sm active:scale-95 text-center flex flex-col items-center text-center`}>
                        <span className="text-3xl text-center">{l.char}</span>
                        <span className="text-xs opacity-80 text-center">{l.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <button onClick={() => setGuideLetter(null)} className="text-indigo-600 font-bold text-sm mb-2 flex items-center gap-1 text-right text-right text-right"><ChevronRight size={16} className="rotate-180" /> חזרה למדריך הכללי</button>
                  <div className="space-y-4">
                    <div className="flex flex-col items-center border-b pb-4 gap-2">
                       <div className={`${guideLetter.color} w-20 h-20 rounded-[2rem] flex items-center justify-center text-white text-5xl font-black shadow-xl shrink-0`}>{guideLetter.char}</div>
                       <h3 className="font-black text-2xl">איך להפיק {guideLetter.name}?</h3>
                       <p className="text-sm text-slate-400 font-bold italic text-center">{guideLetter.cueDesc}</p>
                    </div>
                    <div className="space-y-4 text-right text-right">
                      <div className="bg-slate-50 p-4 rounded-xl border-r-4 border-indigo-400 text-right text-right">
                        <p className="text-xs font-black uppercase text-indigo-400 mb-1">👄 צורת הפה והשפתיים</p>
                        <p className="text-sm leading-relaxed font-medium">{guideLetter.guide.position}</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl border-r-4 border-blue-400 text-right text-right">
                        <p className="text-xs font-black uppercase text-blue-400 mb-1">👅 מיקום הלשון</p>
                        <p className="text-sm leading-relaxed font-medium">{guideLetter.guide.tongue}</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl border-r-4 border-yellow-400 text-right text-right">
                        <p className="text-xs font-black uppercase text-yellow-400 mb-1">🌬️ זרימת האוויר</p>
                        <p className="text-sm leading-relaxed font-medium">{guideLetter.guide.air}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-xl border-r-4 border-green-400 text-right text-right text-right">
                        <p className="text-xs font-black uppercase text-green-400 mb-1 text-right text-right">⭐ טיפ הזהב</p>
                        <p className="text-sm leading-relaxed font-bold italic text-green-700 text-right text-right">{guideLetter.guide.tip}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .animate-shake { animation: shake 0.4s linear; }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
      `}} />
    </div>
  );
};

export default App;