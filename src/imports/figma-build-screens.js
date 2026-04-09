/* figma-build-5-screens-v3.js — 04 Screens rebuilt to match 99 Captures
   Source of truth: screenshots of each mobile capture frame.
   Builds all content INLINE with real data — does NOT clone from 01 Components.
   Run after figma-build-1-vars.js.
   Paste into Figma Plugin Console and run.
*/

(async function V3Screens_v3() {

// ── Fonts ──────────────────────────────────────────────────────────────────
const fonts = [
  { family:'DM Sans', style:'Regular' }, { family:'DM Sans', style:'Medium' },
  { family:'DM Sans', style:'SemiBold' }, { family:'DM Sans', style:'Bold' },
  { family:'Manrope', style:'Bold' }, { family:'Manrope', style:'ExtraBold' },
];
for (const f of fonts) { try { await figma.loadFontAsync(f); } catch(_) {} }

// ── Vars ──────────────────────────────────────────────────────────────────
const themeCol = figma.variables.getLocalVariableCollections().find(c => c.name === 'V3 Theme');
if (!themeCol) { figma.notify('❌ V3 Theme not found', { error:true }); return; }
const V = {};
figma.variables.getLocalVariables().forEach(v => { V[v.name] = v; });
const ethMode = themeCol.modes.find(m => m.name === 'Ethereal').modeId;
const obsMode = themeCol.modes.find(m => m.name === 'Obsidian').modeId;

// ── Page ──────────────────────────────────────────────────────────────────
let page = figma.root.children.find(p => p.name === '04 Screens (Built w/ Components)');
if (!page) { page = figma.root.children.find(p => p.name === '04 Screens'); }
if (!page) { page = figma.createPage(); page.name = '04 Screens (Built w/ Components)'; }
figma.currentPage = page;
for (const n of [...page.children]) n.remove();
figma.notify('Building 30 screens from captures…');

// ── Utils ─────────────────────────────────────────────────────────────────
const bvp = (v, op=1) => figma.variables.setBoundVariableForPaint(
  { type:'SOLID', color:{r:0,g:0,b:0}, opacity:op }, 'color', v
);
function sf(node, v, op=1) { node.fills = [bvp(v, op)]; }
function sfh(node, hex, op=1) {
  const h = hex.replace('#','');
  node.fills = [{ type:'SOLID', color:{ r:parseInt(h.slice(0,2),16)/255, g:parseInt(h.slice(2,4),16)/255, b:parseInt(h.slice(4,6),16)/255 }, opacity:op }];
}
function nf(n) { n.fills = []; }
function ss(node, v, w=1, op=1) { node.strokes = [bvp(v, op)]; node.strokeWeight = w; node.strokeAlign = 'INSIDE'; }
function ssh(node, hex, w=1, op=1) {
  const h = hex.replace('#','');
  node.strokes = [{ type:'SOLID', color:{ r:parseInt(h.slice(0,2),16)/255, g:parseInt(h.slice(2,4),16)/255, b:parseInt(h.slice(4,6),16)/255 }, opacity:op }];
  node.strokeWeight = w; node.strokeAlign = 'INSIDE';
}
function ns(n) { n.strokes = []; }
function fr(w, h) { const f = figma.createFrame(); f.resize(w, h); nf(f); f.clipsContent = false; return f; }
function rc(w, h) { const r = figma.createRectangle(); r.resize(w, h); return r; }
function el(w, h) { const e = figma.createEllipse(); e.resize(w, h); return e; }
function al(node, dir='HORIZONTAL', gap=0, pt=0, pr=0, pb=0, pl=0, ps='AUTO', as='AUTO') {
  node.layoutMode = dir; node.itemSpacing = gap;
  node.paddingTop=pt; node.paddingRight=pr; node.paddingBottom=pb; node.paddingLeft=pl;
  node.primaryAxisSizingMode=ps; node.counterAxisSizingMode=as;
}
function hug(n) { n.primaryAxisSizingMode='AUTO'; n.counterAxisSizingMode='AUTO'; }
function sb(n) { n.primaryAxisAlignItems='SPACE_BETWEEN'; }
function cs(n) { n.counterAxisAlignItems='MIN'; }

const WTS = { 400:'Regular', 500:'Medium', 600:'SemiBold', 700:'Bold', 800:'ExtraBold' };
async function t(chars, fam, wt, size, colorVar, op=1) {
  const node = figma.createText();
  node.fontName = { family:fam, style:WTS[wt]||'Regular' };
  node.fontSize = size; node.characters = chars;
  if (colorVar) node.fills = [bvp(colorVar, op)]; else nf(node);
  return node;
}
async function td(chars, fam, wt, size, hex, op=1) {
  const node = figma.createText();
  node.fontName = { family:fam, style:WTS[wt]||'Regular' };
  node.fontSize = size; node.characters = chars;
  sfh(node, hex, op); return node;
}

// ── Shared component builders ─────────────────────────────────────────────

async function makeHeader(w) {
  const h = fr(w, 57);
  sf(h, V['bg/primary']); ss(h, V['border/default'], 1);
  h.clipsContent = true;

  // Logo area
  const logoArea = fr(10,10); al(logoArea,'HORIZONTAL',6,0,0,0,16,'AUTO','AUTO');
  nf(logoArea);
  const bonkIcon = rc(26,26); sfh(bonkIcon,'#FF6B35'); bonkIcon.cornerRadius = 8;
  const logoT = await t('BONK.FUN','DM Sans',700,15,V['text/primary']);
  logoArea.appendChild(bonkIcon); logoArea.appendChild(logoT); hug(logoArea);

  // SOL chip
  const chip = fr(10,28); al(chip,'HORIZONTAL',4,0,10,0,10,'AUTO','AUTO');
  sf(chip, V['surface/elevated']); ss(chip, V['border/default'], 1); chip.cornerRadius = 999;
  const solIcon = rc(14,14,null); sfh(solIcon,'#FF6B35'); solIcon.cornerRadius = 999;
  const solT = await t('142.6 SOL','DM Sans',600,11,V['text/primary']);
  chip.appendChild(solIcon); chip.appendChild(solT); hug(chip);

  // Avatar
  const avatar = el(32,32); sf(avatar, V['accent/molten']);

  // Layout row
  const row = fr(w-32, 10); al(row,'HORIZONTAL',0,0,0,0,0,'FIXED','AUTO'); sb(row); nf(row);
  const left = fr(10,10); al(left,'HORIZONTAL',8,0,0,0,0,'AUTO','AUTO'); nf(left);
  const menuIcon = rc(18,18); sfh(menuIcon,'#888888',0.7); menuIcon.cornerRadius = 3;
  left.appendChild(menuIcon); left.appendChild(logoArea); hug(left);
  const right = fr(10,10); al(right,'HORIZONTAL',8,0,0,0,0,'AUTO','AUTO'); nf(right);
  right.appendChild(chip); right.appendChild(avatar); hug(right);
  row.appendChild(left); row.appendChild(right); row.resize(w-32, 38);

  row.x = 16; row.y = (57-38)/2;
  h.appendChild(row);
  return h;
}

async function makeClaimBar(w) {
  const bar = fr(w, 36);
  sf(bar, V['semantic/claim-bg']); ss(bar, V['accent/green'], 1, 0.3);
  const icon = await t('✨','DM Sans',400,11,null); nf(icon);
  const label = await t('Claimable Fees','DM Sans',600,11,V['accent/green'],0.8);
  const amount = await t('142.6 SOL','DM Sans',700,12,V['accent/green']);
  const row = fr(w-32, 10); al(row,'HORIZONTAL',0,0,0,0,0,'FIXED','AUTO'); sb(row); nf(row);
  const left2 = fr(10,10); al(left2,'HORIZONTAL',4,0,0,0,0,'AUTO','AUTO'); nf(left2);
  left2.appendChild(icon); left2.appendChild(label); hug(left2);
  row.appendChild(left2); row.appendChild(amount); row.resize(w-32, 20);
  row.x = 16; row.y = (36-20)/2;
  bar.appendChild(row);
  return bar;
}

async function makeNav(w, activeLabel) {
  const nav = fr(w, 80);
  sf(nav, V['semantic/nav-bg']); ss(nav, V['border/default'], 1);
  const tabs = [
    { label:'Home', icon:'🏠' }, { label:'Explore', icon:'🔍' },
    { label:'Create', icon:'⊕' }, { label:'Earn', icon:'⬡' }, { label:'More', icon:'···' }
  ];
  const tabW = Math.floor(w / tabs.length);
  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];
    const isActive = tab.label === activeLabel;
    const col = fr(tabW, 52);
    al(col, 'VERTICAL', 2, 8, 0, 0, 0, 'FIXED', 'AUTO');
    col.counterAxisAlignItems = 'CENTER'; nf(col);
    const iconT = await t(tab.icon, 'DM Sans', 400, 18, isActive ? V['accent/molten'] : V['text/tertiary']);
    const labelT = await t(tab.label, 'DM Sans', isActive?600:400, 9, isActive ? V['accent/molten'] : V['text/tertiary']);
    col.appendChild(iconT); col.appendChild(labelT);
    col.x = i * tabW; col.y = 14;
    nav.appendChild(col);
    if (isActive) {
      const dot = rc(4,4); sfh(dot,'#22C55E'); dot.cornerRadius=999;
      dot.x = i*tabW + tabW/2 - 2; dot.y = 66;
      nav.appendChild(dot);
    }
  }
  return nav;
}

