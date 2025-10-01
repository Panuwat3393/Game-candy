import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, TrendingUp, Coins, Clock, Users, Download, Info, Languages, BarChart3, X } from 'lucide-react';

const strings = {
  th: {
    title: 'Candy Spending and Saving',
    subtitle: 'เกมจัดการการเงินและการออม',
    playerName: 'ชื่อผู้เล่น *',
    group: 'กลุ่ม (ถ้ามี)',
    situation: 'สถานการณ์ *',
    placeholderName: 'กรอกชื่อของคุณ',
    placeholderGroup: 'กรอกชื่อกลุ่ม',
    selectSituation: 'เลือกสถานการณ์',
    situationA: 'กลุ่ม A - Gain Frame',
    situationB: 'กลุ่ม B - Loss Frame',
    situationC: 'กลุ่ม C - Control',
    situationAGoal: 'ถ้าคุณออม Candy ครบ 36 เม็ดใน 6 รอบ คุณจะได้โบนัสในการใช้ Candy เพิ่ม 6 เม็ด',
    situationBGoal: 'ถ้าคุณออมไม่ถึง 36 เม็ด คุณจะไม่ได้รับโบนัสในการใช้ Candy เพิ่ม 6 เม็ด',
    situationARemind: 'เหลือออมอีก {amount} เม็ดจะถึงเป้า 36 เม็ด!',
    situationBRemind: 'ขาดอีก {amount} เม็ดถึงจะไม่เสียโบนัส 6 เม็ด!',
    goalAchieved: 'ยินดีด้วย! คุณออมครบ 36 เม็ดแล้ว ได้รับโบนัส +6 Candy',
    goalFailed: 'เสียใจด้วย คุณออมไม่ถึง 36 เม็ด ไม่ได้รับโบนัส 6 Candy',
    objectives: 'วัตถุประสงค์ของเกม',
    objectivesBullets: [
      '• ให้ผู้เล่นเข้าใจข้อจำกัดของรายได้กับการเลือก และการออมแบ่งออม',
      '• การจัดการใช้จ่ายให้ได้ความพึงพอใจ (Utility) สูงที่สุด'
    ],
    howTo: 'วิธีการเล่น',
    howToBullets: [
      '• เริ่มต้นแต่ละรอบด้วย Candy 20 หน่วย',
      '• เลือกรายการใช้จ่ายในหมวดต่างๆ',
      '• หมวดจำเป็นต้องเลือกให้ครบก่อนจบรอบ',
      '• Candy ที่เหลือตอนจบรอบจะเข้าออมอัตโนมัติ',
      '• ออมครบ 2 รอบติด จะได้ดอกเบี้ย 20%',
      '• มี 6 รอบ แต่ละรอบ 3 นาที',
      '• เป้าหมาย: คะแนนความสุขสูงสุดและเงินออมมาก'
    ],
    start: 'เริ่มเกม',
    round: 'รอบที่',
    eventThisRound: 'เหตุการณ์รอบนี้',
    timer: 'เวลา',
    totalMoney: 'รวมทั้งหมด',
    savings: 'เงินออม',
    candy: 'Candy',
    manageMoney: 'การจัดการเงิน',
    keyInfo: 'ข้อมูลสำคัญ',
    keyInfoBullets: [
      '• Candy ที่เหลือตอนจบรอบจะเข้าออมอัตโนมัติ',
      '• หากเงิน Candy ไม่พอ อาจต้องถอนจากออม',
      '• ออมครบ 2 รอบจะได้ดอกเบี้ย 20%',
      '• ถ้าหมดเวลาแล้วยังไม่ครบหมวดจำเป็น จะถูกหักคะแนน'
    ],
    endRound: 'จบรอบนี้',
    endRoundLocked: 'เลือกหมวดจำเป็นให้ครบก่อน',
    finishedTitle: 'จบเกม!',
    leftCandy: 'Candy คงเหลือ',
    score: 'คะแนนความสุข',
    roundSummary: 'สรุปการเล่นแต่ละรอบ',
    spent: 'ใช้จ่าย',
    remain: 'เหลือ',
    toSavings: 'เข้าออม',
    totalSavings: 'เงินออมรวม',
    points: 'คะแนน',
    interest: 'ดอกเบี้ย',
    download: 'ดาวน์โหลด JSON',
    copy: 'คัดลอกข้อมูล',
    copied: 'คัดลอกสำเร็จ',
    copyFail: 'ไม่สามารถคัดลอกได้',
    dlOK: 'ดาวน์โหลดสำเร็จ',
    close: 'ปิด',
    lang: 'ภาษา',
    mandatory: 'จำเป็น',
    optional: 'ส่วนเสริม',
    insurance: 'ประกันภัย',
    undo: 'ยกเลิก',
    autoClose: 'จะปิดอัตโนมัติใน 5 วินาที',
    rulesTitle: 'กติกาการเล่น',
    rulesConfirmLead: 'โปรดอ่านและกดยืนยันก่อนเริ่มเล่น',
    agreeLabel: 'ฉันได้อ่านและยอมรับกติกาการเล่นทั้งหมด',
    back: 'ย้อนกลับ',
    agreeStart: 'ยืนยันและเริ่มเล่น',
    interestReady: 'พร้อมรับดอกเบี้ย',
    viewStats: 'ดูสถิติ',
    statistics: 'สถิติรายละเอียด',
    spending: 'การใช้จ่าย'
  },
  en: {
    title: 'Candy Spending and Saving',
    subtitle: 'A budgeting & saving game',
    playerName: 'Player name *',
    group: 'Group (optional)',
    selectSituation: 'Select situation',
    situationA: 'Group A - Gain Frame',
    situationB: 'Group B - Loss Frame',
    situationC: 'Group C - Control',
    situationAGoal: 'If you save 36 Candy in 6 rounds, you will get a bonus of 6 extra Candy',
    situationBGoal: 'If you save less than 36 Candy, you will NOT receive a bonus of 6 extra Candy',
    situationARemind: '{amount} more Candy to reach the goal of 36!',
    situationBRemind: '{amount} more Candy needed to avoid losing the 6 Candy bonus!',
    goalAchieved: 'Congratulations! You saved 36 Candy and earned +6 Candy bonus',
    goalFailed: 'Sorry, you saved less than 36 Candy and did not receive the 6 Candy bonus',
    objectives: 'Game Objectives',
    objectivesBullets: [
      '• Understand income limitations, choice constraints, and saving strategies',
      '• Manage spending to maximize happiness (Utility)'
    ],
    howTo: 'How to play',
    howToBullets: [
      '• Start each round with 20 Candy',
      '• Pick choices across categories',
      '• Complete all mandatory categories',
      '• Leftover Candy is auto-saved',
      '• Save 2 rounds for 20% interest',
      '• 6 rounds, 3 minutes each',
      '• Goal: maximize happiness and savings'
    ],
    start: 'Start',
    round: 'Round',
    eventThisRound: 'Event this round',
    timer: 'Timer',
    totalMoney: 'Total',
    savings: 'Savings',
    candy: 'Candy',
    manageMoney: 'Money management',
    keyInfo: 'Key info',
    keyInfoBullets: [
      '• Leftover Candy moves to savings automatically',
      '• May need to withdraw from savings if insufficient',
      '• Two consecutive saves grant 20% interest',
      '• Missing mandatory categories incur penalty'
    ],
    endRound: 'End round',
    endRoundLocked: 'Complete mandatory first',
    finishedTitle: 'Game Over!',
    leftCandy: 'Candy left',
    score: 'Happiness score',
    roundSummary: 'Round summary',
    spent: 'Spent',
    remain: 'Left',
    toSavings: 'To savings',
    totalSavings: 'Total savings',
    points: 'Points',
    interest: 'Interest',
    download: 'Download JSON',
    copy: 'Copy data',
    copied: 'Copied!',
    copyFail: 'Copy failed',
    dlOK: 'Download complete!',
    close: 'Close',
    lang: 'Language',
    mandatory: 'Mandatory',
    optional: 'Optional',
    insurance: 'Insurance',
    undo: 'Undo',
    autoClose: 'Auto-closing in 5s',
    rulesTitle: 'Game Rules',
    rulesConfirmLead: 'Please read and confirm',
    agreeLabel: 'I have read and agree to all rules',
    back: 'Back',
    agreeStart: 'Agree & Start',
    interestReady: 'Interest ready',
    viewStats: 'View Stats',
    statistics: 'Detailed Statistics',
    spending: 'Spending'
  }
};

