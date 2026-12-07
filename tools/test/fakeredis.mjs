// 🧪 Redis ปลอมในหน่วยความจำ (พูด RESP ผ่าน TCP) สำหรับทดสอบ api/online.js โดยไม่ต้องลง redis จริง
// รองรับคำสั่งที่ตลาด/error/ทัวร์ใช้ · คำสั่งที่ไม่รู้จักตอบ null (ไม่ทำให้เทสต์ล่ม) · ไม่คิดวันหมดอายุ (EXPIRE = OK)
import net from 'net';
export function startFake(port) {
  const S = new Map(); // key → {t:'s'|'h'|'z'|'l'|'set', v}
  const g = (k, t, mk) => { let e = S.get(k); if (!e && mk) { e = { t, v: t === 's' ? null : t === 'h' ? new Map() : t === 'z' ? new Map() : t === 'l' ? [] : new Set() }; S.set(k, e) } return e && e.t === t ? e : (e ? null : undefined) };
  const num = x => +x;
  const zs = (k) => { const e = g(k, 'z'); return e ? [...e.v.entries()].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)) : [] };
  const rng = (L, a, b) => { const n = L.length; a = +a; b = +b; if (a < 0) a += n; if (b < 0) b += n; return L.slice(Math.max(0, a), Math.min(n - 1, b) + 1) };
  const H = {
    PING: () => 'PONG', SELECT: () => 'OK', AUTH: () => 'OK', HELLO: () => null, CLIENT: () => 'OK',
    GET: k => { const e = g(k, 's'); return e ? e.v : null },
    SET: (k, v, ...o) => { const O = o.map(x => String(x).toUpperCase()); if (O.includes('NX') && S.has(k)) return null; if (O.includes('XX') && !S.has(k)) return null; S.set(k, { t: 's', v: String(v) }); return 'OK' },
    DEL: (...ks) => ks.reduce((n, k) => n + (S.delete(k) ? 1 : 0), 0),
    EXISTS: (...ks) => ks.filter(k => S.has(k)).length,
    EXPIRE: () => 1, PEXPIRE: () => 1, PTTL: () => -1, TTL: () => -1, TYPE: k => { const e = S.get(k); return e ? { s: 'string', h: 'hash', z: 'zset', l: 'list', set: 'set' }[e.t] : 'none' },
    INCR: k => H.INCRBY(k, 1), DECR: k => H.INCRBY(k, -1), DECRBY: (k, n) => H.INCRBY(k, -num(n)),
    INCRBY: (k, n) => { const e = g(k, 's', 1); e.v = String((+e.v || 0) + num(n)); return +e.v },
    PFADD: (k, ...m) => { const e = g(k, 'set', 1), n0 = e.v.size; m.forEach(x => e.v.add(String(x))); return e.v.size > n0 ? 1 : 0 },
    PFCOUNT: (...ks) => { const u = new Set(); ks.forEach(k => { const e = g(k, 'set'); if (e) e.v.forEach(x => u.add(x)) }); return u.size },
    SADD: (k, ...m) => { const e = g(k, 'set', 1); let n = 0; m.forEach(x => { if (!e.v.has(String(x))) { e.v.add(String(x)); n++ } }); return n },
    SREM: (k, ...m) => { const e = g(k, 'set'); if (!e) return 0; let n = 0; m.forEach(x => { if (e.v.delete(String(x))) n++ }); return n },
    SCARD: k => { const e = g(k, 'set'); return e ? e.v.size : 0 }, SMEMBERS: k => { const e = g(k, 'set'); return e ? [...e.v] : [] }, SISMEMBER: (k, m) => { const e = g(k, 'set'); return e && e.v.has(String(m)) ? 1 : 0 },
    HSET: (k, ...a) => { const e = g(k, 'h', 1); let n = 0; for (let i = 0; i + 1 < a.length; i += 2) { if (!e.v.has(String(a[i]))) n++; e.v.set(String(a[i]), String(a[i + 1])) } return n },
    HSETNX: (k, f, v) => { const e = g(k, 'h', 1); if (e.v.has(String(f))) return 0; e.v.set(String(f), String(v)); return 1 },
    HGET: (k, f) => { const e = g(k, 'h'); return e && e.v.has(String(f)) ? e.v.get(String(f)) : null },
    HMGET: (k, ...f) => { const e = g(k, 'h'); return f.map(x => e && e.v.has(String(x)) ? e.v.get(String(x)) : null) },
    HDEL: (k, ...f) => { const e = g(k, 'h'); if (!e) return 0; let n = 0; f.forEach(x => { if (e.v.delete(String(x))) n++ }); return n },
    HGETALL: k => { const e = g(k, 'h'); return e ? [...e.v.entries()].flat() : [] }, HKEYS: k => { const e = g(k, 'h'); return e ? [...e.v.keys()] : [] }, HLEN: k => { const e = g(k, 'h'); return e ? e.v.size : 0 },
    HINCRBY: (k, f, n) => { const e = g(k, 'h', 1); const v = (+e.v.get(String(f)) || 0) + num(n); e.v.set(String(f), String(v)); return v },
    ZADD: (k, ...a) => { const e = g(k, 'z', 1); let xx = 0, nx = 0, gt = 0; while (/^(XX|NX|GT|LT|CH)$/i.test(String(a[0]))) { const f = String(a.shift()).toUpperCase(); if (f === 'XX') xx = 1; if (f === 'NX') nx = 1; if (f === 'GT') gt = 1 } let n = 0; for (let i = 0; i + 1 < a.length; i += 2) { const m = String(a[i + 1]), s = num(a[i]), has = e.v.has(m); if (xx && !has) continue; if (nx && has) continue; if (gt && has && e.v.get(m) >= s) continue; if (!has) n++; e.v.set(m, s) } return n },
    ZINCRBY: (k, n, m) => { const e = g(k, 'z', 1); const v = (+e.v.get(String(m)) || 0) + num(n); e.v.set(String(m), v); return String(v) },
    ZREM: (k, ...m) => { const e = g(k, 'z'); if (!e) return 0; let n = 0; m.forEach(x => { if (e.v.delete(String(x))) n++ }); return n },
    ZCARD: k => { const e = g(k, 'z'); return e ? e.v.size : 0 }, ZSCORE: (k, m) => { const e = g(k, 'z'); return e && e.v.has(String(m)) ? String(e.v.get(String(m))) : null },
    ZRANGE: (k, a, b, ws) => { const L = rng(zs(k), a, b); return ws ? L.flatMap(x => [x[0], String(x[1])]) : L.map(x => x[0]) },
    ZREVRANGE: (k, a, b, ws) => { const L = rng(zs(k).reverse(), a, b); return ws ? L.flatMap(x => [x[0], String(x[1])]) : L.map(x => x[0]) },
    ZREVRANK: (k, m) => { const i = zs(k).reverse().findIndex(x => x[0] === String(m)); return i < 0 ? null : i },
    ZRANGEBYSCORE: (k, lo, hi, ...o) => { let L = zs(k).filter(x => x[1] >= (lo === '-inf' ? -Infinity : +lo) && x[1] <= (hi === '+inf' ? Infinity : +hi)).map(x => x[0]); const li = o.map(String).indexOf('LIMIT'); if (li >= 0) L = L.slice(+o[li + 1], +o[li + 1] + +o[li + 2]); return L },
    ZCOUNT: (k, lo, hi) => H.ZRANGEBYSCORE(k, lo, hi).length, ZREMRANGEBYRANK: () => 0,
    LPUSH: (k, ...v) => { const e = g(k, 'l', 1); v.forEach(x => e.v.unshift(String(x))); return e.v.length }, RPUSH: (k, ...v) => { const e = g(k, 'l', 1); v.forEach(x => e.v.push(String(x))); return e.v.length },
    LTRIM: (k, a, b) => { const e = g(k, 'l'); if (e) e.v = rng(e.v, a, b); return 'OK' }, LRANGE: (k, a, b) => { const e = g(k, 'l'); return e ? rng(e.v, a, b) : [] }, LLEN: k => { const e = g(k, 'l'); return e ? e.v.length : 0 },
    LSET: (k, i, v) => { const e = g(k, 'l'); if (!e) return null; i = +i; if (i < 0) i += e.v.length; if (i < 0 || i >= e.v.length) return null; e.v[i] = String(v); return 'OK' },
    LREM: (k, c, v) => { const e = g(k, 'l'); if (!e) return 0; c = +c; v = String(v); let n = 0; const out = []; for (const x of e.v) { if (x === v && (c === 0 || n < Math.abs(c))) { n++; continue } out.push(x) } e.v = out; return n },
    HSCAN: (k) => { const e = g(k, 'h'); return ['0', e ? [...e.v.entries()].flat() : []] },
    SCAN: () => ['0', []], KEYS: () => [...S.keys()], FLUSHALL: () => { S.clear(); return 'OK' }, INFO: () => 'used_memory:1', DBSIZE: () => S.size,
  };
  const enc = v => v === null || v === undefined ? '$-1\r\n' : typeof v === 'number' ? `:${Math.trunc(v)}\r\n` : Array.isArray(v) ? `*${v.length}\r\n` + v.map(enc).join('') : v === 'OK' || v === 'PONG' ? `+${v}\r\n` : `$${Buffer.byteLength(String(v))}\r\n${v}\r\n`;
  const srv = net.createServer(sock => {
    let buf = Buffer.alloc(0);
    const LAT = +process.env.FAKE_LAT || 0; let wq = '';
    const CH = +process.env.FAKE_CHUNK || 0;
    const out = t => { if (CH && t.length > CH) { const b = Buffer.from(t); for (let i = 0; i < b.length; i += CH) sock.write(b.subarray(i, i + CH)); return } if (!LAT) return sock.write(t); const f = !wq; wq += t; if (f) setTimeout(() => { globalThis.__rt = (globalThis.__rt || 0) + 1; sock.write(wq); wq = '' }, LAT) };
    sock.on('data', d => { buf = Buffer.concat([buf, d]);
      for (;;) { // แยกคำสั่งแบบ array of bulk strings
        if (!buf.length || buf[0] !== 42) { if (buf.length) buf = Buffer.alloc(0); break }
        let i = buf.indexOf('\r\n'); if (i < 0) break; const n = +buf.slice(1, i).toString(); let p = i + 2; const args = []; let ok = true;
        for (let j = 0; j < n; j++) { const e = buf.indexOf('\r\n', p); if (e < 0) { ok = false; break } const len = +buf.slice(p + 1, e).toString(); if (buf.length < e + 2 + len + 2) { ok = false; break } args.push(buf.slice(e + 2, e + 2 + len).toString()); p = e + 2 + len + 2 }
        if (!ok) break; buf = buf.slice(p);
        const f = H[String(args[0]).toUpperCase()]; let r; try { r = f ? f(...args.slice(1)) : null } catch (er) { r = null }
        out(enc(r));
      } });
    sock.on('error', () => {});
  });
  srv.store = S; // ให้เทสต์ลบคีย์จำกัดความถี่ได้โดยไม่ต้องรอ (Redis ปลอมไม่มีหมดอายุ)
  return new Promise(res => srv.listen(port, '127.0.0.1', () => res(srv)));
}