async function makeSectionHeading(label, w, badge, tabLabels, activeTab) {
  const row = fr(w, 38); nf(row); al(row,'HORIZONTAL',8,0,0,0,0,'FIXED','AUTO');
  row.counterAxisAlignItems = 'CENTER';

  const headT = await t(label,'Manrope',800,16,V['text/primary']);
  row.appendChild(headT);

  if (badge === 'LIVE') {
    const pill = fr(10,18); al(pill,'HORIZONTAL',3,0,6,0,6,'AUTO','AUTO');
    sf(pill, V['accent/green-bg']); ss(pill, V['accent/green'], 1, 0.4); pill.cornerRadius=999;
    const dot = rc(6,6); sfh(dot,'#22C55E'); dot.cornerRadius=999;
    const lt = await t('LIVE','DM Sans',700,9,V['accent/green']);
    pill.appendChild(dot); pill.appendChild(lt); hug(pill);
    row.appendChild(pill);
  }

  if (tabLabels && tabLabels.length) {
    const spacer = fr(10,10); nf(spacer); spacer.layoutGrow=1; al(spacer,'HORIZONTAL',0,0,0,0,0,'AUTO','AUTO');
    row.appendChild(spacer);
    for (const tab of tabLabels) {
      const isA = tab === activeTab;
      const tp = fr(10,22); al(tp,'HORIZONTAL',0,0,8,0,8,'AUTO','AUTO');
      tp.cornerRadius = 999;
      if (isA) { sf(tp, V['accent/molten']); } else { nf(tp); }
      const tt = await t(tab,'DM Sans',600,10, isA ? V['text/on-color'] : V['text/tertiary']);
      tp.appendChild(tt); hug(tp);
      row.appendChild(tp);
    }
  } else if (badge !== 'LIVE') {
    const spacer = fr(10,10); nf(spacer); spacer.layoutGrow=1; al(spacer,'HORIZONTAL',0,0,0,0,0,'AUTO','AUTO');
    row.appendChild(spacer);
    const vat = await t('View all ›','DM Sans',500,11,V['text/secondary'],0.7);
    row.appendChild(vat);
  }
  return row;
}