function computeInterest(savingsAfterDeposit, priorStreak, didSaveThisRound) {
  let streak = didSaveThisRound ? priorStreak + 1 : 0;
  let interestEarned = 0;
  let newSavings = savingsAfterDeposit;
  if (streak >= 2) {
    interestEarned = Math.floor(newSavings * 0.2);
    newSavings += interestEarned;
    streak = 0;
  }
  return { interestEarned, newStreak: streak, newSavings };
}

const CATEGORY_DEFS = [
  {
    key: 'housing', required: true, labelTh: 'ที่อยู่อาศัย', labelEn: 'Housing',
    choices: [
      { id: 1, nameTh: 'เช่ากับเพื่อน', nameEn: 'Rent w/ roommates', cost: 2, utility: 2 },
      { id: 2, nameTh: 'เช่าคนเดียว', nameEn: 'Rent alone', cost: 3, utility: 4 },
      { id: 3, nameTh: 'ผ่อนบ้าน', nameEn: 'Mortgage', cost: 4, utility: 5 },
    ]
  },
  {
    key: 'furniture', required: true, labelTh: 'เครื่องเรือน', labelEn: 'Furniture',
    choices: [
      { id: 1, nameTh: 'ยืม', nameEn: 'Borrow', cost: 0, utility: 1 },
      { id: 2, nameTh: 'มือสอง', nameEn: 'Second-hand', cost: 1, utility: 2 },
      { id: 3, nameTh: 'ใหม่', nameEn: 'New', cost: 2, utility: 3 },
    ]
  },
  {
    key: 'transport', required: true, labelTh: 'เดินทาง', labelEn: 'Transport',
    choices: [
      { id: 1, nameTh: 'เดิน', nameEn: 'Walk', cost: 0, utility: 1 },
      { id: 2, nameTh: 'รถเมล์', nameEn: 'Bus', cost: 1, utility: 2 },
      { id: 3, nameTh: 'มอเตอร์ไซค์', nameEn: 'Motorbike', cost: 2, utility: 3 },
      { id: 4, nameTh: 'รถยนต์', nameEn: 'Car', cost: 3, utility: 4 },
    ]
  },
  {
    key: 'clothes', required: true, labelTh: 'เสื้อผ้า', labelEn: 'Clothes',
    choices: [
      { id: 1, nameTh: 'ของเดิม', nameEn: 'Keep old', cost: 0, utility: 1 },
      { id: 2, nameTh: 'ซื้อใหม่/ซักเอง', nameEn: 'Buy/DIY', cost: 2, utility: 3 },
      { id: 3, nameTh: 'ซื้อใหม่/จ้างซัก', nameEn: 'Buy/service', cost: 3, utility: 5 },
    ]
  },
  {
    key: 'phone', required: true, labelTh: 'โทรศัพท์', labelEn: 'Phone',
    choices: [
      { id: 1, nameTh: 'ไม่มี', nameEn: 'No phone', cost: 0, utility: 0 },
      { id: 2, nameTh: 'โทรเท่านั้น', nameEn: 'Calls only', cost: 2, utility: 3 },
      { id: 3, nameTh: 'โทร+เน็ต', nameEn: 'Phone+Internet', cost: 3, utility: 5 },
    ]
  },
  {
    key: 'food', required: true, labelTh: 'อาหาร', labelEn: 'Food',
    choices: [
      { id: 1, nameTh: 'ทำเอง', nameEn: 'Cook', cost: 1, utility: 1 },
      { id: 2, nameTh: 'กินนอก', nameEn: 'Eat out', cost: 2, utility: 3 },
      { id: 3, nameTh: 'บุฟเฟต์', nameEn: 'Buffet', cost: 3, utility: 4 },
    ]
  },
  {
    key: 'recreation', required: false, labelTh: 'สันทนาการ', labelEn: 'Recreation',
    choices: [
      { id: 1, nameTh: 'เดินเล่น', nameEn: 'Walk', cost: 0, utility: 2 },
      { id: 2, nameTh: 'ยิม', nameEn: 'Gym', cost: 3, utility: 6 },
      { id: 3, nameTh: 'ท่องเที่ยว', nameEn: 'Travel', cost: 4, utility: 8 },
    ]
  },
  {
    key: 'gifts', required: false, labelTh: 'ของขวัญ', labelEn: 'Gifts',
    choices: [
      { id: 1, nameTh: 'ทำเอง', nameEn: 'DIY', cost: 0, utility: 2 },
      { id: 2, nameTh: 'เล็กน้อย', nameEn: 'Small', cost: 1, utility: 2 },
      { id: 3, nameTh: 'บ่อยๆ', nameEn: 'Often', cost: 2, utility: 4 },
    ]
  },
  {
    key: 'care', required: false, labelTh: 'ดูแลตัวเอง', labelEn: 'Self care',
    choices: [
      { id: 1, nameTh: 'พื้นฐาน', nameEn: 'Basics', cost: 1, utility: 2 },
      { id: 2, nameTh: 'เสริมสวยทั่วไป', nameEn: 'Basic beauty', cost: 2, utility: 4 },
      { id: 3, nameTh: 'มืออาชีพ', nameEn: 'Pro beauty', cost: 3, utility: 6 },
    ]
  },
  {
    key: 'insurance', required: false, labelTh: 'ประกัน', labelEn: 'Insurance', multiSelect: true, isInsurance: true,
    choices: [
      { id: 1, nameTh: 'รถ', nameEn: 'Auto', cost: 2, utility: 1 },
      { id: 2, nameTh: 'สุขภาพ', nameEn: 'Health', cost: 2, utility: 1 },
      { id: 3, nameTh: 'บ้าน', nameEn: 'Home', cost: 2, utility: 1 },
    ]
  },
];

