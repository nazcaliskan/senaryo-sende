// Bayraklar, kayıt ve bulunan sonlar.
// localStorage anahtarları: senaryo_sonlar (bulunan sonlar), senaryo_kayit (kaldığın yer).

export const flags = new Set();
// Koşul: 'bayrak' ya da '!bayrak'; boş koşul her zaman doğrudur.
export const cond = c => !c || (c[0] === '!' ? !flags.has(c.slice(1)) : flags.has(c));

export let found = {};
try { found = JSON.parse(localStorage.getItem('senaryo_sonlar') || '{}') || {}; } catch (e) { found = {}; }
export const saveFound = () => { try { localStorage.setItem('senaryo_sonlar', JSON.stringify(found)); } catch (e) {} };
export const endsOf = w => Object.keys(w.nodes).filter(k => w.nodes[k].end);
export const realEnds = w => (found[w.id] || []).filter(id => w.nodes[id] && w.nodes[id].end);

export let saves = {};
try { saves = JSON.parse(localStorage.getItem('senaryo_kayit') || '{}') || {}; } catch (e) { saves = {}; }
export const putSaves = () => { try { localStorage.setItem('senaryo_kayit', JSON.stringify(saves)); } catch (e) {} };