async function makeTokenCard(w, h, token) {
  // token: { symbol, name, initials, color, price, change, heat, isNew, creator }
  const card = fr(w, h);
  sf(card, V['surface/elevated']); ss(card, V['border/default'], 1); card.cornerRadius = 14;

  // Avatar circle
  const avatar = el(32,32); sfh(avatar, token.color);
  const initT = await td(token.initials,'DM Sans',700,11,'#FFFFFF');
  avatar.x = 10; avatar.y = 10; initT.x = 10+(32-initT.width)/2; initT.y = 10+(32-11)/2;

  // Symbol + name
  const symT = await t(token.symbol,'DM Sans',700,13,V['text/primary']);
  const nameT = await t(token.name,'DM Sans',400,10,V['text/tertiary']);
  symT.x = 10; symT.y = 50;
  nameT.x = 10; nameT.y = 66;

  // Price + change
  const priceT = await t(token.price,'DM Sans',600,11,V['text/primary']);
  const isUp = token.change.startsWith('+');
  const changeT = await t(token.change,'DM Sans',700,11, isUp ? V['accent/green'] : V['accent/red']);
  priceT.x = w-10-priceT.width; priceT.y = 50;
  changeT.x = w-10-changeT.width; changeT.y = 66;

  // Heat badge
  if (token.heat) {
    const HEAT_COLORS = { HOT:'#C49400', BURNING:'#E05820', INFERNO:'#DC2626', WARM:'#C49400' };
    const HEAT_ICONS = { HOT:'⚡', BURNING:'🔥', INFERNO:'🔥', WARM:'⚡' };
    const badgeF = fr(10,16); al(badgeF,'HORIZONTAL',2,2,6,2,6,'AUTO','AUTO');
    const hc = HEAT_COLORS[token.heat]||'#888';
    sfh(badgeF, hc, 0.15); ssh(badgeF, hc, 1, 0.4); badgeF.cornerRadius = 999;
    const ht = await td(HEAT_ICONS[token.heat]+' '+token.heat,'DM Sans',700,9,hc);
    badgeF.appendChild(ht); hug(badgeF);
    badgeF.x = 10; badgeF.y = 82;
    card.appendChild(badgeF);
  }

  // Time ago chip (top right)
  const timeT = await t(token.ago||'7s','DM Sans',400,9,V['text/tertiary']);
  timeT.x = w-10-timeT.width; timeT.y = 10;

  if (token.isNew) {
    const dot = rc(6,6); sfh(dot,'#22C55E'); dot.cornerRadius=999; dot.x=w-18; dot.y=10;
    card.appendChild(dot);
  }

  card.appendChild(avatar); card.appendChild(initT);
  card.appendChild(symT); card.appendChild(nameT);
  card.appendChild(priceT); card.appendChild(changeT);
  card.appendChild(timeT);
  return card;
}

async function makeTokenRow(w, rank, token) {
  // token: { symbol, name, initials, color, price, change, heat, isGrad, rank }
  const row = fr(w, 64);
  sf(row, V['surface/default']); ss(row, V['border/default'], 1); row.cornerRadius = 12;

  // Rank
  const isTop = rank === 1;
  if (isTop) {
    const crown = await t('👑','DM Sans',400,14,null); nf(crown);
    crown.x = 10; crown.y = (64-16)/2;
    row.appendChild(crown);
  } else {
    const rankT = await t('#'+rank,'DM Sans',600,11,V['text/tertiary'],0.7);
    rankT.x = 10; rankT.y = (64-12)/2;
    row.appendChild(rankT);
  }

  // Avatar
  const avatar = el(32,32); sfh(avatar, token.color);
  const initT = await td(token.initials,'DM Sans',700,11,'#FFFFFF');
  avatar.x = 34; avatar.y = 16;
  initT.x = 34 + (32-initT.width)/2; initT.y = 16+(32-11)/2;
  row.appendChild(avatar); row.appendChild(initT);

  // Name + badges
  const symT = await t(token.symbol,'DM Sans',700,13,V['text/primary']);
  const symSlug = await t(' '+token.slug,'DM Sans',400,11,V['text/tertiary']);
  symT.x = 74; symT.y = 12;
  symSlug.x = 74+symT.width; symSlug.y = 14;

  const badgeRow = fr(10,18); al(badgeRow,'HORIZONTAL',4,0,0,0,0,'AUTO','AUTO'); nf(badgeRow);
  if (token.heat) {
    const HEAT_COLORS = { HOT:'#C49400', BURNING:'#E05820', INFERNO:'#DC2626', WARM:'#C49400' };
    const HEAT_ICONS = { HOT:'⚡', BURNING:'🔥', INFERNO:'🔥', WARM:'⚡' };
    const hc = HEAT_COLORS[token.heat]||'#888';
    const hb = fr(10,16); al(hb,'HORIZONTAL',2,2,6,2,6,'AUTO','AUTO');
    sfh(hb, hc, 0.15); ssh(hb, hc, 1, 0.4); hb.cornerRadius=999;
    const ht = await td(HEAT_ICONS[token.heat]+' '+token.heat,'DM Sans',700,9,hc);
    hb.appendChild(ht); hug(hb);
    badgeRow.appendChild(hb);
  }
  if (token.isGrad) {
    const gb = fr(10,16); al(gb,'HORIZONTAL',2,2,6,2,6,'AUTO','AUTO');
    sf(gb, V['accent/green-bg']); ss(gb, V['accent/green'], 1, 0.35); gb.cornerRadius=999;
    const gt = await t('Grad','DM Sans',600,9,V['accent/green']);
    gb.appendChild(gt); hug(gb);
    badgeRow.appendChild(gb);
  }
  hug(badgeRow);
  badgeRow.x = 74; badgeRow.y = 34;

  row.appendChild(symT); row.appendChild(symSlug); row.appendChild(badgeRow);

  // Price + change (right side)
  const isUp = token.change.startsWith('+');
  const priceT = await t(token.price,'DM Sans',700,13,V['text/primary']);
  const changeT = await t(token.change,'DM Sans',600,11, isUp ? V['accent/green'] : V['accent/red']);
  priceT.x = w-16-priceT.width; priceT.y = 13;
  changeT.x = w-16-changeT.width; changeT.y = 34;
  row.appendChild(priceT); row.appendChild(changeT);

  return row;
}