const ROUND_EVENTS = {
  1: { nameTh: 'ไม่มี', nameEn: 'None', applyAtStart: false },
  2: {
    nameTh: 'ป่วย จ่าย 4 (มีประกันไม่จ่าย)',
    nameEn: 'Illness: pay 4 (waived if insured)',
    applyAtStart: true,
    effect: (c, s, choices) => {
      const insuranceChoices = choices.insurance || [];
      const hasHealth = insuranceChoices.some(ins => ins.id === 2);
      if (hasHealth) return { candy: c, savings: s, message: 'Insurance covers!' };
      if (c >= 4) return { candy: c - 4, savings: s, message: 'Pay 4 Candy' };
      const need = 4 - c;
      if (s >= need) return { candy: 0, savings: s - need, message: `Withdraw ${need} from savings`, resetSaveStreak: true };
      return { candy: 0, savings: 0, utilityPenalty: 20, message: 'Not enough, -20pts' };
    }
  },
  3: {
    nameTh: 'ค่าปรับ 2 (ถ้ามีรถ)',
    nameEn: 'Fine 2 (if car)',
    applyAtStart: true,
    effect: (c, s, choices) => {
      const usesCar = choices.transport?.id === 4;
      if (!usesCar) return { candy: c, savings: s, message: 'No car, no fine' };
      if (c >= 2) return { candy: c - 2, savings: s, message: 'Fine 2 Candy' };
      const need = 2 - c;
      if (s >= need) return { candy: 0, savings: s - need, message: `Withdraw ${need} from savings`, resetSaveStreak: true };
      return { candy: 0, savings: 0, utilityPenalty: 10, message: 'Not enough, -10pts' };
    }
  },
  4: {
    nameTh: 'ญาติให้ +3 (ออม>5 ได้ +1)',
    nameEn: 'Gift +3 (bonus +1 if savings>5)',
    applyAtStart: true,
    effect: (c, s) => {
      const bonus = s > 5 ? 1 : 0;
      return { candy: c + 3 + bonus, savings: s, message: `Got ${3 + bonus} Candy` };
    }
  },
  5: {
    nameTh: 'โบนัส +4',
    nameEn: 'Bonus +4',
    applyAtStart: true,
    effect: (c, s) => ({ candy: c + 4, savings: s, message: 'Bonus +4 Candy' })
  },
  6: {
    nameTh: 'โรคระบาด -10 ออม',
    nameEn: 'Pandemic: -10 savings',
    applyAtStart: false,
    effect: (c, s) => {
      if (s >= 10) return { candy: c, savings: s - 10, message: '-10 savings', resetSaveStreak: true };
      const deficit = 10 - s;
      return { candy: c, savings: 0, utilityPenalty: deficit * 30, message: `Short! -${deficit * 30}pts`, resetSaveStreak: true };
    }
  }
};

