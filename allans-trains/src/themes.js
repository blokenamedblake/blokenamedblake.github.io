// Allan's Railway – the four layouts. Each one is a different club layout of a real place.
// All share the front straight (station at z = 182) and the branch halt (z = 66), so the
// trains, signals and stations work the same everywhere.
import * as THREE from 'three';
import { Loop, roundedRect, curvePath, insetPath } from './track.js';

const mainLoops = (outerPts, branchPts) => ({
  outer: new Loop('outer', outerPts, { label: 'Main line (outer)', colour: '#e0b040' }),
  inner: new Loop('inner', insetPath(outerPts, 9).reverse(), { label: 'Main line (inner)', colour: '#6fb3e0' }),
  branch: new Loop('branch', branchPts, { label: 'Branch line', colour: '#9ccc65' }),
});
// teardrop branch with a straight at the halt and one over the water
const TEARDROP = [[0, 66], [60, 66], [110, 66], [170, 52], [200, 0], [180, -62], [120, -90], [60, -90], [0, -90], [-60, -72], [-90, -20], [-72, 38], [-35, 62]];

export const THEMES = {
  nsw: {
    id: 'nsw',
    state: 'NSW',
    title: 'Southern Tablelands',
    blurb: 'Goulburn, the Roundhouse, merino country and the Big Merino.',
    emoji: '🐑',
    plaque: 'NSW',
    card: "Allan's Railway\nNSW · Southern Tablelands",
    station: 'GOULBURN',
    halt: 'ROUNDHOUSE SIDING',
    loops: () => ({
      outer: new Loop('outer', roundedRect(0, 0, 320, 182, 125), { label: 'Main line (outer)', colour: '#e0b040' }),
      inner: new Loop('inner', roundedRect(0, 0, 311, 173, 116).reverse(), { label: 'Main line (inner)', colour: '#6fb3e0' }),
      branch: new Loop('branch', roundedRect(55, -12, 150, 78, 62), { label: 'Branch line', colour: '#9ccc65' }),
    }),
    ground: { base: '#878849', patches: ['110,125,62', '150,140,85', '96,110,55', '160,150,98', '125,115,70'], n1: ['#a39a5a', '#6f7a3c', '#9c8c50', '#5e6b34', '#b3a66a'], n2: ['#4d5a2a', '#c2b47a', '#776a3e'] },
    hill: { x: -150, z: -195, rx: 120, rz: 48, h: 24, hue: 0.15, sat: 0.32 },
    water: { x: 60, z: -90, rx: 34, rz: 14, colour: 0x3e5d5a, bridge: 'truss' },
    trees: { count: 140, greens: [0x5d6b3c, 0x6f7a48, 0x4f5e36, 0x7d8650, 0x66704a], trunk: 0xcfc5b4, height: 14, spread: 1 },
    houses: true,
    backscene: { ridges: ['#9fb0c2', '#8f9d86', '#7d8a5a'], trees: ['#4f5c37', '#5d6b3c', '#46522f', '#66704a'], ground: ['#9a9358', '#8b8a4e'] },
    trains: [
      { id: 'x10-1076', type: 'heritage', loop: 'branch' },
      { id: 'c38-3801', type: 'express', loop: 'outer' },
      { id: 'c44-4488', type: 'goods', loop: 'outer' },
      { id: 'ad60-6029', type: 'coal', loop: 'inner' },
    ],
  },

  vic: {
    id: 'vic',
    state: 'VIC',
    title: 'Melbourne to the Dandenongs',
    blurb: 'Princes Bridge station (long gone), the city towers, fern gullies and a timber trestle.',
    emoji: '🌿',
    plaque: 'VIC',
    card: "Allan's Railway\nVIC · Princes Bridge to the hills",
    station: 'PRINCES BRIDGE',
    halt: 'MENZIES CREEK',
    loops: () =>
      mainLoops(
        curvePath([[-120, 182], [0, 182], [120, 182], [240, 176], [318, 110], [330, 0], [302, -118], [232, -178], [125, -192], [40, -152], [-40, -152], [-125, -192], [-232, -178], [-308, -112], [-326, 0], [-302, 110], [-232, 176]]),
        curvePath(TEARDROP),
      ),
    ground: { base: '#6f8445', patches: ['90,120,55', '120,140,70', '70,95,45', '135,145,80', '100,110,60'], n1: ['#7d9a4c', '#5e7a38', '#8a9a5a', '#4e6a30', '#9aaa6a'], n2: ['#3d5a22', '#a8b47a', '#5a6a3a'] },
    hill: { x: -175, z: -196, rx: 115, rz: 46, h: 26, hue: 0.22, sat: 0.35 },
    water: { x: 60, z: -90, rx: 30, rz: 10, colour: 0x3a5048, bridge: 'trestle' },
    trees: { count: 150, greens: [0x41603a, 0x4c6b3e, 0x3a5532, 0x56744a], trunk: 0xd8d0c0, height: 24, spread: 0.7 },
    houses: true,
    backscene: { ridges: ['#7f95ad', '#5f7a6a', '#4a6444'], trees: ['#2f4a2a', '#3a5532', '#2a4024', '#45603a'], ground: ['#76874a', '#6f8445'] },
    trains: [
      { id: 'vr-s300', type: 'spirit', loop: 'outer' },
      { id: 'vr-r707', type: 'vrExpress', loop: 'inner' },
      { id: 'vr-na6a', type: 'heritage', loop: 'branch' },
    ],
  },

  sa: {
    id: 'sa',
    state: 'SA',
    title: 'The Old Ghan',
    blurb: 'Farina in the outback, red dirt, the Flinders Ranges, a windmill and camels.',
    emoji: '🐪',
    plaque: 'SA',
    card: "Allan's Railway\nSA · The Old Ghan",
    station: 'FARINA',
    halt: 'QUORN',
    loops: () =>
      mainLoops(
        curvePath([[-120, 182], [0, 182], [120, 182], [250, 178], [328, 120], [334, 10], [312, -92], [250, -170], [120, -196], [0, -186], [-120, -196], [-250, -166], [-320, -80], [-334, 40], [-300, 140], [-222, 180]]),
        roundedRect(55, -12, 150, 78, 62),
      ),
    ground: { base: '#b06a3e', patches: ['190,110,60', '160,90,50', '200,130,80', '150,80,45', '175,120,75'], n1: ['#c27a48', '#9a5a32', '#d08a58', '#8a4a2a', '#b88a5a'], n2: ['#7a3a1a', '#d8a070', '#9a6a40'] },
    hill: { x: 40, z: -205, rx: 175, rz: 44, h: 30, hue: 0.03, sat: 0.55 },
    stationWall: 0xc9a77a,
    water: { x: 60, z: -90, rx: 36, rz: 12, colour: 0xc09a6a, bridge: 'trestle', dry: true },
    trees: { count: 45, greens: [0x7a8458, 0x8a8a5e, 0x6a7448], trunk: 0xb0a090, height: 9, spread: 1.2 },
    houses: false,
    backscene: { ridges: ['#b8928a', '#a5705a', '#94583e'], trees: ['#6a6a48', '#7a7650', '#5a5a3a', '#807a58'], ground: ['#bb7a4a', '#b06a3e'] },
    trains: [
      { id: 'cr-nm25', type: 'goods', loop: 'outer' },
      { id: 'sar-520', type: 'sarExpress', loop: 'inner' },
    ],
  },

  tas: {
    id: 'tas',
    state: 'TAS',
    title: 'Hobart and the West Coast',
    blurb: 'Old Hobart station, the bare Queenstown hills, rainforest and the King River.',
    emoji: '⛰️',
    plaque: 'TAS',
    card: "Allan's Railway\nTAS · Hobart & the West Coast",
    station: 'HOBART',
    halt: 'DUBBIL BARRIL',
    loops: () =>
      mainLoops(
        curvePath([[-120, 182], [0, 182], [120, 182], [232, 172], [302, 122], [296, 52], [258, 0], [298, -62], [318, -132], [258, -186], [150, -192], [60, -158], [-40, -186], [-150, -196], [-262, -170], [-322, -100], [-300, -20], [-252, 40], [-308, 112], [-246, 176]]),
        curvePath(TEARDROP),
      ),
    ground: { base: '#5d703e', patches: ['70,95,50', '110,115,70', '60,80,45', '130,120,80', '90,100,55'], n1: ['#6a7e44', '#4e6232', '#8a8a5a', '#3e5228', '#7a7a4a'], n2: ['#2f4220', '#9a9a6a', '#4a5a32'] },
    hill: { x: -60, z: -205, rx: 140, rz: 46, h: 30, hue: 0.02, sat: 0.22, bare: true },
    stationWall: 0xc8b48a,
    water: { x: 60, z: -90, rx: 40, rz: 13, colour: 0x2f4440, bridge: 'truss' },
    trees: { count: 230, greens: [0x2f4a2c, 0x3a5532, 0x26402a, 0x41583a, 0x334a30], trunk: 0x6a5a48, height: 16, spread: 0.9 },
    houses: true,
    backscene: { ridges: ['#6a7a86', '#4a5a50', '#3a4a3a'], trees: ['#22361f', '#2a4026', '#1e301c', '#33482c'], ground: ['#5f7240', '#5d703e'] },
    trains: [
      { id: 'tgr-x1', type: 'goods', loop: 'outer' },
      { id: 'tgr-x3', type: 'tasMail', loop: 'inner' },
    ],
  },
};

export const LAYOUT_KEY = 'allans-railway-layout';
export function currentTheme() {
  let id = 'nsw';
  try {
    id = localStorage.getItem(LAYOUT_KEY) || 'nsw';
  } catch (e) {}
  return THEMES[id] || THEMES.nsw;
}
// each layout keeps its own trains; NSW keeps the original save so nothing is lost
export const saveKey = (T) => (T.id === 'nsw' ? 'allans-railway-v2' : 'allans-railway-v2:' + T.id);