async function makeCreatorRow(w, rank, creator, isTop3) {
  // creator: { name, initials, color, tier, tierColor, sol, delta }
  const row = fr(w, isTop3 ? 72 : 60);
  const h = isTop3 ? 72 : 60;
  if (isTop3) {
    sf(row, V['accent/molten-glow'], 0.08);
    ss(row, V['accent/molten'], 1, 0.25);
  } else {
    sf(row, V['surface/default']);
    ss(row, V['border/default'], 1);
  }
  row.cornerRadius = 14;

  // Rank
  if (rank === 1) {
    const crown = await t('👑','DM Sans',400,16,null); nf(crown);
    crown.x = 12; crown.y = (h-18)/2;
    row.appendChild(crown);
  } else {
    const rankT = await t('#'+rank,'Manrope',800,13, isTop3 ? V['accent/molten'] : V['text/tertiary']);
    rankT.x = 12; rankT.y = (h-14)/2;
    row.appendChild(rankT);
  }

  // Avatar circle
  const avatar = el(36, 36); sfh(avatar, creator.color);
  ss(avatar, V[isTop3 ? 'accent/molten' : 'border/default'], 1.5, isTop3 ? 0.5 : 1);
  avatar.x = 38; avatar.y = (h-36)/2;
  const initT = await td(creator.initials,'DM Sans',700,13,'#FFFFFF');
  initT.x = 38+(36-initT.width)/2; initT.y = (h-36)/2+(36-14)/2;
  row.appendChild(avatar); row.appendChild(initT);

  // Name + tier badge
  const nameT = await t(creator.name,'DM Sans',600,14,V['text/primary']);
  nameT.x = 82; nameT.y = isTop3 ? 16 : 12;
  row.appendChild(nameT);

  const TIER_COLORS = { ELITE:'#E05820', GOLD:'#C49400', SILVER:'#888888', BRONZE:'#CD7F32' };
  const tc = TIER_COLORS[creator.tier] || '#888';
  const tierBadge = fr(10,18); al(tierBadge,'HORIZONTAL',2,2,8,2,8,'AUTO','AUTO');
  sfh(tierBadge, tc, 0.15); ssh(tierBadge, tc, 1, 0.45); tierBadge.cornerRadius=999;
  const tierT = await td((creator.tier==='ELITE'?'🔥':'⚡')+' '+creator.tier,'DM Sans',700,9,tc);
  tierBadge.appendChild(tierT); hug(tierBadge);
  tierBadge.x = 82; tierBadge.y = isTop3 ? 36 : 30;
  row.appendChild(tierBadge);

  // SOL + delta (right)
  const solT = await t(creator.sol,'DM Sans',700,13,V['accent/green']);
  solT.x = w-16-solT.width; solT.y = isTop3 ? 16 : 12;
  row.appendChild(solT);
  if (creator.delta) {
    const isUp = creator.delta.includes('▲') || creator.delta === '—';
    const deltaT = await t(creator.delta,'DM Sans',600,11, creator.delta==='—' ? V['text/tertiary'] : (creator.delta.includes('▲') ? V['accent/green'] : V['accent/red']));
    deltaT.x = w-16-deltaT.width; deltaT.y = isTop3 ? 38 : 32;
    row.appendChild(deltaT);
  }

  return row;
}

async function makeCampaignCard(w, campaign) {
  // campaign: { name, sponsor, status, reward, poolPct, total, color }
  const card = fr(w, 96);
  const STATUS_COLORS = { LIVE:'#22C55E', SOON:'#C49400', ENDED:'#888888' };
  const sc = STATUS_COLORS[campaign.status] || '#888';
  sfh(card, sc, 0.06); ssh(card, sc, 1, 0.25); card.cornerRadius = 14;

  // Logo placeholder
  const logo = rc(40,40); sf(logo, V['surface/inset']); logo.cornerRadius = 10;
  sfh(logo, campaign.color, 0.3);
  logo.x = 12; logo.y = (96-40)/2;
  row.appendChild && row.appendChild(logo); // handled below
  card.appendChild(logo);

  // Name + status badge + sponsor
  const nameT = await t(campaign.name,'DM Sans',600,13,V['text/primary']);
  nameT.x = 62; nameT.y = 14;
  card.appendChild(nameT);

  const statusBadge = fr(10,16); al(statusBadge,'HORIZONTAL',0,2,6,2,6,'AUTO','AUTO');
  sfh(statusBadge, sc, 0.15); ssh(statusBadge, sc, 1, 0.4); statusBadge.cornerRadius=999;
  const stT = await td(campaign.status,'DM Sans',700,9,sc);
  statusBadge.appendChild(stT); hug(statusBadge);
  statusBadge.x = 62+nameT.width+6; statusBadge.y = 16;
  card.appendChild(statusBadge);

  const sponsorT = await t(campaign.sponsor,'DM Sans',400,10,V['text/tertiary']);
  sponsorT.x = 62; sponsorT.y = 36;
  card.appendChild(sponsorT);

  // Progress bar
  const barW = w - 62 - 60;
  const barBg = rc(barW, 3); sfh(barBg,'#333333',0.5); barBg.cornerRadius=999;
  barBg.x = 62; barBg.y = 56;
  const barFill = rc(Math.round(barW * campaign.poolPct / 100), 3);
  sfh(barFill, sc); barFill.cornerRadius=999;
  barFill.x = 62; barFill.y = 56;
  card.appendChild(barBg); card.appendChild(barFill);

  const poolT = await t(campaign.poolPct+'% pool claimed · '+campaign.total+' SOL total','DM Sans',400,9,V['text/tertiary'],0.7);
  poolT.x = 62; poolT.y = 65;
  card.appendChild(poolT);

  // Reward (right)
  const rewardT = await t(campaign.reward,'Manrope',800,16,V['accent/green']);
  rewardT.x = w-14-rewardT.width; rewardT.y = 22;
  const perT = await t('SOL / token','DM Sans',400,9,V['text/tertiary']);
  perT.x = w-14-perT.width; perT.y = 42;
  card.appendChild(rewardT); card.appendChild(perT);

  return card;
}

// ── Screen builders ────────────────────────────────────────────────────────

