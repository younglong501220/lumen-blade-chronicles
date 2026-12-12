import { Blade, MedalSkill } from '../types/game';

export const MEDAL_SKILLS: MedalSkill[] = [
  {
    id: 'owl',
    name: '貓頭鷹賢者衝擊',
    sub: 'Owl Sage Pulse',
    icon: '🦉',
    mpCost: 15,
    cdMax: 180, // ~3s
    description: '森林賢者貓頭鷹的智慧震波！對全體敵人造成魔法光波傷害並造成短暫暈眩。',
  },
  {
    id: 'badger',
    name: '獾礦工破甲',
    sub: 'Badger Cleave',
    icon: '⛏️',
    mpCost: 20,
    cdMax: 240, // ~4s
    description: '獾礦工揮動精鋼十字鎬沉重砸擊！對鎖定目標造成毀滅性物理暴擊。',
  },
  {
    id: 'lumi',
    name: '純白祈願',
    sub: 'Pure Prayer',
    icon: '🌸',
    mpCost: 25,
    cdMax: 300, // ~5s
    description: '喚起露米公主純白之心的庇佑，回復45 HP並注入25%純潔之光。',
  },
  {
    id: 'frost',
    name: '冰霜風暴',
    sub: 'Frost Storm',
    icon: '❄️',
    mpCost: 30,
    cdMax: 320, // ~5.3s
    description: '召喚冰晶風暴！對全場敵人造成冰屬性傷害並凍結攻擊蓄力。',
  },
  {
    id: 'squirrel',
    name: '松鼠尋寶',
    sub: 'Squirrel Luck',
    icon: '🐿️',
    mpCost: 12,
    cdMax: 200,
    description: '松鼠小隊四處翻找！擊落周圍敵人的光之球與生命寶石。',
  },
];

export const INITIAL_BLADES: Blade[] = [
  {
    id: 'dawn_blade',
    name: '晨曦晶刃 (Dawn Blade)',
    desc: '光之守護者的初始晶刃，平衡且堅韌。',
    atk: 15,
    bonusPurity: 0,
    color: '#f1c40f',
    unlocked: true,
  },
  {
    id: 'woodland_oath',
    name: '林地之誓 (Woodland Oath)',
    desc: '露米公主贈予的晶刃，凝聚純白之心與森林綠意，斬擊帶有光芒花瓣。',
    atk: 25,
    bonusPurity: 35,
    color: '#2ecc71',
    unlocked: false,
  },
  {
    id: 'starlight',
    name: '星光之約 (Starlight)',
    desc: '古老童話之光凝聚而成的晶刃，攻擊大幅增強純潔之光累積。',
    atk: 32,
    bonusPurity: 60,
    color: '#60a5fa',
    unlocked: false,
  },
];