const BarChart = ({ data, color }) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);
  
  return (
    <div className="space-y-2">
      {data.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="text-xs w-16 text-gray-600">{item.label}</span>
          <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
            <div
              className={`h-full ${color} transition-all duration-500 flex items-center justify-end pr-2`}
              style={{ width: `${(item.value / maxValue) * 100}%` }}
            >
              <span className="text-xs font-bold text-white">{item.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const CandySpendingGame = () => {
  const [gameState, setGameState] = useState('setup');
  const [playerName, setPlayerName] = useState('');
  const [playerGroup, setPlayerGroup] = useState('');
  const [situation, setSituation] = useState('');
  const [currentRound, setCurrentRound] = useState(1);
  const [candy, setCandy] = useState(20);
  const [startingCandy, setStartingCandy] = useState(20);
  const [savings, setSavings] = useState(0);
  const [saveStreak, setSaveStreak] = useState(0);
  const [utility, setUtility] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180);
  const [selectedChoices, setSelectedChoices] = useState({});
  const [gameLogs, setGameLogs] = useState([]);
  const [roundStartTime, setRoundStartTime] = useState(null);
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [eventPopupMessage, setEventPopupMessage] = useState('');
  const [eventPopupTone, setEventPopupTone] = useState<'gain'|'loss'|'neutral'>('neutral');
  const [lang, setLang] = useState('th');
  const [agreedRules, setAgreedRules] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const t = strings[lang];
  const categories = useMemo(() => CATEGORY_DEFS, []);

  useEffect(() => {
    if (gameState !== 'playing') return;
    if (timeLeft <= 0) {
      handleRoundEnd(true);
      return;
    }
    const id = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, gameState]);

  const startGame = () => {
    if (!playerName.trim()) {
      alert(lang === 'th' ? 'กรุณากรอกชื่อผู้เล่น' : 'Please enter your name');
      return;
    }
    if (!situation) {
      alert(lang === 'th' ? 'กรุณาเลือกสถานการณ์' : 'Please select a situation');
      return;
    }
    setGameState('rules');
  };

  const handleChoiceSelect = (categoryKey, choiceId, cost, utilityValue) => {
    const category = categories.find(c => c.key === categoryKey);
    
    if (category?.multiSelect) {
      const currentSelections = selectedChoices[categoryKey] || [];
      const isAlreadySelected = currentSelections.some(sel => sel.id === choiceId);
      
      if (isAlreadySelected) {
        const newSelections = currentSelections.filter(sel => sel.id !== choiceId);
        const removedCost = cost;
        setCandy(c => c + removedCost);
        setUtility(u => u - utilityValue);
        
        if (newSelections.length === 0) {
          setSelectedChoices(sc => {
            const nc = { ...sc };
            delete nc[categoryKey];
            return nc;
          });
        } else {
          setSelectedChoices(sc => ({ ...sc, [categoryKey]: newSelections }));
        }
      } else {
        if (cost > candy) {
          const need = cost - candy;
          if (need > savings) {
            alert(lang === 'th' ? 'เงินไม่พอ' : 'Not enough!');
            return;
          }
          if (confirm(lang === 'th' ? `ต้องถอนออม ${need}?` : `Withdraw ${need}?`)) {
            setSavings(s => s - need);
            setCandy(c => c + need);
            setSaveStreak(0);
          } else {
            return;
          }
        }
        
        setCandy(c => c - cost);
        setUtility(u => u + utilityValue);
        const newSelections = [...currentSelections, { id: choiceId, cost, utility: utilityValue }];
        setSelectedChoices(sc => ({ ...sc, [categoryKey]: newSelections }));
      }
      return;
    }
    
    const prev = selectedChoices[categoryKey];
    const oldCost = prev?.cost || 0;
    const netCost = cost - oldCost;

    if (netCost > candy) {
      const need = netCost - candy;
      if (need > savings) {
        alert(lang === 'th' ? 'เงินไม่พอ' : 'Not enough!');
        return;
      }
      if (confirm(lang === 'th' ? `ต้องถอนออม ${need}?` : `Withdraw ${need}?`)) {
        setSavings(s => s - need);
        setCandy(c => c + need);
        setSaveStreak(0);
      } else {
        return;
      }
    }

    setCandy(c => c - (cost - oldCost));
    setUtility(u => u - (prev?.utility || 0) + utilityValue);
    setSelectedChoices(sc => ({ ...sc, [categoryKey]: { id: choiceId, cost, utility: utilityValue } }));
  };

  const necessaryCategories = useMemo(() => categories.filter(c => c.required), [categories]);
  const allNecessarySelected = necessaryCategories.every(cat => selectedChoices[cat.key]);

  const handleRoundEnd = (timeout = false) => {
    const endTs = Date.now();
    const duration = roundStartTime ? (endTs - roundStartTime) / 1000 : 0;

    const missingCats = necessaryCategories.filter(cat => !selectedChoices[cat.key]);
    let penalty = 0;
    if (missingCats.length > 0) {
      penalty = missingCats.length * 5;
      setUtility(u => u - penalty);
    }

    let c0 = candy;
    let s0 = savings;
    const ev = ROUND_EVENTS[currentRound];
    let eventMessage = '';
    let eventPenalty = 0;
    let resetStreak = false;

    // Apply event only if it's NOT applied at start (e.g., round 6)
    if (ev?.effect && !ev.applyAtStart) {
      const r = ev.effect(c0, s0, selectedChoices) || { candy: c0, savings: s0 };
      c0 = Math.max(0, r.candy);
      s0 = Math.max(0, r.savings);
      if (r.utilityPenalty) eventPenalty = r.utilityPenalty;
      if (r.resetSaveStreak) resetStreak = true;
      eventMessage = r.message || '';
    }

    const candyToSave = Math.max(0, c0);
    const didSaveThisRound = candyToSave > 0;
    let newStreak = resetStreak ? 0 : saveStreak;
    if (!didSaveThisRound) newStreak = 0;

    let s1 = s0 + candyToSave;
    const result = computeInterest(s1, newStreak, didSaveThisRound);
    s1 = result.newSavings;
    newStreak = result.newStreak;

    const utilAfter = utility - penalty - eventPenalty;

    const log = {
      round: currentRound,
      playerName,
      playerGroup,
      choices: { ...selectedChoices },
      candyStart: startingCandy,
      candySpent: startingCandy - candy,
      candyRemaining: c0,
      candyAddedToSavings: candyToSave,
      savings: s1,
      utility: utilAfter,
      penaltyMissingMandatory: penalty,
      eventUtilityPenalty: eventPenalty,
      interestEarned: result.interestEarned,
      messages: eventMessage,
      missingCategories: missingCats.map(c => (lang === 'th' ? c.labelTh : c.labelEn)),
      duration,
      timeout,
      timestamp: new Date().toISOString(),
    };

    setGameLogs(gl => [...gl, log]);
    setSavings(s1);
    setCandy(0);
    setUtility(utilAfter);
    setSaveStreak(newStreak);

    if (currentRound < 6) {
      const nextRound = currentRound + 1;
      setCurrentRound(nextRound);
      
      // Apply next round's event at start if needed
      const nextEv = ROUND_EVENTS[nextRound];
      let nextCandy = 20;
      let nextSavings = s1;
      let nextStreak = newStreak;
      let startMessage = '';
      
      if (nextEv?.effect && nextEv.applyAtStart) {
        const prevRoundChoices = selectedChoices;
        const r = nextEv.effect(nextCandy, nextSavings, prevRoundChoices) || { candy: nextCandy, savings: nextSavings };
        nextCandy = Math.max(0, r.candy);
        nextSavings = Math.max(0, r.savings);
        if (r.resetSaveStreak) nextStreak = 0;
        startMessage = r.message || '';
      }
      
      setCandy(nextCandy);
      setStartingCandy(nextCandy);
      setSavings(nextSavings);
      setSaveStreak(nextStreak);
      setSelectedChoices({});
      setTimeLeft(180);
      setRoundStartTime(Date.now());

      // Show reminder at round 4 for groups A and B
      if (nextRound === 4 && (situation === 'A' || situation === 'B')) {
        const remaining = Math.max(0, 36 - s1);
        let reminderMsg = '';
        if (situation === 'A') {
          \g<0>
        setEventPopupTone(situation === 'A' ? 'gain' : 'loss');
        const name = lang === 'th' ? nextEv.nameTh : nextEv.nameEn;
        const fullMessage = (name !== (lang === 'th' ? 'ไม่มี' : 'None') ? name + '\n\n' : '') + 
                           reminderMsg + 
                           (startMessage ? '\n' + startMessage : '');
        setEventPopupMessage(fullMessage);
        setShowEventPopup(true);
        setTimeout(() => setShowEventPopup(false), 8000);
      } else {
        const name = lang === 'th' ? nextEv.nameTh : nextEv.nameEn;
        if (name !== (lang === 'th' ? 'ไม่มี' : 'None')) {
          setEventPopupMessage(name + (startMessage ? `\n${startMessage}` : ''));
          setEventPopupTone('neutral');
          setShowEventPopup(true);
          setTimeout(() => setShowEventPopup(false), 5000);
        }
      }
    } else {
      // End of game - check situation goal for A and B
      if (situation === 'A' || situation === 'B') {
        const goalMet = s1 >= 36;
        let finalMessage = '';
        if (goalMet) {
          \1
        setEventPopupTone(finalMessage === t.goalAchieved ? 'gain' : 'loss');
        setShowEventPopup(true);
        setTimeout(() => {
          setShowEventPopup(false);
          setGameState('finished');
        }, 5000);
      } else {
        setGameState('finished');
      }
    }
  };

  const exportData = () => {
    const data = {
      playerName,
      playerGroup,
      finalCandy: candy,
      finalSavings: savings,
      finalUtility: utility,
      totalRounds: 6,
      logs: gameLogs
    };
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `candy-game-${playerName.replace(/[^a-zA-Z0-9]/g, '_')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert(t.dlOK);
  };

  const copyData = () => {
    const data = {
      playerName,
      playerGroup,
      finalCandy: candy,
      finalSavings: savings,
      finalUtility: utility,
      totalRounds: 6,
      logs: gameLogs
    };
    const jsonString = JSON.stringify(data, null, 2);
    navigator.clipboard.writeText(jsonString)
      .then(() => alert(t.copied))
      .catch(() => alert(t.copyFail));
  };

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (gameState === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <Coins className="w-14 h-14 text-yellow-500 mb-3" />
              <h1 className="text-3xl font-bold text-gray-800">{t.title}</h1>
              <p className="text-gray-600">{t.subtitle}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.situation}
              </label>
              <select
                value={situation}
                onChange={e => setSituation(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
              >
                <option value="">{t.selectSituation}</option>
                <option value="A">{t.situationA}</option>
                <option value="B">{t.situationB}</option>
                <option value="C">{t.situationC}</option>
              </select>
            </div>

            <button
              onClick={() => setLang(l => l === 'th' ? 'en' : 'th')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              <Languages className="w-4 h-4" /> {lang.toUpperCase()}
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.playerName}
              </label>
              <input
                type="text"
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
                placeholder={t.placeholderName}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.group}
              </label>
              <input
                type="text"
                value={playerGroup}
                onChange={e => setPlayerGroup(e.target.value)}
                placeholder={t.placeholderGroup}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
              />
            </div>

            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 rounded-lg font-bold text-xl hover:from-green-600 hover:to-blue-600 transition-all shadow-lg"
            >
              {t.start}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'rules') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <Info className="w-12 h-12 text-blue-600 mb-3" />
              <h1 className="text-2xl font-bold text-gray-800">{t.rulesTitle}</h1>
              <p className="text-gray-600">{t.rulesConfirmLead}</p>
            </div>
            <button
              onClick={() => setLang(l => l === 'th' ? 'en' : 'th')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              <Languages className="w-4 h-4" /> {lang.toUpperCase()}
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
              <h3 className="font-semibold text-lg mb-3 text-purple-900 flex items-center gap-2">
                <Info className="w-5 h-5" /> {t.objectives}
              </h3>
              <ul className="space-y-2 text-sm text-purple-800">
                {t.objectivesBullets.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 text-blue-900">{t.howTo}</h3>
              <ul className="list-disc pl-6 space-y-2 text-sm text-blue-800">
                {t.howToBullets.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 text-emerald-900">{t.keyInfo}</h3>
              <ul className="list-disc pl-6 space-y-2 text-sm text-emerald-800">
                {t.keyInfoBullets.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 w-5 h-5"
                checked={agreedRules}
                onChange={() => setAgreedRules(v => !v)}
              />
              <span className="text-gray-800 text-sm">{t.agreeLabel}</span>
            </label>

            <div className="flex gap-3">
              <button
                onClick={() => setGameState('setup')}
                className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all"
              >
                {t.back}
              </button>
              <button
                disabled={!agreedRules}
                onClick={() => {
                  setGameState('playing');
                  setRoundStartTime(Date.now());
                  setTimeLeft(180);
                  
                  // Show situation goal popup for groups A and B at round 1
                  if (situation === 'A' || situation === 'B') {
                    \1
                    setEventPopupTone(situation === 'A' ? 'gain' : 'loss');
                    setTimeout(() => setShowEventPopup(false), 8000);
                  }
                }}
                className={`flex-1 py-3 rounded-lg font-bold text-lg transition-all shadow-lg ${
                  agreedRules
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {t.agreeStart}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    const spendingData = gameLogs.map(log => ({
      label: `R${log.round}`,
      value: log.candySpent
    }));
    
    const savingsData = gameLogs.map(log => ({
      label: `R${log.round}`,
      value: log.savings
    }));
    
    const pointsData = gameLogs.map(log => ({
      label: `R${log.round}`,
      value: log.utility
    }));

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-1">
                {t.finishedTitle}
              </h1>
              <p className="text-gray-600">
                {playerName} {playerGroup && `(${playerGroup})`}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowStats(!showStats)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100"
              >
                <BarChart3 className="w-4 h-4" /> {t.viewStats}
              </button>
              <button
                onClick={() => setLang(l => l === 'th' ? 'en' : 'th')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
              >
                <Languages className="w-4 h-4" /> {lang.toUpperCase()}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-100 to-green-200 p-6 rounded-xl text-center">
              <TrendingUp className="w-10 h-10 mx-auto text-green-600 mb-2" />
              <p className="text-sm text-gray-700 mb-1">{t.savings}</p>
              <p className="text-3xl font-bold text-green-700">{savings}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-6 rounded-xl text-center">
              <Users className="w-10 h-10 mx-auto text-purple-600 mb-2" />
              <p className="text-sm text-gray-700 mb-1">{t.score}</p>
              <p className="text-3xl font-bold text-purple-700">{utility}</p>
            </div>
          </div>

          {showStats && (
            <div className="bg-gray-50 p-6 rounded-xl mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">{t.statistics}</h3>
                <button onClick={() => setShowStats(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">{t.spending}</h4>
                  <BarChart data={spendingData} color="bg-red-500" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">{t.savings}</h4>
                  <BarChart data={savingsData} color="bg-green-500" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">{t.points}</h4>
                  <BarChart data={pointsData} color="bg-purple-500" />
                </div>
              </div>
            </div>
          )}

          <div className="bg-gray-50 p-6 rounded-xl mb-6">
            <h3 className="font-semibold text-lg mb-4">{t.roundSummary}</h3>
            <div className="space-y-3 max-h-96 overflow-auto pr-1">
              {gameLogs.map((log, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                    <span className="font-semibold">{t.round} {log.round}</span>
                    <span className="text-sm text-gray-600">{Math.floor(log.duration)}s</span>
                  </div>
                  {log.messages && (
                    <div className="text-sm text-blue-700 mb-2">{log.messages}</div>
                  )}
                  {log.missingCategories?.length > 0 && (
                    <div className="text-sm text-red-700 mb-2">
                      {lang === 'th' ? 'ยังไม่เลือกหมวดจำเป็น' : 'Missing mandatory'}:{' '}
                      {log.missingCategories.join(', ')} (-{log.penaltyMissingMandatory} {t.points})
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">{t.spent}:</span> {log.candySpent} <br />
                      <span className="text-gray-600">{t.remain}:</span> {log.candyRemaining} <br />
                      <span className="text-green-600">{t.toSavings}:</span> +{log.candyAddedToSavings}
                    </div>
                    <div>
                      <span className="text-gray-600">{t.totalSavings}:</span> {log.savings} <br />
                      <span className="text-gray-600">{t.points}:</span> {log.utility} <br />
                      {log.interestEarned > 0 && (
                        <span className="text-green-600">{t.interest}: +{log.interestEarned}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={exportData}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" /> {t.download}
            </button>
            <button
              onClick={copyData}
              className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 text-white py-4 rounded-lg font-bold text-lg hover:from-green-600 hover:to-teal-600 transition-all"
            >
              {t.copy}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentEvent = ROUND_EVENTS[currentRound];
  const currentEventName = lang === 'th' ? currentEvent.nameTh : currentEvent.nameEn;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      {showEventPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className={`rounded-2xl shadow-2xl p-8 max-w-2xl mx-4 ${
            eventPopupTone === 'gain' ? 'bg-blue-50 border-4 border-blue-500' : eventPopupTone === 'loss' ? 'bg-red-50 border-4 border-red-500' : 'bg-white'
          }`}>
            <div className="text-center">
              <AlertCircle className={`w-20 h-20 mx-auto mb-4 ${
                eventPopupTone === 'gain' ? 'text-blue-600' : eventPopupTone === 'loss' ? 'text-red-600' : 'text-yellow-500'
              }`} />
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                {eventPopupTone !== 'neutral' ? (lang === 'th' ? '🎯 เป้าหมายพิเศษ' : '🎯 Special Goal') : t.eventThisRound}
              </h2>
              <p className="text-xl text-gray-700 whitespace-pre-line">{eventPopupMessage}</p>
              <div className="mt-6 text-sm text-gray-500">{t.autoClose}</div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {t.round} {currentRound}/6
              </h1>
              <p className="text-gray-600">
                {playerName} {playerGroup && `(${playerGroup})`}
              </p>
            </div>
            <button
              onClick={() => setLang(l => l === 'th' ? 'en' : 'th')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              <Languages className="w-4 h-4" /> {lang.toUpperCase()}
            </button>
            <div className="flex gap-6">
              <div className="text-center">
                <Clock className="w-8 h-8 mx-auto text-red-500 mb-1" />
                <p className="text-2xl font-bold text-red-600">{formatTime(timeLeft)}</p>
                <p className="text-xs text-gray-500">{t.timer}</p>
              </div>
              <div className="text-center">
                <Coins className="w-8 h-8 mx-auto text-yellow-500 mb-1" />
                <p className="text-2xl font-bold text-yellow-600">{candy}</p>
                <p className="text-xs text-gray-500">{t.candy}</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-8 h-8 mx-auto text-green-500 mb-1" />
                <p className="text-2xl font-bold text-green-600">{savings}</p>
                <p className="text-xs text-gray-500">{t.savings}</p>
              </div>
              <div className="text-center bg-blue-50 px-4 py-2 rounded-lg">
                <Users className="w-8 h-8 mx-auto text-blue-500 mb-1" />
                <p className="text-2xl font-bold text-blue-600">{candy + savings}</p>
                <p className="text-xs text-blue-700 font-semibold">{t.totalMoney}</p>
              </div>
            </div>
          </div>

          {currentEvent && (
            <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-900">{t.eventThisRound}:</span>
                <span className="text-blue-800">{currentEventName}</span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {categories.map(category => {
            const isMandatory = category.required;
            const isInsurance = category.isInsurance;
            const label = lang === 'th' ? category.labelTh : category.labelEn;
            const badge = isInsurance ? t.insurance : (isMandatory ? t.mandatory : t.optional);

            return (
              <div key={category.key} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-800">{label}</h3>
                  <div className="flex gap-2 items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        isInsurance
                          ? 'bg-purple-100 text-purple-700'
                          : isMandatory
                          ? 'bg-red-100 text-red-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {badge}
                    </span>
                    {selectedChoices[category.key] && !isInsurance && (
                      <button
                        onClick={() => {
                          const old = selectedChoices[category.key];
                          setCandy(c => c + old.cost);
                          setUtility(u => u - old.utility);
                          setSelectedChoices(sc => {
                            const nc = { ...sc };
                            delete nc[category.key];
                            return nc;
                          });
                        }}
                        className="px-3 py-1 bg-red-500 text-white text-sm rounded-full hover:bg-red-600 transition-all"
                      >
                        {t.undo}
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  {category.choices.map(choice => {
                    const isMultiSelect = category.multiSelect;
                    const currentSelections = isMultiSelect ? (selectedChoices[category.key] || []) : null;
                    const isSelected = isMultiSelect 
                      ? currentSelections?.some(sel => sel.id === choice.id)
                      : selectedChoices[category.key]?.id === choice.id;
                    
                    const totalMoney = candy + savings;
                    const canAfford = choice.cost <= totalMoney;
                    const needsWithdraw = choice.cost > candy;
                    const name = lang === 'th' ? choice.nameTh : choice.nameEn;

                    return (
                      <button
                        key={choice.id}
                        onClick={() =>
                          handleChoiceSelect(category.key, choice.id, choice.cost, choice.utility)
                        }
                        disabled={!canAfford && !isSelected}
                        className={`w-full p-3 rounded-lg text-left transition-all ${
                          !canAfford && !isSelected
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
                            : isSelected
                            ? 'bg-green-500 text-white shadow-lg scale-105'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-800 hover:scale-102'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm flex-1">{name}</span>
                          <div className="flex items-center gap-2 ml-2">
                            <span className="font-semibold">{choice.cost}</span>
                            {needsWithdraw && canAfford && !isSelected && (
                              <span className="text-xs text-orange-600 font-semibold">
                                {lang === 'th' ? 'ถอนออม' : 'Withdraw'}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">{t.manageMoney}</h3>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg mb-4 border-2 border-green-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600 mb-1">{t.savings}</p>
                <p className="text-3xl font-bold text-green-700">{savings} {t.candy}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {lang === 'th' ? 'นับรอบออมติดกัน' : 'Consecutive save'}: {saveStreak}/2
                  {saveStreak >= 2 && (
                    <span className="text-green-600 font-semibold ml-2">{t.interestReady}</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-200">
            <h4 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" /> {t.keyInfo}
            </h4>
            <ul className="space-y-1 text-xs text-yellow-800">
              {t.keyInfoBullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <button
            onClick={() => handleRoundEnd(false)}
            disabled={!allNecessarySelected}
            className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
              allNecessarySelected
                ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600 shadow-lg hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {allNecessarySelected ? t.endRound : t.endRoundLocked}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CandySpendingGame;