async function buildHome(sf2, w) {
  const PAD = 16, NAV_H = 80, HEADER_H = 57, CLAIM_H = 36;
  let cy = 0;

  const hdr = await makeHeader(w); hdr.x=0; hdr.y=cy; sf2.appendChild(hdr); cy+=HEADER_H;

  // ClaimBar
  const cb = await makeClaimBar(w); cb.x=0; cb.y=cy; sf2.appendChild(cb); cy+=CLAIM_H;

  // BONK MACHINE CARD
  cy += 12;
  const machine = fr(w-PAD*2, 208);
  sf(machine, V['surface/elevated']); ss(machine, V['border/default'], 1); machine.cornerRadius=16;
  machine.x=PAD; machine.y=cy;

  const mTitle = await t('⚡ BONK MACHINE','Manrope',800,18,V['text/primary']);
  mTitle.x=12; mTitle.y=12;
  const mSub = await t('Bonk your next memecoin into existence','DM Sans',400,11,V['text/secondary']);
  mSub.x=12; mSub.y=34;
  const bonksT = await t('BONKS','DM Sans',600,10,V['text/tertiary']);
  bonksT.x=machine.width-12-bonksT.width; bonksT.y=12;
  const slots = [
    { label:'FIRE', sub:'VIBE', color:'#E05820' },
    { label:'420B', sub:'SUPPLY', color:'#888888' },
    { label:'🐼', sub:'MULT', color:'#333333' },
  ];
  const slotW = Math.floor((machine.width-24-16)/3);
  for (let i=0;i<slots.length;i++) {
    const slot=slots[i];
    const sb2=fr(slotW,60); sfh(sb2,'#1A1A1A'); ss(sb2,V['border/default'],1); sb2.cornerRadius=10;
    const lT=await td(slot.label,'DM Sans',700,14,slot.color);
    const sT=await td(slot.sub,'DM Sans',400,9,'#888888');
    lT.x=(slotW-lT.width)/2; lT.y=14; sT.x=(slotW-sT.width)/2; sT.y=34;
    sb2.appendChild(lT); sb2.appendChild(sT);
    sb2.x=12+i*(slotW+8); sb2.y=60;
    machine.appendChild(sb2);
  }
  const ctaBtn=fr(machine.width-24,44); sfh(ctaBtn,'#FF6B35'); ctaBtn.cornerRadius=12;
  const ctaT=await td('🚀 BONK IT (3)','DM Sans',700,15,'#FFFFFF');
  ctaT.x=(ctaBtn.width-ctaT.width)/2; ctaT.y=(44-16)/2; ctaBtn.appendChild(ctaT);
  ctaBtn.x=12; ctaBtn.y=133;
  const pctT=await t('+100%','DM Sans',700,11,V['accent/green']);
  pctT.x=machine.width-12-pctT.width; pctT.y=148;
  machine.appendChild(mTitle); machine.appendChild(mSub); machine.appendChild(bonksT);
  machine.appendChild(ctaBtn); machine.appendChild(pctT);
  sf2.appendChild(machine); cy+=220;

  // LiveTickerBar
  cy+=8;
  const ticker=fr(w,32); sf(ticker,V['surface/inset']); ticker.x=0; ticker.y=cy;
  const tickerT=await t('E3  +1,205%  ·  91K    $GIGA  +124%  ·  7.2K    $BONK2  +2,400%  ·  156K    $DOGE2  +892%  ·  42K','DM Sans',500,10,V['text/secondary']);
  tickerT.x=12; tickerT.y=(32-10)/2; ticker.appendChild(tickerT);
  sf2.appendChild(ticker); cy+=40;

  // Section heading
  const sh=await makeSectionHeading('New Launches',w-PAD*2,'LIVE',null,null);
  sh.x=PAD; sh.y=cy; sf2.appendChild(sh); cy+=46;

  // 2-col token card grid
  const TOKENS_HOME = [
    { symbol:'$DOGE2', name:'Doge Reloaded', initials:'DO', color:'#7C3AED', price:'$42K', change:'+892%', heat:'HOT', ago:'7s' },
    { symbol:'$WOJAK', name:'Wojak Finance', initials:'WO', color:'#22C55E', price:'$18K', change:'+340%', heat:'BURNING', ago:'15s' },
    { symbol:'$PEPE3', name:'Pepe III', initials:'PE', color:'#EC4899', price:'$91K', change:'+1,205%', heat:'INFERNO', ago:'5s', isNew:true },
    { symbol:'$SHILL', name:'ShillCoin', initials:'SH', color:'#3B82F6', price:'$3.1K', change:'-12%', heat:null, ago:'0s' },
  ];
  const cardW=Math.floor((w-PAD*2-8)/2), cardH=100;
  for (let i=0;i<TOKENS_HOME.length;i++) {
    const card=await makeTokenCard(cardW,cardH,TOKENS_HOME[i]);
    card.x=PAD+(i%2)*(cardW+8); card.y=cy+Math.floor(i/2)*(cardH+8);
    sf2.appendChild(card);
  }
  cy+=2*(cardH+8)+8;

  // EarningsVaultBanner
  const vault=fr(w-PAD*2,90);
  sf(vault,V['surface/elevated']); ss(vault,V['accent/green'],1.5,0.35); vault.cornerRadius=16;
  vault.x=PAD; vault.y=cy;
  const vIcon=await t('✨','DM Sans',400,12,null); nf(vIcon); vIcon.x=12; vIcon.y=10;
  const vLabel=await t('CLAIMABLE FEES','DM Sans',700,9,V['accent/green'],0.6);
  vLabel.x=28; vLabel.y=12;
  const vAmt=await t('142.6','Manrope',800,28,V['accent/green']);
  const vSol=await t(' SOL','Manrope',700,16,V['accent/green'],0.7);
  vAmt.x=12; vAmt.y=30; vSol.x=12+vAmt.width; vSol.y=38;
  const vRate=await t('↑ +0.001/sec accumulating','DM Sans',500,11,V['accent/green'],0.6);
  vRate.x=12; vRate.y=68;
  vault.appendChild(vIcon); vault.appendChild(vLabel); vault.appendChild(vAmt); vault.appendChild(vSol); vault.appendChild(vRate);
  sf2.appendChild(vault);

  // Nav
  const nav=await makeNav(w,'Home'); nav.x=0; nav.y=w===390?764:NAV_H*-1+sf2.height;
  sf2.appendChild(nav);
}

async function buildLeaderboard(sf2, w) {
  const PAD=16, HEADER_H=57, CLAIM_H=36, NAV_H=80;
  let cy=0;
  const hdr=await makeHeader(w); hdr.x=0; hdr.y=cy; sf2.appendChild(hdr); cy+=HEADER_H;
  const cb=await makeClaimBar(w); cb.x=0; cb.y=cy; sf2.appendChild(cb); cy+=CLAIM_H;
  cy+=16;

  // Section heading + tabs
  const sh=await makeSectionHeading('Token Leaderboard',w-PAD*2,null,['24h','7d','30d'],'24h');
  sh.x=PAD; sh.y=cy; sf2.appendChild(sh); cy+=46;

  // Stats 3-up
  const STATS=[{val:'$8,549,372',lbl:'24H VOLUME'},{val:'12.85K',lbl:'24H TRADES'},{val:'156',lbl:'ACTIVE PAIRS'}];
  const sw=Math.floor((w-PAD*2-16)/3);
  for(let i=0;i<STATS.length;i++){
    const card=fr(sw,56); sf(card,V['surface/elevated']); ss(card,V['border/default'],1); card.cornerRadius=10;
    const icon=await t(i===0?'$':i===1?'◎':'◈','DM Sans',400,12,V['accent/molten'],0.7);
    const vt=await t(STATS[i].val,'Manrope',800,14,V['text/primary']);
    const lt=await t(STATS[i].lbl,'DM Sans',400,8,V['text/tertiary']);
    icon.x=8; icon.y=8; vt.x=8; vt.y=22; lt.x=8; lt.y=40;
    card.appendChild(icon); card.appendChild(vt); card.appendChild(lt);
    card.x=PAD+i*(sw+8); card.y=cy;
    sf2.appendChild(card);
  }
  cy+=64;

  // Sub-label
  const subT=await t('TOP TOKENS BY HEAT','DM Sans',700,9,V['text/tertiary'],0.7);
  subT.x=PAD; subT.y=cy; sf2.appendChild(subT); cy+=20;

  // Token rows
  const TOKENS_LB=[
    {symbol:'MonkeyBusiness',slug:'MONK',initials:'MB',color:'#F59E0B',price:'$2,850,000',change:'+45.2%',heat:'BURNING',isGrad:true},
    {symbol:'PrimalPump',slug:'PRIME',initials:'PP',color:'#8B5CF6',price:'$340,000',change:'+32.1%',heat:'BURNING'},
    {symbol:'PeakPerformance',slug:'PEAK',initials:'PP',color:'#EC4899',price:'$58,000',change:'+27.5%',heat:'BURNING'},
    {symbol:'BananaCoin',slug:'NANA',initials:'BC',color:'#F59E0B',price:'$1,560,000',change:'+23.8%',heat:'BURNING'},
    {symbol:'VibeVault',slug:'VIBE',initials:'VV',color:'#3B82F6',price:'$152,000',change:'+19.8%',heat:'HOT'},
    {symbol:'ChimpChange',slug:'CHIMP',initials:'CC',color:'#22C55E',price:'$580,000',change:'+15.4%',heat:'HOT',isGrad:true},
    {symbol:'MonkMode',slug:'MODE',initials:'MM',color:'#6366F1',price:'$14,500',change:'+14.6%',heat:'HOT'},
  ];
  for(let i=0;i<TOKENS_LB.length;i++){
    const row=await makeTokenRow(w-PAD*2,i+1,TOKENS_LB[i]);
    row.x=PAD; row.y=cy; sf2.appendChild(row); cy+=72;
  }

  const nav=await makeNav(w,'Explore'); nav.x=0; nav.y=sf2.height-NAV_H; sf2.appendChild(nav);
}

async function buildCreators(sf2, w) {
  const PAD=16, HEADER_H=57, CLAIM_H=36, NAV_H=80;
  let cy=0;
  const hdr=await makeHeader(w); hdr.x=0; hdr.y=cy; sf2.appendChild(hdr); cy+=HEADER_H;
  const cb=await makeClaimBar(w); cb.x=0; cb.y=cy; sf2.appendChild(cb); cy+=CLAIM_H;
  cy+=16;

  // Section heading + tabs
  const sh=await makeSectionHeading('Creator Rankings',w-PAD*2,null,['24h','7d','30d','All'],'7d');
  sh.x=PAD; sh.y=cy; sf2.appendChild(sh); cy+=46;

  // Top 3 creators
  const TOP3=[
    {name:'CryptoElite',initials:'C',color:'#E05820',tier:'ELITE',sol:'42,850.0 SOL',delta:'—'},
    {name:'NFT_King',initials:'N',color:'#7C3AED',tier:'ELITE',sol:'38,200.0 SOL',delta:'▲1'},
    {name:'AlphaWolf',initials:'A',color:'#3B82F6',tier:'ELITE',sol:'31,500.0 SOL',delta:'▼1'},
  ];
  for(let i=0;i<TOP3.length;i++){
    const row=await makeCreatorRow(w-PAD*2,i+1,TOP3[i],true);
    row.x=PAD; row.y=cy; sf2.appendChild(row); cy+=80;
  }

  // Full rankings divider
  const divT=await t('FULL RANKINGS','DM Sans',700,9,V['text/tertiary'],0.7);
  divT.x=PAD; divT.y=cy; sf2.appendChild(divT); cy+=20;

  // Regular creators
  const REGULARS=[
    {name:'StrongHands',initials:'S',color:'#F59E0B',tier:'GOLD',sol:'18,750.0 SOL',delta:'▲2'},
    {name:'RocketWalker',initials:'R',color:'#22C55E',tier:'GOLD',sol:'14,200.0 SOL',delta:'—'},
    {name:'Satoshi_V',initials:'S',color:'#6366F1',tier:'GOLD',sol:'11,800.0 SOL',delta:'▼2'},
    {name:'DeFi_God',initials:'D',color:'#EC4899',tier:'SILVER',sol:'9,500.0 SOL',delta:'▲1'},
    {name:'YieldFarmer',initials:'Y',color:'#8B5CF6',tier:'SILVER',sol:'7,200.0 SOL',delta:'—'},
  ];
  for(let i=0;i<REGULARS.length;i++){
    const row=await makeCreatorRow(w-PAD*2,i+4,REGULARS[i],false);
    row.x=PAD; row.y=cy; sf2.appendChild(row); cy+=68;
  }

  const nav=await makeNav(w,'Create'); nav.x=0; nav.y=sf2.height-NAV_H; sf2.appendChild(nav);
}

async function buildEarnings(sf2, w) {
  const PAD=16, HEADER_H=57, NAV_H=80;
  let cy=0;
  const hdr=await makeHeader(w); hdr.x=0; hdr.y=cy; sf2.appendChild(hdr); cy+=HEADER_H+12;

  // Large vault card (replaces claim bar)
  const vault=fr(w-PAD*2, 188);
  sf(vault,V['surface/elevated']); ss(vault,V['accent/green'],1.5,0.4); vault.cornerRadius=16;
  vault.x=PAD; vault.y=cy;

  const topRow=fr(vault.width-24,20); nf(topRow); al(topRow,'HORIZONTAL',6,0,0,0,0,'FIXED','AUTO');
  topRow.counterAxisAlignItems='CENTER';
  const vIcon=await t('✨','DM Sans',400,12,null); nf(vIcon);
  const vLbl=await t('Claimable Fees','DM Sans',600,12,V['text/secondary']);
  const dot2=rc(6,6); sfh(dot2,'#22C55E'); dot2.cornerRadius=999;
  const liveLbl=await t('LIVE','DM Sans',700,9,V['accent/green']);
  topRow.appendChild(vIcon); topRow.appendChild(vLbl); topRow.appendChild(dot2); topRow.appendChild(liveLbl);
  topRow.x=12; topRow.y=14;

  const bigAmt=await t('142.6','Manrope',800,42,V['accent/green']);
  const solLbl=await t(' SOL','Manrope',700,24,V['accent/green'],0.7);
  bigAmt.x=12; bigAmt.y=40; solLbl.x=12+bigAmt.width; solLbl.y=52;

  const rate=await t('↑ +0.001 SOL/sec accumulating','DM Sans',500,11,V['accent/green'],0.7);
  rate.x=12; rate.y=92;
  const from=await t('from 3 sources · 15 tokens generating','DM Sans',400,11,V['text/tertiary']);
  from.x=12; from.y=108;

  // Slide to claim
  const slide=fr(vault.width-24,48); sfh(slide,'#0D1F13'); ss(slide,V['accent/green'],1,0.3); slide.cornerRadius=14;
  const knob=rc(36,36); sfh(knob,'#22C55E'); knob.cornerRadius=10; knob.x=6; knob.y=6;
  const slideT=await td('Slide to Claim All','DM Sans',600,13,'#22C55E',0.8);
  slideT.x=(slide.width-slideT.width)/2; slideT.y=(48-14)/2;
  slide.appendChild(knob); slide.appendChild(slideT);
  slide.x=12; slide.y=132;

  vault.appendChild(topRow); vault.appendChild(bigAmt); vault.appendChild(solLbl);
  vault.appendChild(rate); vault.appendChild(from); vault.appendChild(slide);
  sf2.appendChild(vault); cy+=200;

  // Source breakdown
  const sbT=await t('SOURCE BREAKDOWN','DM Sans',700,9,V['text/tertiary'],0.7);
  sbT.x=PAD; sbT.y=cy; sf2.appendChild(sbT); cy+=20;

  const SOURCES=[
    {label:'Creator Fees (Pre-Graduation)',sub:'5 tokens · claimable',amount:'89.4 SOL'},
    {label:'Creator Fees (Post-Graduation)',sub:'2 tokens · claimable',amount:'42.2 SOL'},
    {label:'Rakeback Rewards',sub:'8 tokens · claimable',amount:'11.0 SOL'},
  ];
  for(const src of SOURCES){
    const row=fr(w-PAD*2,56); sf(row,V['surface/default']); ss(row,V['border/default'],1); row.cornerRadius=12;
    const lT=await t(src.label,'DM Sans',500,13,V['text/primary']);
    const sT=await t(src.sub,'DM Sans',400,11,V['text/tertiary']);
    lT.x=12; lT.y=10; sT.x=12; sT.y=32;
    const aT=await t(src.amount,'DM Sans',700,14,V['accent/green']);
    aT.x=row.width-12-aT.width; aT.y=(56-14)/2;
    row.appendChild(lT); row.appendChild(sT); row.appendChild(aT);
    row.x=PAD; row.y=cy; sf2.appendChild(row); cy+=64;
  }

  // How earnings grow 2×2
  const growT=await t('HOW YOUR EARNINGS GROW','DM Sans',700,9,V['text/tertiary'],0.7);
  growT.x=PAD; growT.y=cy; sf2.appendChild(growT); cy+=20;

  const GROW=[['🚀','Launch Token'],['🔥','Drive Volume'],['💰','Earn Fees'],['🏆','Claim & Rank']];
  const gw=Math.floor((w-PAD*2-8)/2), gh=64;
  for(let i=0;i<GROW.length;i++){
    const gc=fr(gw,gh); sf(gc,V['surface/default']); ss(gc,V['border/default'],1); gc.cornerRadius=12;
    const gi=await t(GROW[i][0],'DM Sans',400,20,null); nf(gi);
    const gl=await t(GROW[i][1],'DM Sans',500,11,V['text/secondary']);
    gi.x=(gw-20)/2; gi.y=10; gl.x=(gw-gl.width)/2; gl.y=36;
    gc.appendChild(gi); gc.appendChild(gl);
    gc.x=PAD+(i%2)*(gw+8); gc.y=cy+Math.floor(i/2)*(gh+8);
    sf2.appendChild(gc);
  }

  const nav=await makeNav(w,'Earn'); nav.x=0; nav.y=sf2.height-NAV_H; sf2.appendChild(nav);
}

async function buildRewards(sf2, w) {
  const PAD=16, HEADER_H=57, CLAIM_H=36, NAV_H=80;
  let cy=0;
  const hdr=await makeHeader(w); hdr.x=0; hdr.y=cy; sf2.appendChild(hdr); cy+=HEADER_H;
  const cb=await makeClaimBar(w); cb.x=0; cb.y=cy; sf2.appendChild(cb); cy+=CLAIM_H+16;

  // Page heading
  const ph=await t('✨ Reward Campaigns','Manrope',800,20,V['text/primary']);
  ph.x=PAD; ph.y=cy; sf2.appendChild(ph); cy+=36;

  // 2-up stat cards
  const sw2=Math.floor((w-PAD*2-8)/2);
  const card1=fr(sw2,68); sfh(card1,'#030D0A'); ss(card1,V['accent/green'],1,0.25); card1.cornerRadius=14;
  const c1l=await t('PENDING REWARDS','DM Sans',700,9,V['accent/green'],0.6); c1l.x=12; c1l.y=12;
  const c1v=await t('1.7 SOL','Manrope',800,22,V['accent/green']); c1v.x=12; c1v.y=32;
  card1.appendChild(c1l); card1.appendChild(c1v); card1.x=PAD; card1.y=cy;

  const card2=fr(sw2,68); sf(card2,V['surface/elevated']); ss(card2,V['border/default'],1); card2.cornerRadius=14;
  const c2l=await t('⚡ ACTIVE CAMPAIGNS','DM Sans',700,9,V['text/tertiary']); c2l.x=12; c2l.y=12;
  const c2v=await t('2','Manrope',800,22,V['text/primary']); c2v.x=12; c2v.y=32;
  card2.appendChild(c2l); card2.appendChild(c2v); card2.x=PAD+sw2+8; card2.y=cy;
  sf2.appendChild(card1); sf2.appendChild(card2); cy+=76;

  // Daily streak
  const streak=fr(w-PAD*2,88); sf(streak,V['surface/elevated']); ss(streak,V['border/default'],1); streak.cornerRadius=14;
  streak.x=PAD; streak.y=cy;
  const sHdrRow=fr(streak.width-24,18); nf(sHdrRow); al(sHdrRow,'HORIZONTAL',0,0,0,0,0,'FIXED','AUTO'); sb(sHdrRow);
  const sLeft=await t('⚡ DAILY STREAK','DM Sans',700,11,V['text/secondary']); const sRight=await t('5 🔥','DM Sans',700,13,V['accent/molten']);
  sHdrRow.appendChild(sLeft); sHdrRow.appendChild(sRight); sHdrRow.x=12; sHdrRow.y=10;
  streak.appendChild(sHdrRow);
  const dotW=Math.floor((streak.width-24-48)/7);
  for(let i=0;i<7;i++){
    const done=i<4, current=i===4;
    const dot=rc(28,28);
    if(current){sfh(dot,'#FF6B35');}else if(done){sf(dot,V['accent/green-bg']); ss(dot,V['accent/green'],1,0.3);}else{sf(dot,V['surface/inset']);}
    dot.cornerRadius=999; dot.x=12+i*(dotW+8)+Math.floor((dotW-28)/2); dot.y=38;
    const dtL=await td(done||current?'✓':'·','DM Sans',700,12,current?'#FFFFFF':done?'#22C55E':'#555555');
    dtL.x=dot.x+(28-dtL.width)/2; dtL.y=44;
    const dl=await t('D'+(i+1),'DM Sans',400,9,current?V['accent/molten']:V['text/tertiary']);
    dl.x=dot.x+(28-dl.width)/2; dl.y=68;
    streak.appendChild(dot); streak.appendChild(dtL); streak.appendChild(dl);
  }
  const bonusT=await t('Launch a token today — bonus +0.05 SOL for 7-day streak','DM Sans',400,10,V['text/tertiary'],0.7);
  bonusT.x=12; bonusT.y=60; // approx, will be offset by dots
  sf2.appendChild(streak); cy+=96;

  // Active & upcoming
  const auT=await t('ACTIVE & UPCOMING','DM Sans',700,9,V['text/tertiary'],0.7);
  auT.x=PAD; auT.y=cy; sf2.appendChild(auT); cy+=20;

  const CAMPAIGNS=[
    {name:'Raydium LP Boost',sponsor:'by Raydium · 4d left',status:'LIVE',reward:'+0.5',poolPct:68,total:'200.0',color:'#3B82F6'},
    {name:'Jupiter Integration',sponsor:'by Jupiter · 11d left',status:'LIVE',reward:'+1.2',poolPct:31,total:'3500.0',color:'#6366F1'},
    {name:'Marinade Staking',sponsor:'by Marinade · Starting soon',status:'SOON',reward:'+0.8',poolPct:100,total:'1200.0',color:'#F59E0B'},
  ];
  for(const campaign of CAMPAIGNS){
    const card=await makeCampaignCard(w-PAD*2,campaign);
    card.x=PAD; card.y=cy; sf2.appendChild(card); cy+=104;
  }

  // More campaigns coming
  const more=fr(w-PAD*2,60); sf(more,V['surface/default']); ss(more,V['border/default'],1); more.cornerRadius=14;
  const starT=await t('☆','DM Sans',400,20,null); sfh(starT,'#888888'); starT.x=12; starT.y=(60-22)/2;
  const mT=await t('More Campaigns Coming','DM Sans',600,13,V['text/secondary']); mT.x=40; mT.y=14;
  const msT=await t('Orca, Drift, and Tensor integrations dropping soon.','DM Sans',400,10,V['text/tertiary']); msT.x=40; msT.y=32;
  more.appendChild(starT); more.appendChild(mT); more.appendChild(msT);
  more.x=PAD; more.y=cy; sf2.appendChild(more);

  const nav=await makeNav(w,'Earn'); nav.x=0; nav.y=sf2.height-NAV_H; sf2.appendChild(nav);
}

// ── Grid layout & render ───────────────────────────────────────────────────
const SCREENS = [
  { name:'Home',        build:buildHome },
  { name:'Leaderboard', build:buildLeaderboard },
  { name:'Creators',    build:buildCreators },
  { name:'Earnings',    build:buildEarnings },
  { name:'Rewards',     build:buildRewards },
];
const VIEWPORTS = [
  { bp:'Mobile',  w:390,  h:844  },
  { bp:'Tablet',  w:768,  h:1024 },
  { bp:'Desktop', w:1280, h:800  },
];
const THEMES = [
  { name:'Ethereal', modeId:ethMode },
  { name:'Obsidian', modeId:obsMode },
];

const GUTTER_X=100, GUTTER_Y=80, GROUP_GAP=140;
const colX = SCREENS.map((_,i) => i*(1280+GUTTER_X));
let rowY=0, rowPositions=[];
for(const vp of VIEWPORTS){
  for(const th of THEMES){
    rowPositions.push({ry:rowY,vp,th});
    rowY+=vp.h+GUTTER_Y;
  }
  rowY+=GROUP_GAP;
}

for(let si=0;si<SCREENS.length;si++){
  const screen=SCREENS[si];
  for(const {ry,vp,th} of rowPositions){
    const frameName=`${vp.bp}/${screen.name}/${th.name}`;
    const screenFrame=figma.createFrame();
    screenFrame.name=frameName;
    screenFrame.resize(vp.w,vp.h);
    screenFrame.x=colX[si]; screenFrame.y=ry;
    screenFrame.clipsContent=true;
    screenFrame.setExplicitVariableModeForCollection(themeCol, th.modeId);
    sf(screenFrame, V['bg/primary']);
    page.appendChild(screenFrame);
    await screen.build(screenFrame, vp.w);
    figma.notify(`${screen.name} ${vp.bp} ${th.name}…`);
  }
}

figma.notify('✅ 04 Screens v3 — 30 frames rebuilt from captures', { timeout:6000 });
figma.viewport.scrollAndZoomIntoView(page.children);

})();
