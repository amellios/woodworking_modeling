/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(() => {
  var jh = 0,
    mc = 1,
    Qh = 2;
  var gc = 1,
    fo = 2,
    In = 3,
    Zn = 0,
    Nt = 1,
    Pn = 2,
    Kn = 0,
    Li = 1,
    _c = 2,
    xc = 3,
    vc = 4,
    eu = 5,
    ci = 100,
    tu = 101,
    nu = 102,
    iu = 103,
    su = 104,
    ru = 200,
    au = 201,
    ou = 202,
    lu = 203,
    Na = 204,
    Fa = 205,
    cu = 206,
    hu = 207,
    uu = 208,
    du = 209,
    fu = 210,
    pu = 211,
    mu = 212,
    gu = 213,
    _u = 214,
    po = 0,
    mo = 1,
    go = 2,
    Di = 3,
    _o = 4,
    xo = 5,
    vo = 6,
    yo = 7,
    yc = 0,
    xu = 1,
    vu = 2,
    jn = 0,
    yu = 1,
    Mu = 2,
    Su = 3,
    bu = 4,
    wu = 5,
    Tu = 6,
    Eu = 7;
  var Mc = 300,
    ki = 301,
    Vi = 302,
    Mo = 303,
    So = 304,
    Fr = 306,
    _s = 1e3,
    li = 1001,
    Oa = 1002,
    un = 1003,
    Au = 1004;
  var Or = 1005;
  var vn = 1006,
    bo = 1007;
  var pi = 1008;
  var Sn = 1009,
    Sc = 1010,
    bc = 1011,
    Ps = 1012,
    wo = 1013,
    mi = 1014,
    Ln = 1015,
    Ls = 1016,
    To = 1017,
    Eo = 1018,
    Ds = 1020,
    wc = 35902,
    Tc = 35899,
    Ec = 1021,
    Ac = 1022,
    dn = 1023,
    xs = 1026,
    Us = 1027,
    Cc = 1028,
    Ao = 1029,
    Rc = 1030,
    Co = 1031;
  var Ro = 1033,
    Br = 33776,
    zr = 33777,
    kr = 33778,
    Vr = 33779,
    Io = 35840,
    Po = 35841,
    Lo = 35842,
    Do = 35843,
    Uo = 36196,
    No = 37492,
    Fo = 37496,
    Oo = 37808,
    Bo = 37809,
    zo = 37810,
    ko = 37811,
    Vo = 37812,
    Ho = 37813,
    Go = 37814,
    Wo = 37815,
    Xo = 37816,
    qo = 37817,
    Yo = 37818,
    Zo = 37819,
    Jo = 37820,
    $o = 37821,
    Ko = 36492,
    jo = 36494,
    Qo = 36495,
    el = 36283,
    tl = 36284,
    nl = 36285,
    il = 36286;
  var rr = 2300,
    Ba = 2301,
    Da = 2302,
    nc = 2400,
    ic = 2401,
    sc = 2402;
  var Cu = 3200,
    Ru = 3201;
  var Ic = 0,
    Iu = 1,
    Qn = "",
    Gt = "srgb",
    Ui = "srgb-linear",
    ar = "linear",
    rt = "srgb";
  var Ii = 7680;
  var rc = 519,
    Pu = 512,
    Lu = 513,
    Du = 514,
    Pc = 515,
    Uu = 516,
    Nu = 517,
    Fu = 518,
    Ou = 519,
    ac = 35044;
  var Lc = "300 es",
    xn = 2e3,
    or = 2001;
  var Jn = class {
      addEventListener(e, t) {
        this._listeners === void 0 && (this._listeners = {});
        let n = this._listeners;
        (n[e] === void 0 && (n[e] = []),
          n[e].indexOf(t) === -1 && n[e].push(t));
      }
      hasEventListener(e, t) {
        let n = this._listeners;
        return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
      }
      removeEventListener(e, t) {
        let n = this._listeners;
        if (n === void 0) return;
        let s = n[e];
        if (s !== void 0) {
          let r = s.indexOf(t);
          r !== -1 && s.splice(r, 1);
        }
      }
      dispatchEvent(e) {
        let t = this._listeners;
        if (t === void 0) return;
        let n = t[e.type];
        if (n !== void 0) {
          e.target = this;
          let s = n.slice(0);
          for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
          e.target = null;
        }
      }
    },
    zt = [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "0a",
      "0b",
      "0c",
      "0d",
      "0e",
      "0f",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17",
      "18",
      "19",
      "1a",
      "1b",
      "1c",
      "1d",
      "1e",
      "1f",
      "20",
      "21",
      "22",
      "23",
      "24",
      "25",
      "26",
      "27",
      "28",
      "29",
      "2a",
      "2b",
      "2c",
      "2d",
      "2e",
      "2f",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "3a",
      "3b",
      "3c",
      "3d",
      "3e",
      "3f",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "4a",
      "4b",
      "4c",
      "4d",
      "4e",
      "4f",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "56",
      "57",
      "58",
      "59",
      "5a",
      "5b",
      "5c",
      "5d",
      "5e",
      "5f",
      "60",
      "61",
      "62",
      "63",
      "64",
      "65",
      "66",
      "67",
      "68",
      "69",
      "6a",
      "6b",
      "6c",
      "6d",
      "6e",
      "6f",
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
      "79",
      "7a",
      "7b",
      "7c",
      "7d",
      "7e",
      "7f",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "89",
      "8a",
      "8b",
      "8c",
      "8d",
      "8e",
      "8f",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "9a",
      "9b",
      "9c",
      "9d",
      "9e",
      "9f",
      "a0",
      "a1",
      "a2",
      "a3",
      "a4",
      "a5",
      "a6",
      "a7",
      "a8",
      "a9",
      "aa",
      "ab",
      "ac",
      "ad",
      "ae",
      "af",
      "b0",
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
      "b6",
      "b7",
      "b8",
      "b9",
      "ba",
      "bb",
      "bc",
      "bd",
      "be",
      "bf",
      "c0",
      "c1",
      "c2",
      "c3",
      "c4",
      "c5",
      "c6",
      "c7",
      "c8",
      "c9",
      "ca",
      "cb",
      "cc",
      "cd",
      "ce",
      "cf",
      "d0",
      "d1",
      "d2",
      "d3",
      "d4",
      "d5",
      "d6",
      "d7",
      "d8",
      "d9",
      "da",
      "db",
      "dc",
      "dd",
      "de",
      "df",
      "e0",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8",
      "e9",
      "ea",
      "eb",
      "ec",
      "ed",
      "ee",
      "ef",
      "f0",
      "f1",
      "f2",
      "f3",
      "f4",
      "f5",
      "f6",
      "f7",
      "f8",
      "f9",
      "fa",
      "fb",
      "fc",
      "fd",
      "fe",
      "ff",
    ];
  var Ua = Math.PI / 180,
    za = 180 / Math.PI;
  function Ns() {
    let i = (Math.random() * 4294967295) | 0,
      e = (Math.random() * 4294967295) | 0,
      t = (Math.random() * 4294967295) | 0,
      n = (Math.random() * 4294967295) | 0;
    return (
      zt[i & 255] +
      zt[(i >> 8) & 255] +
      zt[(i >> 16) & 255] +
      zt[(i >> 24) & 255] +
      "-" +
      zt[e & 255] +
      zt[(e >> 8) & 255] +
      "-" +
      zt[((e >> 16) & 15) | 64] +
      zt[(e >> 24) & 255] +
      "-" +
      zt[(t & 63) | 128] +
      zt[(t >> 8) & 255] +
      "-" +
      zt[(t >> 16) & 255] +
      zt[(t >> 24) & 255] +
      zt[n & 255] +
      zt[(n >> 8) & 255] +
      zt[(n >> 16) & 255] +
      zt[(n >> 24) & 255]
    ).toLowerCase();
  }
  function je(i, e, t) {
    return Math.max(e, Math.min(t, i));
  }
  function Jd(i, e) {
    return ((i % e) + e) % e;
  }
  function Cl(i, e, t) {
    return (1 - t) * i + t * e;
  }
  function $s(i, e) {
    switch (e.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return i / 4294967295;
      case Uint16Array:
        return i / 65535;
      case Uint8Array:
        return i / 255;
      case Int32Array:
        return Math.max(i / 2147483647, -1);
      case Int16Array:
        return Math.max(i / 32767, -1);
      case Int8Array:
        return Math.max(i / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function qt(i, e) {
    switch (e.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return Math.round(i * 4294967295);
      case Uint16Array:
        return Math.round(i * 65535);
      case Uint8Array:
        return Math.round(i * 255);
      case Int32Array:
        return Math.round(i * 2147483647);
      case Int16Array:
        return Math.round(i * 32767);
      case Int8Array:
        return Math.round(i * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var me = class i {
      constructor(e = 0, t = 0) {
        ((i.prototype.isVector2 = !0), (this.x = e), (this.y = t));
      }
      get width() {
        return this.x;
      }
      set width(e) {
        this.x = e;
      }
      get height() {
        return this.y;
      }
      set height(e) {
        this.y = e;
      }
      set(e, t) {
        return ((this.x = e), (this.y = t), this);
      }
      setScalar(e) {
        return ((this.x = e), (this.y = e), this);
      }
      setX(e) {
        return ((this.x = e), this);
      }
      setY(e) {
        return ((this.y = e), this);
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          default:
            throw new Error("index is out of range: " + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("index is out of range: " + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(e) {
        return ((this.x = e.x), (this.y = e.y), this);
      }
      add(e) {
        return ((this.x += e.x), (this.y += e.y), this);
      }
      addScalar(e) {
        return ((this.x += e), (this.y += e), this);
      }
      addVectors(e, t) {
        return ((this.x = e.x + t.x), (this.y = e.y + t.y), this);
      }
      addScaledVector(e, t) {
        return ((this.x += e.x * t), (this.y += e.y * t), this);
      }
      sub(e) {
        return ((this.x -= e.x), (this.y -= e.y), this);
      }
      subScalar(e) {
        return ((this.x -= e), (this.y -= e), this);
      }
      subVectors(e, t) {
        return ((this.x = e.x - t.x), (this.y = e.y - t.y), this);
      }
      multiply(e) {
        return ((this.x *= e.x), (this.y *= e.y), this);
      }
      multiplyScalar(e) {
        return ((this.x *= e), (this.y *= e), this);
      }
      divide(e) {
        return ((this.x /= e.x), (this.y /= e.y), this);
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      applyMatrix3(e) {
        let t = this.x,
          n = this.y,
          s = e.elements;
        return (
          (this.x = s[0] * t + s[3] * n + s[6]),
          (this.y = s[1] * t + s[4] * n + s[7]),
          this
        );
      }
      min(e) {
        return (
          (this.x = Math.min(this.x, e.x)),
          (this.y = Math.min(this.y, e.y)),
          this
        );
      }
      max(e) {
        return (
          (this.x = Math.max(this.x, e.x)),
          (this.y = Math.max(this.y, e.y)),
          this
        );
      }
      clamp(e, t) {
        return (
          (this.x = je(this.x, e.x, t.x)),
          (this.y = je(this.y, e.y, t.y)),
          this
        );
      }
      clampScalar(e, t) {
        return ((this.x = je(this.x, e, t)), (this.y = je(this.y, e, t)), this);
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(je(n, e, t));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          this
        );
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), this);
      }
      dot(e) {
        return this.x * e.x + this.y * e.y;
      }
      cross(e) {
        return this.x * e.y - this.y * e.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(je(n, -1, 1));
      }
      distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e));
      }
      distanceToSquared(e) {
        let t = this.x - e.x,
          n = this.y - e.y;
        return t * t + n * n;
      }
      manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return (
          (this.x += (e.x - this.x) * t),
          (this.y += (e.y - this.y) * t),
          this
        );
      }
      lerpVectors(e, t, n) {
        return (
          (this.x = e.x + (t.x - e.x) * n),
          (this.y = e.y + (t.y - e.y) * n),
          this
        );
      }
      equals(e) {
        return e.x === this.x && e.y === this.y;
      }
      fromArray(e, t = 0) {
        return ((this.x = e[t]), (this.y = e[t + 1]), this);
      }
      toArray(e = [], t = 0) {
        return ((e[t] = this.x), (e[t + 1] = this.y), e);
      }
      fromBufferAttribute(e, t) {
        return ((this.x = e.getX(t)), (this.y = e.getY(t)), this);
      }
      rotateAround(e, t) {
        let n = Math.cos(t),
          s = Math.sin(t),
          r = this.x - e.x,
          a = this.y - e.y;
        return (
          (this.x = r * n - a * s + e.x),
          (this.y = r * s + a * n + e.y),
          this
        );
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y);
      }
    },
    $n = class {
      constructor(e = 0, t = 0, n = 0, s = 1) {
        ((this.isQuaternion = !0),
          (this._x = e),
          (this._y = t),
          (this._z = n),
          (this._w = s));
      }
      static slerpFlat(e, t, n, s, r, a, o) {
        let l = n[s + 0],
          c = n[s + 1],
          h = n[s + 2],
          u = n[s + 3],
          f = r[a + 0],
          p = r[a + 1],
          g = r[a + 2],
          _ = r[a + 3];
        if (o === 0) {
          ((e[t + 0] = l), (e[t + 1] = c), (e[t + 2] = h), (e[t + 3] = u));
          return;
        }
        if (o === 1) {
          ((e[t + 0] = f), (e[t + 1] = p), (e[t + 2] = g), (e[t + 3] = _));
          return;
        }
        if (u !== _ || l !== f || c !== p || h !== g) {
          let m = 1 - o,
            d = l * f + c * p + h * g + u * _,
            T = d >= 0 ? 1 : -1,
            S = 1 - d * d;
          if (S > Number.EPSILON) {
            let C = Math.sqrt(S),
              E = Math.atan2(C, d * T);
            ((m = Math.sin(m * E) / C), (o = Math.sin(o * E) / C));
          }
          let v = o * T;
          if (
            ((l = l * m + f * v),
            (c = c * m + p * v),
            (h = h * m + g * v),
            (u = u * m + _ * v),
            m === 1 - o)
          ) {
            let C = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
            ((l *= C), (c *= C), (h *= C), (u *= C));
          }
        }
        ((e[t] = l), (e[t + 1] = c), (e[t + 2] = h), (e[t + 3] = u));
      }
      static multiplyQuaternionsFlat(e, t, n, s, r, a) {
        let o = n[s],
          l = n[s + 1],
          c = n[s + 2],
          h = n[s + 3],
          u = r[a],
          f = r[a + 1],
          p = r[a + 2],
          g = r[a + 3];
        return (
          (e[t] = o * g + h * u + l * p - c * f),
          (e[t + 1] = l * g + h * f + c * u - o * p),
          (e[t + 2] = c * g + h * p + o * f - l * u),
          (e[t + 3] = h * g - o * u - l * f - c * p),
          e
        );
      }
      get x() {
        return this._x;
      }
      set x(e) {
        ((this._x = e), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(e) {
        ((this._y = e), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(e) {
        ((this._z = e), this._onChangeCallback());
      }
      get w() {
        return this._w;
      }
      set w(e) {
        ((this._w = e), this._onChangeCallback());
      }
      set(e, t, n, s) {
        return (
          (this._x = e),
          (this._y = t),
          (this._z = n),
          (this._w = s),
          this._onChangeCallback(),
          this
        );
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(e) {
        return (
          (this._x = e.x),
          (this._y = e.y),
          (this._z = e.z),
          (this._w = e.w),
          this._onChangeCallback(),
          this
        );
      }
      setFromEuler(e, t = !0) {
        let n = e._x,
          s = e._y,
          r = e._z,
          a = e._order,
          o = Math.cos,
          l = Math.sin,
          c = o(n / 2),
          h = o(s / 2),
          u = o(r / 2),
          f = l(n / 2),
          p = l(s / 2),
          g = l(r / 2);
        switch (a) {
          case "XYZ":
            ((this._x = f * h * u + c * p * g),
              (this._y = c * p * u - f * h * g),
              (this._z = c * h * g + f * p * u),
              (this._w = c * h * u - f * p * g));
            break;
          case "YXZ":
            ((this._x = f * h * u + c * p * g),
              (this._y = c * p * u - f * h * g),
              (this._z = c * h * g - f * p * u),
              (this._w = c * h * u + f * p * g));
            break;
          case "ZXY":
            ((this._x = f * h * u - c * p * g),
              (this._y = c * p * u + f * h * g),
              (this._z = c * h * g + f * p * u),
              (this._w = c * h * u - f * p * g));
            break;
          case "ZYX":
            ((this._x = f * h * u - c * p * g),
              (this._y = c * p * u + f * h * g),
              (this._z = c * h * g - f * p * u),
              (this._w = c * h * u + f * p * g));
            break;
          case "YZX":
            ((this._x = f * h * u + c * p * g),
              (this._y = c * p * u + f * h * g),
              (this._z = c * h * g - f * p * u),
              (this._w = c * h * u - f * p * g));
            break;
          case "XZY":
            ((this._x = f * h * u - c * p * g),
              (this._y = c * p * u - f * h * g),
              (this._z = c * h * g + f * p * u),
              (this._w = c * h * u + f * p * g));
            break;
          default:
            console.warn(
              "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
                a,
            );
        }
        return (t === !0 && this._onChangeCallback(), this);
      }
      setFromAxisAngle(e, t) {
        let n = t / 2,
          s = Math.sin(n);
        return (
          (this._x = e.x * s),
          (this._y = e.y * s),
          (this._z = e.z * s),
          (this._w = Math.cos(n)),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(e) {
        let t = e.elements,
          n = t[0],
          s = t[4],
          r = t[8],
          a = t[1],
          o = t[5],
          l = t[9],
          c = t[2],
          h = t[6],
          u = t[10],
          f = n + o + u;
        if (f > 0) {
          let p = 0.5 / Math.sqrt(f + 1);
          ((this._w = 0.25 / p),
            (this._x = (h - l) * p),
            (this._y = (r - c) * p),
            (this._z = (a - s) * p));
        } else if (n > o && n > u) {
          let p = 2 * Math.sqrt(1 + n - o - u);
          ((this._w = (h - l) / p),
            (this._x = 0.25 * p),
            (this._y = (s + a) / p),
            (this._z = (r + c) / p));
        } else if (o > u) {
          let p = 2 * Math.sqrt(1 + o - n - u);
          ((this._w = (r - c) / p),
            (this._x = (s + a) / p),
            (this._y = 0.25 * p),
            (this._z = (l + h) / p));
        } else {
          let p = 2 * Math.sqrt(1 + u - n - o);
          ((this._w = (a - s) / p),
            (this._x = (r + c) / p),
            (this._y = (l + h) / p),
            (this._z = 0.25 * p));
        }
        return (this._onChangeCallback(), this);
      }
      setFromUnitVectors(e, t) {
        let n = e.dot(t) + 1;
        return (
          n < 1e-8
            ? ((n = 0),
              Math.abs(e.x) > Math.abs(e.z)
                ? ((this._x = -e.y),
                  (this._y = e.x),
                  (this._z = 0),
                  (this._w = n))
                : ((this._x = 0),
                  (this._y = -e.z),
                  (this._z = e.y),
                  (this._w = n)))
            : ((this._x = e.y * t.z - e.z * t.y),
              (this._y = e.z * t.x - e.x * t.z),
              (this._z = e.x * t.y - e.y * t.x),
              (this._w = n)),
          this.normalize()
        );
      }
      angleTo(e) {
        return 2 * Math.acos(Math.abs(je(this.dot(e), -1, 1)));
      }
      rotateTowards(e, t) {
        let n = this.angleTo(e);
        if (n === 0) return this;
        let s = Math.min(1, t / n);
        return (this.slerp(e, s), this);
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return (
          (this._x *= -1),
          (this._y *= -1),
          (this._z *= -1),
          this._onChangeCallback(),
          this
        );
      }
      dot(e) {
        return (
          this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w
        );
      }
      lengthSq() {
        return (
          this._x * this._x +
          this._y * this._y +
          this._z * this._z +
          this._w * this._w
        );
      }
      length() {
        return Math.sqrt(
          this._x * this._x +
            this._y * this._y +
            this._z * this._z +
            this._w * this._w,
        );
      }
      normalize() {
        let e = this.length();
        return (
          e === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((e = 1 / e),
              (this._x = this._x * e),
              (this._y = this._y * e),
              (this._z = this._z * e),
              (this._w = this._w * e)),
          this._onChangeCallback(),
          this
        );
      }
      multiply(e) {
        return this.multiplyQuaternions(this, e);
      }
      premultiply(e) {
        return this.multiplyQuaternions(e, this);
      }
      multiplyQuaternions(e, t) {
        let n = e._x,
          s = e._y,
          r = e._z,
          a = e._w,
          o = t._x,
          l = t._y,
          c = t._z,
          h = t._w;
        return (
          (this._x = n * h + a * o + s * c - r * l),
          (this._y = s * h + a * l + r * o - n * c),
          (this._z = r * h + a * c + n * l - s * o),
          (this._w = a * h - n * o - s * l - r * c),
          this._onChangeCallback(),
          this
        );
      }
      slerp(e, t) {
        if (t === 0) return this;
        if (t === 1) return this.copy(e);
        let n = this._x,
          s = this._y,
          r = this._z,
          a = this._w,
          o = a * e._w + n * e._x + s * e._y + r * e._z;
        if (
          (o < 0
            ? ((this._w = -e._w),
              (this._x = -e._x),
              (this._y = -e._y),
              (this._z = -e._z),
              (o = -o))
            : this.copy(e),
          o >= 1)
        )
          return (
            (this._w = a),
            (this._x = n),
            (this._y = s),
            (this._z = r),
            this
          );
        let l = 1 - o * o;
        if (l <= Number.EPSILON) {
          let p = 1 - t;
          return (
            (this._w = p * a + t * this._w),
            (this._x = p * n + t * this._x),
            (this._y = p * s + t * this._y),
            (this._z = p * r + t * this._z),
            this.normalize(),
            this
          );
        }
        let c = Math.sqrt(l),
          h = Math.atan2(c, o),
          u = Math.sin((1 - t) * h) / c,
          f = Math.sin(t * h) / c;
        return (
          (this._w = a * u + this._w * f),
          (this._x = n * u + this._x * f),
          (this._y = s * u + this._y * f),
          (this._z = r * u + this._z * f),
          this._onChangeCallback(),
          this
        );
      }
      slerpQuaternions(e, t, n) {
        return this.copy(e).slerp(t, n);
      }
      random() {
        let e = 2 * Math.PI * Math.random(),
          t = 2 * Math.PI * Math.random(),
          n = Math.random(),
          s = Math.sqrt(1 - n),
          r = Math.sqrt(n);
        return this.set(
          s * Math.sin(e),
          s * Math.cos(e),
          r * Math.sin(t),
          r * Math.cos(t),
        );
      }
      equals(e) {
        return (
          e._x === this._x &&
          e._y === this._y &&
          e._z === this._z &&
          e._w === this._w
        );
      }
      fromArray(e, t = 0) {
        return (
          (this._x = e[t]),
          (this._y = e[t + 1]),
          (this._z = e[t + 2]),
          (this._w = e[t + 3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(e = [], t = 0) {
        return (
          (e[t] = this._x),
          (e[t + 1] = this._y),
          (e[t + 2] = this._z),
          (e[t + 3] = this._w),
          e
        );
      }
      fromBufferAttribute(e, t) {
        return (
          (this._x = e.getX(t)),
          (this._y = e.getY(t)),
          (this._z = e.getZ(t)),
          (this._w = e.getW(t)),
          this._onChangeCallback(),
          this
        );
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(e) {
        return ((this._onChangeCallback = e), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._w);
      }
    },
    D = class i {
      constructor(e = 0, t = 0, n = 0) {
        ((i.prototype.isVector3 = !0),
          (this.x = e),
          (this.y = t),
          (this.z = n));
      }
      set(e, t, n) {
        return (
          n === void 0 && (n = this.z),
          (this.x = e),
          (this.y = t),
          (this.z = n),
          this
        );
      }
      setScalar(e) {
        return ((this.x = e), (this.y = e), (this.z = e), this);
      }
      setX(e) {
        return ((this.x = e), this);
      }
      setY(e) {
        return ((this.y = e), this);
      }
      setZ(e) {
        return ((this.z = e), this);
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          case 2:
            this.z = t;
            break;
          default:
            throw new Error("index is out of range: " + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("index is out of range: " + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(e) {
        return ((this.x = e.x), (this.y = e.y), (this.z = e.z), this);
      }
      add(e) {
        return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
      }
      addScalar(e) {
        return ((this.x += e), (this.y += e), (this.z += e), this);
      }
      addVectors(e, t) {
        return (
          (this.x = e.x + t.x),
          (this.y = e.y + t.y),
          (this.z = e.z + t.z),
          this
        );
      }
      addScaledVector(e, t) {
        return (
          (this.x += e.x * t),
          (this.y += e.y * t),
          (this.z += e.z * t),
          this
        );
      }
      sub(e) {
        return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
      }
      subScalar(e) {
        return ((this.x -= e), (this.y -= e), (this.z -= e), this);
      }
      subVectors(e, t) {
        return (
          (this.x = e.x - t.x),
          (this.y = e.y - t.y),
          (this.z = e.z - t.z),
          this
        );
      }
      multiply(e) {
        return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this);
      }
      multiplyScalar(e) {
        return ((this.x *= e), (this.y *= e), (this.z *= e), this);
      }
      multiplyVectors(e, t) {
        return (
          (this.x = e.x * t.x),
          (this.y = e.y * t.y),
          (this.z = e.z * t.z),
          this
        );
      }
      applyEuler(e) {
        return this.applyQuaternion(bh.setFromEuler(e));
      }
      applyAxisAngle(e, t) {
        return this.applyQuaternion(bh.setFromAxisAngle(e, t));
      }
      applyMatrix3(e) {
        let t = this.x,
          n = this.y,
          s = this.z,
          r = e.elements;
        return (
          (this.x = r[0] * t + r[3] * n + r[6] * s),
          (this.y = r[1] * t + r[4] * n + r[7] * s),
          (this.z = r[2] * t + r[5] * n + r[8] * s),
          this
        );
      }
      applyNormalMatrix(e) {
        return this.applyMatrix3(e).normalize();
      }
      applyMatrix4(e) {
        let t = this.x,
          n = this.y,
          s = this.z,
          r = e.elements,
          a = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
        return (
          (this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * a),
          (this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * a),
          (this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * a),
          this
        );
      }
      applyQuaternion(e) {
        let t = this.x,
          n = this.y,
          s = this.z,
          r = e.x,
          a = e.y,
          o = e.z,
          l = e.w,
          c = 2 * (a * s - o * n),
          h = 2 * (o * t - r * s),
          u = 2 * (r * n - a * t);
        return (
          (this.x = t + l * c + a * u - o * h),
          (this.y = n + l * h + o * c - r * u),
          (this.z = s + l * u + r * h - a * c),
          this
        );
      }
      project(e) {
        return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(
          e.projectionMatrix,
        );
      }
      unproject(e) {
        return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(
          e.matrixWorld,
        );
      }
      transformDirection(e) {
        let t = this.x,
          n = this.y,
          s = this.z,
          r = e.elements;
        return (
          (this.x = r[0] * t + r[4] * n + r[8] * s),
          (this.y = r[1] * t + r[5] * n + r[9] * s),
          (this.z = r[2] * t + r[6] * n + r[10] * s),
          this.normalize()
        );
      }
      divide(e) {
        return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this);
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      min(e) {
        return (
          (this.x = Math.min(this.x, e.x)),
          (this.y = Math.min(this.y, e.y)),
          (this.z = Math.min(this.z, e.z)),
          this
        );
      }
      max(e) {
        return (
          (this.x = Math.max(this.x, e.x)),
          (this.y = Math.max(this.y, e.y)),
          (this.z = Math.max(this.z, e.z)),
          this
        );
      }
      clamp(e, t) {
        return (
          (this.x = je(this.x, e.x, t.x)),
          (this.y = je(this.y, e.y, t.y)),
          (this.z = je(this.z, e.z, t.z)),
          this
        );
      }
      clampScalar(e, t) {
        return (
          (this.x = je(this.x, e, t)),
          (this.y = je(this.y, e, t)),
          (this.z = je(this.z, e, t)),
          this
        );
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(je(n, e, t));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          this
        );
      }
      negate() {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          this
        );
      }
      dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return (
          (this.x += (e.x - this.x) * t),
          (this.y += (e.y - this.y) * t),
          (this.z += (e.z - this.z) * t),
          this
        );
      }
      lerpVectors(e, t, n) {
        return (
          (this.x = e.x + (t.x - e.x) * n),
          (this.y = e.y + (t.y - e.y) * n),
          (this.z = e.z + (t.z - e.z) * n),
          this
        );
      }
      cross(e) {
        return this.crossVectors(this, e);
      }
      crossVectors(e, t) {
        let n = e.x,
          s = e.y,
          r = e.z,
          a = t.x,
          o = t.y,
          l = t.z;
        return (
          (this.x = s * l - r * o),
          (this.y = r * a - n * l),
          (this.z = n * o - s * a),
          this
        );
      }
      projectOnVector(e) {
        let t = e.lengthSq();
        if (t === 0) return this.set(0, 0, 0);
        let n = e.dot(this) / t;
        return this.copy(e).multiplyScalar(n);
      }
      projectOnPlane(e) {
        return (Rl.copy(this).projectOnVector(e), this.sub(Rl));
      }
      reflect(e) {
        return this.sub(Rl.copy(e).multiplyScalar(2 * this.dot(e)));
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(je(n, -1, 1));
      }
      distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e));
      }
      distanceToSquared(e) {
        let t = this.x - e.x,
          n = this.y - e.y,
          s = this.z - e.z;
        return t * t + n * n + s * s;
      }
      manhattanDistanceTo(e) {
        return (
          Math.abs(this.x - e.x) +
          Math.abs(this.y - e.y) +
          Math.abs(this.z - e.z)
        );
      }
      setFromSpherical(e) {
        return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
      }
      setFromSphericalCoords(e, t, n) {
        let s = Math.sin(t) * e;
        return (
          (this.x = s * Math.sin(n)),
          (this.y = Math.cos(t) * e),
          (this.z = s * Math.cos(n)),
          this
        );
      }
      setFromCylindrical(e) {
        return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
      }
      setFromCylindricalCoords(e, t, n) {
        return (
          (this.x = e * Math.sin(t)),
          (this.y = n),
          (this.z = e * Math.cos(t)),
          this
        );
      }
      setFromMatrixPosition(e) {
        let t = e.elements;
        return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), this);
      }
      setFromMatrixScale(e) {
        let t = this.setFromMatrixColumn(e, 0).length(),
          n = this.setFromMatrixColumn(e, 1).length(),
          s = this.setFromMatrixColumn(e, 2).length();
        return ((this.x = t), (this.y = n), (this.z = s), this);
      }
      setFromMatrixColumn(e, t) {
        return this.fromArray(e.elements, t * 4);
      }
      setFromMatrix3Column(e, t) {
        return this.fromArray(e.elements, t * 3);
      }
      setFromEuler(e) {
        return ((this.x = e._x), (this.y = e._y), (this.z = e._z), this);
      }
      setFromColor(e) {
        return ((this.x = e.r), (this.y = e.g), (this.z = e.b), this);
      }
      equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z;
      }
      fromArray(e, t = 0) {
        return (
          (this.x = e[t]),
          (this.y = e[t + 1]),
          (this.z = e[t + 2]),
          this
        );
      }
      toArray(e = [], t = 0) {
        return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), e);
      }
      fromBufferAttribute(e, t) {
        return (
          (this.x = e.getX(t)),
          (this.y = e.getY(t)),
          (this.z = e.getZ(t)),
          this
        );
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          this
        );
      }
      randomDirection() {
        let e = Math.random() * Math.PI * 2,
          t = Math.random() * 2 - 1,
          n = Math.sqrt(1 - t * t);
        return (
          (this.x = n * Math.cos(e)),
          (this.y = t),
          (this.z = n * Math.sin(e)),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z);
      }
    },
    Rl = new D(),
    bh = new $n(),
    We = class i {
      constructor(e, t, n, s, r, a, o, l, c) {
        ((i.prototype.isMatrix3 = !0),
          (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
          e !== void 0 && this.set(e, t, n, s, r, a, o, l, c));
      }
      set(e, t, n, s, r, a, o, l, c) {
        let h = this.elements;
        return (
          (h[0] = e),
          (h[1] = s),
          (h[2] = o),
          (h[3] = t),
          (h[4] = r),
          (h[5] = l),
          (h[6] = n),
          (h[7] = a),
          (h[8] = c),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
      }
      copy(e) {
        let t = this.elements,
          n = e.elements;
        return (
          (t[0] = n[0]),
          (t[1] = n[1]),
          (t[2] = n[2]),
          (t[3] = n[3]),
          (t[4] = n[4]),
          (t[5] = n[5]),
          (t[6] = n[6]),
          (t[7] = n[7]),
          (t[8] = n[8]),
          this
        );
      }
      extractBasis(e, t, n) {
        return (
          e.setFromMatrix3Column(this, 0),
          t.setFromMatrix3Column(this, 1),
          n.setFromMatrix3Column(this, 2),
          this
        );
      }
      setFromMatrix4(e) {
        let t = e.elements;
        return (
          this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]),
          this
        );
      }
      multiply(e) {
        return this.multiplyMatrices(this, e);
      }
      premultiply(e) {
        return this.multiplyMatrices(e, this);
      }
      multiplyMatrices(e, t) {
        let n = e.elements,
          s = t.elements,
          r = this.elements,
          a = n[0],
          o = n[3],
          l = n[6],
          c = n[1],
          h = n[4],
          u = n[7],
          f = n[2],
          p = n[5],
          g = n[8],
          _ = s[0],
          m = s[3],
          d = s[6],
          T = s[1],
          S = s[4],
          v = s[7],
          C = s[2],
          E = s[5],
          I = s[8];
        return (
          (r[0] = a * _ + o * T + l * C),
          (r[3] = a * m + o * S + l * E),
          (r[6] = a * d + o * v + l * I),
          (r[1] = c * _ + h * T + u * C),
          (r[4] = c * m + h * S + u * E),
          (r[7] = c * d + h * v + u * I),
          (r[2] = f * _ + p * T + g * C),
          (r[5] = f * m + p * S + g * E),
          (r[8] = f * d + p * v + g * I),
          this
        );
      }
      multiplyScalar(e) {
        let t = this.elements;
        return (
          (t[0] *= e),
          (t[3] *= e),
          (t[6] *= e),
          (t[1] *= e),
          (t[4] *= e),
          (t[7] *= e),
          (t[2] *= e),
          (t[5] *= e),
          (t[8] *= e),
          this
        );
      }
      determinant() {
        let e = this.elements,
          t = e[0],
          n = e[1],
          s = e[2],
          r = e[3],
          a = e[4],
          o = e[5],
          l = e[6],
          c = e[7],
          h = e[8];
        return (
          t * a * h - t * o * c - n * r * h + n * o * l + s * r * c - s * a * l
        );
      }
      invert() {
        let e = this.elements,
          t = e[0],
          n = e[1],
          s = e[2],
          r = e[3],
          a = e[4],
          o = e[5],
          l = e[6],
          c = e[7],
          h = e[8],
          u = h * a - o * c,
          f = o * l - h * r,
          p = c * r - a * l,
          g = t * u + n * f + s * p;
        if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let _ = 1 / g;
        return (
          (e[0] = u * _),
          (e[1] = (s * c - h * n) * _),
          (e[2] = (o * n - s * a) * _),
          (e[3] = f * _),
          (e[4] = (h * t - s * l) * _),
          (e[5] = (s * r - o * t) * _),
          (e[6] = p * _),
          (e[7] = (n * l - c * t) * _),
          (e[8] = (a * t - n * r) * _),
          this
        );
      }
      transpose() {
        let e,
          t = this.elements;
        return (
          (e = t[1]),
          (t[1] = t[3]),
          (t[3] = e),
          (e = t[2]),
          (t[2] = t[6]),
          (t[6] = e),
          (e = t[5]),
          (t[5] = t[7]),
          (t[7] = e),
          this
        );
      }
      getNormalMatrix(e) {
        return this.setFromMatrix4(e).invert().transpose();
      }
      transposeIntoArray(e) {
        let t = this.elements;
        return (
          (e[0] = t[0]),
          (e[1] = t[3]),
          (e[2] = t[6]),
          (e[3] = t[1]),
          (e[4] = t[4]),
          (e[5] = t[7]),
          (e[6] = t[2]),
          (e[7] = t[5]),
          (e[8] = t[8]),
          this
        );
      }
      setUvTransform(e, t, n, s, r, a, o) {
        let l = Math.cos(r),
          c = Math.sin(r);
        return (
          this.set(
            n * l,
            n * c,
            -n * (l * a + c * o) + a + e,
            -s * c,
            s * l,
            -s * (-c * a + l * o) + o + t,
            0,
            0,
            1,
          ),
          this
        );
      }
      scale(e, t) {
        return (this.premultiply(Il.makeScale(e, t)), this);
      }
      rotate(e) {
        return (this.premultiply(Il.makeRotation(-e)), this);
      }
      translate(e, t) {
        return (this.premultiply(Il.makeTranslation(e, t)), this);
      }
      makeTranslation(e, t) {
        return (
          e.isVector2
            ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1)
            : this.set(1, 0, e, 0, 1, t, 0, 0, 1),
          this
        );
      }
      makeRotation(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return (this.set(t, -n, 0, n, t, 0, 0, 0, 1), this);
      }
      makeScale(e, t) {
        return (this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this);
      }
      equals(e) {
        let t = this.elements,
          n = e.elements;
        for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
        return this;
      }
      toArray(e = [], t = 0) {
        let n = this.elements;
        return (
          (e[t] = n[0]),
          (e[t + 1] = n[1]),
          (e[t + 2] = n[2]),
          (e[t + 3] = n[3]),
          (e[t + 4] = n[4]),
          (e[t + 5] = n[5]),
          (e[t + 6] = n[6]),
          (e[t + 7] = n[7]),
          (e[t + 8] = n[8]),
          e
        );
      }
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    },
    Il = new We();
  function Dc(i) {
    for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return !0;
    return !1;
  }
  function lr(i) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", i);
  }
  function Bu() {
    let i = lr("canvas");
    return ((i.style.display = "block"), i);
  }
  var wh = {};
  function vs(i) {
    i in wh || ((wh[i] = !0), console.warn(i));
  }
  function zu(i, e, t) {
    return new Promise(function (n, s) {
      function r() {
        switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case i.WAIT_FAILED:
            s();
            break;
          case i.TIMEOUT_EXPIRED:
            setTimeout(r, t);
            break;
          default:
            n();
        }
      }
      setTimeout(r, t);
    });
  }
  var Th = new We().set(
      0.4123908,
      0.3575843,
      0.1804808,
      0.212639,
      0.7151687,
      0.0721923,
      0.0193308,
      0.1191948,
      0.9505322,
    ),
    Eh = new We().set(
      3.2409699,
      -1.5373832,
      -0.4986108,
      -0.9692436,
      1.8759675,
      0.0415551,
      0.0556301,
      -0.203977,
      1.0569715,
    );
  function $d() {
    let i = {
        enabled: !0,
        workingColorSpace: Ui,
        spaces: {},
        convert: function (s, r, a) {
          return (
            this.enabled === !1 ||
              r === a ||
              !r ||
              !a ||
              (this.spaces[r].transfer === rt &&
                ((s.r = Yn(s.r)), (s.g = Yn(s.g)), (s.b = Yn(s.b))),
              this.spaces[r].primaries !== this.spaces[a].primaries &&
                (s.applyMatrix3(this.spaces[r].toXYZ),
                s.applyMatrix3(this.spaces[a].fromXYZ)),
              this.spaces[a].transfer === rt &&
                ((s.r = gs(s.r)), (s.g = gs(s.g)), (s.b = gs(s.b)))),
            s
          );
        },
        workingToColorSpace: function (s, r) {
          return this.convert(s, this.workingColorSpace, r);
        },
        colorSpaceToWorking: function (s, r) {
          return this.convert(s, r, this.workingColorSpace);
        },
        getPrimaries: function (s) {
          return this.spaces[s].primaries;
        },
        getTransfer: function (s) {
          return s === Qn ? ar : this.spaces[s].transfer;
        },
        getToneMappingMode: function (s) {
          return (
            this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard"
          );
        },
        getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
          return s.fromArray(this.spaces[r].luminanceCoefficients);
        },
        define: function (s) {
          Object.assign(this.spaces, s);
        },
        _getMatrix: function (s, r, a) {
          return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
        },
        _getDrawingBufferColorSpace: function (s) {
          return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
        },
        _getUnpackColorSpace: function (s = this.workingColorSpace) {
          return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
        },
        fromWorkingColorSpace: function (s, r) {
          return (
            vs(
              "THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().",
            ),
            i.workingToColorSpace(s, r)
          );
        },
        toWorkingColorSpace: function (s, r) {
          return (
            vs(
              "THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().",
            ),
            i.colorSpaceToWorking(s, r)
          );
        },
      },
      e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
      t = [0.2126, 0.7152, 0.0722],
      n = [0.3127, 0.329];
    return (
      i.define({
        [Ui]: {
          primaries: e,
          whitePoint: n,
          transfer: ar,
          toXYZ: Th,
          fromXYZ: Eh,
          luminanceCoefficients: t,
          workingColorSpaceConfig: { unpackColorSpace: Gt },
          outputColorSpaceConfig: { drawingBufferColorSpace: Gt },
        },
        [Gt]: {
          primaries: e,
          whitePoint: n,
          transfer: rt,
          toXYZ: Th,
          fromXYZ: Eh,
          luminanceCoefficients: t,
          outputColorSpaceConfig: { drawingBufferColorSpace: Gt },
        },
      }),
      i
    );
  }
  var tt = $d();
  function Yn(i) {
    return i < 0.04045
      ? i * 0.0773993808
      : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
  }
  function gs(i) {
    return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
  }
  var ss,
    ka = class {
      static getDataURL(e, t = "image/png") {
        if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
          return e.src;
        let n;
        if (e instanceof HTMLCanvasElement) n = e;
        else {
          (ss === void 0 && (ss = lr("canvas")),
            (ss.width = e.width),
            (ss.height = e.height));
          let s = ss.getContext("2d");
          (e instanceof ImageData
            ? s.putImageData(e, 0, 0)
            : s.drawImage(e, 0, 0, e.width, e.height),
            (n = ss));
        }
        return n.toDataURL(t);
      }
      static sRGBToLinear(e) {
        if (
          (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
        ) {
          let t = lr("canvas");
          ((t.width = e.width), (t.height = e.height));
          let n = t.getContext("2d");
          n.drawImage(e, 0, 0, e.width, e.height);
          let s = n.getImageData(0, 0, e.width, e.height),
            r = s.data;
          for (let a = 0; a < r.length; a++) r[a] = Yn(r[a] / 255) * 255;
          return (n.putImageData(s, 0, 0), t);
        } else if (e.data) {
          let t = e.data.slice(0);
          for (let n = 0; n < t.length; n++)
            t instanceof Uint8Array || t instanceof Uint8ClampedArray
              ? (t[n] = Math.floor(Yn(t[n] / 255) * 255))
              : (t[n] = Yn(t[n]));
          return { data: t, width: e.width, height: e.height };
        } else
          return (
            console.warn(
              "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
            ),
            e
          );
      }
    },
    Kd = 0,
    ys = class {
      constructor(e = null) {
        ((this.isSource = !0),
          Object.defineProperty(this, "id", { value: Kd++ }),
          (this.uuid = Ns()),
          (this.data = e),
          (this.dataReady = !0),
          (this.version = 0));
      }
      getSize(e) {
        let t = this.data;
        return (
          typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement
            ? e.set(t.videoWidth, t.videoHeight, 0)
            : t instanceof VideoFrame
              ? e.set(t.displayHeight, t.displayWidth, 0)
              : t !== null
                ? e.set(t.width, t.height, t.depth || 0)
                : e.set(0, 0, 0),
          e
        );
      }
      set needsUpdate(e) {
        e === !0 && this.version++;
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string";
        if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
        let n = { uuid: this.uuid, url: "" },
          s = this.data;
        if (s !== null) {
          let r;
          if (Array.isArray(s)) {
            r = [];
            for (let a = 0, o = s.length; a < o; a++)
              s[a].isDataTexture ? r.push(Pl(s[a].image)) : r.push(Pl(s[a]));
          } else r = Pl(s);
          n.url = r;
        }
        return (t || (e.images[this.uuid] = n), n);
      }
    };
  function Pl(i) {
    return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
      ? ka.getDataURL(i)
      : i.data
        ? {
            data: Array.from(i.data),
            width: i.width,
            height: i.height,
            type: i.data.constructor.name,
          }
        : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var jd = 0,
    Ll = new D(),
    Zt = class i extends Jn {
      constructor(
        e = i.DEFAULT_IMAGE,
        t = i.DEFAULT_MAPPING,
        n = li,
        s = li,
        r = vn,
        a = pi,
        o = dn,
        l = Sn,
        c = i.DEFAULT_ANISOTROPY,
        h = Qn,
      ) {
        (super(),
          (this.isTexture = !0),
          Object.defineProperty(this, "id", { value: jd++ }),
          (this.uuid = Ns()),
          (this.name = ""),
          (this.source = new ys(e)),
          (this.mipmaps = []),
          (this.mapping = t),
          (this.channel = 0),
          (this.wrapS = n),
          (this.wrapT = s),
          (this.magFilter = r),
          (this.minFilter = a),
          (this.anisotropy = c),
          (this.format = o),
          (this.internalFormat = null),
          (this.type = l),
          (this.offset = new me(0, 0)),
          (this.repeat = new me(1, 1)),
          (this.center = new me(0, 0)),
          (this.rotation = 0),
          (this.matrixAutoUpdate = !0),
          (this.matrix = new We()),
          (this.generateMipmaps = !0),
          (this.premultiplyAlpha = !1),
          (this.flipY = !0),
          (this.unpackAlignment = 4),
          (this.colorSpace = h),
          (this.userData = {}),
          (this.updateRanges = []),
          (this.version = 0),
          (this.onUpdate = null),
          (this.renderTarget = null),
          (this.isRenderTargetTexture = !1),
          (this.isArrayTexture = !!(e && e.depth && e.depth > 1)),
          (this.pmremVersion = 0));
      }
      get width() {
        return this.source.getSize(Ll).x;
      }
      get height() {
        return this.source.getSize(Ll).y;
      }
      get depth() {
        return this.source.getSize(Ll).z;
      }
      get image() {
        return this.source.data;
      }
      set image(e = null) {
        this.source.data = e;
      }
      updateMatrix() {
        this.matrix.setUvTransform(
          this.offset.x,
          this.offset.y,
          this.repeat.x,
          this.repeat.y,
          this.rotation,
          this.center.x,
          this.center.y,
        );
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return (
          (this.name = e.name),
          (this.source = e.source),
          (this.mipmaps = e.mipmaps.slice(0)),
          (this.mapping = e.mapping),
          (this.channel = e.channel),
          (this.wrapS = e.wrapS),
          (this.wrapT = e.wrapT),
          (this.magFilter = e.magFilter),
          (this.minFilter = e.minFilter),
          (this.anisotropy = e.anisotropy),
          (this.format = e.format),
          (this.internalFormat = e.internalFormat),
          (this.type = e.type),
          this.offset.copy(e.offset),
          this.repeat.copy(e.repeat),
          this.center.copy(e.center),
          (this.rotation = e.rotation),
          (this.matrixAutoUpdate = e.matrixAutoUpdate),
          this.matrix.copy(e.matrix),
          (this.generateMipmaps = e.generateMipmaps),
          (this.premultiplyAlpha = e.premultiplyAlpha),
          (this.flipY = e.flipY),
          (this.unpackAlignment = e.unpackAlignment),
          (this.colorSpace = e.colorSpace),
          (this.renderTarget = e.renderTarget),
          (this.isRenderTargetTexture = e.isRenderTargetTexture),
          (this.isArrayTexture = e.isArrayTexture),
          (this.userData = JSON.parse(JSON.stringify(e.userData))),
          (this.needsUpdate = !0),
          this
        );
      }
      setValues(e) {
        for (let t in e) {
          let n = e[t];
          if (n === void 0) {
            console.warn(
              `THREE.Texture.setValues(): parameter '${t}' has value of undefined.`,
            );
            continue;
          }
          let s = this[t];
          if (s === void 0) {
            console.warn(
              `THREE.Texture.setValues(): property '${t}' does not exist.`,
            );
            continue;
          }
          (s && n && s.isVector2 && n.isVector2) ||
          (s && n && s.isVector3 && n.isVector3) ||
          (s && n && s.isMatrix3 && n.isMatrix3)
            ? s.copy(n)
            : (this[t] = n);
        }
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string";
        if (!t && e.textures[this.uuid] !== void 0)
          return e.textures[this.uuid];
        let n = {
          metadata: {
            version: 4.7,
            type: "Texture",
            generator: "Texture.toJSON",
          },
          uuid: this.uuid,
          name: this.name,
          image: this.source.toJSON(e).uuid,
          mapping: this.mapping,
          channel: this.channel,
          repeat: [this.repeat.x, this.repeat.y],
          offset: [this.offset.x, this.offset.y],
          center: [this.center.x, this.center.y],
          rotation: this.rotation,
          wrap: [this.wrapS, this.wrapT],
          format: this.format,
          internalFormat: this.internalFormat,
          type: this.type,
          colorSpace: this.colorSpace,
          minFilter: this.minFilter,
          magFilter: this.magFilter,
          anisotropy: this.anisotropy,
          flipY: this.flipY,
          generateMipmaps: this.generateMipmaps,
          premultiplyAlpha: this.premultiplyAlpha,
          unpackAlignment: this.unpackAlignment,
        };
        return (
          Object.keys(this.userData).length > 0 && (n.userData = this.userData),
          t || (e.textures[this.uuid] = n),
          n
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      transformUv(e) {
        if (this.mapping !== Mc) return e;
        if ((e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1))
          switch (this.wrapS) {
            case _s:
              e.x = e.x - Math.floor(e.x);
              break;
            case li:
              e.x = e.x < 0 ? 0 : 1;
              break;
            case Oa:
              Math.abs(Math.floor(e.x) % 2) === 1
                ? (e.x = Math.ceil(e.x) - e.x)
                : (e.x = e.x - Math.floor(e.x));
              break;
          }
        if (e.y < 0 || e.y > 1)
          switch (this.wrapT) {
            case _s:
              e.y = e.y - Math.floor(e.y);
              break;
            case li:
              e.y = e.y < 0 ? 0 : 1;
              break;
            case Oa:
              Math.abs(Math.floor(e.y) % 2) === 1
                ? (e.y = Math.ceil(e.y) - e.y)
                : (e.y = e.y - Math.floor(e.y));
              break;
          }
        return (this.flipY && (e.y = 1 - e.y), e);
      }
      set needsUpdate(e) {
        e === !0 && (this.version++, (this.source.needsUpdate = !0));
      }
      set needsPMREMUpdate(e) {
        e === !0 && this.pmremVersion++;
      }
    };
  Zt.DEFAULT_IMAGE = null;
  Zt.DEFAULT_MAPPING = Mc;
  Zt.DEFAULT_ANISOTROPY = 1;
  var vt = class i {
      constructor(e = 0, t = 0, n = 0, s = 1) {
        ((i.prototype.isVector4 = !0),
          (this.x = e),
          (this.y = t),
          (this.z = n),
          (this.w = s));
      }
      get width() {
        return this.z;
      }
      set width(e) {
        this.z = e;
      }
      get height() {
        return this.w;
      }
      set height(e) {
        this.w = e;
      }
      set(e, t, n, s) {
        return ((this.x = e), (this.y = t), (this.z = n), (this.w = s), this);
      }
      setScalar(e) {
        return ((this.x = e), (this.y = e), (this.z = e), (this.w = e), this);
      }
      setX(e) {
        return ((this.x = e), this);
      }
      setY(e) {
        return ((this.y = e), this);
      }
      setZ(e) {
        return ((this.z = e), this);
      }
      setW(e) {
        return ((this.w = e), this);
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          case 2:
            this.z = t;
            break;
          case 3:
            this.w = t;
            break;
          default:
            throw new Error("index is out of range: " + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("index is out of range: " + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(e) {
        return (
          (this.x = e.x),
          (this.y = e.y),
          (this.z = e.z),
          (this.w = e.w !== void 0 ? e.w : 1),
          this
        );
      }
      add(e) {
        return (
          (this.x += e.x),
          (this.y += e.y),
          (this.z += e.z),
          (this.w += e.w),
          this
        );
      }
      addScalar(e) {
        return (
          (this.x += e),
          (this.y += e),
          (this.z += e),
          (this.w += e),
          this
        );
      }
      addVectors(e, t) {
        return (
          (this.x = e.x + t.x),
          (this.y = e.y + t.y),
          (this.z = e.z + t.z),
          (this.w = e.w + t.w),
          this
        );
      }
      addScaledVector(e, t) {
        return (
          (this.x += e.x * t),
          (this.y += e.y * t),
          (this.z += e.z * t),
          (this.w += e.w * t),
          this
        );
      }
      sub(e) {
        return (
          (this.x -= e.x),
          (this.y -= e.y),
          (this.z -= e.z),
          (this.w -= e.w),
          this
        );
      }
      subScalar(e) {
        return (
          (this.x -= e),
          (this.y -= e),
          (this.z -= e),
          (this.w -= e),
          this
        );
      }
      subVectors(e, t) {
        return (
          (this.x = e.x - t.x),
          (this.y = e.y - t.y),
          (this.z = e.z - t.z),
          (this.w = e.w - t.w),
          this
        );
      }
      multiply(e) {
        return (
          (this.x *= e.x),
          (this.y *= e.y),
          (this.z *= e.z),
          (this.w *= e.w),
          this
        );
      }
      multiplyScalar(e) {
        return (
          (this.x *= e),
          (this.y *= e),
          (this.z *= e),
          (this.w *= e),
          this
        );
      }
      applyMatrix4(e) {
        let t = this.x,
          n = this.y,
          s = this.z,
          r = this.w,
          a = e.elements;
        return (
          (this.x = a[0] * t + a[4] * n + a[8] * s + a[12] * r),
          (this.y = a[1] * t + a[5] * n + a[9] * s + a[13] * r),
          (this.z = a[2] * t + a[6] * n + a[10] * s + a[14] * r),
          (this.w = a[3] * t + a[7] * n + a[11] * s + a[15] * r),
          this
        );
      }
      divide(e) {
        return (
          (this.x /= e.x),
          (this.y /= e.y),
          (this.z /= e.z),
          (this.w /= e.w),
          this
        );
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      setAxisAngleFromQuaternion(e) {
        this.w = 2 * Math.acos(e.w);
        let t = Math.sqrt(1 - e.w * e.w);
        return (
          t < 1e-4
            ? ((this.x = 1), (this.y = 0), (this.z = 0))
            : ((this.x = e.x / t), (this.y = e.y / t), (this.z = e.z / t)),
          this
        );
      }
      setAxisAngleFromRotationMatrix(e) {
        let t,
          n,
          s,
          r,
          l = e.elements,
          c = l[0],
          h = l[4],
          u = l[8],
          f = l[1],
          p = l[5],
          g = l[9],
          _ = l[2],
          m = l[6],
          d = l[10];
        if (
          Math.abs(h - f) < 0.01 &&
          Math.abs(u - _) < 0.01 &&
          Math.abs(g - m) < 0.01
        ) {
          if (
            Math.abs(h + f) < 0.1 &&
            Math.abs(u + _) < 0.1 &&
            Math.abs(g + m) < 0.1 &&
            Math.abs(c + p + d - 3) < 0.1
          )
            return (this.set(1, 0, 0, 0), this);
          t = Math.PI;
          let S = (c + 1) / 2,
            v = (p + 1) / 2,
            C = (d + 1) / 2,
            E = (h + f) / 4,
            I = (u + _) / 4,
            L = (g + m) / 4;
          return (
            S > v && S > C
              ? S < 0.01
                ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
                : ((n = Math.sqrt(S)), (s = E / n), (r = I / n))
              : v > C
                ? v < 0.01
                  ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                  : ((s = Math.sqrt(v)), (n = E / s), (r = L / s))
                : C < 0.01
                  ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                  : ((r = Math.sqrt(C)), (n = I / r), (s = L / r)),
            this.set(n, s, r, t),
            this
          );
        }
        let T = Math.sqrt(
          (m - g) * (m - g) + (u - _) * (u - _) + (f - h) * (f - h),
        );
        return (
          Math.abs(T) < 0.001 && (T = 1),
          (this.x = (m - g) / T),
          (this.y = (u - _) / T),
          (this.z = (f - h) / T),
          (this.w = Math.acos((c + p + d - 1) / 2)),
          this
        );
      }
      setFromMatrixPosition(e) {
        let t = e.elements;
        return (
          (this.x = t[12]),
          (this.y = t[13]),
          (this.z = t[14]),
          (this.w = t[15]),
          this
        );
      }
      min(e) {
        return (
          (this.x = Math.min(this.x, e.x)),
          (this.y = Math.min(this.y, e.y)),
          (this.z = Math.min(this.z, e.z)),
          (this.w = Math.min(this.w, e.w)),
          this
        );
      }
      max(e) {
        return (
          (this.x = Math.max(this.x, e.x)),
          (this.y = Math.max(this.y, e.y)),
          (this.z = Math.max(this.z, e.z)),
          (this.w = Math.max(this.w, e.w)),
          this
        );
      }
      clamp(e, t) {
        return (
          (this.x = je(this.x, e.x, t.x)),
          (this.y = je(this.y, e.y, t.y)),
          (this.z = je(this.z, e.z, t.z)),
          (this.w = je(this.w, e.w, t.w)),
          this
        );
      }
      clampScalar(e, t) {
        return (
          (this.x = je(this.x, e, t)),
          (this.y = je(this.y, e, t)),
          (this.z = je(this.z, e, t)),
          (this.w = je(this.w, e, t)),
          this
        );
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(je(n, e, t));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          (this.w = Math.floor(this.w)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          (this.w = Math.ceil(this.w)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          (this.w = Math.round(this.w)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          (this.w = Math.trunc(this.w)),
          this
        );
      }
      negate() {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          (this.w = -this.w),
          this
        );
      }
      dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
      }
      lengthSq() {
        return (
          this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
        );
      }
      length() {
        return Math.sqrt(
          this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w,
        );
      }
      manhattanLength() {
        return (
          Math.abs(this.x) +
          Math.abs(this.y) +
          Math.abs(this.z) +
          Math.abs(this.w)
        );
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return (
          (this.x += (e.x - this.x) * t),
          (this.y += (e.y - this.y) * t),
          (this.z += (e.z - this.z) * t),
          (this.w += (e.w - this.w) * t),
          this
        );
      }
      lerpVectors(e, t, n) {
        return (
          (this.x = e.x + (t.x - e.x) * n),
          (this.y = e.y + (t.y - e.y) * n),
          (this.z = e.z + (t.z - e.z) * n),
          (this.w = e.w + (t.w - e.w) * n),
          this
        );
      }
      equals(e) {
        return (
          e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w
        );
      }
      fromArray(e, t = 0) {
        return (
          (this.x = e[t]),
          (this.y = e[t + 1]),
          (this.z = e[t + 2]),
          (this.w = e[t + 3]),
          this
        );
      }
      toArray(e = [], t = 0) {
        return (
          (e[t] = this.x),
          (e[t + 1] = this.y),
          (e[t + 2] = this.z),
          (e[t + 3] = this.w),
          e
        );
      }
      fromBufferAttribute(e, t) {
        return (
          (this.x = e.getX(t)),
          (this.y = e.getY(t)),
          (this.z = e.getZ(t)),
          (this.w = e.getW(t)),
          this
        );
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          (this.w = Math.random()),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z, yield this.w);
      }
    },
    Va = class extends Jn {
      constructor(e = 1, t = 1, n = {}) {
        (super(),
          (n = Object.assign(
            {
              generateMipmaps: !1,
              internalFormat: null,
              minFilter: vn,
              depthBuffer: !0,
              stencilBuffer: !1,
              resolveDepthBuffer: !0,
              resolveStencilBuffer: !0,
              depthTexture: null,
              samples: 0,
              count: 1,
              depth: 1,
              multiview: !1,
            },
            n,
          )),
          (this.isRenderTarget = !0),
          (this.width = e),
          (this.height = t),
          (this.depth = n.depth),
          (this.scissor = new vt(0, 0, e, t)),
          (this.scissorTest = !1),
          (this.viewport = new vt(0, 0, e, t)));
        let s = { width: e, height: t, depth: n.depth },
          r = new Zt(s);
        this.textures = [];
        let a = n.count;
        for (let o = 0; o < a; o++)
          ((this.textures[o] = r.clone()),
            (this.textures[o].isRenderTargetTexture = !0),
            (this.textures[o].renderTarget = this));
        (this._setTextureOptions(n),
          (this.depthBuffer = n.depthBuffer),
          (this.stencilBuffer = n.stencilBuffer),
          (this.resolveDepthBuffer = n.resolveDepthBuffer),
          (this.resolveStencilBuffer = n.resolveStencilBuffer),
          (this._depthTexture = null),
          (this.depthTexture = n.depthTexture),
          (this.samples = n.samples),
          (this.multiview = n.multiview));
      }
      _setTextureOptions(e = {}) {
        let t = {
          minFilter: vn,
          generateMipmaps: !1,
          flipY: !1,
          internalFormat: null,
        };
        (e.mapping !== void 0 && (t.mapping = e.mapping),
          e.wrapS !== void 0 && (t.wrapS = e.wrapS),
          e.wrapT !== void 0 && (t.wrapT = e.wrapT),
          e.wrapR !== void 0 && (t.wrapR = e.wrapR),
          e.magFilter !== void 0 && (t.magFilter = e.magFilter),
          e.minFilter !== void 0 && (t.minFilter = e.minFilter),
          e.format !== void 0 && (t.format = e.format),
          e.type !== void 0 && (t.type = e.type),
          e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy),
          e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace),
          e.flipY !== void 0 && (t.flipY = e.flipY),
          e.generateMipmaps !== void 0 &&
            (t.generateMipmaps = e.generateMipmaps),
          e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat));
        for (let n = 0; n < this.textures.length; n++)
          this.textures[n].setValues(t);
      }
      get texture() {
        return this.textures[0];
      }
      set texture(e) {
        this.textures[0] = e;
      }
      set depthTexture(e) {
        (this._depthTexture !== null &&
          (this._depthTexture.renderTarget = null),
          e !== null && (e.renderTarget = this),
          (this._depthTexture = e));
      }
      get depthTexture() {
        return this._depthTexture;
      }
      setSize(e, t, n = 1) {
        if (this.width !== e || this.height !== t || this.depth !== n) {
          ((this.width = e), (this.height = t), (this.depth = n));
          for (let s = 0, r = this.textures.length; s < r; s++)
            ((this.textures[s].image.width = e),
              (this.textures[s].image.height = t),
              (this.textures[s].image.depth = n),
              (this.textures[s].isArrayTexture =
                this.textures[s].image.depth > 1));
          this.dispose();
        }
        (this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        ((this.width = e.width),
          (this.height = e.height),
          (this.depth = e.depth),
          this.scissor.copy(e.scissor),
          (this.scissorTest = e.scissorTest),
          this.viewport.copy(e.viewport),
          (this.textures.length = 0));
        for (let t = 0, n = e.textures.length; t < n; t++) {
          ((this.textures[t] = e.textures[t].clone()),
            (this.textures[t].isRenderTargetTexture = !0),
            (this.textures[t].renderTarget = this));
          let s = Object.assign({}, e.textures[t].image);
          this.textures[t].source = new ys(s);
        }
        return (
          (this.depthBuffer = e.depthBuffer),
          (this.stencilBuffer = e.stencilBuffer),
          (this.resolveDepthBuffer = e.resolveDepthBuffer),
          (this.resolveStencilBuffer = e.resolveStencilBuffer),
          e.depthTexture !== null &&
            (this.depthTexture = e.depthTexture.clone()),
          (this.samples = e.samples),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    An = class extends Va {
      constructor(e = 1, t = 1, n = {}) {
        (super(e, t, n), (this.isWebGLRenderTarget = !0));
      }
    },
    cr = class extends Zt {
      constructor(e = null, t = 1, n = 1, s = 1) {
        (super(null),
          (this.isDataArrayTexture = !0),
          (this.image = { data: e, width: t, height: n, depth: s }),
          (this.magFilter = un),
          (this.minFilter = un),
          (this.wrapR = li),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1),
          (this.layerUpdates = new Set()));
      }
      addLayerUpdate(e) {
        this.layerUpdates.add(e);
      }
      clearLayerUpdates() {
        this.layerUpdates.clear();
      }
    };
  var Ha = class extends Zt {
    constructor(e = null, t = 1, n = 1, s = 1) {
      (super(null),
        (this.isData3DTexture = !0),
        (this.image = { data: e, width: t, height: n, depth: s }),
        (this.magFilter = un),
        (this.minFilter = un),
        (this.wrapR = li),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var Cn = class {
      constructor(
        e = new D(1 / 0, 1 / 0, 1 / 0),
        t = new D(-1 / 0, -1 / 0, -1 / 0),
      ) {
        ((this.isBox3 = !0), (this.min = e), (this.max = t));
      }
      set(e, t) {
        return (this.min.copy(e), this.max.copy(t), this);
      }
      setFromArray(e) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t += 3)
          this.expandByPoint(mn.fromArray(e, t));
        return this;
      }
      setFromBufferAttribute(e) {
        this.makeEmpty();
        for (let t = 0, n = e.count; t < n; t++)
          this.expandByPoint(mn.fromBufferAttribute(e, t));
        return this;
      }
      setFromPoints(e) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
        return this;
      }
      setFromCenterAndSize(e, t) {
        let n = mn.copy(t).multiplyScalar(0.5);
        return (this.min.copy(e).sub(n), this.max.copy(e).add(n), this);
      }
      setFromObject(e, t = !1) {
        return (this.makeEmpty(), this.expandByObject(e, t));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return (this.min.copy(e.min), this.max.copy(e.max), this);
      }
      makeEmpty() {
        return (
          (this.min.x = this.min.y = this.min.z = 1 / 0),
          (this.max.x = this.max.y = this.max.z = -1 / 0),
          this
        );
      }
      isEmpty() {
        return (
          this.max.x < this.min.x ||
          this.max.y < this.min.y ||
          this.max.z < this.min.z
        );
      }
      getCenter(e) {
        return this.isEmpty()
          ? e.set(0, 0, 0)
          : e.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(e) {
        return this.isEmpty()
          ? e.set(0, 0, 0)
          : e.subVectors(this.max, this.min);
      }
      expandByPoint(e) {
        return (this.min.min(e), this.max.max(e), this);
      }
      expandByVector(e) {
        return (this.min.sub(e), this.max.add(e), this);
      }
      expandByScalar(e) {
        return (this.min.addScalar(-e), this.max.addScalar(e), this);
      }
      expandByObject(e, t = !1) {
        e.updateWorldMatrix(!1, !1);
        let n = e.geometry;
        if (n !== void 0) {
          let r = n.getAttribute("position");
          if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0)
            for (let a = 0, o = r.count; a < o; a++)
              (e.isMesh === !0
                ? e.getVertexPosition(a, mn)
                : mn.fromBufferAttribute(r, a),
                mn.applyMatrix4(e.matrixWorld),
                this.expandByPoint(mn));
          else
            (e.boundingBox !== void 0
              ? (e.boundingBox === null && e.computeBoundingBox(),
                oa.copy(e.boundingBox))
              : (n.boundingBox === null && n.computeBoundingBox(),
                oa.copy(n.boundingBox)),
              oa.applyMatrix4(e.matrixWorld),
              this.union(oa));
        }
        let s = e.children;
        for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
        return this;
      }
      containsPoint(e) {
        return (
          e.x >= this.min.x &&
          e.x <= this.max.x &&
          e.y >= this.min.y &&
          e.y <= this.max.y &&
          e.z >= this.min.z &&
          e.z <= this.max.z
        );
      }
      containsBox(e) {
        return (
          this.min.x <= e.min.x &&
          e.max.x <= this.max.x &&
          this.min.y <= e.min.y &&
          e.max.y <= this.max.y &&
          this.min.z <= e.min.z &&
          e.max.z <= this.max.z
        );
      }
      getParameter(e, t) {
        return t.set(
          (e.x - this.min.x) / (this.max.x - this.min.x),
          (e.y - this.min.y) / (this.max.y - this.min.y),
          (e.z - this.min.z) / (this.max.z - this.min.z),
        );
      }
      intersectsBox(e) {
        return (
          e.max.x >= this.min.x &&
          e.min.x <= this.max.x &&
          e.max.y >= this.min.y &&
          e.min.y <= this.max.y &&
          e.max.z >= this.min.z &&
          e.min.z <= this.max.z
        );
      }
      intersectsSphere(e) {
        return (
          this.clampPoint(e.center, mn),
          mn.distanceToSquared(e.center) <= e.radius * e.radius
        );
      }
      intersectsPlane(e) {
        let t, n;
        return (
          e.normal.x > 0
            ? ((t = e.normal.x * this.min.x), (n = e.normal.x * this.max.x))
            : ((t = e.normal.x * this.max.x), (n = e.normal.x * this.min.x)),
          e.normal.y > 0
            ? ((t += e.normal.y * this.min.y), (n += e.normal.y * this.max.y))
            : ((t += e.normal.y * this.max.y), (n += e.normal.y * this.min.y)),
          e.normal.z > 0
            ? ((t += e.normal.z * this.min.z), (n += e.normal.z * this.max.z))
            : ((t += e.normal.z * this.max.z), (n += e.normal.z * this.min.z)),
          t <= -e.constant && n >= -e.constant
        );
      }
      intersectsTriangle(e) {
        if (this.isEmpty()) return !1;
        (this.getCenter(Ks),
          la.subVectors(this.max, Ks),
          rs.subVectors(e.a, Ks),
          as.subVectors(e.b, Ks),
          os.subVectors(e.c, Ks),
          ni.subVectors(as, rs),
          ii.subVectors(os, as),
          Ei.subVectors(rs, os));
        let t = [
          0,
          -ni.z,
          ni.y,
          0,
          -ii.z,
          ii.y,
          0,
          -Ei.z,
          Ei.y,
          ni.z,
          0,
          -ni.x,
          ii.z,
          0,
          -ii.x,
          Ei.z,
          0,
          -Ei.x,
          -ni.y,
          ni.x,
          0,
          -ii.y,
          ii.x,
          0,
          -Ei.y,
          Ei.x,
          0,
        ];
        return !Dl(t, rs, as, os, la) ||
          ((t = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Dl(t, rs, as, os, la))
          ? !1
          : (ca.crossVectors(ni, ii),
            (t = [ca.x, ca.y, ca.z]),
            Dl(t, rs, as, os, la));
      }
      clampPoint(e, t) {
        return t.copy(e).clamp(this.min, this.max);
      }
      distanceToPoint(e) {
        return this.clampPoint(e, mn).distanceTo(e);
      }
      getBoundingSphere(e) {
        return (
          this.isEmpty()
            ? e.makeEmpty()
            : (this.getCenter(e.center),
              (e.radius = this.getSize(mn).length() * 0.5)),
          e
        );
      }
      intersect(e) {
        return (
          this.min.max(e.min),
          this.max.min(e.max),
          this.isEmpty() && this.makeEmpty(),
          this
        );
      }
      union(e) {
        return (this.min.min(e.min), this.max.max(e.max), this);
      }
      applyMatrix4(e) {
        return this.isEmpty()
          ? this
          : (kn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
            kn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
            kn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
            kn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
            kn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
            kn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
            kn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
            kn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
            this.setFromPoints(kn),
            this);
      }
      translate(e) {
        return (this.min.add(e), this.max.add(e), this);
      }
      equals(e) {
        return e.min.equals(this.min) && e.max.equals(this.max);
      }
      toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
      }
      fromJSON(e) {
        return (this.min.fromArray(e.min), this.max.fromArray(e.max), this);
      }
    },
    kn = [
      new D(),
      new D(),
      new D(),
      new D(),
      new D(),
      new D(),
      new D(),
      new D(),
    ],
    mn = new D(),
    oa = new Cn(),
    rs = new D(),
    as = new D(),
    os = new D(),
    ni = new D(),
    ii = new D(),
    Ei = new D(),
    Ks = new D(),
    la = new D(),
    ca = new D(),
    Ai = new D();
  function Dl(i, e, t, n, s) {
    for (let r = 0, a = i.length - 3; r <= a; r += 3) {
      Ai.fromArray(i, r);
      let o =
          s.x * Math.abs(Ai.x) + s.y * Math.abs(Ai.y) + s.z * Math.abs(Ai.z),
        l = e.dot(Ai),
        c = t.dot(Ai),
        h = n.dot(Ai);
      if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return !1;
    }
    return !0;
  }
  var Qd = new Cn(),
    js = new D(),
    Ul = new D(),
    Ni = class {
      constructor(e = new D(), t = -1) {
        ((this.isSphere = !0), (this.center = e), (this.radius = t));
      }
      set(e, t) {
        return (this.center.copy(e), (this.radius = t), this);
      }
      setFromPoints(e, t) {
        let n = this.center;
        t !== void 0 ? n.copy(t) : Qd.setFromPoints(e).getCenter(n);
        let s = 0;
        for (let r = 0, a = e.length; r < a; r++)
          s = Math.max(s, n.distanceToSquared(e[r]));
        return ((this.radius = Math.sqrt(s)), this);
      }
      copy(e) {
        return (this.center.copy(e.center), (this.radius = e.radius), this);
      }
      isEmpty() {
        return this.radius < 0;
      }
      makeEmpty() {
        return (this.center.set(0, 0, 0), (this.radius = -1), this);
      }
      containsPoint(e) {
        return e.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      distanceToPoint(e) {
        return e.distanceTo(this.center) - this.radius;
      }
      intersectsSphere(e) {
        let t = this.radius + e.radius;
        return e.center.distanceToSquared(this.center) <= t * t;
      }
      intersectsBox(e) {
        return e.intersectsSphere(this);
      }
      intersectsPlane(e) {
        return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
      }
      clampPoint(e, t) {
        let n = this.center.distanceToSquared(e);
        return (
          t.copy(e),
          n > this.radius * this.radius &&
            (t.sub(this.center).normalize(),
            t.multiplyScalar(this.radius).add(this.center)),
          t
        );
      }
      getBoundingBox(e) {
        return this.isEmpty()
          ? (e.makeEmpty(), e)
          : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
      }
      applyMatrix4(e) {
        return (
          this.center.applyMatrix4(e),
          (this.radius = this.radius * e.getMaxScaleOnAxis()),
          this
        );
      }
      translate(e) {
        return (this.center.add(e), this);
      }
      expandByPoint(e) {
        if (this.isEmpty())
          return (this.center.copy(e), (this.radius = 0), this);
        js.subVectors(e, this.center);
        let t = js.lengthSq();
        if (t > this.radius * this.radius) {
          let n = Math.sqrt(t),
            s = (n - this.radius) * 0.5;
          (this.center.addScaledVector(js, s / n), (this.radius += s));
        }
        return this;
      }
      union(e) {
        return e.isEmpty()
          ? this
          : this.isEmpty()
            ? (this.copy(e), this)
            : (this.center.equals(e.center) === !0
                ? (this.radius = Math.max(this.radius, e.radius))
                : (Ul.subVectors(e.center, this.center).setLength(e.radius),
                  this.expandByPoint(js.copy(e.center).add(Ul)),
                  this.expandByPoint(js.copy(e.center).sub(Ul))),
              this);
      }
      equals(e) {
        return e.center.equals(this.center) && e.radius === this.radius;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        return { radius: this.radius, center: this.center.toArray() };
      }
      fromJSON(e) {
        return (
          (this.radius = e.radius),
          this.center.fromArray(e.center),
          this
        );
      }
    },
    Vn = new D(),
    Nl = new D(),
    ha = new D(),
    si = new D(),
    Fl = new D(),
    ua = new D(),
    Ol = new D(),
    Ms = class {
      constructor(e = new D(), t = new D(0, 0, -1)) {
        ((this.origin = e), (this.direction = t));
      }
      set(e, t) {
        return (this.origin.copy(e), this.direction.copy(t), this);
      }
      copy(e) {
        return (
          this.origin.copy(e.origin),
          this.direction.copy(e.direction),
          this
        );
      }
      at(e, t) {
        return t.copy(this.origin).addScaledVector(this.direction, e);
      }
      lookAt(e) {
        return (this.direction.copy(e).sub(this.origin).normalize(), this);
      }
      recast(e) {
        return (this.origin.copy(this.at(e, Vn)), this);
      }
      closestPointToPoint(e, t) {
        t.subVectors(e, this.origin);
        let n = t.dot(this.direction);
        return n < 0
          ? t.copy(this.origin)
          : t.copy(this.origin).addScaledVector(this.direction, n);
      }
      distanceToPoint(e) {
        return Math.sqrt(this.distanceSqToPoint(e));
      }
      distanceSqToPoint(e) {
        let t = Vn.subVectors(e, this.origin).dot(this.direction);
        return t < 0
          ? this.origin.distanceToSquared(e)
          : (Vn.copy(this.origin).addScaledVector(this.direction, t),
            Vn.distanceToSquared(e));
      }
      distanceSqToSegment(e, t, n, s) {
        (Nl.copy(e).add(t).multiplyScalar(0.5),
          ha.copy(t).sub(e).normalize(),
          si.copy(this.origin).sub(Nl));
        let r = e.distanceTo(t) * 0.5,
          a = -this.direction.dot(ha),
          o = si.dot(this.direction),
          l = -si.dot(ha),
          c = si.lengthSq(),
          h = Math.abs(1 - a * a),
          u,
          f,
          p,
          g;
        if (h > 0)
          if (((u = a * l - o), (f = a * o - l), (g = r * h), u >= 0))
            if (f >= -g)
              if (f <= g) {
                let _ = 1 / h;
                ((u *= _),
                  (f *= _),
                  (p = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * l) + c));
              } else
                ((f = r),
                  (u = Math.max(0, -(a * f + o))),
                  (p = -u * u + f * (f + 2 * l) + c));
            else
              ((f = -r),
                (u = Math.max(0, -(a * f + o))),
                (p = -u * u + f * (f + 2 * l) + c));
          else
            f <= -g
              ? ((u = Math.max(0, -(-a * r + o))),
                (f = u > 0 ? -r : Math.min(Math.max(-r, -l), r)),
                (p = -u * u + f * (f + 2 * l) + c))
              : f <= g
                ? ((u = 0),
                  (f = Math.min(Math.max(-r, -l), r)),
                  (p = f * (f + 2 * l) + c))
                : ((u = Math.max(0, -(a * r + o))),
                  (f = u > 0 ? r : Math.min(Math.max(-r, -l), r)),
                  (p = -u * u + f * (f + 2 * l) + c));
        else
          ((f = a > 0 ? -r : r),
            (u = Math.max(0, -(a * f + o))),
            (p = -u * u + f * (f + 2 * l) + c));
        return (
          n && n.copy(this.origin).addScaledVector(this.direction, u),
          s && s.copy(Nl).addScaledVector(ha, f),
          p
        );
      }
      intersectSphere(e, t) {
        Vn.subVectors(e.center, this.origin);
        let n = Vn.dot(this.direction),
          s = Vn.dot(Vn) - n * n,
          r = e.radius * e.radius;
        if (s > r) return null;
        let a = Math.sqrt(r - s),
          o = n - a,
          l = n + a;
        return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
      }
      intersectsSphere(e) {
        return e.radius < 0
          ? !1
          : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
      }
      distanceToPlane(e) {
        let t = e.normal.dot(this.direction);
        if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
        let n = -(this.origin.dot(e.normal) + e.constant) / t;
        return n >= 0 ? n : null;
      }
      intersectPlane(e, t) {
        let n = this.distanceToPlane(e);
        return n === null ? null : this.at(n, t);
      }
      intersectsPlane(e) {
        let t = e.distanceToPoint(this.origin);
        return t === 0 || e.normal.dot(this.direction) * t < 0;
      }
      intersectBox(e, t) {
        let n,
          s,
          r,
          a,
          o,
          l,
          c = 1 / this.direction.x,
          h = 1 / this.direction.y,
          u = 1 / this.direction.z,
          f = this.origin;
        return (
          c >= 0
            ? ((n = (e.min.x - f.x) * c), (s = (e.max.x - f.x) * c))
            : ((n = (e.max.x - f.x) * c), (s = (e.min.x - f.x) * c)),
          h >= 0
            ? ((r = (e.min.y - f.y) * h), (a = (e.max.y - f.y) * h))
            : ((r = (e.max.y - f.y) * h), (a = (e.min.y - f.y) * h)),
          n > a ||
          r > s ||
          ((r > n || isNaN(n)) && (n = r),
          (a < s || isNaN(s)) && (s = a),
          u >= 0
            ? ((o = (e.min.z - f.z) * u), (l = (e.max.z - f.z) * u))
            : ((o = (e.max.z - f.z) * u), (l = (e.min.z - f.z) * u)),
          n > l || o > s) ||
          ((o > n || n !== n) && (n = o), (l < s || s !== s) && (s = l), s < 0)
            ? null
            : this.at(n >= 0 ? n : s, t)
        );
      }
      intersectsBox(e) {
        return this.intersectBox(e, Vn) !== null;
      }
      intersectTriangle(e, t, n, s, r) {
        (Fl.subVectors(t, e), ua.subVectors(n, e), Ol.crossVectors(Fl, ua));
        let a = this.direction.dot(Ol),
          o;
        if (a > 0) {
          if (s) return null;
          o = 1;
        } else if (a < 0) ((o = -1), (a = -a));
        else return null;
        si.subVectors(this.origin, e);
        let l = o * this.direction.dot(ua.crossVectors(si, ua));
        if (l < 0) return null;
        let c = o * this.direction.dot(Fl.cross(si));
        if (c < 0 || l + c > a) return null;
        let h = -o * si.dot(Ol);
        return h < 0 ? null : this.at(h / a, r);
      }
      applyMatrix4(e) {
        return (
          this.origin.applyMatrix4(e),
          this.direction.transformDirection(e),
          this
        );
      }
      equals(e) {
        return (
          e.origin.equals(this.origin) && e.direction.equals(this.direction)
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    ut = class i {
      constructor(e, t, n, s, r, a, o, l, c, h, u, f, p, g, _, m) {
        ((i.prototype.isMatrix4 = !0),
          (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
          e !== void 0 &&
            this.set(e, t, n, s, r, a, o, l, c, h, u, f, p, g, _, m));
      }
      set(e, t, n, s, r, a, o, l, c, h, u, f, p, g, _, m) {
        let d = this.elements;
        return (
          (d[0] = e),
          (d[4] = t),
          (d[8] = n),
          (d[12] = s),
          (d[1] = r),
          (d[5] = a),
          (d[9] = o),
          (d[13] = l),
          (d[2] = c),
          (d[6] = h),
          (d[10] = u),
          (d[14] = f),
          (d[3] = p),
          (d[7] = g),
          (d[11] = _),
          (d[15] = m),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      clone() {
        return new i().fromArray(this.elements);
      }
      copy(e) {
        let t = this.elements,
          n = e.elements;
        return (
          (t[0] = n[0]),
          (t[1] = n[1]),
          (t[2] = n[2]),
          (t[3] = n[3]),
          (t[4] = n[4]),
          (t[5] = n[5]),
          (t[6] = n[6]),
          (t[7] = n[7]),
          (t[8] = n[8]),
          (t[9] = n[9]),
          (t[10] = n[10]),
          (t[11] = n[11]),
          (t[12] = n[12]),
          (t[13] = n[13]),
          (t[14] = n[14]),
          (t[15] = n[15]),
          this
        );
      }
      copyPosition(e) {
        let t = this.elements,
          n = e.elements;
        return ((t[12] = n[12]), (t[13] = n[13]), (t[14] = n[14]), this);
      }
      setFromMatrix3(e) {
        let t = e.elements;
        return (
          this.set(
            t[0],
            t[3],
            t[6],
            0,
            t[1],
            t[4],
            t[7],
            0,
            t[2],
            t[5],
            t[8],
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      extractBasis(e, t, n) {
        return (
          e.setFromMatrixColumn(this, 0),
          t.setFromMatrixColumn(this, 1),
          n.setFromMatrixColumn(this, 2),
          this
        );
      }
      makeBasis(e, t, n) {
        return (
          this.set(
            e.x,
            t.x,
            n.x,
            0,
            e.y,
            t.y,
            n.y,
            0,
            e.z,
            t.z,
            n.z,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      extractRotation(e) {
        let t = this.elements,
          n = e.elements,
          s = 1 / ls.setFromMatrixColumn(e, 0).length(),
          r = 1 / ls.setFromMatrixColumn(e, 1).length(),
          a = 1 / ls.setFromMatrixColumn(e, 2).length();
        return (
          (t[0] = n[0] * s),
          (t[1] = n[1] * s),
          (t[2] = n[2] * s),
          (t[3] = 0),
          (t[4] = n[4] * r),
          (t[5] = n[5] * r),
          (t[6] = n[6] * r),
          (t[7] = 0),
          (t[8] = n[8] * a),
          (t[9] = n[9] * a),
          (t[10] = n[10] * a),
          (t[11] = 0),
          (t[12] = 0),
          (t[13] = 0),
          (t[14] = 0),
          (t[15] = 1),
          this
        );
      }
      makeRotationFromEuler(e) {
        let t = this.elements,
          n = e.x,
          s = e.y,
          r = e.z,
          a = Math.cos(n),
          o = Math.sin(n),
          l = Math.cos(s),
          c = Math.sin(s),
          h = Math.cos(r),
          u = Math.sin(r);
        if (e.order === "XYZ") {
          let f = a * h,
            p = a * u,
            g = o * h,
            _ = o * u;
          ((t[0] = l * h),
            (t[4] = -l * u),
            (t[8] = c),
            (t[1] = p + g * c),
            (t[5] = f - _ * c),
            (t[9] = -o * l),
            (t[2] = _ - f * c),
            (t[6] = g + p * c),
            (t[10] = a * l));
        } else if (e.order === "YXZ") {
          let f = l * h,
            p = l * u,
            g = c * h,
            _ = c * u;
          ((t[0] = f + _ * o),
            (t[4] = g * o - p),
            (t[8] = a * c),
            (t[1] = a * u),
            (t[5] = a * h),
            (t[9] = -o),
            (t[2] = p * o - g),
            (t[6] = _ + f * o),
            (t[10] = a * l));
        } else if (e.order === "ZXY") {
          let f = l * h,
            p = l * u,
            g = c * h,
            _ = c * u;
          ((t[0] = f - _ * o),
            (t[4] = -a * u),
            (t[8] = g + p * o),
            (t[1] = p + g * o),
            (t[5] = a * h),
            (t[9] = _ - f * o),
            (t[2] = -a * c),
            (t[6] = o),
            (t[10] = a * l));
        } else if (e.order === "ZYX") {
          let f = a * h,
            p = a * u,
            g = o * h,
            _ = o * u;
          ((t[0] = l * h),
            (t[4] = g * c - p),
            (t[8] = f * c + _),
            (t[1] = l * u),
            (t[5] = _ * c + f),
            (t[9] = p * c - g),
            (t[2] = -c),
            (t[6] = o * l),
            (t[10] = a * l));
        } else if (e.order === "YZX") {
          let f = a * l,
            p = a * c,
            g = o * l,
            _ = o * c;
          ((t[0] = l * h),
            (t[4] = _ - f * u),
            (t[8] = g * u + p),
            (t[1] = u),
            (t[5] = a * h),
            (t[9] = -o * h),
            (t[2] = -c * h),
            (t[6] = p * u + g),
            (t[10] = f - _ * u));
        } else if (e.order === "XZY") {
          let f = a * l,
            p = a * c,
            g = o * l,
            _ = o * c;
          ((t[0] = l * h),
            (t[4] = -u),
            (t[8] = c * h),
            (t[1] = f * u + _),
            (t[5] = a * h),
            (t[9] = p * u - g),
            (t[2] = g * u - p),
            (t[6] = o * h),
            (t[10] = _ * u + f));
        }
        return (
          (t[3] = 0),
          (t[7] = 0),
          (t[11] = 0),
          (t[12] = 0),
          (t[13] = 0),
          (t[14] = 0),
          (t[15] = 1),
          this
        );
      }
      makeRotationFromQuaternion(e) {
        return this.compose(ef, e, tf);
      }
      lookAt(e, t, n) {
        let s = this.elements;
        return (
          en.subVectors(e, t),
          en.lengthSq() === 0 && (en.z = 1),
          en.normalize(),
          ri.crossVectors(n, en),
          ri.lengthSq() === 0 &&
            (Math.abs(n.z) === 1 ? (en.x += 1e-4) : (en.z += 1e-4),
            en.normalize(),
            ri.crossVectors(n, en)),
          ri.normalize(),
          da.crossVectors(en, ri),
          (s[0] = ri.x),
          (s[4] = da.x),
          (s[8] = en.x),
          (s[1] = ri.y),
          (s[5] = da.y),
          (s[9] = en.y),
          (s[2] = ri.z),
          (s[6] = da.z),
          (s[10] = en.z),
          this
        );
      }
      multiply(e) {
        return this.multiplyMatrices(this, e);
      }
      premultiply(e) {
        return this.multiplyMatrices(e, this);
      }
      multiplyMatrices(e, t) {
        let n = e.elements,
          s = t.elements,
          r = this.elements,
          a = n[0],
          o = n[4],
          l = n[8],
          c = n[12],
          h = n[1],
          u = n[5],
          f = n[9],
          p = n[13],
          g = n[2],
          _ = n[6],
          m = n[10],
          d = n[14],
          T = n[3],
          S = n[7],
          v = n[11],
          C = n[15],
          E = s[0],
          I = s[4],
          L = s[8],
          b = s[12],
          y = s[1],
          R = s[5],
          O = s[9],
          B = s[13],
          H = s[2],
          X = s[6],
          G = s[10],
          ee = s[14],
          V = s[3],
          he = s[7],
          ue = s[11],
          _e = s[15];
        return (
          (r[0] = a * E + o * y + l * H + c * V),
          (r[4] = a * I + o * R + l * X + c * he),
          (r[8] = a * L + o * O + l * G + c * ue),
          (r[12] = a * b + o * B + l * ee + c * _e),
          (r[1] = h * E + u * y + f * H + p * V),
          (r[5] = h * I + u * R + f * X + p * he),
          (r[9] = h * L + u * O + f * G + p * ue),
          (r[13] = h * b + u * B + f * ee + p * _e),
          (r[2] = g * E + _ * y + m * H + d * V),
          (r[6] = g * I + _ * R + m * X + d * he),
          (r[10] = g * L + _ * O + m * G + d * ue),
          (r[14] = g * b + _ * B + m * ee + d * _e),
          (r[3] = T * E + S * y + v * H + C * V),
          (r[7] = T * I + S * R + v * X + C * he),
          (r[11] = T * L + S * O + v * G + C * ue),
          (r[15] = T * b + S * B + v * ee + C * _e),
          this
        );
      }
      multiplyScalar(e) {
        let t = this.elements;
        return (
          (t[0] *= e),
          (t[4] *= e),
          (t[8] *= e),
          (t[12] *= e),
          (t[1] *= e),
          (t[5] *= e),
          (t[9] *= e),
          (t[13] *= e),
          (t[2] *= e),
          (t[6] *= e),
          (t[10] *= e),
          (t[14] *= e),
          (t[3] *= e),
          (t[7] *= e),
          (t[11] *= e),
          (t[15] *= e),
          this
        );
      }
      determinant() {
        let e = this.elements,
          t = e[0],
          n = e[4],
          s = e[8],
          r = e[12],
          a = e[1],
          o = e[5],
          l = e[9],
          c = e[13],
          h = e[2],
          u = e[6],
          f = e[10],
          p = e[14],
          g = e[3],
          _ = e[7],
          m = e[11],
          d = e[15];
        return (
          g *
            (+r * l * u -
              s * c * u -
              r * o * f +
              n * c * f +
              s * o * p -
              n * l * p) +
          _ *
            (+t * l * p -
              t * c * f +
              r * a * f -
              s * a * p +
              s * c * h -
              r * l * h) +
          m *
            (+t * c * u -
              t * o * p -
              r * a * u +
              n * a * p +
              r * o * h -
              n * c * h) +
          d *
            (-s * o * h -
              t * l * u +
              t * o * f +
              s * a * u -
              n * a * f +
              n * l * h)
        );
      }
      transpose() {
        let e = this.elements,
          t;
        return (
          (t = e[1]),
          (e[1] = e[4]),
          (e[4] = t),
          (t = e[2]),
          (e[2] = e[8]),
          (e[8] = t),
          (t = e[6]),
          (e[6] = e[9]),
          (e[9] = t),
          (t = e[3]),
          (e[3] = e[12]),
          (e[12] = t),
          (t = e[7]),
          (e[7] = e[13]),
          (e[13] = t),
          (t = e[11]),
          (e[11] = e[14]),
          (e[14] = t),
          this
        );
      }
      setPosition(e, t, n) {
        let s = this.elements;
        return (
          e.isVector3
            ? ((s[12] = e.x), (s[13] = e.y), (s[14] = e.z))
            : ((s[12] = e), (s[13] = t), (s[14] = n)),
          this
        );
      }
      invert() {
        let e = this.elements,
          t = e[0],
          n = e[1],
          s = e[2],
          r = e[3],
          a = e[4],
          o = e[5],
          l = e[6],
          c = e[7],
          h = e[8],
          u = e[9],
          f = e[10],
          p = e[11],
          g = e[12],
          _ = e[13],
          m = e[14],
          d = e[15],
          T =
            u * m * c -
            _ * f * c +
            _ * l * p -
            o * m * p -
            u * l * d +
            o * f * d,
          S =
            g * f * c -
            h * m * c -
            g * l * p +
            a * m * p +
            h * l * d -
            a * f * d,
          v =
            h * _ * c -
            g * u * c +
            g * o * p -
            a * _ * p -
            h * o * d +
            a * u * d,
          C =
            g * u * l -
            h * _ * l -
            g * o * f +
            a * _ * f +
            h * o * m -
            a * u * m,
          E = t * T + n * S + s * v + r * C;
        if (E === 0)
          return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let I = 1 / E;
        return (
          (e[0] = T * I),
          (e[1] =
            (_ * f * r -
              u * m * r -
              _ * s * p +
              n * m * p +
              u * s * d -
              n * f * d) *
            I),
          (e[2] =
            (o * m * r -
              _ * l * r +
              _ * s * c -
              n * m * c -
              o * s * d +
              n * l * d) *
            I),
          (e[3] =
            (u * l * r -
              o * f * r -
              u * s * c +
              n * f * c +
              o * s * p -
              n * l * p) *
            I),
          (e[4] = S * I),
          (e[5] =
            (h * m * r -
              g * f * r +
              g * s * p -
              t * m * p -
              h * s * d +
              t * f * d) *
            I),
          (e[6] =
            (g * l * r -
              a * m * r -
              g * s * c +
              t * m * c +
              a * s * d -
              t * l * d) *
            I),
          (e[7] =
            (a * f * r -
              h * l * r +
              h * s * c -
              t * f * c -
              a * s * p +
              t * l * p) *
            I),
          (e[8] = v * I),
          (e[9] =
            (g * u * r -
              h * _ * r -
              g * n * p +
              t * _ * p +
              h * n * d -
              t * u * d) *
            I),
          (e[10] =
            (a * _ * r -
              g * o * r +
              g * n * c -
              t * _ * c -
              a * n * d +
              t * o * d) *
            I),
          (e[11] =
            (h * o * r -
              a * u * r -
              h * n * c +
              t * u * c +
              a * n * p -
              t * o * p) *
            I),
          (e[12] = C * I),
          (e[13] =
            (h * _ * s -
              g * u * s +
              g * n * f -
              t * _ * f -
              h * n * m +
              t * u * m) *
            I),
          (e[14] =
            (g * o * s -
              a * _ * s -
              g * n * l +
              t * _ * l +
              a * n * m -
              t * o * m) *
            I),
          (e[15] =
            (a * u * s -
              h * o * s +
              h * n * l -
              t * u * l -
              a * n * f +
              t * o * f) *
            I),
          this
        );
      }
      scale(e) {
        let t = this.elements,
          n = e.x,
          s = e.y,
          r = e.z;
        return (
          (t[0] *= n),
          (t[4] *= s),
          (t[8] *= r),
          (t[1] *= n),
          (t[5] *= s),
          (t[9] *= r),
          (t[2] *= n),
          (t[6] *= s),
          (t[10] *= r),
          (t[3] *= n),
          (t[7] *= s),
          (t[11] *= r),
          this
        );
      }
      getMaxScaleOnAxis() {
        let e = this.elements,
          t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
          n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
          s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
        return Math.sqrt(Math.max(t, n, s));
      }
      makeTranslation(e, t, n) {
        return (
          e.isVector3
            ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1),
          this
        );
      }
      makeRotationX(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return (
          this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationY(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return (
          this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationZ(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return (
          this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationAxis(e, t) {
        let n = Math.cos(t),
          s = Math.sin(t),
          r = 1 - n,
          a = e.x,
          o = e.y,
          l = e.z,
          c = r * a,
          h = r * o;
        return (
          this.set(
            c * a + n,
            c * o - s * l,
            c * l + s * o,
            0,
            c * o + s * l,
            h * o + n,
            h * l - s * a,
            0,
            c * l - s * o,
            h * l + s * a,
            r * l * l + n,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      makeScale(e, t, n) {
        return (this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
      }
      makeShear(e, t, n, s, r, a) {
        return (this.set(1, n, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this);
      }
      compose(e, t, n) {
        let s = this.elements,
          r = t._x,
          a = t._y,
          o = t._z,
          l = t._w,
          c = r + r,
          h = a + a,
          u = o + o,
          f = r * c,
          p = r * h,
          g = r * u,
          _ = a * h,
          m = a * u,
          d = o * u,
          T = l * c,
          S = l * h,
          v = l * u,
          C = n.x,
          E = n.y,
          I = n.z;
        return (
          (s[0] = (1 - (_ + d)) * C),
          (s[1] = (p + v) * C),
          (s[2] = (g - S) * C),
          (s[3] = 0),
          (s[4] = (p - v) * E),
          (s[5] = (1 - (f + d)) * E),
          (s[6] = (m + T) * E),
          (s[7] = 0),
          (s[8] = (g + S) * I),
          (s[9] = (m - T) * I),
          (s[10] = (1 - (f + _)) * I),
          (s[11] = 0),
          (s[12] = e.x),
          (s[13] = e.y),
          (s[14] = e.z),
          (s[15] = 1),
          this
        );
      }
      decompose(e, t, n) {
        let s = this.elements,
          r = ls.set(s[0], s[1], s[2]).length(),
          a = ls.set(s[4], s[5], s[6]).length(),
          o = ls.set(s[8], s[9], s[10]).length();
        (this.determinant() < 0 && (r = -r),
          (e.x = s[12]),
          (e.y = s[13]),
          (e.z = s[14]),
          gn.copy(this));
        let c = 1 / r,
          h = 1 / a,
          u = 1 / o;
        return (
          (gn.elements[0] *= c),
          (gn.elements[1] *= c),
          (gn.elements[2] *= c),
          (gn.elements[4] *= h),
          (gn.elements[5] *= h),
          (gn.elements[6] *= h),
          (gn.elements[8] *= u),
          (gn.elements[9] *= u),
          (gn.elements[10] *= u),
          t.setFromRotationMatrix(gn),
          (n.x = r),
          (n.y = a),
          (n.z = o),
          this
        );
      }
      makePerspective(e, t, n, s, r, a, o = xn, l = !1) {
        let c = this.elements,
          h = (2 * r) / (t - e),
          u = (2 * r) / (n - s),
          f = (t + e) / (t - e),
          p = (n + s) / (n - s),
          g,
          _;
        if (l) ((g = r / (a - r)), (_ = (a * r) / (a - r)));
        else if (o === xn)
          ((g = -(a + r) / (a - r)), (_ = (-2 * a * r) / (a - r)));
        else if (o === or) ((g = -a / (a - r)), (_ = (-a * r) / (a - r)));
        else
          throw new Error(
            "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o,
          );
        return (
          (c[0] = h),
          (c[4] = 0),
          (c[8] = f),
          (c[12] = 0),
          (c[1] = 0),
          (c[5] = u),
          (c[9] = p),
          (c[13] = 0),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = g),
          (c[14] = _),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = -1),
          (c[15] = 0),
          this
        );
      }
      makeOrthographic(e, t, n, s, r, a, o = xn, l = !1) {
        let c = this.elements,
          h = 2 / (t - e),
          u = 2 / (n - s),
          f = -(t + e) / (t - e),
          p = -(n + s) / (n - s),
          g,
          _;
        if (l) ((g = 1 / (a - r)), (_ = a / (a - r)));
        else if (o === xn) ((g = -2 / (a - r)), (_ = -(a + r) / (a - r)));
        else if (o === or) ((g = -1 / (a - r)), (_ = -r / (a - r)));
        else
          throw new Error(
            "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o,
          );
        return (
          (c[0] = h),
          (c[4] = 0),
          (c[8] = 0),
          (c[12] = f),
          (c[1] = 0),
          (c[5] = u),
          (c[9] = 0),
          (c[13] = p),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = g),
          (c[14] = _),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = 0),
          (c[15] = 1),
          this
        );
      }
      equals(e) {
        let t = this.elements,
          n = e.elements;
        for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
        return this;
      }
      toArray(e = [], t = 0) {
        let n = this.elements;
        return (
          (e[t] = n[0]),
          (e[t + 1] = n[1]),
          (e[t + 2] = n[2]),
          (e[t + 3] = n[3]),
          (e[t + 4] = n[4]),
          (e[t + 5] = n[5]),
          (e[t + 6] = n[6]),
          (e[t + 7] = n[7]),
          (e[t + 8] = n[8]),
          (e[t + 9] = n[9]),
          (e[t + 10] = n[10]),
          (e[t + 11] = n[11]),
          (e[t + 12] = n[12]),
          (e[t + 13] = n[13]),
          (e[t + 14] = n[14]),
          (e[t + 15] = n[15]),
          e
        );
      }
    },
    ls = new D(),
    gn = new ut(),
    ef = new D(0, 0, 0),
    tf = new D(1, 1, 1),
    ri = new D(),
    da = new D(),
    en = new D(),
    Ah = new ut(),
    Ch = new $n(),
    yn = class i {
      constructor(e = 0, t = 0, n = 0, s = i.DEFAULT_ORDER) {
        ((this.isEuler = !0),
          (this._x = e),
          (this._y = t),
          (this._z = n),
          (this._order = s));
      }
      get x() {
        return this._x;
      }
      set x(e) {
        ((this._x = e), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(e) {
        ((this._y = e), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(e) {
        ((this._z = e), this._onChangeCallback());
      }
      get order() {
        return this._order;
      }
      set order(e) {
        ((this._order = e), this._onChangeCallback());
      }
      set(e, t, n, s = this._order) {
        return (
          (this._x = e),
          (this._y = t),
          (this._z = n),
          (this._order = s),
          this._onChangeCallback(),
          this
        );
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      copy(e) {
        return (
          (this._x = e._x),
          (this._y = e._y),
          (this._z = e._z),
          (this._order = e._order),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(e, t = this._order, n = !0) {
        let s = e.elements,
          r = s[0],
          a = s[4],
          o = s[8],
          l = s[1],
          c = s[5],
          h = s[9],
          u = s[2],
          f = s[6],
          p = s[10];
        switch (t) {
          case "XYZ":
            ((this._y = Math.asin(je(o, -1, 1))),
              Math.abs(o) < 0.9999999
                ? ((this._x = Math.atan2(-h, p)), (this._z = Math.atan2(-a, r)))
                : ((this._x = Math.atan2(f, c)), (this._z = 0)));
            break;
          case "YXZ":
            ((this._x = Math.asin(-je(h, -1, 1))),
              Math.abs(h) < 0.9999999
                ? ((this._y = Math.atan2(o, p)), (this._z = Math.atan2(l, c)))
                : ((this._y = Math.atan2(-u, r)), (this._z = 0)));
            break;
          case "ZXY":
            ((this._x = Math.asin(je(f, -1, 1))),
              Math.abs(f) < 0.9999999
                ? ((this._y = Math.atan2(-u, p)), (this._z = Math.atan2(-a, c)))
                : ((this._y = 0), (this._z = Math.atan2(l, r))));
            break;
          case "ZYX":
            ((this._y = Math.asin(-je(u, -1, 1))),
              Math.abs(u) < 0.9999999
                ? ((this._x = Math.atan2(f, p)), (this._z = Math.atan2(l, r)))
                : ((this._x = 0), (this._z = Math.atan2(-a, c))));
            break;
          case "YZX":
            ((this._z = Math.asin(je(l, -1, 1))),
              Math.abs(l) < 0.9999999
                ? ((this._x = Math.atan2(-h, c)), (this._y = Math.atan2(-u, r)))
                : ((this._x = 0), (this._y = Math.atan2(o, p))));
            break;
          case "XZY":
            ((this._z = Math.asin(-je(a, -1, 1))),
              Math.abs(a) < 0.9999999
                ? ((this._x = Math.atan2(f, c)), (this._y = Math.atan2(o, r)))
                : ((this._x = Math.atan2(-h, p)), (this._y = 0)));
            break;
          default:
            console.warn(
              "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
                t,
            );
        }
        return ((this._order = t), n === !0 && this._onChangeCallback(), this);
      }
      setFromQuaternion(e, t, n) {
        return (
          Ah.makeRotationFromQuaternion(e),
          this.setFromRotationMatrix(Ah, t, n)
        );
      }
      setFromVector3(e, t = this._order) {
        return this.set(e.x, e.y, e.z, t);
      }
      reorder(e) {
        return (Ch.setFromEuler(this), this.setFromQuaternion(Ch, e));
      }
      equals(e) {
        return (
          e._x === this._x &&
          e._y === this._y &&
          e._z === this._z &&
          e._order === this._order
        );
      }
      fromArray(e) {
        return (
          (this._x = e[0]),
          (this._y = e[1]),
          (this._z = e[2]),
          e[3] !== void 0 && (this._order = e[3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(e = [], t = 0) {
        return (
          (e[t] = this._x),
          (e[t + 1] = this._y),
          (e[t + 2] = this._z),
          (e[t + 3] = this._order),
          e
        );
      }
      _onChange(e) {
        return ((this._onChangeCallback = e), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._order);
      }
    };
  yn.DEFAULT_ORDER = "XYZ";
  var Ss = class {
      constructor() {
        this.mask = 1;
      }
      set(e) {
        this.mask = ((1 << e) | 0) >>> 0;
      }
      enable(e) {
        this.mask |= (1 << e) | 0;
      }
      enableAll() {
        this.mask = -1;
      }
      toggle(e) {
        this.mask ^= (1 << e) | 0;
      }
      disable(e) {
        this.mask &= ~((1 << e) | 0);
      }
      disableAll() {
        this.mask = 0;
      }
      test(e) {
        return (this.mask & e.mask) !== 0;
      }
      isEnabled(e) {
        return (this.mask & ((1 << e) | 0)) !== 0;
      }
    },
    nf = 0,
    Rh = new D(),
    cs = new $n(),
    Hn = new ut(),
    fa = new D(),
    Qs = new D(),
    sf = new D(),
    rf = new $n(),
    Ih = new D(1, 0, 0),
    Ph = new D(0, 1, 0),
    Lh = new D(0, 0, 1),
    Dh = { type: "added" },
    af = { type: "removed" },
    hs = { type: "childadded", child: null },
    Bl = { type: "childremoved", child: null },
    Dt = class i extends Jn {
      constructor() {
        (super(),
          (this.isObject3D = !0),
          Object.defineProperty(this, "id", { value: nf++ }),
          (this.uuid = Ns()),
          (this.name = ""),
          (this.type = "Object3D"),
          (this.parent = null),
          (this.children = []),
          (this.up = i.DEFAULT_UP.clone()));
        let e = new D(),
          t = new yn(),
          n = new $n(),
          s = new D(1, 1, 1);
        function r() {
          n.setFromEuler(t, !1);
        }
        function a() {
          t.setFromQuaternion(n, void 0, !1);
        }
        (t._onChange(r),
          n._onChange(a),
          Object.defineProperties(this, {
            position: { configurable: !0, enumerable: !0, value: e },
            rotation: { configurable: !0, enumerable: !0, value: t },
            quaternion: { configurable: !0, enumerable: !0, value: n },
            scale: { configurable: !0, enumerable: !0, value: s },
            modelViewMatrix: { value: new ut() },
            normalMatrix: { value: new We() },
          }),
          (this.matrix = new ut()),
          (this.matrixWorld = new ut()),
          (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
          (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
          (this.matrixWorldNeedsUpdate = !1),
          (this.layers = new Ss()),
          (this.visible = !0),
          (this.castShadow = !1),
          (this.receiveShadow = !1),
          (this.frustumCulled = !0),
          (this.renderOrder = 0),
          (this.animations = []),
          (this.customDepthMaterial = void 0),
          (this.customDistanceMaterial = void 0),
          (this.userData = {}));
      }
      onBeforeShadow() {}
      onAfterShadow() {}
      onBeforeRender() {}
      onAfterRender() {}
      applyMatrix4(e) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          this.matrix.premultiply(e),
          this.matrix.decompose(this.position, this.quaternion, this.scale));
      }
      applyQuaternion(e) {
        return (this.quaternion.premultiply(e), this);
      }
      setRotationFromAxisAngle(e, t) {
        this.quaternion.setFromAxisAngle(e, t);
      }
      setRotationFromEuler(e) {
        this.quaternion.setFromEuler(e, !0);
      }
      setRotationFromMatrix(e) {
        this.quaternion.setFromRotationMatrix(e);
      }
      setRotationFromQuaternion(e) {
        this.quaternion.copy(e);
      }
      rotateOnAxis(e, t) {
        return (cs.setFromAxisAngle(e, t), this.quaternion.multiply(cs), this);
      }
      rotateOnWorldAxis(e, t) {
        return (
          cs.setFromAxisAngle(e, t),
          this.quaternion.premultiply(cs),
          this
        );
      }
      rotateX(e) {
        return this.rotateOnAxis(Ih, e);
      }
      rotateY(e) {
        return this.rotateOnAxis(Ph, e);
      }
      rotateZ(e) {
        return this.rotateOnAxis(Lh, e);
      }
      translateOnAxis(e, t) {
        return (
          Rh.copy(e).applyQuaternion(this.quaternion),
          this.position.add(Rh.multiplyScalar(t)),
          this
        );
      }
      translateX(e) {
        return this.translateOnAxis(Ih, e);
      }
      translateY(e) {
        return this.translateOnAxis(Ph, e);
      }
      translateZ(e) {
        return this.translateOnAxis(Lh, e);
      }
      localToWorld(e) {
        return (
          this.updateWorldMatrix(!0, !1),
          e.applyMatrix4(this.matrixWorld)
        );
      }
      worldToLocal(e) {
        return (
          this.updateWorldMatrix(!0, !1),
          e.applyMatrix4(Hn.copy(this.matrixWorld).invert())
        );
      }
      lookAt(e, t, n) {
        e.isVector3 ? fa.copy(e) : fa.set(e, t, n);
        let s = this.parent;
        (this.updateWorldMatrix(!0, !1),
          Qs.setFromMatrixPosition(this.matrixWorld),
          this.isCamera || this.isLight
            ? Hn.lookAt(Qs, fa, this.up)
            : Hn.lookAt(fa, Qs, this.up),
          this.quaternion.setFromRotationMatrix(Hn),
          s &&
            (Hn.extractRotation(s.matrixWorld),
            cs.setFromRotationMatrix(Hn),
            this.quaternion.premultiply(cs.invert())));
      }
      add(e) {
        if (arguments.length > 1) {
          for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
          return this;
        }
        return e === this
          ? (console.error(
              "THREE.Object3D.add: object can't be added as a child of itself.",
              e,
            ),
            this)
          : (e && e.isObject3D
              ? (e.removeFromParent(),
                (e.parent = this),
                this.children.push(e),
                e.dispatchEvent(Dh),
                (hs.child = e),
                this.dispatchEvent(hs),
                (hs.child = null))
              : console.error(
                  "THREE.Object3D.add: object not an instance of THREE.Object3D.",
                  e,
                ),
            this);
      }
      remove(e) {
        if (arguments.length > 1) {
          for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
          return this;
        }
        let t = this.children.indexOf(e);
        return (
          t !== -1 &&
            ((e.parent = null),
            this.children.splice(t, 1),
            e.dispatchEvent(af),
            (Bl.child = e),
            this.dispatchEvent(Bl),
            (Bl.child = null)),
          this
        );
      }
      removeFromParent() {
        let e = this.parent;
        return (e !== null && e.remove(this), this);
      }
      clear() {
        return this.remove(...this.children);
      }
      attach(e) {
        return (
          this.updateWorldMatrix(!0, !1),
          Hn.copy(this.matrixWorld).invert(),
          e.parent !== null &&
            (e.parent.updateWorldMatrix(!0, !1),
            Hn.multiply(e.parent.matrixWorld)),
          e.applyMatrix4(Hn),
          e.removeFromParent(),
          (e.parent = this),
          this.children.push(e),
          e.updateWorldMatrix(!1, !0),
          e.dispatchEvent(Dh),
          (hs.child = e),
          this.dispatchEvent(hs),
          (hs.child = null),
          this
        );
      }
      getObjectById(e) {
        return this.getObjectByProperty("id", e);
      }
      getObjectByName(e) {
        return this.getObjectByProperty("name", e);
      }
      getObjectByProperty(e, t) {
        if (this[e] === t) return this;
        for (let n = 0, s = this.children.length; n < s; n++) {
          let a = this.children[n].getObjectByProperty(e, t);
          if (a !== void 0) return a;
        }
      }
      getObjectsByProperty(e, t, n = []) {
        this[e] === t && n.push(this);
        let s = this.children;
        for (let r = 0, a = s.length; r < a; r++)
          s[r].getObjectsByProperty(e, t, n);
        return n;
      }
      getWorldPosition(e) {
        return (
          this.updateWorldMatrix(!0, !1),
          e.setFromMatrixPosition(this.matrixWorld)
        );
      }
      getWorldQuaternion(e) {
        return (
          this.updateWorldMatrix(!0, !1),
          this.matrixWorld.decompose(Qs, e, sf),
          e
        );
      }
      getWorldScale(e) {
        return (
          this.updateWorldMatrix(!0, !1),
          this.matrixWorld.decompose(Qs, rf, e),
          e
        );
      }
      getWorldDirection(e) {
        this.updateWorldMatrix(!0, !1);
        let t = this.matrixWorld.elements;
        return e.set(t[8], t[9], t[10]).normalize();
      }
      raycast() {}
      traverse(e) {
        e(this);
        let t = this.children;
        for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
      }
      traverseVisible(e) {
        if (this.visible === !1) return;
        e(this);
        let t = this.children;
        for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
      }
      traverseAncestors(e) {
        let t = this.parent;
        t !== null && (e(t), t.traverseAncestors(e));
      }
      updateMatrix() {
        (this.matrix.compose(this.position, this.quaternion, this.scale),
          (this.matrixWorldNeedsUpdate = !0));
      }
      updateMatrixWorld(e) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          (this.matrixWorldNeedsUpdate || e) &&
            (this.matrixWorldAutoUpdate === !0 &&
              (this.parent === null
                ? this.matrixWorld.copy(this.matrix)
                : this.matrixWorld.multiplyMatrices(
                    this.parent.matrixWorld,
                    this.matrix,
                  )),
            (this.matrixWorldNeedsUpdate = !1),
            (e = !0)));
        let t = this.children;
        for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
      }
      updateWorldMatrix(e, t) {
        let n = this.parent;
        if (
          (e === !0 && n !== null && n.updateWorldMatrix(!0, !1),
          this.matrixAutoUpdate && this.updateMatrix(),
          this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(
                  this.parent.matrixWorld,
                  this.matrix,
                )),
          t === !0)
        ) {
          let s = this.children;
          for (let r = 0, a = s.length; r < a; r++)
            s[r].updateWorldMatrix(!1, !0);
        }
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string",
          n = {};
        t &&
          ((e = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {},
            skeletons: {},
            animations: {},
            nodes: {},
          }),
          (n.metadata = {
            version: 4.7,
            type: "Object",
            generator: "Object3D.toJSON",
          }));
        let s = {};
        ((s.uuid = this.uuid),
          (s.type = this.type),
          this.name !== "" && (s.name = this.name),
          this.castShadow === !0 && (s.castShadow = !0),
          this.receiveShadow === !0 && (s.receiveShadow = !0),
          this.visible === !1 && (s.visible = !1),
          this.frustumCulled === !1 && (s.frustumCulled = !1),
          this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
          Object.keys(this.userData).length > 0 && (s.userData = this.userData),
          (s.layers = this.layers.mask),
          (s.matrix = this.matrix.toArray()),
          (s.up = this.up.toArray()),
          this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
          this.isInstancedMesh &&
            ((s.type = "InstancedMesh"),
            (s.count = this.count),
            (s.instanceMatrix = this.instanceMatrix.toJSON()),
            this.instanceColor !== null &&
              (s.instanceColor = this.instanceColor.toJSON())),
          this.isBatchedMesh &&
            ((s.type = "BatchedMesh"),
            (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
            (s.sortObjects = this.sortObjects),
            (s.drawRanges = this._drawRanges),
            (s.reservedRanges = this._reservedRanges),
            (s.geometryInfo = this._geometryInfo.map((o) => ({
              ...o,
              boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
              boundingSphere: o.boundingSphere
                ? o.boundingSphere.toJSON()
                : void 0,
            }))),
            (s.instanceInfo = this._instanceInfo.map((o) => ({ ...o }))),
            (s.availableInstanceIds = this._availableInstanceIds.slice()),
            (s.availableGeometryIds = this._availableGeometryIds.slice()),
            (s.nextIndexStart = this._nextIndexStart),
            (s.nextVertexStart = this._nextVertexStart),
            (s.geometryCount = this._geometryCount),
            (s.maxInstanceCount = this._maxInstanceCount),
            (s.maxVertexCount = this._maxVertexCount),
            (s.maxIndexCount = this._maxIndexCount),
            (s.geometryInitialized = this._geometryInitialized),
            (s.matricesTexture = this._matricesTexture.toJSON(e)),
            (s.indirectTexture = this._indirectTexture.toJSON(e)),
            this._colorsTexture !== null &&
              (s.colorsTexture = this._colorsTexture.toJSON(e)),
            this.boundingSphere !== null &&
              (s.boundingSphere = this.boundingSphere.toJSON()),
            this.boundingBox !== null &&
              (s.boundingBox = this.boundingBox.toJSON())));
        function r(o, l) {
          return (o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid);
        }
        if (this.isScene)
          (this.background &&
            (this.background.isColor
              ? (s.background = this.background.toJSON())
              : this.background.isTexture &&
                (s.background = this.background.toJSON(e).uuid)),
            this.environment &&
              this.environment.isTexture &&
              this.environment.isRenderTargetTexture !== !0 &&
              (s.environment = this.environment.toJSON(e).uuid));
        else if (this.isMesh || this.isLine || this.isPoints) {
          s.geometry = r(e.geometries, this.geometry);
          let o = this.geometry.parameters;
          if (o !== void 0 && o.shapes !== void 0) {
            let l = o.shapes;
            if (Array.isArray(l))
              for (let c = 0, h = l.length; c < h; c++) {
                let u = l[c];
                r(e.shapes, u);
              }
            else r(e.shapes, l);
          }
        }
        if (
          (this.isSkinnedMesh &&
            ((s.bindMode = this.bindMode),
            (s.bindMatrix = this.bindMatrix.toArray()),
            this.skeleton !== void 0 &&
              (r(e.skeletons, this.skeleton),
              (s.skeleton = this.skeleton.uuid))),
          this.material !== void 0)
        )
          if (Array.isArray(this.material)) {
            let o = [];
            for (let l = 0, c = this.material.length; l < c; l++)
              o.push(r(e.materials, this.material[l]));
            s.material = o;
          } else s.material = r(e.materials, this.material);
        if (this.children.length > 0) {
          s.children = [];
          for (let o = 0; o < this.children.length; o++)
            s.children.push(this.children[o].toJSON(e).object);
        }
        if (this.animations.length > 0) {
          s.animations = [];
          for (let o = 0; o < this.animations.length; o++) {
            let l = this.animations[o];
            s.animations.push(r(e.animations, l));
          }
        }
        if (t) {
          let o = a(e.geometries),
            l = a(e.materials),
            c = a(e.textures),
            h = a(e.images),
            u = a(e.shapes),
            f = a(e.skeletons),
            p = a(e.animations),
            g = a(e.nodes);
          (o.length > 0 && (n.geometries = o),
            l.length > 0 && (n.materials = l),
            c.length > 0 && (n.textures = c),
            h.length > 0 && (n.images = h),
            u.length > 0 && (n.shapes = u),
            f.length > 0 && (n.skeletons = f),
            p.length > 0 && (n.animations = p),
            g.length > 0 && (n.nodes = g));
        }
        return ((n.object = s), n);
        function a(o) {
          let l = [];
          for (let c in o) {
            let h = o[c];
            (delete h.metadata, l.push(h));
          }
          return l;
        }
      }
      clone(e) {
        return new this.constructor().copy(this, e);
      }
      copy(e, t = !0) {
        if (
          ((this.name = e.name),
          this.up.copy(e.up),
          this.position.copy(e.position),
          (this.rotation.order = e.rotation.order),
          this.quaternion.copy(e.quaternion),
          this.scale.copy(e.scale),
          this.matrix.copy(e.matrix),
          this.matrixWorld.copy(e.matrixWorld),
          (this.matrixAutoUpdate = e.matrixAutoUpdate),
          (this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate),
          (this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate),
          (this.layers.mask = e.layers.mask),
          (this.visible = e.visible),
          (this.castShadow = e.castShadow),
          (this.receiveShadow = e.receiveShadow),
          (this.frustumCulled = e.frustumCulled),
          (this.renderOrder = e.renderOrder),
          (this.animations = e.animations.slice()),
          (this.userData = JSON.parse(JSON.stringify(e.userData))),
          t === !0)
        )
          for (let n = 0; n < e.children.length; n++) {
            let s = e.children[n];
            this.add(s.clone());
          }
        return this;
      }
    };
  Dt.DEFAULT_UP = new D(0, 1, 0);
  Dt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
  Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
  var _n = new D(),
    Gn = new D(),
    zl = new D(),
    Wn = new D(),
    us = new D(),
    ds = new D(),
    Uh = new D(),
    kl = new D(),
    Vl = new D(),
    Hl = new D(),
    Gl = new vt(),
    Wl = new vt(),
    Xl = new vt(),
    Xn = class i {
      constructor(e = new D(), t = new D(), n = new D()) {
        ((this.a = e), (this.b = t), (this.c = n));
      }
      static getNormal(e, t, n, s) {
        (s.subVectors(n, t), _n.subVectors(e, t), s.cross(_n));
        let r = s.lengthSq();
        return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
      }
      static getBarycoord(e, t, n, s, r) {
        (_n.subVectors(s, t), Gn.subVectors(n, t), zl.subVectors(e, t));
        let a = _n.dot(_n),
          o = _n.dot(Gn),
          l = _n.dot(zl),
          c = Gn.dot(Gn),
          h = Gn.dot(zl),
          u = a * c - o * o;
        if (u === 0) return (r.set(0, 0, 0), null);
        let f = 1 / u,
          p = (c * l - o * h) * f,
          g = (a * h - o * l) * f;
        return r.set(1 - p - g, g, p);
      }
      static containsPoint(e, t, n, s) {
        return this.getBarycoord(e, t, n, s, Wn) === null
          ? !1
          : Wn.x >= 0 && Wn.y >= 0 && Wn.x + Wn.y <= 1;
      }
      static getInterpolation(e, t, n, s, r, a, o, l) {
        return this.getBarycoord(e, t, n, s, Wn) === null
          ? ((l.x = 0),
            (l.y = 0),
            "z" in l && (l.z = 0),
            "w" in l && (l.w = 0),
            null)
          : (l.setScalar(0),
            l.addScaledVector(r, Wn.x),
            l.addScaledVector(a, Wn.y),
            l.addScaledVector(o, Wn.z),
            l);
      }
      static getInterpolatedAttribute(e, t, n, s, r, a) {
        return (
          Gl.setScalar(0),
          Wl.setScalar(0),
          Xl.setScalar(0),
          Gl.fromBufferAttribute(e, t),
          Wl.fromBufferAttribute(e, n),
          Xl.fromBufferAttribute(e, s),
          a.setScalar(0),
          a.addScaledVector(Gl, r.x),
          a.addScaledVector(Wl, r.y),
          a.addScaledVector(Xl, r.z),
          a
        );
      }
      static isFrontFacing(e, t, n, s) {
        return (
          _n.subVectors(n, t),
          Gn.subVectors(e, t),
          _n.cross(Gn).dot(s) < 0
        );
      }
      set(e, t, n) {
        return (this.a.copy(e), this.b.copy(t), this.c.copy(n), this);
      }
      setFromPointsAndIndices(e, t, n, s) {
        return (this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this);
      }
      setFromAttributeAndIndices(e, t, n, s) {
        return (
          this.a.fromBufferAttribute(e, t),
          this.b.fromBufferAttribute(e, n),
          this.c.fromBufferAttribute(e, s),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return (this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this);
      }
      getArea() {
        return (
          _n.subVectors(this.c, this.b),
          Gn.subVectors(this.a, this.b),
          _n.cross(Gn).length() * 0.5
        );
      }
      getMidpoint(e) {
        return e
          .addVectors(this.a, this.b)
          .add(this.c)
          .multiplyScalar(1 / 3);
      }
      getNormal(e) {
        return i.getNormal(this.a, this.b, this.c, e);
      }
      getPlane(e) {
        return e.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(e, t) {
        return i.getBarycoord(e, this.a, this.b, this.c, t);
      }
      getInterpolation(e, t, n, s, r) {
        return i.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
      }
      containsPoint(e) {
        return i.containsPoint(e, this.a, this.b, this.c);
      }
      isFrontFacing(e) {
        return i.isFrontFacing(this.a, this.b, this.c, e);
      }
      intersectsBox(e) {
        return e.intersectsTriangle(this);
      }
      closestPointToPoint(e, t) {
        let n = this.a,
          s = this.b,
          r = this.c,
          a,
          o;
        (us.subVectors(s, n), ds.subVectors(r, n), kl.subVectors(e, n));
        let l = us.dot(kl),
          c = ds.dot(kl);
        if (l <= 0 && c <= 0) return t.copy(n);
        Vl.subVectors(e, s);
        let h = us.dot(Vl),
          u = ds.dot(Vl);
        if (h >= 0 && u <= h) return t.copy(s);
        let f = l * u - h * c;
        if (f <= 0 && l >= 0 && h <= 0)
          return ((a = l / (l - h)), t.copy(n).addScaledVector(us, a));
        Hl.subVectors(e, r);
        let p = us.dot(Hl),
          g = ds.dot(Hl);
        if (g >= 0 && p <= g) return t.copy(r);
        let _ = p * c - l * g;
        if (_ <= 0 && c >= 0 && g <= 0)
          return ((o = c / (c - g)), t.copy(n).addScaledVector(ds, o));
        let m = h * g - p * u;
        if (m <= 0 && u - h >= 0 && p - g >= 0)
          return (
            Uh.subVectors(r, s),
            (o = (u - h) / (u - h + (p - g))),
            t.copy(s).addScaledVector(Uh, o)
          );
        let d = 1 / (m + _ + f);
        return (
          (a = _ * d),
          (o = f * d),
          t.copy(n).addScaledVector(us, a).addScaledVector(ds, o)
        );
      }
      equals(e) {
        return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
      }
    },
    ku = {
      aliceblue: 15792383,
      antiquewhite: 16444375,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 15794175,
      beige: 16119260,
      bisque: 16770244,
      black: 0,
      blanchedalmond: 16772045,
      blue: 255,
      blueviolet: 9055202,
      brown: 10824234,
      burlywood: 14596231,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 13789470,
      coral: 16744272,
      cornflowerblue: 6591981,
      cornsilk: 16775388,
      crimson: 14423100,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 12092939,
      darkgray: 11119017,
      darkgreen: 25600,
      darkgrey: 11119017,
      darkkhaki: 12433259,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 16747520,
      darkorchid: 10040012,
      darkred: 9109504,
      darksalmon: 15308410,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 16716947,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 11674146,
      floralwhite: 16775920,
      forestgreen: 2263842,
      fuchsia: 16711935,
      gainsboro: 14474460,
      ghostwhite: 16316671,
      gold: 16766720,
      goldenrod: 14329120,
      gray: 8421504,
      green: 32768,
      greenyellow: 11403055,
      grey: 8421504,
      honeydew: 15794160,
      hotpink: 16738740,
      indianred: 13458524,
      indigo: 4915330,
      ivory: 16777200,
      khaki: 15787660,
      lavender: 15132410,
      lavenderblush: 16773365,
      lawngreen: 8190976,
      lemonchiffon: 16775885,
      lightblue: 11393254,
      lightcoral: 15761536,
      lightcyan: 14745599,
      lightgoldenrodyellow: 16448210,
      lightgray: 13882323,
      lightgreen: 9498256,
      lightgrey: 13882323,
      lightpink: 16758465,
      lightsalmon: 16752762,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 11584734,
      lightyellow: 16777184,
      lime: 65280,
      limegreen: 3329330,
      linen: 16445670,
      magenta: 16711935,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 12211667,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 13047173,
      midnightblue: 1644912,
      mintcream: 16121850,
      mistyrose: 16770273,
      moccasin: 16770229,
      navajowhite: 16768685,
      navy: 128,
      oldlace: 16643558,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 16753920,
      orangered: 16729344,
      orchid: 14315734,
      palegoldenrod: 15657130,
      palegreen: 10025880,
      paleturquoise: 11529966,
      palevioletred: 14381203,
      papayawhip: 16773077,
      peachpuff: 16767673,
      peru: 13468991,
      pink: 16761035,
      plum: 14524637,
      powderblue: 11591910,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 16711680,
      rosybrown: 12357519,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 16416882,
      sandybrown: 16032864,
      seagreen: 3050327,
      seashell: 16774638,
      sienna: 10506797,
      silver: 12632256,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 16775930,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 13808780,
      teal: 32896,
      thistle: 14204888,
      tomato: 16737095,
      turquoise: 4251856,
      violet: 15631086,
      wheat: 16113331,
      white: 16777215,
      whitesmoke: 16119285,
      yellow: 16776960,
      yellowgreen: 10145074,
    },
    ai = { h: 0, s: 0, l: 0 },
    pa = { h: 0, s: 0, l: 0 };
  function ql(i, e, t) {
    return (
      t < 0 && (t += 1),
      t > 1 && (t -= 1),
      t < 1 / 6
        ? i + (e - i) * 6 * t
        : t < 1 / 2
          ? e
          : t < 2 / 3
            ? i + (e - i) * 6 * (2 / 3 - t)
            : i
    );
  }
  var Ze = class {
      constructor(e, t, n) {
        return (
          (this.isColor = !0),
          (this.r = 1),
          (this.g = 1),
          (this.b = 1),
          this.set(e, t, n)
        );
      }
      set(e, t, n) {
        if (t === void 0 && n === void 0) {
          let s = e;
          s && s.isColor
            ? this.copy(s)
            : typeof s == "number"
              ? this.setHex(s)
              : typeof s == "string" && this.setStyle(s);
        } else this.setRGB(e, t, n);
        return this;
      }
      setScalar(e) {
        return ((this.r = e), (this.g = e), (this.b = e), this);
      }
      setHex(e, t = Gt) {
        return (
          (e = Math.floor(e)),
          (this.r = ((e >> 16) & 255) / 255),
          (this.g = ((e >> 8) & 255) / 255),
          (this.b = (e & 255) / 255),
          tt.colorSpaceToWorking(this, t),
          this
        );
      }
      setRGB(e, t, n, s = tt.workingColorSpace) {
        return (
          (this.r = e),
          (this.g = t),
          (this.b = n),
          tt.colorSpaceToWorking(this, s),
          this
        );
      }
      setHSL(e, t, n, s = tt.workingColorSpace) {
        if (((e = Jd(e, 1)), (t = je(t, 0, 1)), (n = je(n, 0, 1)), t === 0))
          this.r = this.g = this.b = n;
        else {
          let r = n <= 0.5 ? n * (1 + t) : n + t - n * t,
            a = 2 * n - r;
          ((this.r = ql(a, r, e + 1 / 3)),
            (this.g = ql(a, r, e)),
            (this.b = ql(a, r, e - 1 / 3)));
        }
        return (tt.colorSpaceToWorking(this, s), this);
      }
      setStyle(e, t = Gt) {
        function n(r) {
          r !== void 0 &&
            parseFloat(r) < 1 &&
            console.warn(
              "THREE.Color: Alpha component of " + e + " will be ignored.",
            );
        }
        let s;
        if ((s = /^(\w+)\(([^\)]*)\)/.exec(e))) {
          let r,
            a = s[1],
            o = s[2];
          switch (a) {
            case "rgb":
            case "rgba":
              if (
                (r =
                  /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    o,
                  ))
              )
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(255, parseInt(r[1], 10)) / 255,
                    Math.min(255, parseInt(r[2], 10)) / 255,
                    Math.min(255, parseInt(r[3], 10)) / 255,
                    t,
                  )
                );
              if (
                (r =
                  /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    o,
                  ))
              )
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(100, parseInt(r[1], 10)) / 100,
                    Math.min(100, parseInt(r[2], 10)) / 100,
                    Math.min(100, parseInt(r[3], 10)) / 100,
                    t,
                  )
                );
              break;
            case "hsl":
            case "hsla":
              if (
                (r =
                  /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    o,
                  ))
              )
                return (
                  n(r[4]),
                  this.setHSL(
                    parseFloat(r[1]) / 360,
                    parseFloat(r[2]) / 100,
                    parseFloat(r[3]) / 100,
                    t,
                  )
                );
              break;
            default:
              console.warn("THREE.Color: Unknown color model " + e);
          }
        } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(e))) {
          let r = s[1],
            a = r.length;
          if (a === 3)
            return this.setRGB(
              parseInt(r.charAt(0), 16) / 15,
              parseInt(r.charAt(1), 16) / 15,
              parseInt(r.charAt(2), 16) / 15,
              t,
            );
          if (a === 6) return this.setHex(parseInt(r, 16), t);
          console.warn("THREE.Color: Invalid hex color " + e);
        } else if (e && e.length > 0) return this.setColorName(e, t);
        return this;
      }
      setColorName(e, t = Gt) {
        let n = ku[e.toLowerCase()];
        return (
          n !== void 0
            ? this.setHex(n, t)
            : console.warn("THREE.Color: Unknown color " + e),
          this
        );
      }
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      copy(e) {
        return ((this.r = e.r), (this.g = e.g), (this.b = e.b), this);
      }
      copySRGBToLinear(e) {
        return (
          (this.r = Yn(e.r)),
          (this.g = Yn(e.g)),
          (this.b = Yn(e.b)),
          this
        );
      }
      copyLinearToSRGB(e) {
        return (
          (this.r = gs(e.r)),
          (this.g = gs(e.g)),
          (this.b = gs(e.b)),
          this
        );
      }
      convertSRGBToLinear() {
        return (this.copySRGBToLinear(this), this);
      }
      convertLinearToSRGB() {
        return (this.copyLinearToSRGB(this), this);
      }
      getHex(e = Gt) {
        return (
          tt.workingToColorSpace(kt.copy(this), e),
          Math.round(je(kt.r * 255, 0, 255)) * 65536 +
            Math.round(je(kt.g * 255, 0, 255)) * 256 +
            Math.round(je(kt.b * 255, 0, 255))
        );
      }
      getHexString(e = Gt) {
        return ("000000" + this.getHex(e).toString(16)).slice(-6);
      }
      getHSL(e, t = tt.workingColorSpace) {
        tt.workingToColorSpace(kt.copy(this), t);
        let n = kt.r,
          s = kt.g,
          r = kt.b,
          a = Math.max(n, s, r),
          o = Math.min(n, s, r),
          l,
          c,
          h = (o + a) / 2;
        if (o === a) ((l = 0), (c = 0));
        else {
          let u = a - o;
          switch (((c = h <= 0.5 ? u / (a + o) : u / (2 - a - o)), a)) {
            case n:
              l = (s - r) / u + (s < r ? 6 : 0);
              break;
            case s:
              l = (r - n) / u + 2;
              break;
            case r:
              l = (n - s) / u + 4;
              break;
          }
          l /= 6;
        }
        return ((e.h = l), (e.s = c), (e.l = h), e);
      }
      getRGB(e, t = tt.workingColorSpace) {
        return (
          tt.workingToColorSpace(kt.copy(this), t),
          (e.r = kt.r),
          (e.g = kt.g),
          (e.b = kt.b),
          e
        );
      }
      getStyle(e = Gt) {
        tt.workingToColorSpace(kt.copy(this), e);
        let t = kt.r,
          n = kt.g,
          s = kt.b;
        return e !== Gt
          ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
          : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
      }
      offsetHSL(e, t, n) {
        return (this.getHSL(ai), this.setHSL(ai.h + e, ai.s + t, ai.l + n));
      }
      add(e) {
        return ((this.r += e.r), (this.g += e.g), (this.b += e.b), this);
      }
      addColors(e, t) {
        return (
          (this.r = e.r + t.r),
          (this.g = e.g + t.g),
          (this.b = e.b + t.b),
          this
        );
      }
      addScalar(e) {
        return ((this.r += e), (this.g += e), (this.b += e), this);
      }
      sub(e) {
        return (
          (this.r = Math.max(0, this.r - e.r)),
          (this.g = Math.max(0, this.g - e.g)),
          (this.b = Math.max(0, this.b - e.b)),
          this
        );
      }
      multiply(e) {
        return ((this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this);
      }
      multiplyScalar(e) {
        return ((this.r *= e), (this.g *= e), (this.b *= e), this);
      }
      lerp(e, t) {
        return (
          (this.r += (e.r - this.r) * t),
          (this.g += (e.g - this.g) * t),
          (this.b += (e.b - this.b) * t),
          this
        );
      }
      lerpColors(e, t, n) {
        return (
          (this.r = e.r + (t.r - e.r) * n),
          (this.g = e.g + (t.g - e.g) * n),
          (this.b = e.b + (t.b - e.b) * n),
          this
        );
      }
      lerpHSL(e, t) {
        (this.getHSL(ai), e.getHSL(pa));
        let n = Cl(ai.h, pa.h, t),
          s = Cl(ai.s, pa.s, t),
          r = Cl(ai.l, pa.l, t);
        return (this.setHSL(n, s, r), this);
      }
      setFromVector3(e) {
        return ((this.r = e.x), (this.g = e.y), (this.b = e.z), this);
      }
      applyMatrix3(e) {
        let t = this.r,
          n = this.g,
          s = this.b,
          r = e.elements;
        return (
          (this.r = r[0] * t + r[3] * n + r[6] * s),
          (this.g = r[1] * t + r[4] * n + r[7] * s),
          (this.b = r[2] * t + r[5] * n + r[8] * s),
          this
        );
      }
      equals(e) {
        return e.r === this.r && e.g === this.g && e.b === this.b;
      }
      fromArray(e, t = 0) {
        return (
          (this.r = e[t]),
          (this.g = e[t + 1]),
          (this.b = e[t + 2]),
          this
        );
      }
      toArray(e = [], t = 0) {
        return ((e[t] = this.r), (e[t + 1] = this.g), (e[t + 2] = this.b), e);
      }
      fromBufferAttribute(e, t) {
        return (
          (this.r = e.getX(t)),
          (this.g = e.getY(t)),
          (this.b = e.getZ(t)),
          this
        );
      }
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        (yield this.r, yield this.g, yield this.b);
      }
    },
    kt = new Ze();
  Ze.NAMES = ku;
  var of = 0,
    Rn = class extends Jn {
      constructor() {
        (super(),
          (this.isMaterial = !0),
          Object.defineProperty(this, "id", { value: of++ }),
          (this.uuid = Ns()),
          (this.name = ""),
          (this.type = "Material"),
          (this.blending = Li),
          (this.side = Zn),
          (this.vertexColors = !1),
          (this.opacity = 1),
          (this.transparent = !1),
          (this.alphaHash = !1),
          (this.blendSrc = Na),
          (this.blendDst = Fa),
          (this.blendEquation = ci),
          (this.blendSrcAlpha = null),
          (this.blendDstAlpha = null),
          (this.blendEquationAlpha = null),
          (this.blendColor = new Ze(0, 0, 0)),
          (this.blendAlpha = 0),
          (this.depthFunc = Di),
          (this.depthTest = !0),
          (this.depthWrite = !0),
          (this.stencilWriteMask = 255),
          (this.stencilFunc = rc),
          (this.stencilRef = 0),
          (this.stencilFuncMask = 255),
          (this.stencilFail = Ii),
          (this.stencilZFail = Ii),
          (this.stencilZPass = Ii),
          (this.stencilWrite = !1),
          (this.clippingPlanes = null),
          (this.clipIntersection = !1),
          (this.clipShadows = !1),
          (this.shadowSide = null),
          (this.colorWrite = !0),
          (this.precision = null),
          (this.polygonOffset = !1),
          (this.polygonOffsetFactor = 0),
          (this.polygonOffsetUnits = 0),
          (this.dithering = !1),
          (this.alphaToCoverage = !1),
          (this.premultipliedAlpha = !1),
          (this.forceSinglePass = !1),
          (this.allowOverride = !0),
          (this.visible = !0),
          (this.toneMapped = !0),
          (this.userData = {}),
          (this.version = 0),
          (this._alphaTest = 0));
      }
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(e) {
        (this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e));
      }
      onBeforeRender() {}
      onBeforeCompile() {}
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      setValues(e) {
        if (e !== void 0)
          for (let t in e) {
            let n = e[t];
            if (n === void 0) {
              console.warn(
                `THREE.Material: parameter '${t}' has value of undefined.`,
              );
              continue;
            }
            let s = this[t];
            if (s === void 0) {
              console.warn(
                `THREE.Material: '${t}' is not a property of THREE.${this.type}.`,
              );
              continue;
            }
            s && s.isColor
              ? s.set(n)
              : s && s.isVector3 && n && n.isVector3
                ? s.copy(n)
                : (this[t] = n);
          }
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string";
        t && (e = { textures: {}, images: {} });
        let n = {
          metadata: {
            version: 4.7,
            type: "Material",
            generator: "Material.toJSON",
          },
        };
        ((n.uuid = this.uuid),
          (n.type = this.type),
          this.name !== "" && (n.name = this.name),
          this.color && this.color.isColor && (n.color = this.color.getHex()),
          this.roughness !== void 0 && (n.roughness = this.roughness),
          this.metalness !== void 0 && (n.metalness = this.metalness),
          this.sheen !== void 0 && (n.sheen = this.sheen),
          this.sheenColor &&
            this.sheenColor.isColor &&
            (n.sheenColor = this.sheenColor.getHex()),
          this.sheenRoughness !== void 0 &&
            (n.sheenRoughness = this.sheenRoughness),
          this.emissive &&
            this.emissive.isColor &&
            (n.emissive = this.emissive.getHex()),
          this.emissiveIntensity !== void 0 &&
            this.emissiveIntensity !== 1 &&
            (n.emissiveIntensity = this.emissiveIntensity),
          this.specular &&
            this.specular.isColor &&
            (n.specular = this.specular.getHex()),
          this.specularIntensity !== void 0 &&
            (n.specularIntensity = this.specularIntensity),
          this.specularColor &&
            this.specularColor.isColor &&
            (n.specularColor = this.specularColor.getHex()),
          this.shininess !== void 0 && (n.shininess = this.shininess),
          this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
          this.clearcoatRoughness !== void 0 &&
            (n.clearcoatRoughness = this.clearcoatRoughness),
          this.clearcoatMap &&
            this.clearcoatMap.isTexture &&
            (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
          this.clearcoatRoughnessMap &&
            this.clearcoatRoughnessMap.isTexture &&
            (n.clearcoatRoughnessMap =
              this.clearcoatRoughnessMap.toJSON(e).uuid),
          this.clearcoatNormalMap &&
            this.clearcoatNormalMap.isTexture &&
            ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid),
            (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
          this.sheenColorMap &&
            this.sheenColorMap.isTexture &&
            (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid),
          this.sheenRoughnessMap &&
            this.sheenRoughnessMap.isTexture &&
            (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
          this.dispersion !== void 0 && (n.dispersion = this.dispersion),
          this.iridescence !== void 0 && (n.iridescence = this.iridescence),
          this.iridescenceIOR !== void 0 &&
            (n.iridescenceIOR = this.iridescenceIOR),
          this.iridescenceThicknessRange !== void 0 &&
            (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
          this.iridescenceMap &&
            this.iridescenceMap.isTexture &&
            (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
          this.iridescenceThicknessMap &&
            this.iridescenceThicknessMap.isTexture &&
            (n.iridescenceThicknessMap =
              this.iridescenceThicknessMap.toJSON(e).uuid),
          this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
          this.anisotropyRotation !== void 0 &&
            (n.anisotropyRotation = this.anisotropyRotation),
          this.anisotropyMap &&
            this.anisotropyMap.isTexture &&
            (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
          this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid),
          this.matcap &&
            this.matcap.isTexture &&
            (n.matcap = this.matcap.toJSON(e).uuid),
          this.alphaMap &&
            this.alphaMap.isTexture &&
            (n.alphaMap = this.alphaMap.toJSON(e).uuid),
          this.lightMap &&
            this.lightMap.isTexture &&
            ((n.lightMap = this.lightMap.toJSON(e).uuid),
            (n.lightMapIntensity = this.lightMapIntensity)),
          this.aoMap &&
            this.aoMap.isTexture &&
            ((n.aoMap = this.aoMap.toJSON(e).uuid),
            (n.aoMapIntensity = this.aoMapIntensity)),
          this.bumpMap &&
            this.bumpMap.isTexture &&
            ((n.bumpMap = this.bumpMap.toJSON(e).uuid),
            (n.bumpScale = this.bumpScale)),
          this.normalMap &&
            this.normalMap.isTexture &&
            ((n.normalMap = this.normalMap.toJSON(e).uuid),
            (n.normalMapType = this.normalMapType),
            (n.normalScale = this.normalScale.toArray())),
          this.displacementMap &&
            this.displacementMap.isTexture &&
            ((n.displacementMap = this.displacementMap.toJSON(e).uuid),
            (n.displacementScale = this.displacementScale),
            (n.displacementBias = this.displacementBias)),
          this.roughnessMap &&
            this.roughnessMap.isTexture &&
            (n.roughnessMap = this.roughnessMap.toJSON(e).uuid),
          this.metalnessMap &&
            this.metalnessMap.isTexture &&
            (n.metalnessMap = this.metalnessMap.toJSON(e).uuid),
          this.emissiveMap &&
            this.emissiveMap.isTexture &&
            (n.emissiveMap = this.emissiveMap.toJSON(e).uuid),
          this.specularMap &&
            this.specularMap.isTexture &&
            (n.specularMap = this.specularMap.toJSON(e).uuid),
          this.specularIntensityMap &&
            this.specularIntensityMap.isTexture &&
            (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
          this.specularColorMap &&
            this.specularColorMap.isTexture &&
            (n.specularColorMap = this.specularColorMap.toJSON(e).uuid),
          this.envMap &&
            this.envMap.isTexture &&
            ((n.envMap = this.envMap.toJSON(e).uuid),
            this.combine !== void 0 && (n.combine = this.combine)),
          this.envMapRotation !== void 0 &&
            (n.envMapRotation = this.envMapRotation.toArray()),
          this.envMapIntensity !== void 0 &&
            (n.envMapIntensity = this.envMapIntensity),
          this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
          this.refractionRatio !== void 0 &&
            (n.refractionRatio = this.refractionRatio),
          this.gradientMap &&
            this.gradientMap.isTexture &&
            (n.gradientMap = this.gradientMap.toJSON(e).uuid),
          this.transmission !== void 0 && (n.transmission = this.transmission),
          this.transmissionMap &&
            this.transmissionMap.isTexture &&
            (n.transmissionMap = this.transmissionMap.toJSON(e).uuid),
          this.thickness !== void 0 && (n.thickness = this.thickness),
          this.thicknessMap &&
            this.thicknessMap.isTexture &&
            (n.thicknessMap = this.thicknessMap.toJSON(e).uuid),
          this.attenuationDistance !== void 0 &&
            this.attenuationDistance !== 1 / 0 &&
            (n.attenuationDistance = this.attenuationDistance),
          this.attenuationColor !== void 0 &&
            (n.attenuationColor = this.attenuationColor.getHex()),
          this.size !== void 0 && (n.size = this.size),
          this.shadowSide !== null && (n.shadowSide = this.shadowSide),
          this.sizeAttenuation !== void 0 &&
            (n.sizeAttenuation = this.sizeAttenuation),
          this.blending !== Li && (n.blending = this.blending),
          this.side !== Zn && (n.side = this.side),
          this.vertexColors === !0 && (n.vertexColors = !0),
          this.opacity < 1 && (n.opacity = this.opacity),
          this.transparent === !0 && (n.transparent = !0),
          this.blendSrc !== Na && (n.blendSrc = this.blendSrc),
          this.blendDst !== Fa && (n.blendDst = this.blendDst),
          this.blendEquation !== ci && (n.blendEquation = this.blendEquation),
          this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
          this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
          this.blendEquationAlpha !== null &&
            (n.blendEquationAlpha = this.blendEquationAlpha),
          this.blendColor &&
            this.blendColor.isColor &&
            (n.blendColor = this.blendColor.getHex()),
          this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
          this.depthFunc !== Di && (n.depthFunc = this.depthFunc),
          this.depthTest === !1 && (n.depthTest = this.depthTest),
          this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
          this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
          this.stencilWriteMask !== 255 &&
            (n.stencilWriteMask = this.stencilWriteMask),
          this.stencilFunc !== rc && (n.stencilFunc = this.stencilFunc),
          this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
          this.stencilFuncMask !== 255 &&
            (n.stencilFuncMask = this.stencilFuncMask),
          this.stencilFail !== Ii && (n.stencilFail = this.stencilFail),
          this.stencilZFail !== Ii && (n.stencilZFail = this.stencilZFail),
          this.stencilZPass !== Ii && (n.stencilZPass = this.stencilZPass),
          this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
          this.rotation !== void 0 &&
            this.rotation !== 0 &&
            (n.rotation = this.rotation),
          this.polygonOffset === !0 && (n.polygonOffset = !0),
          this.polygonOffsetFactor !== 0 &&
            (n.polygonOffsetFactor = this.polygonOffsetFactor),
          this.polygonOffsetUnits !== 0 &&
            (n.polygonOffsetUnits = this.polygonOffsetUnits),
          this.linewidth !== void 0 &&
            this.linewidth !== 1 &&
            (n.linewidth = this.linewidth),
          this.dashSize !== void 0 && (n.dashSize = this.dashSize),
          this.gapSize !== void 0 && (n.gapSize = this.gapSize),
          this.scale !== void 0 && (n.scale = this.scale),
          this.dithering === !0 && (n.dithering = !0),
          this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
          this.alphaHash === !0 && (n.alphaHash = !0),
          this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
          this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
          this.forceSinglePass === !0 && (n.forceSinglePass = !0),
          this.wireframe === !0 && (n.wireframe = !0),
          this.wireframeLinewidth > 1 &&
            (n.wireframeLinewidth = this.wireframeLinewidth),
          this.wireframeLinecap !== "round" &&
            (n.wireframeLinecap = this.wireframeLinecap),
          this.wireframeLinejoin !== "round" &&
            (n.wireframeLinejoin = this.wireframeLinejoin),
          this.flatShading === !0 && (n.flatShading = !0),
          this.visible === !1 && (n.visible = !1),
          this.toneMapped === !1 && (n.toneMapped = !1),
          this.fog === !1 && (n.fog = !1),
          Object.keys(this.userData).length > 0 &&
            (n.userData = this.userData));
        function s(r) {
          let a = [];
          for (let o in r) {
            let l = r[o];
            (delete l.metadata, a.push(l));
          }
          return a;
        }
        if (t) {
          let r = s(e.textures),
            a = s(e.images);
          (r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a));
        }
        return n;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        ((this.name = e.name),
          (this.blending = e.blending),
          (this.side = e.side),
          (this.vertexColors = e.vertexColors),
          (this.opacity = e.opacity),
          (this.transparent = e.transparent),
          (this.blendSrc = e.blendSrc),
          (this.blendDst = e.blendDst),
          (this.blendEquation = e.blendEquation),
          (this.blendSrcAlpha = e.blendSrcAlpha),
          (this.blendDstAlpha = e.blendDstAlpha),
          (this.blendEquationAlpha = e.blendEquationAlpha),
          this.blendColor.copy(e.blendColor),
          (this.blendAlpha = e.blendAlpha),
          (this.depthFunc = e.depthFunc),
          (this.depthTest = e.depthTest),
          (this.depthWrite = e.depthWrite),
          (this.stencilWriteMask = e.stencilWriteMask),
          (this.stencilFunc = e.stencilFunc),
          (this.stencilRef = e.stencilRef),
          (this.stencilFuncMask = e.stencilFuncMask),
          (this.stencilFail = e.stencilFail),
          (this.stencilZFail = e.stencilZFail),
          (this.stencilZPass = e.stencilZPass),
          (this.stencilWrite = e.stencilWrite));
        let t = e.clippingPlanes,
          n = null;
        if (t !== null) {
          let s = t.length;
          n = new Array(s);
          for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
        }
        return (
          (this.clippingPlanes = n),
          (this.clipIntersection = e.clipIntersection),
          (this.clipShadows = e.clipShadows),
          (this.shadowSide = e.shadowSide),
          (this.colorWrite = e.colorWrite),
          (this.precision = e.precision),
          (this.polygonOffset = e.polygonOffset),
          (this.polygonOffsetFactor = e.polygonOffsetFactor),
          (this.polygonOffsetUnits = e.polygonOffsetUnits),
          (this.dithering = e.dithering),
          (this.alphaTest = e.alphaTest),
          (this.alphaHash = e.alphaHash),
          (this.alphaToCoverage = e.alphaToCoverage),
          (this.premultipliedAlpha = e.premultipliedAlpha),
          (this.forceSinglePass = e.forceSinglePass),
          (this.visible = e.visible),
          (this.toneMapped = e.toneMapped),
          (this.userData = JSON.parse(JSON.stringify(e.userData))),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      set needsUpdate(e) {
        e === !0 && this.version++;
      }
    },
    hi = class extends Rn {
      constructor(e) {
        (super(),
          (this.isMeshBasicMaterial = !0),
          (this.type = "MeshBasicMaterial"),
          (this.color = new Ze(16777215)),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.specularMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new yn()),
          (this.combine = yc),
          (this.reflectivity = 1),
          (this.refractionRatio = 0.98),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = "round"),
          (this.wireframeLinejoin = "round"),
          (this.fog = !0),
          this.setValues(e));
      }
      copy(e) {
        return (
          super.copy(e),
          this.color.copy(e.color),
          (this.map = e.map),
          (this.lightMap = e.lightMap),
          (this.lightMapIntensity = e.lightMapIntensity),
          (this.aoMap = e.aoMap),
          (this.aoMapIntensity = e.aoMapIntensity),
          (this.specularMap = e.specularMap),
          (this.alphaMap = e.alphaMap),
          (this.envMap = e.envMap),
          this.envMapRotation.copy(e.envMapRotation),
          (this.combine = e.combine),
          (this.reflectivity = e.reflectivity),
          (this.refractionRatio = e.refractionRatio),
          (this.wireframe = e.wireframe),
          (this.wireframeLinewidth = e.wireframeLinewidth),
          (this.wireframeLinecap = e.wireframeLinecap),
          (this.wireframeLinejoin = e.wireframeLinejoin),
          (this.fog = e.fog),
          this
        );
      }
    };
  var wt = new D(),
    ma = new me(),
    lf = 0,
    nn = class {
      constructor(e, t, n = !1) {
        if (Array.isArray(e))
          throw new TypeError(
            "THREE.BufferAttribute: array should be a Typed Array.",
          );
        ((this.isBufferAttribute = !0),
          Object.defineProperty(this, "id", { value: lf++ }),
          (this.name = ""),
          (this.array = e),
          (this.itemSize = t),
          (this.count = e !== void 0 ? e.length / t : 0),
          (this.normalized = n),
          (this.usage = ac),
          (this.updateRanges = []),
          (this.gpuType = Ln),
          (this.version = 0));
      }
      onUploadCallback() {}
      set needsUpdate(e) {
        e === !0 && this.version++;
      }
      setUsage(e) {
        return ((this.usage = e), this);
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(e) {
        return (
          (this.name = e.name),
          (this.array = new e.array.constructor(e.array)),
          (this.itemSize = e.itemSize),
          (this.count = e.count),
          (this.normalized = e.normalized),
          (this.usage = e.usage),
          (this.gpuType = e.gpuType),
          this
        );
      }
      copyAt(e, t, n) {
        ((e *= this.itemSize), (n *= t.itemSize));
        for (let s = 0, r = this.itemSize; s < r; s++)
          this.array[e + s] = t.array[n + s];
        return this;
      }
      copyArray(e) {
        return (this.array.set(e), this);
      }
      applyMatrix3(e) {
        if (this.itemSize === 2)
          for (let t = 0, n = this.count; t < n; t++)
            (ma.fromBufferAttribute(this, t),
              ma.applyMatrix3(e),
              this.setXY(t, ma.x, ma.y));
        else if (this.itemSize === 3)
          for (let t = 0, n = this.count; t < n; t++)
            (wt.fromBufferAttribute(this, t),
              wt.applyMatrix3(e),
              this.setXYZ(t, wt.x, wt.y, wt.z));
        return this;
      }
      applyMatrix4(e) {
        for (let t = 0, n = this.count; t < n; t++)
          (wt.fromBufferAttribute(this, t),
            wt.applyMatrix4(e),
            this.setXYZ(t, wt.x, wt.y, wt.z));
        return this;
      }
      applyNormalMatrix(e) {
        for (let t = 0, n = this.count; t < n; t++)
          (wt.fromBufferAttribute(this, t),
            wt.applyNormalMatrix(e),
            this.setXYZ(t, wt.x, wt.y, wt.z));
        return this;
      }
      transformDirection(e) {
        for (let t = 0, n = this.count; t < n; t++)
          (wt.fromBufferAttribute(this, t),
            wt.transformDirection(e),
            this.setXYZ(t, wt.x, wt.y, wt.z));
        return this;
      }
      set(e, t = 0) {
        return (this.array.set(e, t), this);
      }
      getComponent(e, t) {
        let n = this.array[e * this.itemSize + t];
        return (this.normalized && (n = $s(n, this.array)), n);
      }
      setComponent(e, t, n) {
        return (
          this.normalized && (n = qt(n, this.array)),
          (this.array[e * this.itemSize + t] = n),
          this
        );
      }
      getX(e) {
        let t = this.array[e * this.itemSize];
        return (this.normalized && (t = $s(t, this.array)), t);
      }
      setX(e, t) {
        return (
          this.normalized && (t = qt(t, this.array)),
          (this.array[e * this.itemSize] = t),
          this
        );
      }
      getY(e) {
        let t = this.array[e * this.itemSize + 1];
        return (this.normalized && (t = $s(t, this.array)), t);
      }
      setY(e, t) {
        return (
          this.normalized && (t = qt(t, this.array)),
          (this.array[e * this.itemSize + 1] = t),
          this
        );
      }
      getZ(e) {
        let t = this.array[e * this.itemSize + 2];
        return (this.normalized && (t = $s(t, this.array)), t);
      }
      setZ(e, t) {
        return (
          this.normalized && (t = qt(t, this.array)),
          (this.array[e * this.itemSize + 2] = t),
          this
        );
      }
      getW(e) {
        let t = this.array[e * this.itemSize + 3];
        return (this.normalized && (t = $s(t, this.array)), t);
      }
      setW(e, t) {
        return (
          this.normalized && (t = qt(t, this.array)),
          (this.array[e * this.itemSize + 3] = t),
          this
        );
      }
      setXY(e, t, n) {
        return (
          (e *= this.itemSize),
          this.normalized && ((t = qt(t, this.array)), (n = qt(n, this.array))),
          (this.array[e + 0] = t),
          (this.array[e + 1] = n),
          this
        );
      }
      setXYZ(e, t, n, s) {
        return (
          (e *= this.itemSize),
          this.normalized &&
            ((t = qt(t, this.array)),
            (n = qt(n, this.array)),
            (s = qt(s, this.array))),
          (this.array[e + 0] = t),
          (this.array[e + 1] = n),
          (this.array[e + 2] = s),
          this
        );
      }
      setXYZW(e, t, n, s, r) {
        return (
          (e *= this.itemSize),
          this.normalized &&
            ((t = qt(t, this.array)),
            (n = qt(n, this.array)),
            (s = qt(s, this.array)),
            (r = qt(r, this.array))),
          (this.array[e + 0] = t),
          (this.array[e + 1] = n),
          (this.array[e + 2] = s),
          (this.array[e + 3] = r),
          this
        );
      }
      onUpload(e) {
        return ((this.onUploadCallback = e), this);
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let e = {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: Array.from(this.array),
          normalized: this.normalized,
        };
        return (
          this.name !== "" && (e.name = this.name),
          this.usage !== ac && (e.usage = this.usage),
          e
        );
      }
    };
  var hr = class extends nn {
    constructor(e, t, n) {
      super(new Uint16Array(e), t, n);
    }
  };
  var ur = class extends nn {
    constructor(e, t, n) {
      super(new Uint32Array(e), t, n);
    }
  };
  var Tt = class extends nn {
      constructor(e, t, n) {
        super(new Float32Array(e), t, n);
      }
    },
    cf = 0,
    hn = new ut(),
    Yl = new Dt(),
    fs = new D(),
    tn = new Cn(),
    er = new Cn(),
    Pt = new D(),
    sn = class i extends Jn {
      constructor() {
        (super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: cf++ }),
          (this.uuid = Ns()),
          (this.name = ""),
          (this.type = "BufferGeometry"),
          (this.index = null),
          (this.indirect = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.morphTargetsRelative = !1),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null),
          (this.drawRange = { start: 0, count: 1 / 0 }),
          (this.userData = {}));
      }
      getIndex() {
        return this.index;
      }
      setIndex(e) {
        return (
          Array.isArray(e)
            ? (this.index = new (Dc(e) ? ur : hr)(e, 1))
            : (this.index = e),
          this
        );
      }
      setIndirect(e) {
        return ((this.indirect = e), this);
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(e) {
        return this.attributes[e];
      }
      setAttribute(e, t) {
        return ((this.attributes[e] = t), this);
      }
      deleteAttribute(e) {
        return (delete this.attributes[e], this);
      }
      hasAttribute(e) {
        return this.attributes[e] !== void 0;
      }
      addGroup(e, t, n = 0) {
        this.groups.push({ start: e, count: t, materialIndex: n });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(e, t) {
        ((this.drawRange.start = e), (this.drawRange.count = t));
      }
      applyMatrix4(e) {
        let t = this.attributes.position;
        t !== void 0 && (t.applyMatrix4(e), (t.needsUpdate = !0));
        let n = this.attributes.normal;
        if (n !== void 0) {
          let r = new We().getNormalMatrix(e);
          (n.applyNormalMatrix(r), (n.needsUpdate = !0));
        }
        let s = this.attributes.tangent;
        return (
          s !== void 0 && (s.transformDirection(e), (s.needsUpdate = !0)),
          this.boundingBox !== null && this.computeBoundingBox(),
          this.boundingSphere !== null && this.computeBoundingSphere(),
          this
        );
      }
      applyQuaternion(e) {
        return (hn.makeRotationFromQuaternion(e), this.applyMatrix4(hn), this);
      }
      rotateX(e) {
        return (hn.makeRotationX(e), this.applyMatrix4(hn), this);
      }
      rotateY(e) {
        return (hn.makeRotationY(e), this.applyMatrix4(hn), this);
      }
      rotateZ(e) {
        return (hn.makeRotationZ(e), this.applyMatrix4(hn), this);
      }
      translate(e, t, n) {
        return (hn.makeTranslation(e, t, n), this.applyMatrix4(hn), this);
      }
      scale(e, t, n) {
        return (hn.makeScale(e, t, n), this.applyMatrix4(hn), this);
      }
      lookAt(e) {
        return (
          Yl.lookAt(e),
          Yl.updateMatrix(),
          this.applyMatrix4(Yl.matrix),
          this
        );
      }
      center() {
        return (
          this.computeBoundingBox(),
          this.boundingBox.getCenter(fs).negate(),
          this.translate(fs.x, fs.y, fs.z),
          this
        );
      }
      setFromPoints(e) {
        let t = this.getAttribute("position");
        if (t === void 0) {
          let n = [];
          for (let s = 0, r = e.length; s < r; s++) {
            let a = e[s];
            n.push(a.x, a.y, a.z || 0);
          }
          this.setAttribute("position", new Tt(n, 3));
        } else {
          let n = Math.min(e.length, t.count);
          for (let s = 0; s < n; s++) {
            let r = e[s];
            t.setXYZ(s, r.x, r.y, r.z || 0);
          }
          (e.length > t.count &&
            console.warn(
              "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
            ),
            (t.needsUpdate = !0));
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new Cn());
        let e = this.attributes.position,
          t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute) {
          (console.error(
            "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
            this,
          ),
            this.boundingBox.set(
              new D(-1 / 0, -1 / 0, -1 / 0),
              new D(1 / 0, 1 / 0, 1 / 0),
            ));
          return;
        }
        if (e !== void 0) {
          if ((this.boundingBox.setFromBufferAttribute(e), t))
            for (let n = 0, s = t.length; n < s; n++) {
              let r = t[n];
              (tn.setFromBufferAttribute(r),
                this.morphTargetsRelative
                  ? (Pt.addVectors(this.boundingBox.min, tn.min),
                    this.boundingBox.expandByPoint(Pt),
                    Pt.addVectors(this.boundingBox.max, tn.max),
                    this.boundingBox.expandByPoint(Pt))
                  : (this.boundingBox.expandByPoint(tn.min),
                    this.boundingBox.expandByPoint(tn.max)));
            }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) ||
          isNaN(this.boundingBox.min.y) ||
          isNaN(this.boundingBox.min.z)) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
            this,
          );
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new Ni());
        let e = this.attributes.position,
          t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute) {
          (console.error(
            "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
            this,
          ),
            this.boundingSphere.set(new D(), 1 / 0));
          return;
        }
        if (e) {
          let n = this.boundingSphere.center;
          if ((tn.setFromBufferAttribute(e), t))
            for (let r = 0, a = t.length; r < a; r++) {
              let o = t[r];
              (er.setFromBufferAttribute(o),
                this.morphTargetsRelative
                  ? (Pt.addVectors(tn.min, er.min),
                    tn.expandByPoint(Pt),
                    Pt.addVectors(tn.max, er.max),
                    tn.expandByPoint(Pt))
                  : (tn.expandByPoint(er.min), tn.expandByPoint(er.max)));
            }
          tn.getCenter(n);
          let s = 0;
          for (let r = 0, a = e.count; r < a; r++)
            (Pt.fromBufferAttribute(e, r),
              (s = Math.max(s, n.distanceToSquared(Pt))));
          if (t)
            for (let r = 0, a = t.length; r < a; r++) {
              let o = t[r],
                l = this.morphTargetsRelative;
              for (let c = 0, h = o.count; c < h; c++)
                (Pt.fromBufferAttribute(o, c),
                  l && (fs.fromBufferAttribute(e, c), Pt.add(fs)),
                  (s = Math.max(s, n.distanceToSquared(Pt))));
            }
          ((this.boundingSphere.radius = Math.sqrt(s)),
            isNaN(this.boundingSphere.radius) &&
              console.error(
                'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
                this,
              ));
        }
      }
      computeTangents() {
        let e = this.index,
          t = this.attributes;
        if (
          e === null ||
          t.position === void 0 ||
          t.normal === void 0 ||
          t.uv === void 0
        ) {
          console.error(
            "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
          );
          return;
        }
        let n = t.position,
          s = t.normal,
          r = t.uv;
        this.hasAttribute("tangent") === !1 &&
          this.setAttribute(
            "tangent",
            new nn(new Float32Array(4 * n.count), 4),
          );
        let a = this.getAttribute("tangent"),
          o = [],
          l = [];
        for (let L = 0; L < n.count; L++) ((o[L] = new D()), (l[L] = new D()));
        let c = new D(),
          h = new D(),
          u = new D(),
          f = new me(),
          p = new me(),
          g = new me(),
          _ = new D(),
          m = new D();
        function d(L, b, y) {
          (c.fromBufferAttribute(n, L),
            h.fromBufferAttribute(n, b),
            u.fromBufferAttribute(n, y),
            f.fromBufferAttribute(r, L),
            p.fromBufferAttribute(r, b),
            g.fromBufferAttribute(r, y),
            h.sub(c),
            u.sub(c),
            p.sub(f),
            g.sub(f));
          let R = 1 / (p.x * g.y - g.x * p.y);
          isFinite(R) &&
            (_.copy(h)
              .multiplyScalar(g.y)
              .addScaledVector(u, -p.y)
              .multiplyScalar(R),
            m
              .copy(u)
              .multiplyScalar(p.x)
              .addScaledVector(h, -g.x)
              .multiplyScalar(R),
            o[L].add(_),
            o[b].add(_),
            o[y].add(_),
            l[L].add(m),
            l[b].add(m),
            l[y].add(m));
        }
        let T = this.groups;
        T.length === 0 && (T = [{ start: 0, count: e.count }]);
        for (let L = 0, b = T.length; L < b; ++L) {
          let y = T[L],
            R = y.start,
            O = y.count;
          for (let B = R, H = R + O; B < H; B += 3)
            d(e.getX(B + 0), e.getX(B + 1), e.getX(B + 2));
        }
        let S = new D(),
          v = new D(),
          C = new D(),
          E = new D();
        function I(L) {
          (C.fromBufferAttribute(s, L), E.copy(C));
          let b = o[L];
          (S.copy(b),
            S.sub(C.multiplyScalar(C.dot(b))).normalize(),
            v.crossVectors(E, b));
          let R = v.dot(l[L]) < 0 ? -1 : 1;
          a.setXYZW(L, S.x, S.y, S.z, R);
        }
        for (let L = 0, b = T.length; L < b; ++L) {
          let y = T[L],
            R = y.start,
            O = y.count;
          for (let B = R, H = R + O; B < H; B += 3)
            (I(e.getX(B + 0)), I(e.getX(B + 1)), I(e.getX(B + 2)));
        }
      }
      computeVertexNormals() {
        let e = this.index,
          t = this.getAttribute("position");
        if (t !== void 0) {
          let n = this.getAttribute("normal");
          if (n === void 0)
            ((n = new nn(new Float32Array(t.count * 3), 3)),
              this.setAttribute("normal", n));
          else for (let f = 0, p = n.count; f < p; f++) n.setXYZ(f, 0, 0, 0);
          let s = new D(),
            r = new D(),
            a = new D(),
            o = new D(),
            l = new D(),
            c = new D(),
            h = new D(),
            u = new D();
          if (e)
            for (let f = 0, p = e.count; f < p; f += 3) {
              let g = e.getX(f + 0),
                _ = e.getX(f + 1),
                m = e.getX(f + 2);
              (s.fromBufferAttribute(t, g),
                r.fromBufferAttribute(t, _),
                a.fromBufferAttribute(t, m),
                h.subVectors(a, r),
                u.subVectors(s, r),
                h.cross(u),
                o.fromBufferAttribute(n, g),
                l.fromBufferAttribute(n, _),
                c.fromBufferAttribute(n, m),
                o.add(h),
                l.add(h),
                c.add(h),
                n.setXYZ(g, o.x, o.y, o.z),
                n.setXYZ(_, l.x, l.y, l.z),
                n.setXYZ(m, c.x, c.y, c.z));
            }
          else
            for (let f = 0, p = t.count; f < p; f += 3)
              (s.fromBufferAttribute(t, f + 0),
                r.fromBufferAttribute(t, f + 1),
                a.fromBufferAttribute(t, f + 2),
                h.subVectors(a, r),
                u.subVectors(s, r),
                h.cross(u),
                n.setXYZ(f + 0, h.x, h.y, h.z),
                n.setXYZ(f + 1, h.x, h.y, h.z),
                n.setXYZ(f + 2, h.x, h.y, h.z));
          (this.normalizeNormals(), (n.needsUpdate = !0));
        }
      }
      normalizeNormals() {
        let e = this.attributes.normal;
        for (let t = 0, n = e.count; t < n; t++)
          (Pt.fromBufferAttribute(e, t),
            Pt.normalize(),
            e.setXYZ(t, Pt.x, Pt.y, Pt.z));
      }
      toNonIndexed() {
        function e(o, l) {
          let c = o.array,
            h = o.itemSize,
            u = o.normalized,
            f = new c.constructor(l.length * h),
            p = 0,
            g = 0;
          for (let _ = 0, m = l.length; _ < m; _++) {
            o.isInterleavedBufferAttribute
              ? (p = l[_] * o.data.stride + o.offset)
              : (p = l[_] * h);
            for (let d = 0; d < h; d++) f[g++] = c[p++];
          }
          return new nn(f, h, u);
        }
        if (this.index === null)
          return (
            console.warn(
              "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.",
            ),
            this
          );
        let t = new i(),
          n = this.index.array,
          s = this.attributes;
        for (let o in s) {
          let l = s[o],
            c = e(l, n);
          t.setAttribute(o, c);
        }
        let r = this.morphAttributes;
        for (let o in r) {
          let l = [],
            c = r[o];
          for (let h = 0, u = c.length; h < u; h++) {
            let f = c[h],
              p = e(f, n);
            l.push(p);
          }
          t.morphAttributes[o] = l;
        }
        t.morphTargetsRelative = this.morphTargetsRelative;
        let a = this.groups;
        for (let o = 0, l = a.length; o < l; o++) {
          let c = a[o];
          t.addGroup(c.start, c.count, c.materialIndex);
        }
        return t;
      }
      toJSON() {
        let e = {
          metadata: {
            version: 4.7,
            type: "BufferGeometry",
            generator: "BufferGeometry.toJSON",
          },
        };
        if (
          ((e.uuid = this.uuid),
          (e.type = this.type),
          this.name !== "" && (e.name = this.name),
          Object.keys(this.userData).length > 0 && (e.userData = this.userData),
          this.parameters !== void 0)
        ) {
          let l = this.parameters;
          for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
          return e;
        }
        e.data = { attributes: {} };
        let t = this.index;
        t !== null &&
          (e.data.index = {
            type: t.array.constructor.name,
            array: Array.prototype.slice.call(t.array),
          });
        let n = this.attributes;
        for (let l in n) {
          let c = n[l];
          e.data.attributes[l] = c.toJSON(e.data);
        }
        let s = {},
          r = !1;
        for (let l in this.morphAttributes) {
          let c = this.morphAttributes[l],
            h = [];
          for (let u = 0, f = c.length; u < f; u++) {
            let p = c[u];
            h.push(p.toJSON(e.data));
          }
          h.length > 0 && ((s[l] = h), (r = !0));
        }
        r &&
          ((e.data.morphAttributes = s),
          (e.data.morphTargetsRelative = this.morphTargetsRelative));
        let a = this.groups;
        a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
        let o = this.boundingSphere;
        return (o !== null && (e.data.boundingSphere = o.toJSON()), e);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        ((this.index = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        let t = {};
        this.name = e.name;
        let n = e.index;
        n !== null && this.setIndex(n.clone());
        let s = e.attributes;
        for (let c in s) {
          let h = s[c];
          this.setAttribute(c, h.clone(t));
        }
        let r = e.morphAttributes;
        for (let c in r) {
          let h = [],
            u = r[c];
          for (let f = 0, p = u.length; f < p; f++) h.push(u[f].clone(t));
          this.morphAttributes[c] = h;
        }
        this.morphTargetsRelative = e.morphTargetsRelative;
        let a = e.groups;
        for (let c = 0, h = a.length; c < h; c++) {
          let u = a[c];
          this.addGroup(u.start, u.count, u.materialIndex);
        }
        let o = e.boundingBox;
        o !== null && (this.boundingBox = o.clone());
        let l = e.boundingSphere;
        return (
          l !== null && (this.boundingSphere = l.clone()),
          (this.drawRange.start = e.drawRange.start),
          (this.drawRange.count = e.drawRange.count),
          (this.userData = e.userData),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Nh = new ut(),
    Ci = new Ms(),
    ga = new Ni(),
    Fh = new D(),
    _a = new D(),
    xa = new D(),
    va = new D(),
    Zl = new D(),
    ya = new D(),
    Oh = new D(),
    Ma = new D(),
    Ut = class extends Dt {
      constructor(e = new sn(), t = new hi()) {
        (super(),
          (this.isMesh = !0),
          (this.type = "Mesh"),
          (this.geometry = e),
          (this.material = t),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          (this.count = 1),
          this.updateMorphTargets());
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          e.morphTargetInfluences !== void 0 &&
            (this.morphTargetInfluences = e.morphTargetInfluences.slice()),
          e.morphTargetDictionary !== void 0 &&
            (this.morphTargetDictionary = Object.assign(
              {},
              e.morphTargetDictionary,
            )),
          (this.material = Array.isArray(e.material)
            ? e.material.slice()
            : e.material),
          (this.geometry = e.geometry),
          this
        );
      }
      updateMorphTargets() {
        let t = this.geometry.morphAttributes,
          n = Object.keys(t);
        if (n.length > 0) {
          let s = t[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []),
              (this.morphTargetDictionary = {}));
            for (let r = 0, a = s.length; r < a; r++) {
              let o = s[r].name || String(r);
              (this.morphTargetInfluences.push(0),
                (this.morphTargetDictionary[o] = r));
            }
          }
        }
      }
      getVertexPosition(e, t) {
        let n = this.geometry,
          s = n.attributes.position,
          r = n.morphAttributes.position,
          a = n.morphTargetsRelative;
        t.fromBufferAttribute(s, e);
        let o = this.morphTargetInfluences;
        if (r && o) {
          ya.set(0, 0, 0);
          for (let l = 0, c = r.length; l < c; l++) {
            let h = o[l],
              u = r[l];
            h !== 0 &&
              (Zl.fromBufferAttribute(u, e),
              a ? ya.addScaledVector(Zl, h) : ya.addScaledVector(Zl.sub(t), h));
          }
          t.add(ya);
        }
        return t;
      }
      raycast(e, t) {
        let n = this.geometry,
          s = this.material,
          r = this.matrixWorld;
        s !== void 0 &&
          (n.boundingSphere === null && n.computeBoundingSphere(),
          ga.copy(n.boundingSphere),
          ga.applyMatrix4(r),
          Ci.copy(e.ray).recast(e.near),
          !(
            ga.containsPoint(Ci.origin) === !1 &&
            (Ci.intersectSphere(ga, Fh) === null ||
              Ci.origin.distanceToSquared(Fh) > (e.far - e.near) ** 2)
          ) &&
            (Nh.copy(r).invert(),
            Ci.copy(e.ray).applyMatrix4(Nh),
            !(
              n.boundingBox !== null && Ci.intersectsBox(n.boundingBox) === !1
            ) && this._computeIntersections(e, t, Ci)));
      }
      _computeIntersections(e, t, n) {
        let s,
          r = this.geometry,
          a = this.material,
          o = r.index,
          l = r.attributes.position,
          c = r.attributes.uv,
          h = r.attributes.uv1,
          u = r.attributes.normal,
          f = r.groups,
          p = r.drawRange;
        if (o !== null)
          if (Array.isArray(a))
            for (let g = 0, _ = f.length; g < _; g++) {
              let m = f[g],
                d = a[m.materialIndex],
                T = Math.max(m.start, p.start),
                S = Math.min(
                  o.count,
                  Math.min(m.start + m.count, p.start + p.count),
                );
              for (let v = T, C = S; v < C; v += 3) {
                let E = o.getX(v),
                  I = o.getX(v + 1),
                  L = o.getX(v + 2);
                ((s = Sa(this, d, e, n, c, h, u, E, I, L)),
                  s &&
                    ((s.faceIndex = Math.floor(v / 3)),
                    (s.face.materialIndex = m.materialIndex),
                    t.push(s)));
              }
            }
          else {
            let g = Math.max(0, p.start),
              _ = Math.min(o.count, p.start + p.count);
            for (let m = g, d = _; m < d; m += 3) {
              let T = o.getX(m),
                S = o.getX(m + 1),
                v = o.getX(m + 2);
              ((s = Sa(this, a, e, n, c, h, u, T, S, v)),
                s && ((s.faceIndex = Math.floor(m / 3)), t.push(s)));
            }
          }
        else if (l !== void 0)
          if (Array.isArray(a))
            for (let g = 0, _ = f.length; g < _; g++) {
              let m = f[g],
                d = a[m.materialIndex],
                T = Math.max(m.start, p.start),
                S = Math.min(
                  l.count,
                  Math.min(m.start + m.count, p.start + p.count),
                );
              for (let v = T, C = S; v < C; v += 3) {
                let E = v,
                  I = v + 1,
                  L = v + 2;
                ((s = Sa(this, d, e, n, c, h, u, E, I, L)),
                  s &&
                    ((s.faceIndex = Math.floor(v / 3)),
                    (s.face.materialIndex = m.materialIndex),
                    t.push(s)));
              }
            }
          else {
            let g = Math.max(0, p.start),
              _ = Math.min(l.count, p.start + p.count);
            for (let m = g, d = _; m < d; m += 3) {
              let T = m,
                S = m + 1,
                v = m + 2;
              ((s = Sa(this, a, e, n, c, h, u, T, S, v)),
                s && ((s.faceIndex = Math.floor(m / 3)), t.push(s)));
            }
          }
      }
    };
  function hf(i, e, t, n, s, r, a, o) {
    let l;
    if (
      (e.side === Nt
        ? (l = n.intersectTriangle(a, r, s, !0, o))
        : (l = n.intersectTriangle(s, r, a, e.side === Zn, o)),
      l === null)
    )
      return null;
    (Ma.copy(o), Ma.applyMatrix4(i.matrixWorld));
    let c = t.ray.origin.distanceTo(Ma);
    return c < t.near || c > t.far
      ? null
      : { distance: c, point: Ma.clone(), object: i };
  }
  function Sa(i, e, t, n, s, r, a, o, l, c) {
    (i.getVertexPosition(o, _a),
      i.getVertexPosition(l, xa),
      i.getVertexPosition(c, va));
    let h = hf(i, e, t, n, _a, xa, va, Oh);
    if (h) {
      let u = new D();
      (Xn.getBarycoord(Oh, _a, xa, va, u),
        s && (h.uv = Xn.getInterpolatedAttribute(s, o, l, c, u, new me())),
        r && (h.uv1 = Xn.getInterpolatedAttribute(r, o, l, c, u, new me())),
        a &&
          ((h.normal = Xn.getInterpolatedAttribute(a, o, l, c, u, new D())),
          h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)));
      let f = { a: o, b: l, c, normal: new D(), materialIndex: 0 };
      (Xn.getNormal(_a, xa, va, f.normal), (h.face = f), (h.barycoord = u));
    }
    return h;
  }
  var bs = class i extends sn {
    constructor(e = 1, t = 1, n = 1, s = 1, r = 1, a = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = {
          width: e,
          height: t,
          depth: n,
          widthSegments: s,
          heightSegments: r,
          depthSegments: a,
        }));
      let o = this;
      ((s = Math.floor(s)), (r = Math.floor(r)), (a = Math.floor(a)));
      let l = [],
        c = [],
        h = [],
        u = [],
        f = 0,
        p = 0;
      (g("z", "y", "x", -1, -1, n, t, e, a, r, 0),
        g("z", "y", "x", 1, -1, n, t, -e, a, r, 1),
        g("x", "z", "y", 1, 1, e, n, t, s, a, 2),
        g("x", "z", "y", 1, -1, e, n, -t, s, a, 3),
        g("x", "y", "z", 1, -1, e, t, n, s, r, 4),
        g("x", "y", "z", -1, -1, e, t, -n, s, r, 5),
        this.setIndex(l),
        this.setAttribute("position", new Tt(c, 3)),
        this.setAttribute("normal", new Tt(h, 3)),
        this.setAttribute("uv", new Tt(u, 2)));
      function g(_, m, d, T, S, v, C, E, I, L, b) {
        let y = v / I,
          R = C / L,
          O = v / 2,
          B = C / 2,
          H = E / 2,
          X = I + 1,
          G = L + 1,
          ee = 0,
          V = 0,
          he = new D();
        for (let ue = 0; ue < G; ue++) {
          let _e = ue * R - B;
          for (let Be = 0; Be < X; Be++) {
            let Je = Be * y - O;
            ((he[_] = Je * T),
              (he[m] = _e * S),
              (he[d] = H),
              c.push(he.x, he.y, he.z),
              (he[_] = 0),
              (he[m] = 0),
              (he[d] = E > 0 ? 1 : -1),
              h.push(he.x, he.y, he.z),
              u.push(Be / I),
              u.push(1 - ue / L),
              (ee += 1));
          }
        }
        for (let ue = 0; ue < L; ue++)
          for (let _e = 0; _e < I; _e++) {
            let Be = f + _e + X * ue,
              Je = f + _e + X * (ue + 1),
              et = f + (_e + 1) + X * (ue + 1),
              Ke = f + (_e + 1) + X * ue;
            (l.push(Be, Je, Ke), l.push(Je, et, Ke), (V += 6));
          }
        (o.addGroup(p, V, b), (p += V), (f += ee));
      }
    }
    copy(e) {
      return (
        super.copy(e),
        (this.parameters = Object.assign({}, e.parameters)),
        this
      );
    }
    static fromJSON(e) {
      return new i(
        e.width,
        e.height,
        e.depth,
        e.widthSegments,
        e.heightSegments,
        e.depthSegments,
      );
    }
  };
  function Hi(i) {
    let e = {};
    for (let t in i) {
      e[t] = {};
      for (let n in i[t]) {
        let s = i[t][n];
        s &&
        (s.isColor ||
          s.isMatrix3 ||
          s.isMatrix4 ||
          s.isVector2 ||
          s.isVector3 ||
          s.isVector4 ||
          s.isTexture ||
          s.isQuaternion)
          ? s.isRenderTargetTexture
            ? (console.warn(
                "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
              ),
              (e[t][n] = null))
            : (e[t][n] = s.clone())
          : Array.isArray(s)
            ? (e[t][n] = s.slice())
            : (e[t][n] = s);
      }
    }
    return e;
  }
  function Vt(i) {
    let e = {};
    for (let t = 0; t < i.length; t++) {
      let n = Hi(i[t]);
      for (let s in n) e[s] = n[s];
    }
    return e;
  }
  function uf(i) {
    let e = [];
    for (let t = 0; t < i.length; t++) e.push(i[t].clone());
    return e;
  }
  function Uc(i) {
    let e = i.getRenderTarget();
    return e === null
      ? i.outputColorSpace
      : e.isXRRenderTarget === !0
        ? e.texture.colorSpace
        : tt.workingColorSpace;
  }
  var Vu = { clone: Hi, merge: Vt },
    df = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
    ff = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
    Mn = class extends Rn {
      constructor(e) {
        (super(),
          (this.isShaderMaterial = !0),
          (this.type = "ShaderMaterial"),
          (this.defines = {}),
          (this.uniforms = {}),
          (this.uniformsGroups = []),
          (this.vertexShader = df),
          (this.fragmentShader = ff),
          (this.linewidth = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.fog = !1),
          (this.lights = !1),
          (this.clipping = !1),
          (this.forceSinglePass = !0),
          (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
          (this.defaultAttributeValues = {
            color: [1, 1, 1],
            uv: [0, 0],
            uv1: [0, 0],
          }),
          (this.index0AttributeName = void 0),
          (this.uniformsNeedUpdate = !1),
          (this.glslVersion = null),
          e !== void 0 && this.setValues(e));
      }
      copy(e) {
        return (
          super.copy(e),
          (this.fragmentShader = e.fragmentShader),
          (this.vertexShader = e.vertexShader),
          (this.uniforms = Hi(e.uniforms)),
          (this.uniformsGroups = uf(e.uniformsGroups)),
          (this.defines = Object.assign({}, e.defines)),
          (this.wireframe = e.wireframe),
          (this.wireframeLinewidth = e.wireframeLinewidth),
          (this.fog = e.fog),
          (this.lights = e.lights),
          (this.clipping = e.clipping),
          (this.extensions = Object.assign({}, e.extensions)),
          (this.glslVersion = e.glslVersion),
          this
        );
      }
      toJSON(e) {
        let t = super.toJSON(e);
        ((t.glslVersion = this.glslVersion), (t.uniforms = {}));
        for (let s in this.uniforms) {
          let a = this.uniforms[s].value;
          a && a.isTexture
            ? (t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid })
            : a && a.isColor
              ? (t.uniforms[s] = { type: "c", value: a.getHex() })
              : a && a.isVector2
                ? (t.uniforms[s] = { type: "v2", value: a.toArray() })
                : a && a.isVector3
                  ? (t.uniforms[s] = { type: "v3", value: a.toArray() })
                  : a && a.isVector4
                    ? (t.uniforms[s] = { type: "v4", value: a.toArray() })
                    : a && a.isMatrix3
                      ? (t.uniforms[s] = { type: "m3", value: a.toArray() })
                      : a && a.isMatrix4
                        ? (t.uniforms[s] = { type: "m4", value: a.toArray() })
                        : (t.uniforms[s] = { value: a });
        }
        (Object.keys(this.defines).length > 0 && (t.defines = this.defines),
          (t.vertexShader = this.vertexShader),
          (t.fragmentShader = this.fragmentShader),
          (t.lights = this.lights),
          (t.clipping = this.clipping));
        let n = {};
        for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
        return (Object.keys(n).length > 0 && (t.extensions = n), t);
      }
    },
    dr = class extends Dt {
      constructor() {
        (super(),
          (this.isCamera = !0),
          (this.type = "Camera"),
          (this.matrixWorldInverse = new ut()),
          (this.projectionMatrix = new ut()),
          (this.projectionMatrixInverse = new ut()),
          (this.coordinateSystem = xn),
          (this._reversedDepth = !1));
      }
      get reversedDepth() {
        return this._reversedDepth;
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          this.matrixWorldInverse.copy(e.matrixWorldInverse),
          this.projectionMatrix.copy(e.projectionMatrix),
          this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
          (this.coordinateSystem = e.coordinateSystem),
          this
        );
      }
      getWorldDirection(e) {
        return super.getWorldDirection(e).negate();
      }
      updateMatrixWorld(e) {
        (super.updateMatrixWorld(e),
          this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      updateWorldMatrix(e, t) {
        (super.updateWorldMatrix(e, t),
          this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    oi = new D(),
    Bh = new me(),
    zh = new me(),
    Yt = class extends dr {
      constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
        (super(),
          (this.isPerspectiveCamera = !0),
          (this.type = "PerspectiveCamera"),
          (this.fov = e),
          (this.zoom = 1),
          (this.near = n),
          (this.far = s),
          (this.focus = 10),
          (this.aspect = t),
          (this.view = null),
          (this.filmGauge = 35),
          (this.filmOffset = 0),
          this.updateProjectionMatrix());
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.fov = e.fov),
          (this.zoom = e.zoom),
          (this.near = e.near),
          (this.far = e.far),
          (this.focus = e.focus),
          (this.aspect = e.aspect),
          (this.view = e.view === null ? null : Object.assign({}, e.view)),
          (this.filmGauge = e.filmGauge),
          (this.filmOffset = e.filmOffset),
          this
        );
      }
      setFocalLength(e) {
        let t = (0.5 * this.getFilmHeight()) / e;
        ((this.fov = za * 2 * Math.atan(t)), this.updateProjectionMatrix());
      }
      getFocalLength() {
        let e = Math.tan(Ua * 0.5 * this.fov);
        return (0.5 * this.getFilmHeight()) / e;
      }
      getEffectiveFOV() {
        return za * 2 * Math.atan(Math.tan(Ua * 0.5 * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(e, t, n) {
        (oi.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          t.set(oi.x, oi.y).multiplyScalar(-e / oi.z),
          oi.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          n.set(oi.x, oi.y).multiplyScalar(-e / oi.z));
      }
      getViewSize(e, t) {
        return (this.getViewBounds(e, Bh, zh), t.subVectors(zh, Bh));
      }
      setViewOffset(e, t, n, s, r, a) {
        ((this.aspect = e / t),
          this.view === null &&
            (this.view = {
              enabled: !0,
              fullWidth: 1,
              fullHeight: 1,
              offsetX: 0,
              offsetY: 0,
              width: 1,
              height: 1,
            }),
          (this.view.enabled = !0),
          (this.view.fullWidth = e),
          (this.view.fullHeight = t),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = a),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
          this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let e = this.near,
          t = (e * Math.tan(Ua * 0.5 * this.fov)) / this.zoom,
          n = 2 * t,
          s = this.aspect * n,
          r = -0.5 * s,
          a = this.view;
        if (this.view !== null && this.view.enabled) {
          let l = a.fullWidth,
            c = a.fullHeight;
          ((r += (a.offsetX * s) / l),
            (t -= (a.offsetY * n) / c),
            (s *= a.width / l),
            (n *= a.height / c));
        }
        let o = this.filmOffset;
        (o !== 0 && (r += (e * o) / this.getFilmWidth()),
          this.projectionMatrix.makePerspective(
            r,
            r + s,
            t,
            t - n,
            e,
            this.far,
            this.coordinateSystem,
            this.reversedDepth,
          ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.fov = this.fov),
          (t.object.zoom = this.zoom),
          (t.object.near = this.near),
          (t.object.far = this.far),
          (t.object.focus = this.focus),
          (t.object.aspect = this.aspect),
          this.view !== null && (t.object.view = Object.assign({}, this.view)),
          (t.object.filmGauge = this.filmGauge),
          (t.object.filmOffset = this.filmOffset),
          t
        );
      }
    },
    ps = -90,
    ms = 1,
    Ga = class extends Dt {
      constructor(e, t, n) {
        (super(),
          (this.type = "CubeCamera"),
          (this.renderTarget = n),
          (this.coordinateSystem = null),
          (this.activeMipmapLevel = 0));
        let s = new Yt(ps, ms, e, t);
        ((s.layers = this.layers), this.add(s));
        let r = new Yt(ps, ms, e, t);
        ((r.layers = this.layers), this.add(r));
        let a = new Yt(ps, ms, e, t);
        ((a.layers = this.layers), this.add(a));
        let o = new Yt(ps, ms, e, t);
        ((o.layers = this.layers), this.add(o));
        let l = new Yt(ps, ms, e, t);
        ((l.layers = this.layers), this.add(l));
        let c = new Yt(ps, ms, e, t);
        ((c.layers = this.layers), this.add(c));
      }
      updateCoordinateSystem() {
        let e = this.coordinateSystem,
          t = this.children.concat(),
          [n, s, r, a, o, l] = t;
        for (let c of t) this.remove(c);
        if (e === xn)
          (n.up.set(0, 1, 0),
            n.lookAt(1, 0, 0),
            s.up.set(0, 1, 0),
            s.lookAt(-1, 0, 0),
            r.up.set(0, 0, -1),
            r.lookAt(0, 1, 0),
            a.up.set(0, 0, 1),
            a.lookAt(0, -1, 0),
            o.up.set(0, 1, 0),
            o.lookAt(0, 0, 1),
            l.up.set(0, 1, 0),
            l.lookAt(0, 0, -1));
        else if (e === or)
          (n.up.set(0, -1, 0),
            n.lookAt(-1, 0, 0),
            s.up.set(0, -1, 0),
            s.lookAt(1, 0, 0),
            r.up.set(0, 0, 1),
            r.lookAt(0, 1, 0),
            a.up.set(0, 0, -1),
            a.lookAt(0, -1, 0),
            o.up.set(0, -1, 0),
            o.lookAt(0, 0, 1),
            l.up.set(0, -1, 0),
            l.lookAt(0, 0, -1));
        else
          throw new Error(
            "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
              e,
          );
        for (let c of t) (this.add(c), c.updateMatrixWorld());
      }
      update(e, t) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: n, activeMipmapLevel: s } = this;
        this.coordinateSystem !== e.coordinateSystem &&
          ((this.coordinateSystem = e.coordinateSystem),
          this.updateCoordinateSystem());
        let [r, a, o, l, c, h] = this.children,
          u = e.getRenderTarget(),
          f = e.getActiveCubeFace(),
          p = e.getActiveMipmapLevel(),
          g = e.xr.enabled;
        e.xr.enabled = !1;
        let _ = n.texture.generateMipmaps;
        ((n.texture.generateMipmaps = !1),
          e.setRenderTarget(n, 0, s),
          e.render(t, r),
          e.setRenderTarget(n, 1, s),
          e.render(t, a),
          e.setRenderTarget(n, 2, s),
          e.render(t, o),
          e.setRenderTarget(n, 3, s),
          e.render(t, l),
          e.setRenderTarget(n, 4, s),
          e.render(t, c),
          (n.texture.generateMipmaps = _),
          e.setRenderTarget(n, 5, s),
          e.render(t, h),
          e.setRenderTarget(u, f, p),
          (e.xr.enabled = g),
          (n.texture.needsPMREMUpdate = !0));
      }
    },
    fr = class extends Zt {
      constructor(e = [], t = ki, n, s, r, a, o, l, c, h) {
        (super(e, t, n, s, r, a, o, l, c, h),
          (this.isCubeTexture = !0),
          (this.flipY = !1));
      }
      get images() {
        return this.image;
      }
      set images(e) {
        this.image = e;
      }
    },
    Wa = class extends An {
      constructor(e = 1, t = {}) {
        (super(e, e, t), (this.isWebGLCubeRenderTarget = !0));
        let n = { width: e, height: e, depth: 1 },
          s = [n, n, n, n, n, n];
        ((this.texture = new fr(s)),
          this._setTextureOptions(t),
          (this.texture.isRenderTargetTexture = !0));
      }
      fromEquirectangularTexture(e, t) {
        ((this.texture.type = t.type),
          (this.texture.colorSpace = t.colorSpace),
          (this.texture.generateMipmaps = t.generateMipmaps),
          (this.texture.minFilter = t.minFilter),
          (this.texture.magFilter = t.magFilter));
        let n = {
            uniforms: { tEquirect: { value: null } },
            vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
            fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
          },
          s = new bs(5, 5, 5),
          r = new Mn({
            name: "CubemapFromEquirect",
            uniforms: Hi(n.uniforms),
            vertexShader: n.vertexShader,
            fragmentShader: n.fragmentShader,
            side: Nt,
            blending: Kn,
          });
        r.uniforms.tEquirect.value = t;
        let a = new Ut(s, r),
          o = t.minFilter;
        return (
          t.minFilter === pi && (t.minFilter = vn),
          new Ga(1, 10, this).update(e, a),
          (t.minFilter = o),
          a.geometry.dispose(),
          a.material.dispose(),
          this
        );
      }
      clear(e, t = !0, n = !0, s = !0) {
        let r = e.getRenderTarget();
        for (let a = 0; a < 6; a++)
          (e.setRenderTarget(this, a), e.clear(t, n, s));
        e.setRenderTarget(r);
      }
    },
    qn = class extends Dt {
      constructor() {
        (super(), (this.isGroup = !0), (this.type = "Group"));
      }
    },
    pf = { type: "move" },
    ws = class {
      constructor() {
        ((this._targetRay = null), (this._grip = null), (this._hand = null));
      }
      getHandSpace() {
        return (
          this._hand === null &&
            ((this._hand = new qn()),
            (this._hand.matrixAutoUpdate = !1),
            (this._hand.visible = !1),
            (this._hand.joints = {}),
            (this._hand.inputState = { pinching: !1 })),
          this._hand
        );
      }
      getTargetRaySpace() {
        return (
          this._targetRay === null &&
            ((this._targetRay = new qn()),
            (this._targetRay.matrixAutoUpdate = !1),
            (this._targetRay.visible = !1),
            (this._targetRay.hasLinearVelocity = !1),
            (this._targetRay.linearVelocity = new D()),
            (this._targetRay.hasAngularVelocity = !1),
            (this._targetRay.angularVelocity = new D())),
          this._targetRay
        );
      }
      getGripSpace() {
        return (
          this._grip === null &&
            ((this._grip = new qn()),
            (this._grip.matrixAutoUpdate = !1),
            (this._grip.visible = !1),
            (this._grip.hasLinearVelocity = !1),
            (this._grip.linearVelocity = new D()),
            (this._grip.hasAngularVelocity = !1),
            (this._grip.angularVelocity = new D())),
          this._grip
        );
      }
      dispatchEvent(e) {
        return (
          this._targetRay !== null && this._targetRay.dispatchEvent(e),
          this._grip !== null && this._grip.dispatchEvent(e),
          this._hand !== null && this._hand.dispatchEvent(e),
          this
        );
      }
      connect(e) {
        if (e && e.hand) {
          let t = this._hand;
          if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
        }
        return (this.dispatchEvent({ type: "connected", data: e }), this);
      }
      disconnect(e) {
        return (
          this.dispatchEvent({ type: "disconnected", data: e }),
          this._targetRay !== null && (this._targetRay.visible = !1),
          this._grip !== null && (this._grip.visible = !1),
          this._hand !== null && (this._hand.visible = !1),
          this
        );
      }
      update(e, t, n) {
        let s = null,
          r = null,
          a = null,
          o = this._targetRay,
          l = this._grip,
          c = this._hand;
        if (e && t.session.visibilityState !== "visible-blurred") {
          if (c && e.hand) {
            a = !0;
            for (let _ of e.hand.values()) {
              let m = t.getJointPose(_, n),
                d = this._getHandJoint(c, _);
              (m !== null &&
                (d.matrix.fromArray(m.transform.matrix),
                d.matrix.decompose(d.position, d.rotation, d.scale),
                (d.matrixWorldNeedsUpdate = !0),
                (d.jointRadius = m.radius)),
                (d.visible = m !== null));
            }
            let h = c.joints["index-finger-tip"],
              u = c.joints["thumb-tip"],
              f = h.position.distanceTo(u.position),
              p = 0.02,
              g = 0.005;
            c.inputState.pinching && f > p + g
              ? ((c.inputState.pinching = !1),
                this.dispatchEvent({
                  type: "pinchend",
                  handedness: e.handedness,
                  target: this,
                }))
              : !c.inputState.pinching &&
                f <= p - g &&
                ((c.inputState.pinching = !0),
                this.dispatchEvent({
                  type: "pinchstart",
                  handedness: e.handedness,
                  target: this,
                }));
          } else
            l !== null &&
              e.gripSpace &&
              ((r = t.getPose(e.gripSpace, n)),
              r !== null &&
                (l.matrix.fromArray(r.transform.matrix),
                l.matrix.decompose(l.position, l.rotation, l.scale),
                (l.matrixWorldNeedsUpdate = !0),
                r.linearVelocity
                  ? ((l.hasLinearVelocity = !0),
                    l.linearVelocity.copy(r.linearVelocity))
                  : (l.hasLinearVelocity = !1),
                r.angularVelocity
                  ? ((l.hasAngularVelocity = !0),
                    l.angularVelocity.copy(r.angularVelocity))
                  : (l.hasAngularVelocity = !1)));
          o !== null &&
            ((s = t.getPose(e.targetRaySpace, n)),
            s === null && r !== null && (s = r),
            s !== null &&
              (o.matrix.fromArray(s.transform.matrix),
              o.matrix.decompose(o.position, o.rotation, o.scale),
              (o.matrixWorldNeedsUpdate = !0),
              s.linearVelocity
                ? ((o.hasLinearVelocity = !0),
                  o.linearVelocity.copy(s.linearVelocity))
                : (o.hasLinearVelocity = !1),
              s.angularVelocity
                ? ((o.hasAngularVelocity = !0),
                  o.angularVelocity.copy(s.angularVelocity))
                : (o.hasAngularVelocity = !1),
              this.dispatchEvent(pf)));
        }
        return (
          o !== null && (o.visible = s !== null),
          l !== null && (l.visible = r !== null),
          c !== null && (c.visible = a !== null),
          this
        );
      }
      _getHandJoint(e, t) {
        if (e.joints[t.jointName] === void 0) {
          let n = new qn();
          ((n.matrixAutoUpdate = !1),
            (n.visible = !1),
            (e.joints[t.jointName] = n),
            e.add(n));
        }
        return e.joints[t.jointName];
      }
    };
  var pr = class extends Dt {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new yn()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new yn()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(
            new CustomEvent("observe", { detail: this }),
          ));
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        e.background !== null && (this.background = e.background.clone()),
        e.environment !== null && (this.environment = e.environment.clone()),
        e.fog !== null && (this.fog = e.fog.clone()),
        (this.backgroundBlurriness = e.backgroundBlurriness),
        (this.backgroundIntensity = e.backgroundIntensity),
        this.backgroundRotation.copy(e.backgroundRotation),
        (this.environmentIntensity = e.environmentIntensity),
        this.environmentRotation.copy(e.environmentRotation),
        e.overrideMaterial !== null &&
          (this.overrideMaterial = e.overrideMaterial.clone()),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        this.fog !== null && (t.object.fog = this.fog.toJSON()),
        this.backgroundBlurriness > 0 &&
          (t.object.backgroundBlurriness = this.backgroundBlurriness),
        this.backgroundIntensity !== 1 &&
          (t.object.backgroundIntensity = this.backgroundIntensity),
        (t.object.backgroundRotation = this.backgroundRotation.toArray()),
        this.environmentIntensity !== 1 &&
          (t.object.environmentIntensity = this.environmentIntensity),
        (t.object.environmentRotation = this.environmentRotation.toArray()),
        t
      );
    }
  };
  var Jl = new D(),
    mf = new D(),
    gf = new We(),
    En = class {
      constructor(e = new D(1, 0, 0), t = 0) {
        ((this.isPlane = !0), (this.normal = e), (this.constant = t));
      }
      set(e, t) {
        return (this.normal.copy(e), (this.constant = t), this);
      }
      setComponents(e, t, n, s) {
        return (this.normal.set(e, t, n), (this.constant = s), this);
      }
      setFromNormalAndCoplanarPoint(e, t) {
        return (
          this.normal.copy(e),
          (this.constant = -t.dot(this.normal)),
          this
        );
      }
      setFromCoplanarPoints(e, t, n) {
        let s = Jl.subVectors(n, t).cross(mf.subVectors(e, t)).normalize();
        return (this.setFromNormalAndCoplanarPoint(s, e), this);
      }
      copy(e) {
        return (this.normal.copy(e.normal), (this.constant = e.constant), this);
      }
      normalize() {
        let e = 1 / this.normal.length();
        return (this.normal.multiplyScalar(e), (this.constant *= e), this);
      }
      negate() {
        return ((this.constant *= -1), this.normal.negate(), this);
      }
      distanceToPoint(e) {
        return this.normal.dot(e) + this.constant;
      }
      distanceToSphere(e) {
        return this.distanceToPoint(e.center) - e.radius;
      }
      projectPoint(e, t) {
        return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
      }
      intersectLine(e, t) {
        let n = e.delta(Jl),
          s = this.normal.dot(n);
        if (s === 0)
          return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
        let r = -(e.start.dot(this.normal) + this.constant) / s;
        return r < 0 || r > 1 ? null : t.copy(e.start).addScaledVector(n, r);
      }
      intersectsLine(e) {
        let t = this.distanceToPoint(e.start),
          n = this.distanceToPoint(e.end);
        return (t < 0 && n > 0) || (n < 0 && t > 0);
      }
      intersectsBox(e) {
        return e.intersectsPlane(this);
      }
      intersectsSphere(e) {
        return e.intersectsPlane(this);
      }
      coplanarPoint(e) {
        return e.copy(this.normal).multiplyScalar(-this.constant);
      }
      applyMatrix4(e, t) {
        let n = t || gf.getNormalMatrix(e),
          s = this.coplanarPoint(Jl).applyMatrix4(e),
          r = this.normal.applyMatrix3(n).normalize();
        return ((this.constant = -s.dot(r)), this);
      }
      translate(e) {
        return ((this.constant -= e.dot(this.normal)), this);
      }
      equals(e) {
        return e.normal.equals(this.normal) && e.constant === this.constant;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    Ri = new Ni(),
    _f = new me(0.5, 0.5),
    ba = new D(),
    Ts = class {
      constructor(
        e = new En(),
        t = new En(),
        n = new En(),
        s = new En(),
        r = new En(),
        a = new En(),
      ) {
        this.planes = [e, t, n, s, r, a];
      }
      set(e, t, n, s, r, a) {
        let o = this.planes;
        return (
          o[0].copy(e),
          o[1].copy(t),
          o[2].copy(n),
          o[3].copy(s),
          o[4].copy(r),
          o[5].copy(a),
          this
        );
      }
      copy(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
        return this;
      }
      setFromProjectionMatrix(e, t = xn, n = !1) {
        let s = this.planes,
          r = e.elements,
          a = r[0],
          o = r[1],
          l = r[2],
          c = r[3],
          h = r[4],
          u = r[5],
          f = r[6],
          p = r[7],
          g = r[8],
          _ = r[9],
          m = r[10],
          d = r[11],
          T = r[12],
          S = r[13],
          v = r[14],
          C = r[15];
        if (
          (s[0].setComponents(c - a, p - h, d - g, C - T).normalize(),
          s[1].setComponents(c + a, p + h, d + g, C + T).normalize(),
          s[2].setComponents(c + o, p + u, d + _, C + S).normalize(),
          s[3].setComponents(c - o, p - u, d - _, C - S).normalize(),
          n)
        )
          (s[4].setComponents(l, f, m, v).normalize(),
            s[5].setComponents(c - l, p - f, d - m, C - v).normalize());
        else if (
          (s[4].setComponents(c - l, p - f, d - m, C - v).normalize(), t === xn)
        )
          s[5].setComponents(c + l, p + f, d + m, C + v).normalize();
        else if (t === or) s[5].setComponents(l, f, m, v).normalize();
        else
          throw new Error(
            "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
              t,
          );
        return this;
      }
      intersectsObject(e) {
        if (e.boundingSphere !== void 0)
          (e.boundingSphere === null && e.computeBoundingSphere(),
            Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld));
        else {
          let t = e.geometry;
          (t.boundingSphere === null && t.computeBoundingSphere(),
            Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld));
        }
        return this.intersectsSphere(Ri);
      }
      intersectsSprite(e) {
        Ri.center.set(0, 0, 0);
        let t = _f.distanceTo(e.center);
        return (
          (Ri.radius = 0.7071067811865476 + t),
          Ri.applyMatrix4(e.matrixWorld),
          this.intersectsSphere(Ri)
        );
      }
      intersectsSphere(e) {
        let t = this.planes,
          n = e.center,
          s = -e.radius;
        for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return !1;
        return !0;
      }
      intersectsBox(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) {
          let s = t[n];
          if (
            ((ba.x = s.normal.x > 0 ? e.max.x : e.min.x),
            (ba.y = s.normal.y > 0 ? e.max.y : e.min.y),
            (ba.z = s.normal.z > 0 ? e.max.z : e.min.z),
            s.distanceToPoint(ba) < 0)
          )
            return !1;
        }
        return !0;
      }
      containsPoint(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
        return !0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    };
  var Fi = class extends Rn {
      constructor(e) {
        (super(),
          (this.isLineBasicMaterial = !0),
          (this.type = "LineBasicMaterial"),
          (this.color = new Ze(16777215)),
          (this.map = null),
          (this.linewidth = 1),
          (this.linecap = "round"),
          (this.linejoin = "round"),
          (this.fog = !0),
          this.setValues(e));
      }
      copy(e) {
        return (
          super.copy(e),
          this.color.copy(e.color),
          (this.map = e.map),
          (this.linewidth = e.linewidth),
          (this.linecap = e.linecap),
          (this.linejoin = e.linejoin),
          (this.fog = e.fog),
          this
        );
      }
    },
    Xa = new D(),
    qa = new D(),
    kh = new ut(),
    tr = new Ms(),
    wa = new Ni(),
    $l = new D(),
    Vh = new D(),
    Ya = class extends Dt {
      constructor(e = new sn(), t = new Fi()) {
        (super(),
          (this.isLine = !0),
          (this.type = "Line"),
          (this.geometry = e),
          (this.material = t),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          this.updateMorphTargets());
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.material = Array.isArray(e.material)
            ? e.material.slice()
            : e.material),
          (this.geometry = e.geometry),
          this
        );
      }
      computeLineDistances() {
        let e = this.geometry;
        if (e.index === null) {
          let t = e.attributes.position,
            n = [0];
          for (let s = 1, r = t.count; s < r; s++)
            (Xa.fromBufferAttribute(t, s - 1),
              qa.fromBufferAttribute(t, s),
              (n[s] = n[s - 1]),
              (n[s] += Xa.distanceTo(qa)));
          e.setAttribute("lineDistance", new Tt(n, 1));
        } else
          console.warn(
            "THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
          );
        return this;
      }
      raycast(e, t) {
        let n = this.geometry,
          s = this.matrixWorld,
          r = e.params.Line.threshold,
          a = n.drawRange;
        if (
          (n.boundingSphere === null && n.computeBoundingSphere(),
          wa.copy(n.boundingSphere),
          wa.applyMatrix4(s),
          (wa.radius += r),
          e.ray.intersectsSphere(wa) === !1)
        )
          return;
        (kh.copy(s).invert(), tr.copy(e.ray).applyMatrix4(kh));
        let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
          l = o * o,
          c = this.isLineSegments ? 2 : 1,
          h = n.index,
          f = n.attributes.position;
        if (h !== null) {
          let p = Math.max(0, a.start),
            g = Math.min(h.count, a.start + a.count);
          for (let _ = p, m = g - 1; _ < m; _ += c) {
            let d = h.getX(_),
              T = h.getX(_ + 1),
              S = Ta(this, e, tr, l, d, T, _);
            S && t.push(S);
          }
          if (this.isLineLoop) {
            let _ = h.getX(g - 1),
              m = h.getX(p),
              d = Ta(this, e, tr, l, _, m, g - 1);
            d && t.push(d);
          }
        } else {
          let p = Math.max(0, a.start),
            g = Math.min(f.count, a.start + a.count);
          for (let _ = p, m = g - 1; _ < m; _ += c) {
            let d = Ta(this, e, tr, l, _, _ + 1, _);
            d && t.push(d);
          }
          if (this.isLineLoop) {
            let _ = Ta(this, e, tr, l, g - 1, p, g - 1);
            _ && t.push(_);
          }
        }
      }
      updateMorphTargets() {
        let t = this.geometry.morphAttributes,
          n = Object.keys(t);
        if (n.length > 0) {
          let s = t[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []),
              (this.morphTargetDictionary = {}));
            for (let r = 0, a = s.length; r < a; r++) {
              let o = s[r].name || String(r);
              (this.morphTargetInfluences.push(0),
                (this.morphTargetDictionary[o] = r));
            }
          }
        }
      }
    };
  function Ta(i, e, t, n, s, r, a) {
    let o = i.geometry.attributes.position;
    if (
      (Xa.fromBufferAttribute(o, s),
      qa.fromBufferAttribute(o, r),
      t.distanceSqToSegment(Xa, qa, $l, Vh) > n)
    )
      return;
    $l.applyMatrix4(i.matrixWorld);
    let c = e.ray.origin.distanceTo($l);
    if (!(c < e.near || c > e.far))
      return {
        distance: c,
        point: Vh.clone().applyMatrix4(i.matrixWorld),
        index: a,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: i,
      };
  }
  var Hh = new D(),
    Gh = new D(),
    Es = class extends Ya {
      constructor(e, t) {
        (super(e, t), (this.isLineSegments = !0), (this.type = "LineSegments"));
      }
      computeLineDistances() {
        let e = this.geometry;
        if (e.index === null) {
          let t = e.attributes.position,
            n = [];
          for (let s = 0, r = t.count; s < r; s += 2)
            (Hh.fromBufferAttribute(t, s),
              Gh.fromBufferAttribute(t, s + 1),
              (n[s] = s === 0 ? 0 : n[s - 1]),
              (n[s + 1] = n[s] + Hh.distanceTo(Gh)));
          e.setAttribute("lineDistance", new Tt(n, 1));
        } else
          console.warn(
            "THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
          );
        return this;
      }
    };
  var As = class extends Zt {
      constructor(e, t, n, s, r, a, o, l, c) {
        (super(e, t, n, s, r, a, o, l, c),
          (this.isCanvasTexture = !0),
          (this.needsUpdate = !0));
      }
    },
    mr = class extends Zt {
      constructor(e, t, n = mi, s, r, a, o = un, l = un, c, h = xs, u = 1) {
        if (h !== xs && h !== Us)
          throw new Error(
            "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
          );
        let f = { width: e, height: t, depth: u };
        (super(f, s, r, a, o, l, h, n, c),
          (this.isDepthTexture = !0),
          (this.flipY = !1),
          (this.generateMipmaps = !1),
          (this.compareFunction = null));
      }
      copy(e) {
        return (
          super.copy(e),
          (this.source = new ys(Object.assign({}, e.image))),
          (this.compareFunction = e.compareFunction),
          this
        );
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          this.compareFunction !== null &&
            (t.compareFunction = this.compareFunction),
          t
        );
      }
    },
    gr = class extends Zt {
      constructor(e = null) {
        (super(), (this.sourceTexture = e), (this.isExternalTexture = !0));
      }
      copy(e) {
        return (super.copy(e), (this.sourceTexture = e.sourceTexture), this);
      }
    };
  var _r = class i extends sn {
    constructor(
      e = 1,
      t = 1,
      n = 1,
      s = 32,
      r = 1,
      a = !1,
      o = 0,
      l = Math.PI * 2,
    ) {
      (super(),
        (this.type = "CylinderGeometry"),
        (this.parameters = {
          radiusTop: e,
          radiusBottom: t,
          height: n,
          radialSegments: s,
          heightSegments: r,
          openEnded: a,
          thetaStart: o,
          thetaLength: l,
        }));
      let c = this;
      ((s = Math.floor(s)), (r = Math.floor(r)));
      let h = [],
        u = [],
        f = [],
        p = [],
        g = 0,
        _ = [],
        m = n / 2,
        d = 0;
      (T(),
        a === !1 && (e > 0 && S(!0), t > 0 && S(!1)),
        this.setIndex(h),
        this.setAttribute("position", new Tt(u, 3)),
        this.setAttribute("normal", new Tt(f, 3)),
        this.setAttribute("uv", new Tt(p, 2)));
      function T() {
        let v = new D(),
          C = new D(),
          E = 0,
          I = (t - e) / n;
        for (let L = 0; L <= r; L++) {
          let b = [],
            y = L / r,
            R = y * (t - e) + e;
          for (let O = 0; O <= s; O++) {
            let B = O / s,
              H = B * l + o,
              X = Math.sin(H),
              G = Math.cos(H);
            ((C.x = R * X),
              (C.y = -y * n + m),
              (C.z = R * G),
              u.push(C.x, C.y, C.z),
              v.set(X, I, G).normalize(),
              f.push(v.x, v.y, v.z),
              p.push(B, 1 - y),
              b.push(g++));
          }
          _.push(b);
        }
        for (let L = 0; L < s; L++)
          for (let b = 0; b < r; b++) {
            let y = _[b][L],
              R = _[b + 1][L],
              O = _[b + 1][L + 1],
              B = _[b][L + 1];
            ((e > 0 || b !== 0) && (h.push(y, R, B), (E += 3)),
              (t > 0 || b !== r - 1) && (h.push(R, O, B), (E += 3)));
          }
        (c.addGroup(d, E, 0), (d += E));
      }
      function S(v) {
        let C = g,
          E = new me(),
          I = new D(),
          L = 0,
          b = v === !0 ? e : t,
          y = v === !0 ? 1 : -1;
        for (let O = 1; O <= s; O++)
          (u.push(0, m * y, 0), f.push(0, y, 0), p.push(0.5, 0.5), g++);
        let R = g;
        for (let O = 0; O <= s; O++) {
          let H = (O / s) * l + o,
            X = Math.cos(H),
            G = Math.sin(H);
          ((I.x = b * G),
            (I.y = m * y),
            (I.z = b * X),
            u.push(I.x, I.y, I.z),
            f.push(0, y, 0),
            (E.x = X * 0.5 + 0.5),
            (E.y = G * 0.5 * y + 0.5),
            p.push(E.x, E.y),
            g++);
        }
        for (let O = 0; O < s; O++) {
          let B = C + O,
            H = R + O;
          (v === !0 ? h.push(H, H + 1, B) : h.push(H + 1, H, B), (L += 3));
        }
        (c.addGroup(d, L, v === !0 ? 1 : 2), (d += L));
      }
    }
    copy(e) {
      return (
        super.copy(e),
        (this.parameters = Object.assign({}, e.parameters)),
        this
      );
    }
    static fromJSON(e) {
      return new i(
        e.radiusTop,
        e.radiusBottom,
        e.height,
        e.radialSegments,
        e.heightSegments,
        e.openEnded,
        e.thetaStart,
        e.thetaLength,
      );
    }
  };
  var Ea = new D(),
    Aa = new D(),
    Kl = new D(),
    Ca = new Xn(),
    xr = class extends sn {
      constructor(e = null, t = 1) {
        if (
          (super(),
          (this.type = "EdgesGeometry"),
          (this.parameters = { geometry: e, thresholdAngle: t }),
          e !== null)
        ) {
          let s = Math.pow(10, 4),
            r = Math.cos(Ua * t),
            a = e.getIndex(),
            o = e.getAttribute("position"),
            l = a ? a.count : o.count,
            c = [0, 0, 0],
            h = ["a", "b", "c"],
            u = new Array(3),
            f = {},
            p = [];
          for (let g = 0; g < l; g += 3) {
            a
              ? ((c[0] = a.getX(g)),
                (c[1] = a.getX(g + 1)),
                (c[2] = a.getX(g + 2)))
              : ((c[0] = g), (c[1] = g + 1), (c[2] = g + 2));
            let { a: _, b: m, c: d } = Ca;
            if (
              (_.fromBufferAttribute(o, c[0]),
              m.fromBufferAttribute(o, c[1]),
              d.fromBufferAttribute(o, c[2]),
              Ca.getNormal(Kl),
              (u[0] = `${Math.round(_.x * s)},${Math.round(_.y * s)},${Math.round(_.z * s)}`),
              (u[1] = `${Math.round(m.x * s)},${Math.round(m.y * s)},${Math.round(m.z * s)}`),
              (u[2] = `${Math.round(d.x * s)},${Math.round(d.y * s)},${Math.round(d.z * s)}`),
              !(u[0] === u[1] || u[1] === u[2] || u[2] === u[0]))
            )
              for (let T = 0; T < 3; T++) {
                let S = (T + 1) % 3,
                  v = u[T],
                  C = u[S],
                  E = Ca[h[T]],
                  I = Ca[h[S]],
                  L = `${v}_${C}`,
                  b = `${C}_${v}`;
                b in f && f[b]
                  ? (Kl.dot(f[b].normal) <= r &&
                      (p.push(E.x, E.y, E.z), p.push(I.x, I.y, I.z)),
                    (f[b] = null))
                  : L in f ||
                    (f[L] = { index0: c[T], index1: c[S], normal: Kl.clone() });
              }
          }
          for (let g in f)
            if (f[g]) {
              let { index0: _, index1: m } = f[g];
              (Ea.fromBufferAttribute(o, _),
                Aa.fromBufferAttribute(o, m),
                p.push(Ea.x, Ea.y, Ea.z),
                p.push(Aa.x, Aa.y, Aa.z));
            }
          this.setAttribute("position", new Tt(p, 3));
        }
      }
      copy(e) {
        return (
          super.copy(e),
          (this.parameters = Object.assign({}, e.parameters)),
          this
        );
      }
    },
    rn = class {
      constructor() {
        ((this.type = "Curve"),
          (this.arcLengthDivisions = 200),
          (this.needsUpdate = !1),
          (this.cacheArcLengths = null));
      }
      getPoint() {
        console.warn("THREE.Curve: .getPoint() not implemented.");
      }
      getPointAt(e, t) {
        let n = this.getUtoTmapping(e);
        return this.getPoint(n, t);
      }
      getPoints(e = 5) {
        let t = [];
        for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
        return t;
      }
      getSpacedPoints(e = 5) {
        let t = [];
        for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
        return t;
      }
      getLength() {
        let e = this.getLengths();
        return e[e.length - 1];
      }
      getLengths(e = this.arcLengthDivisions) {
        if (
          this.cacheArcLengths &&
          this.cacheArcLengths.length === e + 1 &&
          !this.needsUpdate
        )
          return this.cacheArcLengths;
        this.needsUpdate = !1;
        let t = [],
          n,
          s = this.getPoint(0),
          r = 0;
        t.push(0);
        for (let a = 1; a <= e; a++)
          ((n = this.getPoint(a / e)),
            (r += n.distanceTo(s)),
            t.push(r),
            (s = n));
        return ((this.cacheArcLengths = t), t);
      }
      updateArcLengths() {
        ((this.needsUpdate = !0), this.getLengths());
      }
      getUtoTmapping(e, t = null) {
        let n = this.getLengths(),
          s = 0,
          r = n.length,
          a;
        t ? (a = t) : (a = e * n[r - 1]);
        let o = 0,
          l = r - 1,
          c;
        for (; o <= l;)
          if (((s = Math.floor(o + (l - o) / 2)), (c = n[s] - a), c < 0))
            o = s + 1;
          else if (c > 0) l = s - 1;
          else {
            l = s;
            break;
          }
        if (((s = l), n[s] === a)) return s / (r - 1);
        let h = n[s],
          f = n[s + 1] - h,
          p = (a - h) / f;
        return (s + p) / (r - 1);
      }
      getTangent(e, t) {
        let s = e - 1e-4,
          r = e + 1e-4;
        (s < 0 && (s = 0), r > 1 && (r = 1));
        let a = this.getPoint(s),
          o = this.getPoint(r),
          l = t || (a.isVector2 ? new me() : new D());
        return (l.copy(o).sub(a).normalize(), l);
      }
      getTangentAt(e, t) {
        let n = this.getUtoTmapping(e);
        return this.getTangent(n, t);
      }
      computeFrenetFrames(e, t = !1) {
        let n = new D(),
          s = [],
          r = [],
          a = [],
          o = new D(),
          l = new ut();
        for (let p = 0; p <= e; p++) {
          let g = p / e;
          s[p] = this.getTangentAt(g, new D());
        }
        ((r[0] = new D()), (a[0] = new D()));
        let c = Number.MAX_VALUE,
          h = Math.abs(s[0].x),
          u = Math.abs(s[0].y),
          f = Math.abs(s[0].z);
        (h <= c && ((c = h), n.set(1, 0, 0)),
          u <= c && ((c = u), n.set(0, 1, 0)),
          f <= c && n.set(0, 0, 1),
          o.crossVectors(s[0], n).normalize(),
          r[0].crossVectors(s[0], o),
          a[0].crossVectors(s[0], r[0]));
        for (let p = 1; p <= e; p++) {
          if (
            ((r[p] = r[p - 1].clone()),
            (a[p] = a[p - 1].clone()),
            o.crossVectors(s[p - 1], s[p]),
            o.length() > Number.EPSILON)
          ) {
            o.normalize();
            let g = Math.acos(je(s[p - 1].dot(s[p]), -1, 1));
            r[p].applyMatrix4(l.makeRotationAxis(o, g));
          }
          a[p].crossVectors(s[p], r[p]);
        }
        if (t === !0) {
          let p = Math.acos(je(r[0].dot(r[e]), -1, 1));
          ((p /= e), s[0].dot(o.crossVectors(r[0], r[e])) > 0 && (p = -p));
          for (let g = 1; g <= e; g++)
            (r[g].applyMatrix4(l.makeRotationAxis(s[g], p * g)),
              a[g].crossVectors(s[g], r[g]));
        }
        return { tangents: s, normals: r, binormals: a };
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
      }
      toJSON() {
        let e = {
          metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" },
        };
        return (
          (e.arcLengthDivisions = this.arcLengthDivisions),
          (e.type = this.type),
          e
        );
      }
      fromJSON(e) {
        return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
      }
    },
    Cs = class extends rn {
      constructor(
        e = 0,
        t = 0,
        n = 1,
        s = 1,
        r = 0,
        a = Math.PI * 2,
        o = !1,
        l = 0,
      ) {
        (super(),
          (this.isEllipseCurve = !0),
          (this.type = "EllipseCurve"),
          (this.aX = e),
          (this.aY = t),
          (this.xRadius = n),
          (this.yRadius = s),
          (this.aStartAngle = r),
          (this.aEndAngle = a),
          (this.aClockwise = o),
          (this.aRotation = l));
      }
      getPoint(e, t = new me()) {
        let n = t,
          s = Math.PI * 2,
          r = this.aEndAngle - this.aStartAngle,
          a = Math.abs(r) < Number.EPSILON;
        for (; r < 0;) r += s;
        for (; r > s;) r -= s;
        (r < Number.EPSILON && (a ? (r = 0) : (r = s)),
          this.aClockwise === !0 && !a && (r === s ? (r = -s) : (r = r - s)));
        let o = this.aStartAngle + e * r,
          l = this.aX + this.xRadius * Math.cos(o),
          c = this.aY + this.yRadius * Math.sin(o);
        if (this.aRotation !== 0) {
          let h = Math.cos(this.aRotation),
            u = Math.sin(this.aRotation),
            f = l - this.aX,
            p = c - this.aY;
          ((l = f * h - p * u + this.aX), (c = f * u + p * h + this.aY));
        }
        return n.set(l, c);
      }
      copy(e) {
        return (
          super.copy(e),
          (this.aX = e.aX),
          (this.aY = e.aY),
          (this.xRadius = e.xRadius),
          (this.yRadius = e.yRadius),
          (this.aStartAngle = e.aStartAngle),
          (this.aEndAngle = e.aEndAngle),
          (this.aClockwise = e.aClockwise),
          (this.aRotation = e.aRotation),
          this
        );
      }
      toJSON() {
        let e = super.toJSON();
        return (
          (e.aX = this.aX),
          (e.aY = this.aY),
          (e.xRadius = this.xRadius),
          (e.yRadius = this.yRadius),
          (e.aStartAngle = this.aStartAngle),
          (e.aEndAngle = this.aEndAngle),
          (e.aClockwise = this.aClockwise),
          (e.aRotation = this.aRotation),
          e
        );
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          (this.aX = e.aX),
          (this.aY = e.aY),
          (this.xRadius = e.xRadius),
          (this.yRadius = e.yRadius),
          (this.aStartAngle = e.aStartAngle),
          (this.aEndAngle = e.aEndAngle),
          (this.aClockwise = e.aClockwise),
          (this.aRotation = e.aRotation),
          this
        );
      }
    },
    Za = class extends Cs {
      constructor(e, t, n, s, r, a) {
        (super(e, t, n, n, s, r, a),
          (this.isArcCurve = !0),
          (this.type = "ArcCurve"));
      }
    };
  function Nc() {
    let i = 0,
      e = 0,
      t = 0,
      n = 0;
    function s(r, a, o, l) {
      ((i = r),
        (e = o),
        (t = -3 * r + 3 * a - 2 * o - l),
        (n = 2 * r - 2 * a + o + l));
    }
    return {
      initCatmullRom: function (r, a, o, l, c) {
        s(a, o, c * (o - r), c * (l - a));
      },
      initNonuniformCatmullRom: function (r, a, o, l, c, h, u) {
        let f = (a - r) / c - (o - r) / (c + h) + (o - a) / h,
          p = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
        ((f *= h), (p *= h), s(a, o, f, p));
      },
      calc: function (r) {
        let a = r * r,
          o = a * r;
        return i + e * r + t * a + n * o;
      },
    };
  }
  var Ra = new D(),
    jl = new Nc(),
    Ql = new Nc(),
    ec = new Nc(),
    Ja = class extends rn {
      constructor(e = [], t = !1, n = "centripetal", s = 0.5) {
        (super(),
          (this.isCatmullRomCurve3 = !0),
          (this.type = "CatmullRomCurve3"),
          (this.points = e),
          (this.closed = t),
          (this.curveType = n),
          (this.tension = s));
      }
      getPoint(e, t = new D()) {
        let n = t,
          s = this.points,
          r = s.length,
          a = (r - (this.closed ? 0 : 1)) * e,
          o = Math.floor(a),
          l = a - o;
        this.closed
          ? (o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r)
          : l === 0 && o === r - 1 && ((o = r - 2), (l = 1));
        let c, h;
        this.closed || o > 0
          ? (c = s[(o - 1) % r])
          : (Ra.subVectors(s[0], s[1]).add(s[0]), (c = Ra));
        let u = s[o % r],
          f = s[(o + 1) % r];
        if (
          (this.closed || o + 2 < r
            ? (h = s[(o + 2) % r])
            : (Ra.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (h = Ra)),
          this.curveType === "centripetal" || this.curveType === "chordal")
        ) {
          let p = this.curveType === "chordal" ? 0.5 : 0.25,
            g = Math.pow(c.distanceToSquared(u), p),
            _ = Math.pow(u.distanceToSquared(f), p),
            m = Math.pow(f.distanceToSquared(h), p);
          (_ < 1e-4 && (_ = 1),
            g < 1e-4 && (g = _),
            m < 1e-4 && (m = _),
            jl.initNonuniformCatmullRom(c.x, u.x, f.x, h.x, g, _, m),
            Ql.initNonuniformCatmullRom(c.y, u.y, f.y, h.y, g, _, m),
            ec.initNonuniformCatmullRom(c.z, u.z, f.z, h.z, g, _, m));
        } else
          this.curveType === "catmullrom" &&
            (jl.initCatmullRom(c.x, u.x, f.x, h.x, this.tension),
            Ql.initCatmullRom(c.y, u.y, f.y, h.y, this.tension),
            ec.initCatmullRom(c.z, u.z, f.z, h.z, this.tension));
        return (n.set(jl.calc(l), Ql.calc(l), ec.calc(l)), n);
      }
      copy(e) {
        (super.copy(e), (this.points = []));
        for (let t = 0, n = e.points.length; t < n; t++) {
          let s = e.points[t];
          this.points.push(s.clone());
        }
        return (
          (this.closed = e.closed),
          (this.curveType = e.curveType),
          (this.tension = e.tension),
          this
        );
      }
      toJSON() {
        let e = super.toJSON();
        e.points = [];
        for (let t = 0, n = this.points.length; t < n; t++) {
          let s = this.points[t];
          e.points.push(s.toArray());
        }
        return (
          (e.closed = this.closed),
          (e.curveType = this.curveType),
          (e.tension = this.tension),
          e
        );
      }
      fromJSON(e) {
        (super.fromJSON(e), (this.points = []));
        for (let t = 0, n = e.points.length; t < n; t++) {
          let s = e.points[t];
          this.points.push(new D().fromArray(s));
        }
        return (
          (this.closed = e.closed),
          (this.curveType = e.curveType),
          (this.tension = e.tension),
          this
        );
      }
    };
  function Wh(i, e, t, n, s) {
    let r = (n - e) * 0.5,
      a = (s - t) * 0.5,
      o = i * i,
      l = i * o;
    return (
      (2 * t - 2 * n + r + a) * l + (-3 * t + 3 * n - 2 * r - a) * o + r * i + t
    );
  }
  function xf(i, e) {
    let t = 1 - i;
    return t * t * e;
  }
  function vf(i, e) {
    return 2 * (1 - i) * i * e;
  }
  function yf(i, e) {
    return i * i * e;
  }
  function ir(i, e, t, n) {
    return xf(i, e) + vf(i, t) + yf(i, n);
  }
  function Mf(i, e) {
    let t = 1 - i;
    return t * t * t * e;
  }
  function Sf(i, e) {
    let t = 1 - i;
    return 3 * t * t * i * e;
  }
  function bf(i, e) {
    return 3 * (1 - i) * i * i * e;
  }
  function wf(i, e) {
    return i * i * i * e;
  }
  function sr(i, e, t, n, s) {
    return Mf(i, e) + Sf(i, t) + bf(i, n) + wf(i, s);
  }
  var vr = class extends rn {
      constructor(e = new me(), t = new me(), n = new me(), s = new me()) {
        (super(),
          (this.isCubicBezierCurve = !0),
          (this.type = "CubicBezierCurve"),
          (this.v0 = e),
          (this.v1 = t),
          (this.v2 = n),
          (this.v3 = s));
      }
      getPoint(e, t = new me()) {
        let n = t,
          s = this.v0,
          r = this.v1,
          a = this.v2,
          o = this.v3;
        return (n.set(sr(e, s.x, r.x, a.x, o.x), sr(e, s.y, r.y, a.y, o.y)), n);
      }
      copy(e) {
        return (
          super.copy(e),
          this.v0.copy(e.v0),
          this.v1.copy(e.v1),
          this.v2.copy(e.v2),
          this.v3.copy(e.v3),
          this
        );
      }
      toJSON() {
        let e = super.toJSON();
        return (
          (e.v0 = this.v0.toArray()),
          (e.v1 = this.v1.toArray()),
          (e.v2 = this.v2.toArray()),
          (e.v3 = this.v3.toArray()),
          e
        );
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.v0.fromArray(e.v0),
          this.v1.fromArray(e.v1),
          this.v2.fromArray(e.v2),
          this.v3.fromArray(e.v3),
          this
        );
      }
    },
    $a = class extends rn {
      constructor(e = new D(), t = new D(), n = new D(), s = new D()) {
        (super(),
          (this.isCubicBezierCurve3 = !0),
          (this.type = "CubicBezierCurve3"),
          (this.v0 = e),
          (this.v1 = t),
          (this.v2 = n),
          (this.v3 = s));
      }
      getPoint(e, t = new D()) {
        let n = t,
          s = this.v0,
          r = this.v1,
          a = this.v2,
          o = this.v3;
        return (
          n.set(
            sr(e, s.x, r.x, a.x, o.x),
            sr(e, s.y, r.y, a.y, o.y),
            sr(e, s.z, r.z, a.z, o.z),
          ),
          n
        );
      }
      copy(e) {
        return (
          super.copy(e),
          this.v0.copy(e.v0),
          this.v1.copy(e.v1),
          this.v2.copy(e.v2),
          this.v3.copy(e.v3),
          this
        );
      }
      toJSON() {
        let e = super.toJSON();
        return (
          (e.v0 = this.v0.toArray()),
          (e.v1 = this.v1.toArray()),
          (e.v2 = this.v2.toArray()),
          (e.v3 = this.v3.toArray()),
          e
        );
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.v0.fromArray(e.v0),
          this.v1.fromArray(e.v1),
          this.v2.fromArray(e.v2),
          this.v3.fromArray(e.v3),
          this
        );
      }
    },
    yr = class extends rn {
      constructor(e = new me(), t = new me()) {
        (super(),
          (this.isLineCurve = !0),
          (this.type = "LineCurve"),
          (this.v1 = e),
          (this.v2 = t));
      }
      getPoint(e, t = new me()) {
        let n = t;
        return (
          e === 1
            ? n.copy(this.v2)
            : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)),
          n
        );
      }
      getPointAt(e, t) {
        return this.getPoint(e, t);
      }
      getTangent(e, t = new me()) {
        return t.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(e, t) {
        return this.getTangent(e, t);
      }
      copy(e) {
        return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
      }
      toJSON() {
        let e = super.toJSON();
        return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.v1.fromArray(e.v1),
          this.v2.fromArray(e.v2),
          this
        );
      }
    },
    Ka = class extends rn {
      constructor(e = new D(), t = new D()) {
        (super(),
          (this.isLineCurve3 = !0),
          (this.type = "LineCurve3"),
          (this.v1 = e),
          (this.v2 = t));
      }
      getPoint(e, t = new D()) {
        let n = t;
        return (
          e === 1
            ? n.copy(this.v2)
            : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)),
          n
        );
      }
      getPointAt(e, t) {
        return this.getPoint(e, t);
      }
      getTangent(e, t = new D()) {
        return t.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(e, t) {
        return this.getTangent(e, t);
      }
      copy(e) {
        return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
      }
      toJSON() {
        let e = super.toJSON();
        return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.v1.fromArray(e.v1),
          this.v2.fromArray(e.v2),
          this
        );
      }
    },
    Mr = class extends rn {
      constructor(e = new me(), t = new me(), n = new me()) {
        (super(),
          (this.isQuadraticBezierCurve = !0),
          (this.type = "QuadraticBezierCurve"),
          (this.v0 = e),
          (this.v1 = t),
          (this.v2 = n));
      }
      getPoint(e, t = new me()) {
        let n = t,
          s = this.v0,
          r = this.v1,
          a = this.v2;
        return (n.set(ir(e, s.x, r.x, a.x), ir(e, s.y, r.y, a.y)), n);
      }
      copy(e) {
        return (
          super.copy(e),
          this.v0.copy(e.v0),
          this.v1.copy(e.v1),
          this.v2.copy(e.v2),
          this
        );
      }
      toJSON() {
        let e = super.toJSON();
        return (
          (e.v0 = this.v0.toArray()),
          (e.v1 = this.v1.toArray()),
          (e.v2 = this.v2.toArray()),
          e
        );
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.v0.fromArray(e.v0),
          this.v1.fromArray(e.v1),
          this.v2.fromArray(e.v2),
          this
        );
      }
    },
    ja = class extends rn {
      constructor(e = new D(), t = new D(), n = new D()) {
        (super(),
          (this.isQuadraticBezierCurve3 = !0),
          (this.type = "QuadraticBezierCurve3"),
          (this.v0 = e),
          (this.v1 = t),
          (this.v2 = n));
      }
      getPoint(e, t = new D()) {
        let n = t,
          s = this.v0,
          r = this.v1,
          a = this.v2;
        return (
          n.set(
            ir(e, s.x, r.x, a.x),
            ir(e, s.y, r.y, a.y),
            ir(e, s.z, r.z, a.z),
          ),
          n
        );
      }
      copy(e) {
        return (
          super.copy(e),
          this.v0.copy(e.v0),
          this.v1.copy(e.v1),
          this.v2.copy(e.v2),
          this
        );
      }
      toJSON() {
        let e = super.toJSON();
        return (
          (e.v0 = this.v0.toArray()),
          (e.v1 = this.v1.toArray()),
          (e.v2 = this.v2.toArray()),
          e
        );
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.v0.fromArray(e.v0),
          this.v1.fromArray(e.v1),
          this.v2.fromArray(e.v2),
          this
        );
      }
    },
    Sr = class extends rn {
      constructor(e = []) {
        (super(),
          (this.isSplineCurve = !0),
          (this.type = "SplineCurve"),
          (this.points = e));
      }
      getPoint(e, t = new me()) {
        let n = t,
          s = this.points,
          r = (s.length - 1) * e,
          a = Math.floor(r),
          o = r - a,
          l = s[a === 0 ? a : a - 1],
          c = s[a],
          h = s[a > s.length - 2 ? s.length - 1 : a + 1],
          u = s[a > s.length - 3 ? s.length - 1 : a + 2];
        return (n.set(Wh(o, l.x, c.x, h.x, u.x), Wh(o, l.y, c.y, h.y, u.y)), n);
      }
      copy(e) {
        (super.copy(e), (this.points = []));
        for (let t = 0, n = e.points.length; t < n; t++) {
          let s = e.points[t];
          this.points.push(s.clone());
        }
        return this;
      }
      toJSON() {
        let e = super.toJSON();
        e.points = [];
        for (let t = 0, n = this.points.length; t < n; t++) {
          let s = this.points[t];
          e.points.push(s.toArray());
        }
        return e;
      }
      fromJSON(e) {
        (super.fromJSON(e), (this.points = []));
        for (let t = 0, n = e.points.length; t < n; t++) {
          let s = e.points[t];
          this.points.push(new me().fromArray(s));
        }
        return this;
      }
    },
    oc = Object.freeze({
      __proto__: null,
      ArcCurve: Za,
      CatmullRomCurve3: Ja,
      CubicBezierCurve: vr,
      CubicBezierCurve3: $a,
      EllipseCurve: Cs,
      LineCurve: yr,
      LineCurve3: Ka,
      QuadraticBezierCurve: Mr,
      QuadraticBezierCurve3: ja,
      SplineCurve: Sr,
    }),
    Qa = class extends rn {
      constructor() {
        (super(),
          (this.type = "CurvePath"),
          (this.curves = []),
          (this.autoClose = !1));
      }
      add(e) {
        this.curves.push(e);
      }
      closePath() {
        let e = this.curves[0].getPoint(0),
          t = this.curves[this.curves.length - 1].getPoint(1);
        if (!e.equals(t)) {
          let n = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
          this.curves.push(new oc[n](t, e));
        }
        return this;
      }
      getPoint(e, t) {
        let n = e * this.getLength(),
          s = this.getCurveLengths(),
          r = 0;
        for (; r < s.length;) {
          if (s[r] >= n) {
            let a = s[r] - n,
              o = this.curves[r],
              l = o.getLength(),
              c = l === 0 ? 0 : 1 - a / l;
            return o.getPointAt(c, t);
          }
          r++;
        }
        return null;
      }
      getLength() {
        let e = this.getCurveLengths();
        return e[e.length - 1];
      }
      updateArcLengths() {
        ((this.needsUpdate = !0),
          (this.cacheLengths = null),
          this.getCurveLengths());
      }
      getCurveLengths() {
        if (
          this.cacheLengths &&
          this.cacheLengths.length === this.curves.length
        )
          return this.cacheLengths;
        let e = [],
          t = 0;
        for (let n = 0, s = this.curves.length; n < s; n++)
          ((t += this.curves[n].getLength()), e.push(t));
        return ((this.cacheLengths = e), e);
      }
      getSpacedPoints(e = 40) {
        let t = [];
        for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
        return (this.autoClose && t.push(t[0]), t);
      }
      getPoints(e = 12) {
        let t = [],
          n;
        for (let s = 0, r = this.curves; s < r.length; s++) {
          let a = r[s],
            o = a.isEllipseCurve
              ? e * 2
              : a.isLineCurve || a.isLineCurve3
                ? 1
                : a.isSplineCurve
                  ? e * a.points.length
                  : e,
            l = a.getPoints(o);
          for (let c = 0; c < l.length; c++) {
            let h = l[c];
            (n && n.equals(h)) || (t.push(h), (n = h));
          }
        }
        return (
          this.autoClose &&
            t.length > 1 &&
            !t[t.length - 1].equals(t[0]) &&
            t.push(t[0]),
          t
        );
      }
      copy(e) {
        (super.copy(e), (this.curves = []));
        for (let t = 0, n = e.curves.length; t < n; t++) {
          let s = e.curves[t];
          this.curves.push(s.clone());
        }
        return ((this.autoClose = e.autoClose), this);
      }
      toJSON() {
        let e = super.toJSON();
        ((e.autoClose = this.autoClose), (e.curves = []));
        for (let t = 0, n = this.curves.length; t < n; t++) {
          let s = this.curves[t];
          e.curves.push(s.toJSON());
        }
        return e;
      }
      fromJSON(e) {
        (super.fromJSON(e), (this.autoClose = e.autoClose), (this.curves = []));
        for (let t = 0, n = e.curves.length; t < n; t++) {
          let s = e.curves[t];
          this.curves.push(new oc[s.type]().fromJSON(s));
        }
        return this;
      }
    },
    br = class extends Qa {
      constructor(e) {
        (super(),
          (this.type = "Path"),
          (this.currentPoint = new me()),
          e && this.setFromPoints(e));
      }
      setFromPoints(e) {
        this.moveTo(e[0].x, e[0].y);
        for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
        return this;
      }
      moveTo(e, t) {
        return (this.currentPoint.set(e, t), this);
      }
      lineTo(e, t) {
        let n = new yr(this.currentPoint.clone(), new me(e, t));
        return (this.curves.push(n), this.currentPoint.set(e, t), this);
      }
      quadraticCurveTo(e, t, n, s) {
        let r = new Mr(this.currentPoint.clone(), new me(e, t), new me(n, s));
        return (this.curves.push(r), this.currentPoint.set(n, s), this);
      }
      bezierCurveTo(e, t, n, s, r, a) {
        let o = new vr(
          this.currentPoint.clone(),
          new me(e, t),
          new me(n, s),
          new me(r, a),
        );
        return (this.curves.push(o), this.currentPoint.set(r, a), this);
      }
      splineThru(e) {
        let t = [this.currentPoint.clone()].concat(e),
          n = new Sr(t);
        return (
          this.curves.push(n),
          this.currentPoint.copy(e[e.length - 1]),
          this
        );
      }
      arc(e, t, n, s, r, a) {
        let o = this.currentPoint.x,
          l = this.currentPoint.y;
        return (this.absarc(e + o, t + l, n, s, r, a), this);
      }
      absarc(e, t, n, s, r, a) {
        return (this.absellipse(e, t, n, n, s, r, a), this);
      }
      ellipse(e, t, n, s, r, a, o, l) {
        let c = this.currentPoint.x,
          h = this.currentPoint.y;
        return (this.absellipse(e + c, t + h, n, s, r, a, o, l), this);
      }
      absellipse(e, t, n, s, r, a, o, l) {
        let c = new Cs(e, t, n, s, r, a, o, l);
        if (this.curves.length > 0) {
          let u = c.getPoint(0);
          u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
        }
        this.curves.push(c);
        let h = c.getPoint(1);
        return (this.currentPoint.copy(h), this);
      }
      copy(e) {
        return (super.copy(e), this.currentPoint.copy(e.currentPoint), this);
      }
      toJSON() {
        let e = super.toJSON();
        return ((e.currentPoint = this.currentPoint.toArray()), e);
      }
      fromJSON(e) {
        return (
          super.fromJSON(e),
          this.currentPoint.fromArray(e.currentPoint),
          this
        );
      }
    },
    Rs = class extends br {
      constructor(e) {
        (super(e),
          (this.uuid = Ns()),
          (this.type = "Shape"),
          (this.holes = []));
      }
      getPointsHoles(e) {
        let t = [];
        for (let n = 0, s = this.holes.length; n < s; n++)
          t[n] = this.holes[n].getPoints(e);
        return t;
      }
      extractPoints(e) {
        return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
      }
      copy(e) {
        (super.copy(e), (this.holes = []));
        for (let t = 0, n = e.holes.length; t < n; t++) {
          let s = e.holes[t];
          this.holes.push(s.clone());
        }
        return this;
      }
      toJSON() {
        let e = super.toJSON();
        ((e.uuid = this.uuid), (e.holes = []));
        for (let t = 0, n = this.holes.length; t < n; t++) {
          let s = this.holes[t];
          e.holes.push(s.toJSON());
        }
        return e;
      }
      fromJSON(e) {
        (super.fromJSON(e), (this.uuid = e.uuid), (this.holes = []));
        for (let t = 0, n = e.holes.length; t < n; t++) {
          let s = e.holes[t];
          this.holes.push(new br().fromJSON(s));
        }
        return this;
      }
    };
  function Tf(i, e, t = 2) {
    let n = e && e.length,
      s = n ? e[0] * t : i.length,
      r = Hu(i, 0, s, t, !0),
      a = [];
    if (!r || r.next === r.prev) return a;
    let o, l, c;
    if ((n && (r = If(i, e, r, t)), i.length > 80 * t)) {
      ((o = 1 / 0), (l = 1 / 0));
      let h = -1 / 0,
        u = -1 / 0;
      for (let f = t; f < s; f += t) {
        let p = i[f],
          g = i[f + 1];
        (p < o && (o = p),
          g < l && (l = g),
          p > h && (h = p),
          g > u && (u = g));
      }
      ((c = Math.max(h - o, u - l)), (c = c !== 0 ? 32767 / c : 0));
    }
    return (wr(r, a, t, o, l, c, 0), a);
  }
  function Hu(i, e, t, n, s) {
    let r;
    if (s === Vf(i, e, t, n) > 0)
      for (let a = e; a < t; a += n) r = Xh((a / n) | 0, i[a], i[a + 1], r);
    else
      for (let a = t - n; a >= e; a -= n)
        r = Xh((a / n) | 0, i[a], i[a + 1], r);
    return (r && Is(r, r.next) && (Er(r), (r = r.next)), r);
  }
  function Oi(i, e) {
    if (!i) return i;
    e || (e = i);
    let t = i,
      n;
    do
      if (
        ((n = !1), !t.steiner && (Is(t, t.next) || xt(t.prev, t, t.next) === 0))
      ) {
        if ((Er(t), (t = e = t.prev), t === t.next)) break;
        n = !0;
      } else t = t.next;
    while (n || t !== e);
    return e;
  }
  function wr(i, e, t, n, s, r, a) {
    if (!i) return;
    !a && r && Nf(i, n, s, r);
    let o = i;
    for (; i.prev !== i.next;) {
      let l = i.prev,
        c = i.next;
      if (r ? Af(i, n, s, r) : Ef(i)) {
        (e.push(l.i, i.i, c.i), Er(i), (i = c.next), (o = c.next));
        continue;
      }
      if (((i = c), i === o)) {
        a
          ? a === 1
            ? ((i = Cf(Oi(i), e)), wr(i, e, t, n, s, r, 2))
            : a === 2 && Rf(i, e, t, n, s, r)
          : wr(Oi(i), e, t, n, s, r, 1);
        break;
      }
    }
  }
  function Ef(i) {
    let e = i.prev,
      t = i,
      n = i.next;
    if (xt(e, t, n) >= 0) return !1;
    let s = e.x,
      r = t.x,
      a = n.x,
      o = e.y,
      l = t.y,
      c = n.y,
      h = Math.min(s, r, a),
      u = Math.min(o, l, c),
      f = Math.max(s, r, a),
      p = Math.max(o, l, c),
      g = n.next;
    for (; g !== e;) {
      if (
        g.x >= h &&
        g.x <= f &&
        g.y >= u &&
        g.y <= p &&
        nr(s, o, r, l, a, c, g.x, g.y) &&
        xt(g.prev, g, g.next) >= 0
      )
        return !1;
      g = g.next;
    }
    return !0;
  }
  function Af(i, e, t, n) {
    let s = i.prev,
      r = i,
      a = i.next;
    if (xt(s, r, a) >= 0) return !1;
    let o = s.x,
      l = r.x,
      c = a.x,
      h = s.y,
      u = r.y,
      f = a.y,
      p = Math.min(o, l, c),
      g = Math.min(h, u, f),
      _ = Math.max(o, l, c),
      m = Math.max(h, u, f),
      d = lc(p, g, e, t, n),
      T = lc(_, m, e, t, n),
      S = i.prevZ,
      v = i.nextZ;
    for (; S && S.z >= d && v && v.z <= T;) {
      if (
        (S.x >= p &&
          S.x <= _ &&
          S.y >= g &&
          S.y <= m &&
          S !== s &&
          S !== a &&
          nr(o, h, l, u, c, f, S.x, S.y) &&
          xt(S.prev, S, S.next) >= 0) ||
        ((S = S.prevZ),
        v.x >= p &&
          v.x <= _ &&
          v.y >= g &&
          v.y <= m &&
          v !== s &&
          v !== a &&
          nr(o, h, l, u, c, f, v.x, v.y) &&
          xt(v.prev, v, v.next) >= 0)
      )
        return !1;
      v = v.nextZ;
    }
    for (; S && S.z >= d;) {
      if (
        S.x >= p &&
        S.x <= _ &&
        S.y >= g &&
        S.y <= m &&
        S !== s &&
        S !== a &&
        nr(o, h, l, u, c, f, S.x, S.y) &&
        xt(S.prev, S, S.next) >= 0
      )
        return !1;
      S = S.prevZ;
    }
    for (; v && v.z <= T;) {
      if (
        v.x >= p &&
        v.x <= _ &&
        v.y >= g &&
        v.y <= m &&
        v !== s &&
        v !== a &&
        nr(o, h, l, u, c, f, v.x, v.y) &&
        xt(v.prev, v, v.next) >= 0
      )
        return !1;
      v = v.nextZ;
    }
    return !0;
  }
  function Cf(i, e) {
    let t = i;
    do {
      let n = t.prev,
        s = t.next.next;
      (!Is(n, s) &&
        Wu(n, t, t.next, s) &&
        Tr(n, s) &&
        Tr(s, n) &&
        (e.push(n.i, t.i, s.i), Er(t), Er(t.next), (t = i = s)),
        (t = t.next));
    } while (t !== i);
    return Oi(t);
  }
  function Rf(i, e, t, n, s, r) {
    let a = i;
    do {
      let o = a.next.next;
      for (; o !== a.prev;) {
        if (a.i !== o.i && Bf(a, o)) {
          let l = Xu(a, o);
          ((a = Oi(a, a.next)),
            (l = Oi(l, l.next)),
            wr(a, e, t, n, s, r, 0),
            wr(l, e, t, n, s, r, 0));
          return;
        }
        o = o.next;
      }
      a = a.next;
    } while (a !== i);
  }
  function If(i, e, t, n) {
    let s = [];
    for (let r = 0, a = e.length; r < a; r++) {
      let o = e[r] * n,
        l = r < a - 1 ? e[r + 1] * n : i.length,
        c = Hu(i, o, l, n, !1);
      (c === c.next && (c.steiner = !0), s.push(Of(c)));
    }
    s.sort(Pf);
    for (let r = 0; r < s.length; r++) t = Lf(s[r], t);
    return t;
  }
  function Pf(i, e) {
    let t = i.x - e.x;
    if (t === 0 && ((t = i.y - e.y), t === 0)) {
      let n = (i.next.y - i.y) / (i.next.x - i.x),
        s = (e.next.y - e.y) / (e.next.x - e.x);
      t = n - s;
    }
    return t;
  }
  function Lf(i, e) {
    let t = Df(i, e);
    if (!t) return e;
    let n = Xu(t, i);
    return (Oi(n, n.next), Oi(t, t.next));
  }
  function Df(i, e) {
    let t = e,
      n = i.x,
      s = i.y,
      r = -1 / 0,
      a;
    if (Is(i, t)) return t;
    do {
      if (Is(i, t.next)) return t.next;
      if (s <= t.y && s >= t.next.y && t.next.y !== t.y) {
        let u = t.x + ((s - t.y) * (t.next.x - t.x)) / (t.next.y - t.y);
        if (
          u <= n &&
          u > r &&
          ((r = u), (a = t.x < t.next.x ? t : t.next), u === n)
        )
          return a;
      }
      t = t.next;
    } while (t !== e);
    if (!a) return null;
    let o = a,
      l = a.x,
      c = a.y,
      h = 1 / 0;
    t = a;
    do {
      if (
        n >= t.x &&
        t.x >= l &&
        n !== t.x &&
        Gu(s < c ? n : r, s, l, c, s < c ? r : n, s, t.x, t.y)
      ) {
        let u = Math.abs(s - t.y) / (n - t.x);
        Tr(t, i) &&
          (u < h || (u === h && (t.x > a.x || (t.x === a.x && Uf(a, t))))) &&
          ((a = t), (h = u));
      }
      t = t.next;
    } while (t !== o);
    return a;
  }
  function Uf(i, e) {
    return xt(i.prev, i, e.prev) < 0 && xt(e.next, i, i.next) < 0;
  }
  function Nf(i, e, t, n) {
    let s = i;
    do
      (s.z === 0 && (s.z = lc(s.x, s.y, e, t, n)),
        (s.prevZ = s.prev),
        (s.nextZ = s.next),
        (s = s.next));
    while (s !== i);
    ((s.prevZ.nextZ = null), (s.prevZ = null), Ff(s));
  }
  function Ff(i) {
    let e,
      t = 1;
    do {
      let n = i,
        s;
      i = null;
      let r = null;
      for (e = 0; n;) {
        e++;
        let a = n,
          o = 0;
        for (let c = 0; c < t && (o++, (a = a.nextZ), !!a); c++);
        let l = t;
        for (; o > 0 || (l > 0 && a);)
          (o !== 0 && (l === 0 || !a || n.z <= a.z)
            ? ((s = n), (n = n.nextZ), o--)
            : ((s = a), (a = a.nextZ), l--),
            r ? (r.nextZ = s) : (i = s),
            (s.prevZ = r),
            (r = s));
        n = a;
      }
      ((r.nextZ = null), (t *= 2));
    } while (e > 1);
    return i;
  }
  function lc(i, e, t, n, s) {
    return (
      (i = ((i - t) * s) | 0),
      (e = ((e - n) * s) | 0),
      (i = (i | (i << 8)) & 16711935),
      (i = (i | (i << 4)) & 252645135),
      (i = (i | (i << 2)) & 858993459),
      (i = (i | (i << 1)) & 1431655765),
      (e = (e | (e << 8)) & 16711935),
      (e = (e | (e << 4)) & 252645135),
      (e = (e | (e << 2)) & 858993459),
      (e = (e | (e << 1)) & 1431655765),
      i | (e << 1)
    );
  }
  function Of(i) {
    let e = i,
      t = i;
    do ((e.x < t.x || (e.x === t.x && e.y < t.y)) && (t = e), (e = e.next));
    while (e !== i);
    return t;
  }
  function Gu(i, e, t, n, s, r, a, o) {
    return (
      (s - a) * (e - o) >= (i - a) * (r - o) &&
      (i - a) * (n - o) >= (t - a) * (e - o) &&
      (t - a) * (r - o) >= (s - a) * (n - o)
    );
  }
  function nr(i, e, t, n, s, r, a, o) {
    return !(i === a && e === o) && Gu(i, e, t, n, s, r, a, o);
  }
  function Bf(i, e) {
    return (
      i.next.i !== e.i &&
      i.prev.i !== e.i &&
      !zf(i, e) &&
      ((Tr(i, e) &&
        Tr(e, i) &&
        kf(i, e) &&
        (xt(i.prev, i, e.prev) || xt(i, e.prev, e))) ||
        (Is(i, e) && xt(i.prev, i, i.next) > 0 && xt(e.prev, e, e.next) > 0))
    );
  }
  function xt(i, e, t) {
    return (e.y - i.y) * (t.x - e.x) - (e.x - i.x) * (t.y - e.y);
  }
  function Is(i, e) {
    return i.x === e.x && i.y === e.y;
  }
  function Wu(i, e, t, n) {
    let s = Pa(xt(i, e, t)),
      r = Pa(xt(i, e, n)),
      a = Pa(xt(t, n, i)),
      o = Pa(xt(t, n, e));
    return !!(
      (s !== r && a !== o) ||
      (s === 0 && Ia(i, t, e)) ||
      (r === 0 && Ia(i, n, e)) ||
      (a === 0 && Ia(t, i, n)) ||
      (o === 0 && Ia(t, e, n))
    );
  }
  function Ia(i, e, t) {
    return (
      e.x <= Math.max(i.x, t.x) &&
      e.x >= Math.min(i.x, t.x) &&
      e.y <= Math.max(i.y, t.y) &&
      e.y >= Math.min(i.y, t.y)
    );
  }
  function Pa(i) {
    return i > 0 ? 1 : i < 0 ? -1 : 0;
  }
  function zf(i, e) {
    let t = i;
    do {
      if (
        t.i !== i.i &&
        t.next.i !== i.i &&
        t.i !== e.i &&
        t.next.i !== e.i &&
        Wu(t, t.next, i, e)
      )
        return !0;
      t = t.next;
    } while (t !== i);
    return !1;
  }
  function Tr(i, e) {
    return xt(i.prev, i, i.next) < 0
      ? xt(i, e, i.next) >= 0 && xt(i, i.prev, e) >= 0
      : xt(i, e, i.prev) < 0 || xt(i, i.next, e) < 0;
  }
  function kf(i, e) {
    let t = i,
      n = !1,
      s = (i.x + e.x) / 2,
      r = (i.y + e.y) / 2;
    do
      (t.y > r != t.next.y > r &&
        t.next.y !== t.y &&
        s < ((t.next.x - t.x) * (r - t.y)) / (t.next.y - t.y) + t.x &&
        (n = !n),
        (t = t.next));
    while (t !== i);
    return n;
  }
  function Xu(i, e) {
    let t = cc(i.i, i.x, i.y),
      n = cc(e.i, e.x, e.y),
      s = i.next,
      r = e.prev;
    return (
      (i.next = e),
      (e.prev = i),
      (t.next = s),
      (s.prev = t),
      (n.next = t),
      (t.prev = n),
      (r.next = n),
      (n.prev = r),
      n
    );
  }
  function Xh(i, e, t, n) {
    let s = cc(i, e, t);
    return (
      n
        ? ((s.next = n.next), (s.prev = n), (n.next.prev = s), (n.next = s))
        : ((s.prev = s), (s.next = s)),
      s
    );
  }
  function Er(i) {
    ((i.next.prev = i.prev),
      (i.prev.next = i.next),
      i.prevZ && (i.prevZ.nextZ = i.nextZ),
      i.nextZ && (i.nextZ.prevZ = i.prevZ));
  }
  function cc(i, e, t) {
    return {
      i,
      x: e,
      y: t,
      prev: null,
      next: null,
      z: 0,
      prevZ: null,
      nextZ: null,
      steiner: !1,
    };
  }
  function Vf(i, e, t, n) {
    let s = 0;
    for (let r = e, a = t - n; r < t; r += n)
      ((s += (i[a] - i[r]) * (i[r + 1] + i[a + 1])), (a = r));
    return s;
  }
  var hc = class {
      static triangulate(e, t, n = 2) {
        return Tf(e, t, n);
      }
    },
    Pi = class i {
      static area(e) {
        let t = e.length,
          n = 0;
        for (let s = t - 1, r = 0; r < t; s = r++)
          n += e[s].x * e[r].y - e[r].x * e[s].y;
        return n * 0.5;
      }
      static isClockWise(e) {
        return i.area(e) < 0;
      }
      static triangulateShape(e, t) {
        let n = [],
          s = [],
          r = [];
        (qh(e), Yh(n, e));
        let a = e.length;
        t.forEach(qh);
        for (let l = 0; l < t.length; l++)
          (s.push(a), (a += t[l].length), Yh(n, t[l]));
        let o = hc.triangulate(n, s);
        for (let l = 0; l < o.length; l += 3) r.push(o.slice(l, l + 3));
        return r;
      }
    };
  function qh(i) {
    let e = i.length;
    e > 2 && i[e - 1].equals(i[0]) && i.pop();
  }
  function Yh(i, e) {
    for (let t = 0; t < e.length; t++) (i.push(e[t].x), i.push(e[t].y));
  }
  var Ar = class i extends sn {
      constructor(
        e = new Rs([
          new me(0.5, 0.5),
          new me(-0.5, 0.5),
          new me(-0.5, -0.5),
          new me(0.5, -0.5),
        ]),
        t = {},
      ) {
        (super(),
          (this.type = "ExtrudeGeometry"),
          (this.parameters = { shapes: e, options: t }),
          (e = Array.isArray(e) ? e : [e]));
        let n = this,
          s = [],
          r = [];
        for (let o = 0, l = e.length; o < l; o++) {
          let c = e[o];
          a(c);
        }
        (this.setAttribute("position", new Tt(s, 3)),
          this.setAttribute("uv", new Tt(r, 2)),
          this.computeVertexNormals());
        function a(o) {
          let l = [],
            c = t.curveSegments !== void 0 ? t.curveSegments : 12,
            h = t.steps !== void 0 ? t.steps : 1,
            u = t.depth !== void 0 ? t.depth : 1,
            f = t.bevelEnabled !== void 0 ? t.bevelEnabled : !0,
            p = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2,
            g = t.bevelSize !== void 0 ? t.bevelSize : p - 0.1,
            _ = t.bevelOffset !== void 0 ? t.bevelOffset : 0,
            m = t.bevelSegments !== void 0 ? t.bevelSegments : 3,
            d = t.extrudePath,
            T = t.UVGenerator !== void 0 ? t.UVGenerator : Hf,
            S,
            v = !1,
            C,
            E,
            I,
            L;
          (d &&
            ((S = d.getSpacedPoints(h)),
            (v = !0),
            (f = !1),
            (C = d.computeFrenetFrames(h, !1)),
            (E = new D()),
            (I = new D()),
            (L = new D())),
            f || ((m = 0), (p = 0), (g = 0), (_ = 0)));
          let b = o.extractPoints(c),
            y = b.shape,
            R = b.holes;
          if (!Pi.isClockWise(y)) {
            y = y.reverse();
            for (let ne = 0, $ = R.length; ne < $; ne++) {
              let J = R[ne];
              Pi.isClockWise(J) && (R[ne] = J.reverse());
            }
          }
          function B(ne) {
            let J = 10000000000000001e-36,
              Z = ne[0];
            for (let de = 1; de <= ne.length; de++) {
              let ie = de % ne.length,
                fe = ne[ie],
                He = fe.x - Z.x,
                ke = fe.y - Z.y,
                w = He * He + ke * ke,
                x = Math.max(
                  Math.abs(fe.x),
                  Math.abs(fe.y),
                  Math.abs(Z.x),
                  Math.abs(Z.y),
                ),
                F = J * x * x;
              if (w <= F) {
                (ne.splice(ie, 1), de--);
                continue;
              }
              Z = fe;
            }
          }
          (B(y), R.forEach(B));
          let H = R.length,
            X = y;
          for (let ne = 0; ne < H; ne++) {
            let $ = R[ne];
            y = y.concat($);
          }
          function G(ne, $, J) {
            return (
              $ || console.error("THREE.ExtrudeGeometry: vec does not exist"),
              ne.clone().addScaledVector($, J)
            );
          }
          let ee = y.length;
          function V(ne, $, J) {
            let Z,
              de,
              ie,
              fe = ne.x - $.x,
              He = ne.y - $.y,
              ke = J.x - ne.x,
              w = J.y - ne.y,
              x = fe * fe + He * He,
              F = fe * w - He * ke;
            if (Math.abs(F) > Number.EPSILON) {
              let W = Math.sqrt(x),
                te = Math.sqrt(ke * ke + w * w),
                q = $.x - He / W,
                Re = $.y + fe / W,
                ce = J.x - w / te,
                Ee = J.y + ke / te,
                Ae = ((ce - q) * w - (Ee - Re) * ke) / (fe * w - He * ke);
              ((Z = q + fe * Ae - ne.x), (de = Re + He * Ae - ne.y));
              let se = Z * Z + de * de;
              if (se <= 2) return new me(Z, de);
              ie = Math.sqrt(se / 2);
            } else {
              let W = !1;
              (fe > Number.EPSILON
                ? ke > Number.EPSILON && (W = !0)
                : fe < -Number.EPSILON
                  ? ke < -Number.EPSILON && (W = !0)
                  : Math.sign(He) === Math.sign(w) && (W = !0),
                W
                  ? ((Z = -He), (de = fe), (ie = Math.sqrt(x)))
                  : ((Z = fe), (de = He), (ie = Math.sqrt(x / 2))));
            }
            return new me(Z / ie, de / ie);
          }
          let he = [];
          for (
            let ne = 0, $ = X.length, J = $ - 1, Z = ne + 1;
            ne < $;
            ne++, J++, Z++
          )
            (J === $ && (J = 0),
              Z === $ && (Z = 0),
              (he[ne] = V(X[ne], X[J], X[Z])));
          let ue = [],
            _e,
            Be = he.concat();
          for (let ne = 0, $ = H; ne < $; ne++) {
            let J = R[ne];
            _e = [];
            for (
              let Z = 0, de = J.length, ie = de - 1, fe = Z + 1;
              Z < de;
              Z++, ie++, fe++
            )
              (ie === de && (ie = 0),
                fe === de && (fe = 0),
                (_e[Z] = V(J[Z], J[ie], J[fe])));
            (ue.push(_e), (Be = Be.concat(_e)));
          }
          let Je;
          if (m === 0) Je = Pi.triangulateShape(X, R);
          else {
            let ne = [],
              $ = [];
            for (let J = 0; J < m; J++) {
              let Z = J / m,
                de = p * Math.cos((Z * Math.PI) / 2),
                ie = g * Math.sin((Z * Math.PI) / 2) + _;
              for (let fe = 0, He = X.length; fe < He; fe++) {
                let ke = G(X[fe], he[fe], ie);
                (Ie(ke.x, ke.y, -de), Z === 0 && ne.push(ke));
              }
              for (let fe = 0, He = H; fe < He; fe++) {
                let ke = R[fe];
                _e = ue[fe];
                let w = [];
                for (let x = 0, F = ke.length; x < F; x++) {
                  let W = G(ke[x], _e[x], ie);
                  (Ie(W.x, W.y, -de), Z === 0 && w.push(W));
                }
                Z === 0 && $.push(w);
              }
            }
            Je = Pi.triangulateShape(ne, $);
          }
          let et = Je.length,
            Ke = g + _;
          for (let ne = 0; ne < ee; ne++) {
            let $ = f ? G(y[ne], Be[ne], Ke) : y[ne];
            v
              ? (I.copy(C.normals[0]).multiplyScalar($.x),
                E.copy(C.binormals[0]).multiplyScalar($.y),
                L.copy(S[0]).add(I).add(E),
                Ie(L.x, L.y, L.z))
              : Ie($.x, $.y, 0);
          }
          for (let ne = 1; ne <= h; ne++)
            for (let $ = 0; $ < ee; $++) {
              let J = f ? G(y[$], Be[$], Ke) : y[$];
              v
                ? (I.copy(C.normals[ne]).multiplyScalar(J.x),
                  E.copy(C.binormals[ne]).multiplyScalar(J.y),
                  L.copy(S[ne]).add(I).add(E),
                  Ie(L.x, L.y, L.z))
                : Ie(J.x, J.y, (u / h) * ne);
            }
          for (let ne = m - 1; ne >= 0; ne--) {
            let $ = ne / m,
              J = p * Math.cos(($ * Math.PI) / 2),
              Z = g * Math.sin(($ * Math.PI) / 2) + _;
            for (let de = 0, ie = X.length; de < ie; de++) {
              let fe = G(X[de], he[de], Z);
              Ie(fe.x, fe.y, u + J);
            }
            for (let de = 0, ie = R.length; de < ie; de++) {
              let fe = R[de];
              _e = ue[de];
              for (let He = 0, ke = fe.length; He < ke; He++) {
                let w = G(fe[He], _e[He], Z);
                v
                  ? Ie(w.x, w.y + S[h - 1].y, S[h - 1].x + J)
                  : Ie(w.x, w.y, u + J);
              }
            }
          }
          (Y(), Q());
          function Y() {
            let ne = s.length / 3;
            if (f) {
              let $ = 0,
                J = ee * $;
              for (let Z = 0; Z < et; Z++) {
                let de = Je[Z];
                Se(de[2] + J, de[1] + J, de[0] + J);
              }
              (($ = h + m * 2), (J = ee * $));
              for (let Z = 0; Z < et; Z++) {
                let de = Je[Z];
                Se(de[0] + J, de[1] + J, de[2] + J);
              }
            } else {
              for (let $ = 0; $ < et; $++) {
                let J = Je[$];
                Se(J[2], J[1], J[0]);
              }
              for (let $ = 0; $ < et; $++) {
                let J = Je[$];
                Se(J[0] + ee * h, J[1] + ee * h, J[2] + ee * h);
              }
            }
            n.addGroup(ne, s.length / 3 - ne, 0);
          }
          function Q() {
            let ne = s.length / 3,
              $ = 0;
            (ye(X, $), ($ += X.length));
            for (let J = 0, Z = R.length; J < Z; J++) {
              let de = R[J];
              (ye(de, $), ($ += de.length));
            }
            n.addGroup(ne, s.length / 3 - ne, 1);
          }
          function ye(ne, $) {
            let J = ne.length;
            for (; --J >= 0;) {
              let Z = J,
                de = J - 1;
              de < 0 && (de = ne.length - 1);
              for (let ie = 0, fe = h + m * 2; ie < fe; ie++) {
                let He = ee * ie,
                  ke = ee * (ie + 1),
                  w = $ + Z + He,
                  x = $ + de + He,
                  F = $ + de + ke,
                  W = $ + Z + ke;
                $e(w, x, F, W);
              }
            }
          }
          function Ie(ne, $, J) {
            (l.push(ne), l.push($), l.push(J));
          }
          function Se(ne, $, J) {
            (ot(ne), ot($), ot(J));
            let Z = s.length / 3,
              de = T.generateTopUV(n, s, Z - 3, Z - 2, Z - 1);
            (A(de[0]), A(de[1]), A(de[2]));
          }
          function $e(ne, $, J, Z) {
            (ot(ne), ot($), ot(Z), ot($), ot(J), ot(Z));
            let de = s.length / 3,
              ie = T.generateSideWallUV(n, s, de - 6, de - 3, de - 2, de - 1);
            (A(ie[0]), A(ie[1]), A(ie[3]), A(ie[1]), A(ie[2]), A(ie[3]));
          }
          function ot(ne) {
            (s.push(l[ne * 3 + 0]),
              s.push(l[ne * 3 + 1]),
              s.push(l[ne * 3 + 2]));
          }
          function A(ne) {
            (r.push(ne.x), r.push(ne.y));
          }
        }
      }
      copy(e) {
        return (
          super.copy(e),
          (this.parameters = Object.assign({}, e.parameters)),
          this
        );
      }
      toJSON() {
        let e = super.toJSON(),
          t = this.parameters.shapes,
          n = this.parameters.options;
        return Gf(t, n, e);
      }
      static fromJSON(e, t) {
        let n = [];
        for (let r = 0, a = e.shapes.length; r < a; r++) {
          let o = t[e.shapes[r]];
          n.push(o);
        }
        let s = e.options.extrudePath;
        return (
          s !== void 0 &&
            (e.options.extrudePath = new oc[s.type]().fromJSON(s)),
          new i(n, e.options)
        );
      }
    },
    Hf = {
      generateTopUV: function (i, e, t, n, s) {
        let r = e[t * 3],
          a = e[t * 3 + 1],
          o = e[n * 3],
          l = e[n * 3 + 1],
          c = e[s * 3],
          h = e[s * 3 + 1];
        return [new me(r, a), new me(o, l), new me(c, h)];
      },
      generateSideWallUV: function (i, e, t, n, s, r) {
        let a = e[t * 3],
          o = e[t * 3 + 1],
          l = e[t * 3 + 2],
          c = e[n * 3],
          h = e[n * 3 + 1],
          u = e[n * 3 + 2],
          f = e[s * 3],
          p = e[s * 3 + 1],
          g = e[s * 3 + 2],
          _ = e[r * 3],
          m = e[r * 3 + 1],
          d = e[r * 3 + 2];
        return Math.abs(o - h) < Math.abs(a - c)
          ? [
              new me(a, 1 - l),
              new me(c, 1 - u),
              new me(f, 1 - g),
              new me(_, 1 - d),
            ]
          : [
              new me(o, 1 - l),
              new me(h, 1 - u),
              new me(p, 1 - g),
              new me(m, 1 - d),
            ];
      },
    };
  function Gf(i, e, t) {
    if (((t.shapes = []), Array.isArray(i)))
      for (let n = 0, s = i.length; n < s; n++) {
        let r = i[n];
        t.shapes.push(r.uuid);
      }
    else t.shapes.push(i.uuid);
    return (
      (t.options = Object.assign({}, e)),
      e.extrudePath !== void 0 &&
        (t.options.extrudePath = e.extrudePath.toJSON()),
      t
    );
  }
  var ui = class i extends sn {
    constructor(e = 1, t = 1, n = 1, s = 1) {
      (super(),
        (this.type = "PlaneGeometry"),
        (this.parameters = {
          width: e,
          height: t,
          widthSegments: n,
          heightSegments: s,
        }));
      let r = e / 2,
        a = t / 2,
        o = Math.floor(n),
        l = Math.floor(s),
        c = o + 1,
        h = l + 1,
        u = e / o,
        f = t / l,
        p = [],
        g = [],
        _ = [],
        m = [];
      for (let d = 0; d < h; d++) {
        let T = d * f - a;
        for (let S = 0; S < c; S++) {
          let v = S * u - r;
          (g.push(v, -T, 0), _.push(0, 0, 1), m.push(S / o), m.push(1 - d / l));
        }
      }
      for (let d = 0; d < l; d++)
        for (let T = 0; T < o; T++) {
          let S = T + c * d,
            v = T + c * (d + 1),
            C = T + 1 + c * (d + 1),
            E = T + 1 + c * d;
          (p.push(S, v, E), p.push(v, C, E));
        }
      (this.setIndex(p),
        this.setAttribute("position", new Tt(g, 3)),
        this.setAttribute("normal", new Tt(_, 3)),
        this.setAttribute("uv", new Tt(m, 2)));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.parameters = Object.assign({}, e.parameters)),
        this
      );
    }
    static fromJSON(e) {
      return new i(e.width, e.height, e.widthSegments, e.heightSegments);
    }
  };
  var Cr = class extends Rn {
    constructor(e) {
      (super(),
        (this.isShadowMaterial = !0),
        (this.type = "ShadowMaterial"),
        (this.color = new Ze(0)),
        (this.transparent = !0),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.fog = e.fog),
        this
      );
    }
  };
  var Rr = class extends Rn {
    constructor(e) {
      (super(),
        (this.isMeshStandardMaterial = !0),
        (this.type = "MeshStandardMaterial"),
        (this.defines = { STANDARD: "" }),
        (this.color = new Ze(16777215)),
        (this.roughness = 1),
        (this.metalness = 0),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new Ze(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = Ic),
        (this.normalScale = new me(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.roughnessMap = null),
        (this.metalnessMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new yn()),
        (this.envMapIntensity = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.defines = { STANDARD: "" }),
        this.color.copy(e.color),
        (this.roughness = e.roughness),
        (this.metalness = e.metalness),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.roughnessMap = e.roughnessMap),
        (this.metalnessMap = e.metalnessMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.envMapIntensity = e.envMapIntensity),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.flatShading = e.flatShading),
        (this.fog = e.fog),
        this
      );
    }
  };
  var eo = class extends Rn {
      constructor(e) {
        (super(),
          (this.isMeshDepthMaterial = !0),
          (this.type = "MeshDepthMaterial"),
          (this.depthPacking = Cu),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          this.setValues(e));
      }
      copy(e) {
        return (
          super.copy(e),
          (this.depthPacking = e.depthPacking),
          (this.map = e.map),
          (this.alphaMap = e.alphaMap),
          (this.displacementMap = e.displacementMap),
          (this.displacementScale = e.displacementScale),
          (this.displacementBias = e.displacementBias),
          (this.wireframe = e.wireframe),
          (this.wireframeLinewidth = e.wireframeLinewidth),
          this
        );
      }
    },
    to = class extends Rn {
      constructor(e) {
        (super(),
          (this.isMeshDistanceMaterial = !0),
          (this.type = "MeshDistanceMaterial"),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          this.setValues(e));
      }
      copy(e) {
        return (
          super.copy(e),
          (this.map = e.map),
          (this.alphaMap = e.alphaMap),
          (this.displacementMap = e.displacementMap),
          (this.displacementScale = e.displacementScale),
          (this.displacementBias = e.displacementBias),
          this
        );
      }
    };
  function La(i, e) {
    return !i || i.constructor === e
      ? i
      : typeof e.BYTES_PER_ELEMENT == "number"
        ? new e(i)
        : Array.prototype.slice.call(i);
  }
  function Wf(i) {
    return ArrayBuffer.isView(i) && !(i instanceof DataView);
  }
  var Bi = class {
      constructor(e, t, n, s) {
        ((this.parameterPositions = e),
          (this._cachedIndex = 0),
          (this.resultBuffer = s !== void 0 ? s : new t.constructor(n)),
          (this.sampleValues = t),
          (this.valueSize = n),
          (this.settings = null),
          (this.DefaultSettings_ = {}));
      }
      evaluate(e) {
        let t = this.parameterPositions,
          n = this._cachedIndex,
          s = t[n],
          r = t[n - 1];
        n: {
          e: {
            let a;
            t: {
              i: if (!(e < s)) {
                for (let o = n + 2; ;) {
                  if (s === void 0) {
                    if (e < r) break i;
                    return (
                      (n = t.length),
                      (this._cachedIndex = n),
                      this.copySampleValue_(n - 1)
                    );
                  }
                  if (n === o) break;
                  if (((r = s), (s = t[++n]), e < s)) break e;
                }
                a = t.length;
                break t;
              }
              if (!(e >= r)) {
                let o = t[1];
                e < o && ((n = 2), (r = o));
                for (let l = n - 2; ;) {
                  if (r === void 0)
                    return ((this._cachedIndex = 0), this.copySampleValue_(0));
                  if (n === l) break;
                  if (((s = r), (r = t[--n - 1]), e >= r)) break e;
                }
                ((a = n), (n = 0));
                break t;
              }
              break n;
            }
            for (; n < a;) {
              let o = (n + a) >>> 1;
              e < t[o] ? (a = o) : (n = o + 1);
            }
            if (((s = t[n]), (r = t[n - 1]), r === void 0))
              return ((this._cachedIndex = 0), this.copySampleValue_(0));
            if (s === void 0)
              return (
                (n = t.length),
                (this._cachedIndex = n),
                this.copySampleValue_(n - 1)
              );
          }
          ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
        }
        return this.interpolate_(n, r, e, s);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(e) {
        let t = this.resultBuffer,
          n = this.sampleValues,
          s = this.valueSize,
          r = e * s;
        for (let a = 0; a !== s; ++a) t[a] = n[r + a];
        return t;
      }
      interpolate_() {
        throw new Error("call to abstract method");
      }
      intervalChanged_() {}
    },
    no = class extends Bi {
      constructor(e, t, n, s) {
        (super(e, t, n, s),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: nc, endingEnd: nc }));
      }
      intervalChanged_(e, t, n) {
        let s = this.parameterPositions,
          r = e - 2,
          a = e + 1,
          o = s[r],
          l = s[a];
        if (o === void 0)
          switch (this.getSettings_().endingStart) {
            case ic:
              ((r = e), (o = 2 * t - n));
              break;
            case sc:
              ((r = s.length - 2), (o = t + s[r] - s[r + 1]));
              break;
            default:
              ((r = e), (o = n));
          }
        if (l === void 0)
          switch (this.getSettings_().endingEnd) {
            case ic:
              ((a = e), (l = 2 * n - t));
              break;
            case sc:
              ((a = 1), (l = n + s[1] - s[0]));
              break;
            default:
              ((a = e - 1), (l = t));
          }
        let c = (n - t) * 0.5,
          h = this.valueSize;
        ((this._weightPrev = c / (t - o)),
          (this._weightNext = c / (l - n)),
          (this._offsetPrev = r * h),
          (this._offsetNext = a * h));
      }
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          l = e * o,
          c = l - o,
          h = this._offsetPrev,
          u = this._offsetNext,
          f = this._weightPrev,
          p = this._weightNext,
          g = (n - t) / (s - t),
          _ = g * g,
          m = _ * g,
          d = -f * m + 2 * f * _ - f * g,
          T = (1 + f) * m + (-1.5 - 2 * f) * _ + (-0.5 + f) * g + 1,
          S = (-1 - p) * m + (1.5 + p) * _ + 0.5 * g,
          v = p * m - p * _;
        for (let C = 0; C !== o; ++C)
          r[C] = d * a[h + C] + T * a[c + C] + S * a[l + C] + v * a[u + C];
        return r;
      }
    },
    io = class extends Bi {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          l = e * o,
          c = l - o,
          h = (n - t) / (s - t),
          u = 1 - h;
        for (let f = 0; f !== o; ++f) r[f] = a[c + f] * u + a[l + f] * h;
        return r;
      }
    },
    so = class extends Bi {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      interpolate_(e) {
        return this.copySampleValue_(e - 1);
      }
    },
    an = class {
      constructor(e, t, n, s) {
        if (e === void 0)
          throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (t === void 0 || t.length === 0)
          throw new Error(
            "THREE.KeyframeTrack: no keyframes in track named " + e,
          );
        ((this.name = e),
          (this.times = La(t, this.TimeBufferType)),
          (this.values = La(n, this.ValueBufferType)),
          this.setInterpolation(s || this.DefaultInterpolation));
      }
      static toJSON(e) {
        let t = e.constructor,
          n;
        if (t.toJSON !== this.toJSON) n = t.toJSON(e);
        else {
          n = {
            name: e.name,
            times: La(e.times, Array),
            values: La(e.values, Array),
          };
          let s = e.getInterpolation();
          s !== e.DefaultInterpolation && (n.interpolation = s);
        }
        return ((n.type = e.ValueTypeName), n);
      }
      InterpolantFactoryMethodDiscrete(e) {
        return new so(this.times, this.values, this.getValueSize(), e);
      }
      InterpolantFactoryMethodLinear(e) {
        return new io(this.times, this.values, this.getValueSize(), e);
      }
      InterpolantFactoryMethodSmooth(e) {
        return new no(this.times, this.values, this.getValueSize(), e);
      }
      setInterpolation(e) {
        let t;
        switch (e) {
          case rr:
            t = this.InterpolantFactoryMethodDiscrete;
            break;
          case Ba:
            t = this.InterpolantFactoryMethodLinear;
            break;
          case Da:
            t = this.InterpolantFactoryMethodSmooth;
            break;
        }
        if (t === void 0) {
          let n =
            "unsupported interpolation for " +
            this.ValueTypeName +
            " keyframe track named " +
            this.name;
          if (this.createInterpolant === void 0)
            if (e !== this.DefaultInterpolation)
              this.setInterpolation(this.DefaultInterpolation);
            else throw new Error(n);
          return (console.warn("THREE.KeyframeTrack:", n), this);
        }
        return ((this.createInterpolant = t), this);
      }
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return rr;
          case this.InterpolantFactoryMethodLinear:
            return Ba;
          case this.InterpolantFactoryMethodSmooth:
            return Da;
        }
      }
      getValueSize() {
        return this.values.length / this.times.length;
      }
      shift(e) {
        if (e !== 0) {
          let t = this.times;
          for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
        }
        return this;
      }
      scale(e) {
        if (e !== 1) {
          let t = this.times;
          for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
        }
        return this;
      }
      trim(e, t) {
        let n = this.times,
          s = n.length,
          r = 0,
          a = s - 1;
        for (; r !== s && n[r] < e;) ++r;
        for (; a !== -1 && n[a] > t;) --a;
        if ((++a, r !== 0 || a !== s)) {
          r >= a && ((a = Math.max(a, 1)), (r = a - 1));
          let o = this.getValueSize();
          ((this.times = n.slice(r, a)),
            (this.values = this.values.slice(r * o, a * o)));
        }
        return this;
      }
      validate() {
        let e = !0,
          t = this.getValueSize();
        t - Math.floor(t) !== 0 &&
          (console.error(
            "THREE.KeyframeTrack: Invalid value size in track.",
            this,
          ),
          (e = !1));
        let n = this.times,
          s = this.values,
          r = n.length;
        r === 0 &&
          (console.error("THREE.KeyframeTrack: Track is empty.", this),
          (e = !1));
        let a = null;
        for (let o = 0; o !== r; o++) {
          let l = n[o];
          if (typeof l == "number" && isNaN(l)) {
            (console.error(
              "THREE.KeyframeTrack: Time is not a valid number.",
              this,
              o,
              l,
            ),
              (e = !1));
            break;
          }
          if (a !== null && a > l) {
            (console.error(
              "THREE.KeyframeTrack: Out of order keys.",
              this,
              o,
              l,
              a,
            ),
              (e = !1));
            break;
          }
          a = l;
        }
        if (s !== void 0 && Wf(s))
          for (let o = 0, l = s.length; o !== l; ++o) {
            let c = s[o];
            if (isNaN(c)) {
              (console.error(
                "THREE.KeyframeTrack: Value is not a valid number.",
                this,
                o,
                c,
              ),
                (e = !1));
              break;
            }
          }
        return e;
      }
      optimize() {
        let e = this.times.slice(),
          t = this.values.slice(),
          n = this.getValueSize(),
          s = this.getInterpolation() === Da,
          r = e.length - 1,
          a = 1;
        for (let o = 1; o < r; ++o) {
          let l = !1,
            c = e[o],
            h = e[o + 1];
          if (c !== h && (o !== 1 || c !== e[0]))
            if (s) l = !0;
            else {
              let u = o * n,
                f = u - n,
                p = u + n;
              for (let g = 0; g !== n; ++g) {
                let _ = t[u + g];
                if (_ !== t[f + g] || _ !== t[p + g]) {
                  l = !0;
                  break;
                }
              }
            }
          if (l) {
            if (o !== a) {
              e[a] = e[o];
              let u = o * n,
                f = a * n;
              for (let p = 0; p !== n; ++p) t[f + p] = t[u + p];
            }
            ++a;
          }
        }
        if (r > 0) {
          e[a] = e[r];
          for (let o = r * n, l = a * n, c = 0; c !== n; ++c)
            t[l + c] = t[o + c];
          ++a;
        }
        return (
          a !== e.length
            ? ((this.times = e.slice(0, a)), (this.values = t.slice(0, a * n)))
            : ((this.times = e), (this.values = t)),
          this
        );
      }
      clone() {
        let e = this.times.slice(),
          t = this.values.slice(),
          n = this.constructor,
          s = new n(this.name, e, t);
        return ((s.createInterpolant = this.createInterpolant), s);
      }
    };
  an.prototype.ValueTypeName = "";
  an.prototype.TimeBufferType = Float32Array;
  an.prototype.ValueBufferType = Float32Array;
  an.prototype.DefaultInterpolation = Ba;
  var di = class extends an {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  di.prototype.ValueTypeName = "bool";
  di.prototype.ValueBufferType = Array;
  di.prototype.DefaultInterpolation = rr;
  di.prototype.InterpolantFactoryMethodLinear = void 0;
  di.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ro = class extends an {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
  };
  ro.prototype.ValueTypeName = "color";
  var ao = class extends an {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
  };
  ao.prototype.ValueTypeName = "number";
  var oo = class extends Bi {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          l = (n - t) / (s - t),
          c = e * o;
        for (let h = c + o; c !== h; c += 4)
          $n.slerpFlat(r, 0, a, c - o, a, c, l);
        return r;
      }
    },
    Ir = class extends an {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      InterpolantFactoryMethodLinear(e) {
        return new oo(this.times, this.values, this.getValueSize(), e);
      }
    };
  Ir.prototype.ValueTypeName = "quaternion";
  Ir.prototype.InterpolantFactoryMethodSmooth = void 0;
  var fi = class extends an {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  fi.prototype.ValueTypeName = "string";
  fi.prototype.ValueBufferType = Array;
  fi.prototype.DefaultInterpolation = rr;
  fi.prototype.InterpolantFactoryMethodLinear = void 0;
  fi.prototype.InterpolantFactoryMethodSmooth = void 0;
  var lo = class extends an {
    constructor(e, t, n, s) {
      super(e, t, n, s);
    }
  };
  lo.prototype.ValueTypeName = "vector";
  var co = class {
      constructor(e, t, n) {
        let s = this,
          r = !1,
          a = 0,
          o = 0,
          l,
          c = [];
        ((this.onStart = void 0),
          (this.onLoad = e),
          (this.onProgress = t),
          (this.onError = n),
          (this.abortController = new AbortController()),
          (this.itemStart = function (h) {
            (o++,
              r === !1 && s.onStart !== void 0 && s.onStart(h, a, o),
              (r = !0));
          }),
          (this.itemEnd = function (h) {
            (a++,
              s.onProgress !== void 0 && s.onProgress(h, a, o),
              a === o && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
          }),
          (this.itemError = function (h) {
            s.onError !== void 0 && s.onError(h);
          }),
          (this.resolveURL = function (h) {
            return l ? l(h) : h;
          }),
          (this.setURLModifier = function (h) {
            return ((l = h), this);
          }),
          (this.addHandler = function (h, u) {
            return (c.push(h, u), this);
          }),
          (this.removeHandler = function (h) {
            let u = c.indexOf(h);
            return (u !== -1 && c.splice(u, 2), this);
          }),
          (this.getHandler = function (h) {
            for (let u = 0, f = c.length; u < f; u += 2) {
              let p = c[u],
                g = c[u + 1];
              if ((p.global && (p.lastIndex = 0), p.test(h))) return g;
            }
            return null;
          }),
          (this.abort = function () {
            return (
              this.abortController.abort(),
              (this.abortController = new AbortController()),
              this
            );
          }));
      }
    },
    qu = new co(),
    ho = class {
      constructor(e) {
        ((this.manager = e !== void 0 ? e : qu),
          (this.crossOrigin = "anonymous"),
          (this.withCredentials = !1),
          (this.path = ""),
          (this.resourcePath = ""),
          (this.requestHeader = {}));
      }
      load() {}
      loadAsync(e, t) {
        let n = this;
        return new Promise(function (s, r) {
          n.load(e, s, t, r);
        });
      }
      parse() {}
      setCrossOrigin(e) {
        return ((this.crossOrigin = e), this);
      }
      setWithCredentials(e) {
        return ((this.withCredentials = e), this);
      }
      setPath(e) {
        return ((this.path = e), this);
      }
      setResourcePath(e) {
        return ((this.resourcePath = e), this);
      }
      setRequestHeader(e) {
        return ((this.requestHeader = e), this);
      }
      abort() {
        return this;
      }
    };
  ho.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var Pr = class extends Dt {
      constructor(e, t = 1) {
        (super(),
          (this.isLight = !0),
          (this.type = "Light"),
          (this.color = new Ze(e)),
          (this.intensity = t));
      }
      dispose() {}
      copy(e, t) {
        return (
          super.copy(e, t),
          this.color.copy(e.color),
          (this.intensity = e.intensity),
          this
        );
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.color = this.color.getHex()),
          (t.object.intensity = this.intensity),
          this.groundColor !== void 0 &&
            (t.object.groundColor = this.groundColor.getHex()),
          this.distance !== void 0 && (t.object.distance = this.distance),
          this.angle !== void 0 && (t.object.angle = this.angle),
          this.decay !== void 0 && (t.object.decay = this.decay),
          this.penumbra !== void 0 && (t.object.penumbra = this.penumbra),
          this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()),
          this.target !== void 0 && (t.object.target = this.target.uuid),
          t
        );
      }
    },
    Lr = class extends Pr {
      constructor(e, t, n) {
        (super(e, n),
          (this.isHemisphereLight = !0),
          (this.type = "HemisphereLight"),
          this.position.copy(Dt.DEFAULT_UP),
          this.updateMatrix(),
          (this.groundColor = new Ze(t)));
      }
      copy(e, t) {
        return (super.copy(e, t), this.groundColor.copy(e.groundColor), this);
      }
    },
    tc = new ut(),
    Zh = new D(),
    Jh = new D(),
    uc = class {
      constructor(e) {
        ((this.camera = e),
          (this.intensity = 1),
          (this.bias = 0),
          (this.normalBias = 0),
          (this.radius = 1),
          (this.blurSamples = 8),
          (this.mapSize = new me(512, 512)),
          (this.mapType = Sn),
          (this.map = null),
          (this.mapPass = null),
          (this.matrix = new ut()),
          (this.autoUpdate = !0),
          (this.needsUpdate = !1),
          (this._frustum = new Ts()),
          (this._frameExtents = new me(1, 1)),
          (this._viewportCount = 1),
          (this._viewports = [new vt(0, 0, 1, 1)]));
      }
      getViewportCount() {
        return this._viewportCount;
      }
      getFrustum() {
        return this._frustum;
      }
      updateMatrices(e) {
        let t = this.camera,
          n = this.matrix;
        (Zh.setFromMatrixPosition(e.matrixWorld),
          t.position.copy(Zh),
          Jh.setFromMatrixPosition(e.target.matrixWorld),
          t.lookAt(Jh),
          t.updateMatrixWorld(),
          tc.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix(
            tc,
            t.coordinateSystem,
            t.reversedDepth,
          ),
          t.reversedDepth
            ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1)
            : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
          n.multiply(tc));
      }
      getViewport(e) {
        return this._viewports[e];
      }
      getFrameExtents() {
        return this._frameExtents;
      }
      dispose() {
        (this.map && this.map.dispose(),
          this.mapPass && this.mapPass.dispose());
      }
      copy(e) {
        return (
          (this.camera = e.camera.clone()),
          (this.intensity = e.intensity),
          (this.bias = e.bias),
          (this.radius = e.radius),
          (this.autoUpdate = e.autoUpdate),
          (this.needsUpdate = e.needsUpdate),
          (this.normalBias = e.normalBias),
          (this.blurSamples = e.blurSamples),
          this.mapSize.copy(e.mapSize),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        let e = {};
        return (
          this.intensity !== 1 && (e.intensity = this.intensity),
          this.bias !== 0 && (e.bias = this.bias),
          this.normalBias !== 0 && (e.normalBias = this.normalBias),
          this.radius !== 1 && (e.radius = this.radius),
          (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
            (e.mapSize = this.mapSize.toArray()),
          (e.camera = this.camera.toJSON(!1).object),
          delete e.camera.matrix,
          e
        );
      }
    };
  var zi = class extends dr {
      constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
        (super(),
          (this.isOrthographicCamera = !0),
          (this.type = "OrthographicCamera"),
          (this.zoom = 1),
          (this.view = null),
          (this.left = e),
          (this.right = t),
          (this.top = n),
          (this.bottom = s),
          (this.near = r),
          (this.far = a),
          this.updateProjectionMatrix());
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.left = e.left),
          (this.right = e.right),
          (this.top = e.top),
          (this.bottom = e.bottom),
          (this.near = e.near),
          (this.far = e.far),
          (this.zoom = e.zoom),
          (this.view = e.view === null ? null : Object.assign({}, e.view)),
          this
        );
      }
      setViewOffset(e, t, n, s, r, a) {
        (this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
          (this.view.enabled = !0),
          (this.view.fullWidth = e),
          (this.view.fullHeight = t),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = a),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
          this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let e = (this.right - this.left) / (2 * this.zoom),
          t = (this.top - this.bottom) / (2 * this.zoom),
          n = (this.right + this.left) / 2,
          s = (this.top + this.bottom) / 2,
          r = n - e,
          a = n + e,
          o = s + t,
          l = s - t;
        if (this.view !== null && this.view.enabled) {
          let c = (this.right - this.left) / this.view.fullWidth / this.zoom,
            h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
          ((r += c * this.view.offsetX),
            (a = r + c * this.view.width),
            (o -= h * this.view.offsetY),
            (l = o - h * this.view.height));
        }
        (this.projectionMatrix.makeOrthographic(
          r,
          a,
          o,
          l,
          this.near,
          this.far,
          this.coordinateSystem,
          this.reversedDepth,
        ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.zoom = this.zoom),
          (t.object.left = this.left),
          (t.object.right = this.right),
          (t.object.top = this.top),
          (t.object.bottom = this.bottom),
          (t.object.near = this.near),
          (t.object.far = this.far),
          this.view !== null && (t.object.view = Object.assign({}, this.view)),
          t
        );
      }
    },
    dc = class extends uc {
      constructor() {
        (super(new zi(-5, 5, 5, -5, 0.5, 500)),
          (this.isDirectionalLightShadow = !0));
      }
    },
    Dr = class extends Pr {
      constructor(e, t) {
        (super(e, t),
          (this.isDirectionalLight = !0),
          (this.type = "DirectionalLight"),
          this.position.copy(Dt.DEFAULT_UP),
          this.updateMatrix(),
          (this.target = new Dt()),
          (this.shadow = new dc()));
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(e) {
        return (
          super.copy(e),
          (this.target = e.target.clone()),
          (this.shadow = e.shadow.clone()),
          this
        );
      }
    };
  var uo = class extends Yt {
    constructor(e = []) {
      (super(),
        (this.isArrayCamera = !0),
        (this.isMultiViewCamera = !1),
        (this.cameras = e));
    }
  };
  var Fc = "\\[\\]\\.:\\/",
    Xf = new RegExp("[" + Fc + "]", "g"),
    Oc = "[^" + Fc + "]",
    qf = "[^" + Fc.replace("\\.", "") + "]",
    Yf = /((?:WC+[\/:])*)/.source.replace("WC", Oc),
    Zf = /(WCOD+)?/.source.replace("WCOD", qf),
    Jf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Oc),
    $f = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Oc),
    Kf = new RegExp("^" + Yf + Zf + Jf + $f + "$"),
    jf = ["material", "materials", "bones", "map"],
    fc = class {
      constructor(e, t, n) {
        let s = n || ft.parseTrackName(t);
        ((this._targetGroup = e), (this._bindings = e.subscribe_(t, s)));
      }
      getValue(e, t) {
        this.bind();
        let n = this._targetGroup.nCachedObjects_,
          s = this._bindings[n];
        s !== void 0 && s.getValue(e, t);
      }
      setValue(e, t) {
        let n = this._bindings;
        for (
          let s = this._targetGroup.nCachedObjects_, r = n.length;
          s !== r;
          ++s
        )
          n[s].setValue(e, t);
      }
      bind() {
        let e = this._bindings;
        for (
          let t = this._targetGroup.nCachedObjects_, n = e.length;
          t !== n;
          ++t
        )
          e[t].bind();
      }
      unbind() {
        let e = this._bindings;
        for (
          let t = this._targetGroup.nCachedObjects_, n = e.length;
          t !== n;
          ++t
        )
          e[t].unbind();
      }
    },
    ft = class i {
      constructor(e, t, n) {
        ((this.path = t),
          (this.parsedPath = n || i.parseTrackName(t)),
          (this.node = i.findNode(e, this.parsedPath.nodeName)),
          (this.rootNode = e),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
      static create(e, t, n) {
        return e && e.isAnimationObjectGroup
          ? new i.Composite(e, t, n)
          : new i(e, t, n);
      }
      static sanitizeNodeName(e) {
        return e.replace(/\s/g, "_").replace(Xf, "");
      }
      static parseTrackName(e) {
        let t = Kf.exec(e);
        if (t === null)
          throw new Error("PropertyBinding: Cannot parse trackName: " + e);
        let n = {
            nodeName: t[2],
            objectName: t[3],
            objectIndex: t[4],
            propertyName: t[5],
            propertyIndex: t[6],
          },
          s = n.nodeName && n.nodeName.lastIndexOf(".");
        if (s !== void 0 && s !== -1) {
          let r = n.nodeName.substring(s + 1);
          jf.indexOf(r) !== -1 &&
            ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
        }
        if (n.propertyName === null || n.propertyName.length === 0)
          throw new Error(
            "PropertyBinding: can not parse propertyName from trackName: " + e,
          );
        return n;
      }
      static findNode(e, t) {
        if (
          t === void 0 ||
          t === "" ||
          t === "." ||
          t === -1 ||
          t === e.name ||
          t === e.uuid
        )
          return e;
        if (e.skeleton) {
          let n = e.skeleton.getBoneByName(t);
          if (n !== void 0) return n;
        }
        if (e.children) {
          let n = function (r) {
              for (let a = 0; a < r.length; a++) {
                let o = r[a];
                if (o.name === t || o.uuid === t) return o;
                let l = n(o.children);
                if (l) return l;
              }
              return null;
            },
            s = n(e.children);
          if (s) return s;
        }
        return null;
      }
      _getValue_unavailable() {}
      _setValue_unavailable() {}
      _getValue_direct(e, t) {
        e[t] = this.targetObject[this.propertyName];
      }
      _getValue_array(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
      }
      _getValue_arrayElement(e, t) {
        e[t] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(e, t) {
        this.resolvedProperty.toArray(e, t);
      }
      _setValue_direct(e, t) {
        this.targetObject[this.propertyName] = e[t];
      }
      _setValue_direct_setNeedsUpdate(e, t) {
        ((this.targetObject[this.propertyName] = e[t]),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
        ((this.targetObject[this.propertyName] = e[t]),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_array(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
      }
      _setValue_array_setNeedsUpdate(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
        this.targetObject.needsUpdate = !0;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
      }
      _setValue_arrayElement(e, t) {
        this.resolvedProperty[this.propertyIndex] = e[t];
      }
      _setValue_arrayElement_setNeedsUpdate(e, t) {
        ((this.resolvedProperty[this.propertyIndex] = e[t]),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
        ((this.resolvedProperty[this.propertyIndex] = e[t]),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_fromArray(e, t) {
        this.resolvedProperty.fromArray(e, t);
      }
      _setValue_fromArray_setNeedsUpdate(e, t) {
        (this.resolvedProperty.fromArray(e, t),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
        (this.resolvedProperty.fromArray(e, t),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _getValue_unbound(e, t) {
        (this.bind(), this.getValue(e, t));
      }
      _setValue_unbound(e, t) {
        (this.bind(), this.setValue(e, t));
      }
      bind() {
        let e = this.node,
          t = this.parsedPath,
          n = t.objectName,
          s = t.propertyName,
          r = t.propertyIndex;
        if (
          (e || ((e = i.findNode(this.rootNode, t.nodeName)), (this.node = e)),
          (this.getValue = this._getValue_unavailable),
          (this.setValue = this._setValue_unavailable),
          !e)
        ) {
          console.warn(
            "THREE.PropertyBinding: No target node found for track: " +
              this.path +
              ".",
          );
          return;
        }
        if (n) {
          let c = t.objectIndex;
          switch (n) {
            case "materials":
              if (!e.material) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
                return;
              }
              if (!e.material.materials) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                  this,
                );
                return;
              }
              e = e.material.materials;
              break;
            case "bones":
              if (!e.skeleton) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
                  this,
                );
                return;
              }
              e = e.skeleton.bones;
              for (let h = 0; h < e.length; h++)
                if (e[h].name === c) {
                  c = h;
                  break;
                }
              break;
            case "map":
              if ("map" in e) {
                e = e.map;
                break;
              }
              if (!e.material) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
                return;
              }
              if (!e.material.map) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
                  this,
                );
                return;
              }
              e = e.material.map;
              break;
            default:
              if (e[n] === void 0) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to objectName of node undefined.",
                  this,
                );
                return;
              }
              e = e[n];
          }
          if (c !== void 0) {
            if (e[c] === void 0) {
              console.error(
                "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
                this,
                e,
              );
              return;
            }
            e = e[c];
          }
        }
        let a = e[s];
        if (a === void 0) {
          let c = t.nodeName;
          console.error(
            "THREE.PropertyBinding: Trying to update property for track: " +
              c +
              "." +
              s +
              " but it wasn't found.",
            e,
          );
          return;
        }
        let o = this.Versioning.None;
        ((this.targetObject = e),
          e.isMaterial === !0
            ? (o = this.Versioning.NeedsUpdate)
            : e.isObject3D === !0 &&
              (o = this.Versioning.MatrixWorldNeedsUpdate));
        let l = this.BindingType.Direct;
        if (r !== void 0) {
          if (s === "morphTargetInfluences") {
            if (!e.geometry) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
                this,
              );
              return;
            }
            if (!e.geometry.morphAttributes) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
                this,
              );
              return;
            }
            e.morphTargetDictionary[r] !== void 0 &&
              (r = e.morphTargetDictionary[r]);
          }
          ((l = this.BindingType.ArrayElement),
            (this.resolvedProperty = a),
            (this.propertyIndex = r));
        } else
          a.fromArray !== void 0 && a.toArray !== void 0
            ? ((l = this.BindingType.HasFromToArray),
              (this.resolvedProperty = a))
            : Array.isArray(a)
              ? ((l = this.BindingType.EntireArray),
                (this.resolvedProperty = a))
              : (this.propertyName = s);
        ((this.getValue = this.GetterByBindingType[l]),
          (this.setValue = this.SetterByBindingTypeAndVersioning[l][o]));
      }
      unbind() {
        ((this.node = null),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
    };
  ft.Composite = fc;
  ft.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3,
  };
  ft.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2,
  };
  ft.prototype.GetterByBindingType = [
    ft.prototype._getValue_direct,
    ft.prototype._getValue_array,
    ft.prototype._getValue_arrayElement,
    ft.prototype._getValue_toArray,
  ];
  ft.prototype.SetterByBindingTypeAndVersioning = [
    [
      ft.prototype._setValue_direct,
      ft.prototype._setValue_direct_setNeedsUpdate,
      ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
    ],
    [
      ft.prototype._setValue_array,
      ft.prototype._setValue_array_setNeedsUpdate,
      ft.prototype._setValue_array_setMatrixWorldNeedsUpdate,
    ],
    [
      ft.prototype._setValue_arrayElement,
      ft.prototype._setValue_arrayElement_setNeedsUpdate,
      ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [
      ft.prototype._setValue_fromArray,
      ft.prototype._setValue_fromArray_setNeedsUpdate,
      ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
    ],
  ];
  var ex = new Float32Array(1);
  var $h = new ut(),
    Ur = class {
      constructor(e, t, n = 0, s = 1 / 0) {
        ((this.ray = new Ms(e, t)),
          (this.near = n),
          (this.far = s),
          (this.camera = null),
          (this.layers = new Ss()),
          (this.params = {
            Mesh: {},
            Line: { threshold: 1 },
            LOD: {},
            Points: { threshold: 1 },
            Sprite: {},
          }));
      }
      set(e, t) {
        this.ray.set(e, t);
      }
      setFromCamera(e, t) {
        t.isPerspectiveCamera
          ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld),
            this.ray.direction
              .set(e.x, e.y, 0.5)
              .unproject(t)
              .sub(this.ray.origin)
              .normalize(),
            (this.camera = t))
          : t.isOrthographicCamera
            ? (this.ray.origin
                .set(e.x, e.y, (t.near + t.far) / (t.near - t.far))
                .unproject(t),
              this.ray.direction
                .set(0, 0, -1)
                .transformDirection(t.matrixWorld),
              (this.camera = t))
            : console.error(
                "THREE.Raycaster: Unsupported camera type: " + t.type,
              );
      }
      setFromXRController(e) {
        return (
          $h.identity().extractRotation(e.matrixWorld),
          this.ray.origin.setFromMatrixPosition(e.matrixWorld),
          this.ray.direction.set(0, 0, -1).applyMatrix4($h),
          this
        );
      }
      intersectObject(e, t = !0, n = []) {
        return (pc(e, this, n, t), n.sort(Kh), n);
      }
      intersectObjects(e, t = !0, n = []) {
        for (let s = 0, r = e.length; s < r; s++) pc(e[s], this, n, t);
        return (n.sort(Kh), n);
      }
    };
  function Kh(i, e) {
    return i.distance - e.distance;
  }
  function pc(i, e, t, n) {
    let s = !0;
    if (
      (i.layers.test(e.layers) && i.raycast(e, t) === !1 && (s = !1),
      s === !0 && n === !0)
    ) {
      let r = i.children;
      for (let a = 0, o = r.length; a < o; a++) pc(r[a], e, t, !0);
    }
  }
  var Nr = class extends Es {
    constructor(e = 10, t = 10, n = 4473924, s = 8947848) {
      ((n = new Ze(n)), (s = new Ze(s)));
      let r = t / 2,
        a = e / t,
        o = e / 2,
        l = [],
        c = [];
      for (let f = 0, p = 0, g = -o; f <= t; f++, g += a) {
        (l.push(-o, 0, g, o, 0, g), l.push(g, 0, -o, g, 0, o));
        let _ = f === r ? n : s;
        (_.toArray(c, p),
          (p += 3),
          _.toArray(c, p),
          (p += 3),
          _.toArray(c, p),
          (p += 3),
          _.toArray(c, p),
          (p += 3));
      }
      let h = new sn();
      (h.setAttribute("position", new Tt(l, 3)),
        h.setAttribute("color", new Tt(c, 3)));
      let u = new Fi({ vertexColors: !0, toneMapped: !1 });
      (super(h, u), (this.type = "GridHelper"));
    }
    dispose() {
      (this.geometry.dispose(), this.material.dispose());
    }
  };
  function Bc(i, e, t, n) {
    let s = Qf(n);
    switch (t) {
      case Ec:
        return i * e;
      case Cc:
        return ((i * e) / s.components) * s.byteLength;
      case Ao:
        return ((i * e) / s.components) * s.byteLength;
      case Rc:
        return ((i * e * 2) / s.components) * s.byteLength;
      case Co:
        return ((i * e * 2) / s.components) * s.byteLength;
      case Ac:
        return ((i * e * 3) / s.components) * s.byteLength;
      case dn:
        return ((i * e * 4) / s.components) * s.byteLength;
      case Ro:
        return ((i * e * 4) / s.components) * s.byteLength;
      case Br:
      case zr:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case kr:
      case Vr:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Po:
      case Do:
        return (Math.max(i, 16) * Math.max(e, 8)) / 4;
      case Io:
      case Lo:
        return (Math.max(i, 8) * Math.max(e, 8)) / 2;
      case Uo:
      case No:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
      case Fo:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Oo:
        return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
      case Bo:
        return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
      case zo:
        return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
      case ko:
        return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
      case Vo:
        return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
      case Ho:
        return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
      case Go:
        return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
      case Wo:
        return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
      case Xo:
        return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
      case qo:
        return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
      case Yo:
        return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
      case Zo:
        return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
      case Jo:
        return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
      case $o:
        return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
      case Ko:
      case jo:
      case Qo:
        return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
      case el:
      case tl:
        return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
      case nl:
      case il:
        return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${t} format.`);
  }
  function Qf(i) {
    switch (i) {
      case Sn:
      case Sc:
        return { byteLength: 1, components: 1 };
      case Ps:
      case bc:
      case Ls:
        return { byteLength: 2, components: 1 };
      case To:
      case Eo:
        return { byteLength: 2, components: 4 };
      case mi:
      case wo:
      case Ln:
        return { byteLength: 4, components: 1 };
      case wc:
      case Tc:
        return { byteLength: 4, components: 3 };
    }
    throw new Error(`Unknown texture type ${i}.`);
  }
  typeof __THREE_DEVTOOLS__ < "u" &&
    __THREE_DEVTOOLS__.dispatchEvent(
      new CustomEvent("register", { detail: { revision: "180" } }),
    );
  typeof window < "u" &&
    (window.__THREE__
      ? console.warn("WARNING: Multiple instances of Three.js being imported.")
      : (window.__THREE__ = "180"));
  function gd() {
    let i = null,
      e = !1,
      t = null,
      n = null;
    function s(r, a) {
      (t(r, a), (n = i.requestAnimationFrame(s)));
    }
    return {
      start: function () {
        e !== !0 && t !== null && ((n = i.requestAnimationFrame(s)), (e = !0));
      },
      stop: function () {
        (i.cancelAnimationFrame(n), (e = !1));
      },
      setAnimationLoop: function (r) {
        t = r;
      },
      setContext: function (r) {
        i = r;
      },
    };
  }
  function tp(i) {
    let e = new WeakMap();
    function t(o, l) {
      let c = o.array,
        h = o.usage,
        u = c.byteLength,
        f = i.createBuffer();
      (i.bindBuffer(l, f), i.bufferData(l, c, h), o.onUploadCallback());
      let p;
      if (c instanceof Float32Array) p = i.FLOAT;
      else if (typeof Float16Array < "u" && c instanceof Float16Array)
        p = i.HALF_FLOAT;
      else if (c instanceof Uint16Array)
        o.isFloat16BufferAttribute
          ? (p = i.HALF_FLOAT)
          : (p = i.UNSIGNED_SHORT);
      else if (c instanceof Int16Array) p = i.SHORT;
      else if (c instanceof Uint32Array) p = i.UNSIGNED_INT;
      else if (c instanceof Int32Array) p = i.INT;
      else if (c instanceof Int8Array) p = i.BYTE;
      else if (c instanceof Uint8Array) p = i.UNSIGNED_BYTE;
      else if (c instanceof Uint8ClampedArray) p = i.UNSIGNED_BYTE;
      else
        throw new Error(
          "THREE.WebGLAttributes: Unsupported buffer data format: " + c,
        );
      return {
        buffer: f,
        type: p,
        bytesPerElement: c.BYTES_PER_ELEMENT,
        version: o.version,
        size: u,
      };
    }
    function n(o, l, c) {
      let h = l.array,
        u = l.updateRanges;
      if ((i.bindBuffer(c, o), u.length === 0)) i.bufferSubData(c, 0, h);
      else {
        u.sort((p, g) => p.start - g.start);
        let f = 0;
        for (let p = 1; p < u.length; p++) {
          let g = u[f],
            _ = u[p];
          _.start <= g.start + g.count + 1
            ? (g.count = Math.max(g.count, _.start + _.count - g.start))
            : (++f, (u[f] = _));
        }
        u.length = f + 1;
        for (let p = 0, g = u.length; p < g; p++) {
          let _ = u[p];
          i.bufferSubData(
            c,
            _.start * h.BYTES_PER_ELEMENT,
            h,
            _.start,
            _.count,
          );
        }
        l.clearUpdateRanges();
      }
      l.onUploadCallback();
    }
    function s(o) {
      return (o.isInterleavedBufferAttribute && (o = o.data), e.get(o));
    }
    function r(o) {
      o.isInterleavedBufferAttribute && (o = o.data);
      let l = e.get(o);
      l && (i.deleteBuffer(l.buffer), e.delete(o));
    }
    function a(o, l) {
      if (
        (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)
      ) {
        let h = e.get(o);
        (!h || h.version < o.version) &&
          e.set(o, {
            buffer: o.buffer,
            type: o.type,
            bytesPerElement: o.elementSize,
            version: o.version,
          });
        return;
      }
      let c = e.get(o);
      if (c === void 0) e.set(o, t(o, l));
      else if (c.version < o.version) {
        if (c.size !== o.array.byteLength)
          throw new Error(
            "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
          );
        (n(c.buffer, o, l), (c.version = o.version));
      }
    }
    return { get: s, remove: r, update: a };
  }
  var np = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
    ip = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
    sp = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
    rp = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    ap = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
    op = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
    lp = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
    cp = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
    hp = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
    up = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
    dp = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
    fp = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
    pp = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
    mp = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
    gp = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
    _p = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
    xp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
    vp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
    yp = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
    Mp = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
    Sp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
    bp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
    wp = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
    Tp = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
    Ep = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
    Ap = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
    Cp = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
    Rp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
    Ip = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
    Pp = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
    Lp = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
    Dp = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
    Up = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
    Np = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
    Fp = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
    Op = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
    Bp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
    zp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
    kp = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
    Vp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
    Hp = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
    Gp = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
    Wp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
    Xp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
    qp = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
    Yp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
    Zp = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
    Jp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
    $p = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
    Kp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
    jp = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
    Qp = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
    em = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
    tm = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
    nm = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
    im = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
    sm = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
    rm = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    am = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    om = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
    lm = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
    cm = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
    hm = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
    um = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    dm = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
    fm = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
    pm = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
    mm = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
    gm = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    _m = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
    xm = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    vm = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
    ym = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
    Mm = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    Sm = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    bm = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
    wm = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
    Tm = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
    Em = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
    Am = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
    Cm = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
    Rm = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
    Im = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
    Pm = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
    Lm = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
    Dm = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
    Um = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
    Nm = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
    Fm = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
    Om = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
    Bm = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
    zm = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
    km = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
    Vm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
    Hm = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
    Gm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
    Wm = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
    Xm = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
    qm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
    Ym = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
    Zm = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
    Jm = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
    $m = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
    Km = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    jm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    Qm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
    eg = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
    tg = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
    ng = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    ig = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    sg = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    rg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    ag = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    og = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
    lg = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
    cg = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
    hg = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
    ug = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
    dg = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    fg = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    pg = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    mg = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
    gg = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    _g = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    xg = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    vg = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
    yg = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Mg = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
    Sg = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
    bg = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    wg = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Tg = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
    Eg = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Ag = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Cg = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Rg = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
    Ig = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    Pg = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Lg = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    Dg = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    Ug = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    Ye = {
      alphahash_fragment: np,
      alphahash_pars_fragment: ip,
      alphamap_fragment: sp,
      alphamap_pars_fragment: rp,
      alphatest_fragment: ap,
      alphatest_pars_fragment: op,
      aomap_fragment: lp,
      aomap_pars_fragment: cp,
      batching_pars_vertex: hp,
      batching_vertex: up,
      begin_vertex: dp,
      beginnormal_vertex: fp,
      bsdfs: pp,
      iridescence_fragment: mp,
      bumpmap_pars_fragment: gp,
      clipping_planes_fragment: _p,
      clipping_planes_pars_fragment: xp,
      clipping_planes_pars_vertex: vp,
      clipping_planes_vertex: yp,
      color_fragment: Mp,
      color_pars_fragment: Sp,
      color_pars_vertex: bp,
      color_vertex: wp,
      common: Tp,
      cube_uv_reflection_fragment: Ep,
      defaultnormal_vertex: Ap,
      displacementmap_pars_vertex: Cp,
      displacementmap_vertex: Rp,
      emissivemap_fragment: Ip,
      emissivemap_pars_fragment: Pp,
      colorspace_fragment: Lp,
      colorspace_pars_fragment: Dp,
      envmap_fragment: Up,
      envmap_common_pars_fragment: Np,
      envmap_pars_fragment: Fp,
      envmap_pars_vertex: Op,
      envmap_physical_pars_fragment: Zp,
      envmap_vertex: Bp,
      fog_vertex: zp,
      fog_pars_vertex: kp,
      fog_fragment: Vp,
      fog_pars_fragment: Hp,
      gradientmap_pars_fragment: Gp,
      lightmap_pars_fragment: Wp,
      lights_lambert_fragment: Xp,
      lights_lambert_pars_fragment: qp,
      lights_pars_begin: Yp,
      lights_toon_fragment: Jp,
      lights_toon_pars_fragment: $p,
      lights_phong_fragment: Kp,
      lights_phong_pars_fragment: jp,
      lights_physical_fragment: Qp,
      lights_physical_pars_fragment: em,
      lights_fragment_begin: tm,
      lights_fragment_maps: nm,
      lights_fragment_end: im,
      logdepthbuf_fragment: sm,
      logdepthbuf_pars_fragment: rm,
      logdepthbuf_pars_vertex: am,
      logdepthbuf_vertex: om,
      map_fragment: lm,
      map_pars_fragment: cm,
      map_particle_fragment: hm,
      map_particle_pars_fragment: um,
      metalnessmap_fragment: dm,
      metalnessmap_pars_fragment: fm,
      morphinstance_vertex: pm,
      morphcolor_vertex: mm,
      morphnormal_vertex: gm,
      morphtarget_pars_vertex: _m,
      morphtarget_vertex: xm,
      normal_fragment_begin: vm,
      normal_fragment_maps: ym,
      normal_pars_fragment: Mm,
      normal_pars_vertex: Sm,
      normal_vertex: bm,
      normalmap_pars_fragment: wm,
      clearcoat_normal_fragment_begin: Tm,
      clearcoat_normal_fragment_maps: Em,
      clearcoat_pars_fragment: Am,
      iridescence_pars_fragment: Cm,
      opaque_fragment: Rm,
      packing: Im,
      premultiplied_alpha_fragment: Pm,
      project_vertex: Lm,
      dithering_fragment: Dm,
      dithering_pars_fragment: Um,
      roughnessmap_fragment: Nm,
      roughnessmap_pars_fragment: Fm,
      shadowmap_pars_fragment: Om,
      shadowmap_pars_vertex: Bm,
      shadowmap_vertex: zm,
      shadowmask_pars_fragment: km,
      skinbase_vertex: Vm,
      skinning_pars_vertex: Hm,
      skinning_vertex: Gm,
      skinnormal_vertex: Wm,
      specularmap_fragment: Xm,
      specularmap_pars_fragment: qm,
      tonemapping_fragment: Ym,
      tonemapping_pars_fragment: Zm,
      transmission_fragment: Jm,
      transmission_pars_fragment: $m,
      uv_pars_fragment: Km,
      uv_pars_vertex: jm,
      uv_vertex: Qm,
      worldpos_vertex: eg,
      background_vert: tg,
      background_frag: ng,
      backgroundCube_vert: ig,
      backgroundCube_frag: sg,
      cube_vert: rg,
      cube_frag: ag,
      depth_vert: og,
      depth_frag: lg,
      distanceRGBA_vert: cg,
      distanceRGBA_frag: hg,
      equirect_vert: ug,
      equirect_frag: dg,
      linedashed_vert: fg,
      linedashed_frag: pg,
      meshbasic_vert: mg,
      meshbasic_frag: gg,
      meshlambert_vert: _g,
      meshlambert_frag: xg,
      meshmatcap_vert: vg,
      meshmatcap_frag: yg,
      meshnormal_vert: Mg,
      meshnormal_frag: Sg,
      meshphong_vert: bg,
      meshphong_frag: wg,
      meshphysical_vert: Tg,
      meshphysical_frag: Eg,
      meshtoon_vert: Ag,
      meshtoon_frag: Cg,
      points_vert: Rg,
      points_frag: Ig,
      shadow_vert: Pg,
      shadow_frag: Lg,
      sprite_vert: Dg,
      sprite_frag: Ug,
    },
    ge = {
      common: {
        diffuse: { value: new Ze(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: new We() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new We() },
        alphaTest: { value: 0 },
      },
      specularmap: {
        specularMap: { value: null },
        specularMapTransform: { value: new We() },
      },
      envmap: {
        envMap: { value: null },
        envMapRotation: { value: new We() },
        flipEnvMap: { value: -1 },
        reflectivity: { value: 1 },
        ior: { value: 1.5 },
        refractionRatio: { value: 0.98 },
      },
      aomap: {
        aoMap: { value: null },
        aoMapIntensity: { value: 1 },
        aoMapTransform: { value: new We() },
      },
      lightmap: {
        lightMap: { value: null },
        lightMapIntensity: { value: 1 },
        lightMapTransform: { value: new We() },
      },
      bumpmap: {
        bumpMap: { value: null },
        bumpMapTransform: { value: new We() },
        bumpScale: { value: 1 },
      },
      normalmap: {
        normalMap: { value: null },
        normalMapTransform: { value: new We() },
        normalScale: { value: new me(1, 1) },
      },
      displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: new We() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 },
      },
      emissivemap: {
        emissiveMap: { value: null },
        emissiveMapTransform: { value: new We() },
      },
      metalnessmap: {
        metalnessMap: { value: null },
        metalnessMapTransform: { value: new We() },
      },
      roughnessmap: {
        roughnessMap: { value: null },
        roughnessMapTransform: { value: new We() },
      },
      gradientmap: { gradientMap: { value: null } },
      fog: {
        fogDensity: { value: 25e-5 },
        fogNear: { value: 1 },
        fogFar: { value: 2e3 },
        fogColor: { value: new Ze(16777215) },
      },
      lights: {
        ambientLightColor: { value: [] },
        lightProbe: { value: [] },
        directionalLights: {
          value: [],
          properties: { direction: {}, color: {} },
        },
        directionalLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
          },
        },
        directionalShadowMap: { value: [] },
        directionalShadowMatrix: { value: [] },
        spotLights: {
          value: [],
          properties: {
            color: {},
            position: {},
            direction: {},
            distance: {},
            coneCos: {},
            penumbraCos: {},
            decay: {},
          },
        },
        spotLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
          },
        },
        spotLightMap: { value: [] },
        spotShadowMap: { value: [] },
        spotLightMatrix: { value: [] },
        pointLights: {
          value: [],
          properties: { color: {}, position: {}, decay: {}, distance: {} },
        },
        pointLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
            shadowCameraNear: {},
            shadowCameraFar: {},
          },
        },
        pointShadowMap: { value: [] },
        pointShadowMatrix: { value: [] },
        hemisphereLights: {
          value: [],
          properties: { direction: {}, skyColor: {}, groundColor: {} },
        },
        rectAreaLights: {
          value: [],
          properties: { color: {}, position: {}, width: {}, height: {} },
        },
        ltc_1: { value: null },
        ltc_2: { value: null },
      },
      points: {
        diffuse: { value: new Ze(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: new We() },
        alphaTest: { value: 0 },
        uvTransform: { value: new We() },
      },
      sprite: {
        diffuse: { value: new Ze(16777215) },
        opacity: { value: 1 },
        center: { value: new me(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: new We() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new We() },
        alphaTest: { value: 0 },
      },
    },
    Dn = {
      basic: {
        uniforms: Vt([
          ge.common,
          ge.specularmap,
          ge.envmap,
          ge.aomap,
          ge.lightmap,
          ge.fog,
        ]),
        vertexShader: Ye.meshbasic_vert,
        fragmentShader: Ye.meshbasic_frag,
      },
      lambert: {
        uniforms: Vt([
          ge.common,
          ge.specularmap,
          ge.envmap,
          ge.aomap,
          ge.lightmap,
          ge.emissivemap,
          ge.bumpmap,
          ge.normalmap,
          ge.displacementmap,
          ge.fog,
          ge.lights,
          { emissive: { value: new Ze(0) } },
        ]),
        vertexShader: Ye.meshlambert_vert,
        fragmentShader: Ye.meshlambert_frag,
      },
      phong: {
        uniforms: Vt([
          ge.common,
          ge.specularmap,
          ge.envmap,
          ge.aomap,
          ge.lightmap,
          ge.emissivemap,
          ge.bumpmap,
          ge.normalmap,
          ge.displacementmap,
          ge.fog,
          ge.lights,
          {
            emissive: { value: new Ze(0) },
            specular: { value: new Ze(1118481) },
            shininess: { value: 30 },
          },
        ]),
        vertexShader: Ye.meshphong_vert,
        fragmentShader: Ye.meshphong_frag,
      },
      standard: {
        uniforms: Vt([
          ge.common,
          ge.envmap,
          ge.aomap,
          ge.lightmap,
          ge.emissivemap,
          ge.bumpmap,
          ge.normalmap,
          ge.displacementmap,
          ge.roughnessmap,
          ge.metalnessmap,
          ge.fog,
          ge.lights,
          {
            emissive: { value: new Ze(0) },
            roughness: { value: 1 },
            metalness: { value: 0 },
            envMapIntensity: { value: 1 },
          },
        ]),
        vertexShader: Ye.meshphysical_vert,
        fragmentShader: Ye.meshphysical_frag,
      },
      toon: {
        uniforms: Vt([
          ge.common,
          ge.aomap,
          ge.lightmap,
          ge.emissivemap,
          ge.bumpmap,
          ge.normalmap,
          ge.displacementmap,
          ge.gradientmap,
          ge.fog,
          ge.lights,
          { emissive: { value: new Ze(0) } },
        ]),
        vertexShader: Ye.meshtoon_vert,
        fragmentShader: Ye.meshtoon_frag,
      },
      matcap: {
        uniforms: Vt([
          ge.common,
          ge.bumpmap,
          ge.normalmap,
          ge.displacementmap,
          ge.fog,
          { matcap: { value: null } },
        ]),
        vertexShader: Ye.meshmatcap_vert,
        fragmentShader: Ye.meshmatcap_frag,
      },
      points: {
        uniforms: Vt([ge.points, ge.fog]),
        vertexShader: Ye.points_vert,
        fragmentShader: Ye.points_frag,
      },
      dashed: {
        uniforms: Vt([
          ge.common,
          ge.fog,
          {
            scale: { value: 1 },
            dashSize: { value: 1 },
            totalSize: { value: 2 },
          },
        ]),
        vertexShader: Ye.linedashed_vert,
        fragmentShader: Ye.linedashed_frag,
      },
      depth: {
        uniforms: Vt([ge.common, ge.displacementmap]),
        vertexShader: Ye.depth_vert,
        fragmentShader: Ye.depth_frag,
      },
      normal: {
        uniforms: Vt([
          ge.common,
          ge.bumpmap,
          ge.normalmap,
          ge.displacementmap,
          { opacity: { value: 1 } },
        ]),
        vertexShader: Ye.meshnormal_vert,
        fragmentShader: Ye.meshnormal_frag,
      },
      sprite: {
        uniforms: Vt([ge.sprite, ge.fog]),
        vertexShader: Ye.sprite_vert,
        fragmentShader: Ye.sprite_frag,
      },
      background: {
        uniforms: {
          uvTransform: { value: new We() },
          t2D: { value: null },
          backgroundIntensity: { value: 1 },
        },
        vertexShader: Ye.background_vert,
        fragmentShader: Ye.background_frag,
      },
      backgroundCube: {
        uniforms: {
          envMap: { value: null },
          flipEnvMap: { value: -1 },
          backgroundBlurriness: { value: 0 },
          backgroundIntensity: { value: 1 },
          backgroundRotation: { value: new We() },
        },
        vertexShader: Ye.backgroundCube_vert,
        fragmentShader: Ye.backgroundCube_frag,
      },
      cube: {
        uniforms: {
          tCube: { value: null },
          tFlip: { value: -1 },
          opacity: { value: 1 },
        },
        vertexShader: Ye.cube_vert,
        fragmentShader: Ye.cube_frag,
      },
      equirect: {
        uniforms: { tEquirect: { value: null } },
        vertexShader: Ye.equirect_vert,
        fragmentShader: Ye.equirect_frag,
      },
      distanceRGBA: {
        uniforms: Vt([
          ge.common,
          ge.displacementmap,
          {
            referencePosition: { value: new D() },
            nearDistance: { value: 1 },
            farDistance: { value: 1e3 },
          },
        ]),
        vertexShader: Ye.distanceRGBA_vert,
        fragmentShader: Ye.distanceRGBA_frag,
      },
      shadow: {
        uniforms: Vt([
          ge.lights,
          ge.fog,
          { color: { value: new Ze(0) }, opacity: { value: 1 } },
        ]),
        vertexShader: Ye.shadow_vert,
        fragmentShader: Ye.shadow_frag,
      },
    };
  Dn.physical = {
    uniforms: Vt([
      Dn.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatMapTransform: { value: new We() },
        clearcoatNormalMap: { value: null },
        clearcoatNormalMapTransform: { value: new We() },
        clearcoatNormalScale: { value: new me(1, 1) },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatRoughnessMapTransform: { value: new We() },
        dispersion: { value: 0 },
        iridescence: { value: 0 },
        iridescenceMap: { value: null },
        iridescenceMapTransform: { value: new We() },
        iridescenceIOR: { value: 1.3 },
        iridescenceThicknessMinimum: { value: 100 },
        iridescenceThicknessMaximum: { value: 400 },
        iridescenceThicknessMap: { value: null },
        iridescenceThicknessMapTransform: { value: new We() },
        sheen: { value: 0 },
        sheenColor: { value: new Ze(0) },
        sheenColorMap: { value: null },
        sheenColorMapTransform: { value: new We() },
        sheenRoughness: { value: 1 },
        sheenRoughnessMap: { value: null },
        sheenRoughnessMapTransform: { value: new We() },
        transmission: { value: 0 },
        transmissionMap: { value: null },
        transmissionMapTransform: { value: new We() },
        transmissionSamplerSize: { value: new me() },
        transmissionSamplerMap: { value: null },
        thickness: { value: 0 },
        thicknessMap: { value: null },
        thicknessMapTransform: { value: new We() },
        attenuationDistance: { value: 0 },
        attenuationColor: { value: new Ze(0) },
        specularColor: { value: new Ze(1, 1, 1) },
        specularColorMap: { value: null },
        specularColorMapTransform: { value: new We() },
        specularIntensity: { value: 1 },
        specularIntensityMap: { value: null },
        specularIntensityMapTransform: { value: new We() },
        anisotropyVector: { value: new me() },
        anisotropyMap: { value: null },
        anisotropyMapTransform: { value: new We() },
      },
    ]),
    vertexShader: Ye.meshphysical_vert,
    fragmentShader: Ye.meshphysical_frag,
  };
  var sl = { r: 0, b: 0, g: 0 },
    Gi = new yn(),
    Ng = new ut();
  function Fg(i, e, t, n, s, r, a) {
    let o = new Ze(0),
      l = r === !0 ? 0 : 1,
      c,
      h,
      u = null,
      f = 0,
      p = null;
    function g(S) {
      let v = S.isScene === !0 ? S.background : null;
      return (
        v && v.isTexture && (v = (S.backgroundBlurriness > 0 ? t : e).get(v)),
        v
      );
    }
    function _(S) {
      let v = !1,
        C = g(S);
      C === null ? d(o, l) : C && C.isColor && (d(C, 1), (v = !0));
      let E = i.xr.getEnvironmentBlendMode();
      (E === "additive"
        ? n.buffers.color.setClear(0, 0, 0, 1, a)
        : E === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a),
        (i.autoClear || v) &&
          (n.buffers.depth.setTest(!0),
          n.buffers.depth.setMask(!0),
          n.buffers.color.setMask(!0),
          i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
    }
    function m(S, v) {
      let C = g(v);
      C && (C.isCubeTexture || C.mapping === Fr)
        ? (h === void 0 &&
            ((h = new Ut(
              new bs(1, 1, 1),
              new Mn({
                name: "BackgroundCubeMaterial",
                uniforms: Hi(Dn.backgroundCube.uniforms),
                vertexShader: Dn.backgroundCube.vertexShader,
                fragmentShader: Dn.backgroundCube.fragmentShader,
                side: Nt,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1,
              }),
            )),
            h.geometry.deleteAttribute("normal"),
            h.geometry.deleteAttribute("uv"),
            (h.onBeforeRender = function (E, I, L) {
              this.matrixWorld.copyPosition(L.matrixWorld);
            }),
            Object.defineProperty(h.material, "envMap", {
              get: function () {
                return this.uniforms.envMap.value;
              },
            }),
            s.update(h)),
          Gi.copy(v.backgroundRotation),
          (Gi.x *= -1),
          (Gi.y *= -1),
          (Gi.z *= -1),
          C.isCubeTexture &&
            C.isRenderTargetTexture === !1 &&
            ((Gi.y *= -1), (Gi.z *= -1)),
          (h.material.uniforms.envMap.value = C),
          (h.material.uniforms.flipEnvMap.value =
            C.isCubeTexture && C.isRenderTargetTexture === !1 ? -1 : 1),
          (h.material.uniforms.backgroundBlurriness.value =
            v.backgroundBlurriness),
          (h.material.uniforms.backgroundIntensity.value =
            v.backgroundIntensity),
          h.material.uniforms.backgroundRotation.value.setFromMatrix4(
            Ng.makeRotationFromEuler(Gi),
          ),
          (h.material.toneMapped = tt.getTransfer(C.colorSpace) !== rt),
          (u !== C || f !== C.version || p !== i.toneMapping) &&
            ((h.material.needsUpdate = !0),
            (u = C),
            (f = C.version),
            (p = i.toneMapping)),
          h.layers.enableAll(),
          S.unshift(h, h.geometry, h.material, 0, 0, null))
        : C &&
          C.isTexture &&
          (c === void 0 &&
            ((c = new Ut(
              new ui(2, 2),
              new Mn({
                name: "BackgroundMaterial",
                uniforms: Hi(Dn.background.uniforms),
                vertexShader: Dn.background.vertexShader,
                fragmentShader: Dn.background.fragmentShader,
                side: Zn,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1,
              }),
            )),
            c.geometry.deleteAttribute("normal"),
            Object.defineProperty(c.material, "map", {
              get: function () {
                return this.uniforms.t2D.value;
              },
            }),
            s.update(c)),
          (c.material.uniforms.t2D.value = C),
          (c.material.uniforms.backgroundIntensity.value =
            v.backgroundIntensity),
          (c.material.toneMapped = tt.getTransfer(C.colorSpace) !== rt),
          C.matrixAutoUpdate === !0 && C.updateMatrix(),
          c.material.uniforms.uvTransform.value.copy(C.matrix),
          (u !== C || f !== C.version || p !== i.toneMapping) &&
            ((c.material.needsUpdate = !0),
            (u = C),
            (f = C.version),
            (p = i.toneMapping)),
          c.layers.enableAll(),
          S.unshift(c, c.geometry, c.material, 0, 0, null));
    }
    function d(S, v) {
      (S.getRGB(sl, Uc(i)), n.buffers.color.setClear(sl.r, sl.g, sl.b, v, a));
    }
    function T() {
      (h !== void 0 &&
        (h.geometry.dispose(), h.material.dispose(), (h = void 0)),
        c !== void 0 &&
          (c.geometry.dispose(), c.material.dispose(), (c = void 0)));
    }
    return {
      getClearColor: function () {
        return o;
      },
      setClearColor: function (S, v = 1) {
        (o.set(S), (l = v), d(o, l));
      },
      getClearAlpha: function () {
        return l;
      },
      setClearAlpha: function (S) {
        ((l = S), d(o, l));
      },
      render: _,
      addToRenderList: m,
      dispose: T,
    };
  }
  function Og(i, e) {
    let t = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      n = {},
      s = f(null),
      r = s,
      a = !1;
    function o(y, R, O, B, H) {
      let X = !1,
        G = u(B, O, R);
      (r !== G && ((r = G), c(r.object)),
        (X = p(y, B, O, H)),
        X && g(y, B, O, H),
        H !== null && e.update(H, i.ELEMENT_ARRAY_BUFFER),
        (X || a) &&
          ((a = !1),
          v(y, R, O, B),
          H !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(H).buffer)));
    }
    function l() {
      return i.createVertexArray();
    }
    function c(y) {
      return i.bindVertexArray(y);
    }
    function h(y) {
      return i.deleteVertexArray(y);
    }
    function u(y, R, O) {
      let B = O.wireframe === !0,
        H = n[y.id];
      H === void 0 && ((H = {}), (n[y.id] = H));
      let X = H[R.id];
      X === void 0 && ((X = {}), (H[R.id] = X));
      let G = X[B];
      return (G === void 0 && ((G = f(l())), (X[B] = G)), G);
    }
    function f(y) {
      let R = [],
        O = [],
        B = [];
      for (let H = 0; H < t; H++) ((R[H] = 0), (O[H] = 0), (B[H] = 0));
      return {
        geometry: null,
        program: null,
        wireframe: !1,
        newAttributes: R,
        enabledAttributes: O,
        attributeDivisors: B,
        object: y,
        attributes: {},
        index: null,
      };
    }
    function p(y, R, O, B) {
      let H = r.attributes,
        X = R.attributes,
        G = 0,
        ee = O.getAttributes();
      for (let V in ee)
        if (ee[V].location >= 0) {
          let ue = H[V],
            _e = X[V];
          if (
            (_e === void 0 &&
              (V === "instanceMatrix" &&
                y.instanceMatrix &&
                (_e = y.instanceMatrix),
              V === "instanceColor" &&
                y.instanceColor &&
                (_e = y.instanceColor)),
            ue === void 0 || ue.attribute !== _e || (_e && ue.data !== _e.data))
          )
            return !0;
          G++;
        }
      return r.attributesNum !== G || r.index !== B;
    }
    function g(y, R, O, B) {
      let H = {},
        X = R.attributes,
        G = 0,
        ee = O.getAttributes();
      for (let V in ee)
        if (ee[V].location >= 0) {
          let ue = X[V];
          ue === void 0 &&
            (V === "instanceMatrix" &&
              y.instanceMatrix &&
              (ue = y.instanceMatrix),
            V === "instanceColor" && y.instanceColor && (ue = y.instanceColor));
          let _e = {};
          ((_e.attribute = ue),
            ue && ue.data && (_e.data = ue.data),
            (H[V] = _e),
            G++);
        }
      ((r.attributes = H), (r.attributesNum = G), (r.index = B));
    }
    function _() {
      let y = r.newAttributes;
      for (let R = 0, O = y.length; R < O; R++) y[R] = 0;
    }
    function m(y) {
      d(y, 0);
    }
    function d(y, R) {
      let O = r.newAttributes,
        B = r.enabledAttributes,
        H = r.attributeDivisors;
      ((O[y] = 1),
        B[y] === 0 && (i.enableVertexAttribArray(y), (B[y] = 1)),
        H[y] !== R && (i.vertexAttribDivisor(y, R), (H[y] = R)));
    }
    function T() {
      let y = r.newAttributes,
        R = r.enabledAttributes;
      for (let O = 0, B = R.length; O < B; O++)
        R[O] !== y[O] && (i.disableVertexAttribArray(O), (R[O] = 0));
    }
    function S(y, R, O, B, H, X, G) {
      G === !0
        ? i.vertexAttribIPointer(y, R, O, H, X)
        : i.vertexAttribPointer(y, R, O, B, H, X);
    }
    function v(y, R, O, B) {
      _();
      let H = B.attributes,
        X = O.getAttributes(),
        G = R.defaultAttributeValues;
      for (let ee in X) {
        let V = X[ee];
        if (V.location >= 0) {
          let he = H[ee];
          if (
            (he === void 0 &&
              (ee === "instanceMatrix" &&
                y.instanceMatrix &&
                (he = y.instanceMatrix),
              ee === "instanceColor" &&
                y.instanceColor &&
                (he = y.instanceColor)),
            he !== void 0)
          ) {
            let ue = he.normalized,
              _e = he.itemSize,
              Be = e.get(he);
            if (Be === void 0) continue;
            let Je = Be.buffer,
              et = Be.type,
              Ke = Be.bytesPerElement,
              Y = et === i.INT || et === i.UNSIGNED_INT || he.gpuType === wo;
            if (he.isInterleavedBufferAttribute) {
              let Q = he.data,
                ye = Q.stride,
                Ie = he.offset;
              if (Q.isInstancedInterleavedBuffer) {
                for (let Se = 0; Se < V.locationSize; Se++)
                  d(V.location + Se, Q.meshPerAttribute);
                y.isInstancedMesh !== !0 &&
                  B._maxInstanceCount === void 0 &&
                  (B._maxInstanceCount = Q.meshPerAttribute * Q.count);
              } else
                for (let Se = 0; Se < V.locationSize; Se++) m(V.location + Se);
              i.bindBuffer(i.ARRAY_BUFFER, Je);
              for (let Se = 0; Se < V.locationSize; Se++)
                S(
                  V.location + Se,
                  _e / V.locationSize,
                  et,
                  ue,
                  ye * Ke,
                  (Ie + (_e / V.locationSize) * Se) * Ke,
                  Y,
                );
            } else {
              if (he.isInstancedBufferAttribute) {
                for (let Q = 0; Q < V.locationSize; Q++)
                  d(V.location + Q, he.meshPerAttribute);
                y.isInstancedMesh !== !0 &&
                  B._maxInstanceCount === void 0 &&
                  (B._maxInstanceCount = he.meshPerAttribute * he.count);
              } else for (let Q = 0; Q < V.locationSize; Q++) m(V.location + Q);
              i.bindBuffer(i.ARRAY_BUFFER, Je);
              for (let Q = 0; Q < V.locationSize; Q++)
                S(
                  V.location + Q,
                  _e / V.locationSize,
                  et,
                  ue,
                  _e * Ke,
                  (_e / V.locationSize) * Q * Ke,
                  Y,
                );
            }
          } else if (G !== void 0) {
            let ue = G[ee];
            if (ue !== void 0)
              switch (ue.length) {
                case 2:
                  i.vertexAttrib2fv(V.location, ue);
                  break;
                case 3:
                  i.vertexAttrib3fv(V.location, ue);
                  break;
                case 4:
                  i.vertexAttrib4fv(V.location, ue);
                  break;
                default:
                  i.vertexAttrib1fv(V.location, ue);
              }
          }
        }
      }
      T();
    }
    function C() {
      L();
      for (let y in n) {
        let R = n[y];
        for (let O in R) {
          let B = R[O];
          for (let H in B) (h(B[H].object), delete B[H]);
          delete R[O];
        }
        delete n[y];
      }
    }
    function E(y) {
      if (n[y.id] === void 0) return;
      let R = n[y.id];
      for (let O in R) {
        let B = R[O];
        for (let H in B) (h(B[H].object), delete B[H]);
        delete R[O];
      }
      delete n[y.id];
    }
    function I(y) {
      for (let R in n) {
        let O = n[R];
        if (O[y.id] === void 0) continue;
        let B = O[y.id];
        for (let H in B) (h(B[H].object), delete B[H]);
        delete O[y.id];
      }
    }
    function L() {
      (b(), (a = !0), r !== s && ((r = s), c(r.object)));
    }
    function b() {
      ((s.geometry = null), (s.program = null), (s.wireframe = !1));
    }
    return {
      setup: o,
      reset: L,
      resetDefaultState: b,
      dispose: C,
      releaseStatesOfGeometry: E,
      releaseStatesOfProgram: I,
      initAttributes: _,
      enableAttribute: m,
      disableUnusedAttributes: T,
    };
  }
  function Bg(i, e, t) {
    let n;
    function s(c) {
      n = c;
    }
    function r(c, h) {
      (i.drawArrays(n, c, h), t.update(h, n, 1));
    }
    function a(c, h, u) {
      u !== 0 && (i.drawArraysInstanced(n, c, h, u), t.update(h, n, u));
    }
    function o(c, h, u) {
      if (u === 0) return;
      e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
      let p = 0;
      for (let g = 0; g < u; g++) p += h[g];
      t.update(p, n, 1);
    }
    function l(c, h, u, f) {
      if (u === 0) return;
      let p = e.get("WEBGL_multi_draw");
      if (p === null) for (let g = 0; g < c.length; g++) a(c[g], h[g], f[g]);
      else {
        p.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, f, 0, u);
        let g = 0;
        for (let _ = 0; _ < u; _++) g += h[_] * f[_];
        t.update(g, n, 1);
      }
    }
    ((this.setMode = s),
      (this.render = r),
      (this.renderInstances = a),
      (this.renderMultiDraw = o),
      (this.renderMultiDrawInstances = l));
  }
  function zg(i, e, t, n) {
    let s;
    function r() {
      if (s !== void 0) return s;
      if (e.has("EXT_texture_filter_anisotropic") === !0) {
        let I = e.get("EXT_texture_filter_anisotropic");
        s = i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else s = 0;
      return s;
    }
    function a(I) {
      return !(
        I !== dn &&
        n.convert(I) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)
      );
    }
    function o(I) {
      let L =
        I === Ls &&
        (e.has("EXT_color_buffer_half_float") ||
          e.has("EXT_color_buffer_float"));
      return !(
        I !== Sn &&
        n.convert(I) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
        I !== Ln &&
        !L
      );
    }
    function l(I) {
      if (I === "highp") {
        if (
          i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision >
            0 &&
          i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT)
            .precision > 0
        )
          return "highp";
        I = "mediump";
      }
      return I === "mediump" &&
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision >
          0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT)
          .precision > 0
        ? "mediump"
        : "lowp";
    }
    let c = t.precision !== void 0 ? t.precision : "highp",
      h = l(c);
    h !== c &&
      (console.warn(
        "THREE.WebGLRenderer:",
        c,
        "not supported, using",
        h,
        "instead.",
      ),
      (c = h));
    let u = t.logarithmicDepthBuffer === !0,
      f = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control"),
      p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
      g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
      _ = i.getParameter(i.MAX_TEXTURE_SIZE),
      m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
      d = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
      S = i.getParameter(i.MAX_VARYING_VECTORS),
      v = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
      C = g > 0,
      E = i.getParameter(i.MAX_SAMPLES);
    return {
      isWebGL2: !0,
      getMaxAnisotropy: r,
      getMaxPrecision: l,
      textureFormatReadable: a,
      textureTypeReadable: o,
      precision: c,
      logarithmicDepthBuffer: u,
      reversedDepthBuffer: f,
      maxTextures: p,
      maxVertexTextures: g,
      maxTextureSize: _,
      maxCubemapSize: m,
      maxAttributes: d,
      maxVertexUniforms: T,
      maxVaryings: S,
      maxFragmentUniforms: v,
      vertexTextures: C,
      maxSamples: E,
    };
  }
  function kg(i) {
    let e = this,
      t = null,
      n = 0,
      s = !1,
      r = !1,
      a = new En(),
      o = new We(),
      l = { value: null, needsUpdate: !1 };
    ((this.uniform = l),
      (this.numPlanes = 0),
      (this.numIntersection = 0),
      (this.init = function (u, f) {
        let p = u.length !== 0 || f || n !== 0 || s;
        return ((s = f), (n = u.length), p);
      }),
      (this.beginShadows = function () {
        ((r = !0), h(null));
      }),
      (this.endShadows = function () {
        r = !1;
      }),
      (this.setGlobalState = function (u, f) {
        t = h(u, f, 0);
      }),
      (this.setState = function (u, f, p) {
        let g = u.clippingPlanes,
          _ = u.clipIntersection,
          m = u.clipShadows,
          d = i.get(u);
        if (!s || g === null || g.length === 0 || (r && !m)) r ? h(null) : c();
        else {
          let T = r ? 0 : n,
            S = T * 4,
            v = d.clippingState || null;
          ((l.value = v), (v = h(g, f, S, p)));
          for (let C = 0; C !== S; ++C) v[C] = t[C];
          ((d.clippingState = v),
            (this.numIntersection = _ ? this.numPlanes : 0),
            (this.numPlanes += T));
        }
      }));
    function c() {
      (l.value !== t && ((l.value = t), (l.needsUpdate = n > 0)),
        (e.numPlanes = n),
        (e.numIntersection = 0));
    }
    function h(u, f, p, g) {
      let _ = u !== null ? u.length : 0,
        m = null;
      if (_ !== 0) {
        if (((m = l.value), g !== !0 || m === null)) {
          let d = p + _ * 4,
            T = f.matrixWorldInverse;
          (o.getNormalMatrix(T),
            (m === null || m.length < d) && (m = new Float32Array(d)));
          for (let S = 0, v = p; S !== _; ++S, v += 4)
            (a.copy(u[S]).applyMatrix4(T, o),
              a.normal.toArray(m, v),
              (m[v + 3] = a.constant));
        }
        ((l.value = m), (l.needsUpdate = !0));
      }
      return ((e.numPlanes = _), (e.numIntersection = 0), m);
    }
  }
  function Vg(i) {
    let e = new WeakMap();
    function t(a, o) {
      return (o === Mo ? (a.mapping = ki) : o === So && (a.mapping = Vi), a);
    }
    function n(a) {
      if (a && a.isTexture) {
        let o = a.mapping;
        if (o === Mo || o === So)
          if (e.has(a)) {
            let l = e.get(a).texture;
            return t(l, a.mapping);
          } else {
            let l = a.image;
            if (l && l.height > 0) {
              let c = new Wa(l.height);
              return (
                c.fromEquirectangularTexture(i, a),
                e.set(a, c),
                a.addEventListener("dispose", s),
                t(c.texture, a.mapping)
              );
            } else return null;
          }
      }
      return a;
    }
    function s(a) {
      let o = a.target;
      o.removeEventListener("dispose", s);
      let l = e.get(o);
      l !== void 0 && (e.delete(o), l.dispose());
    }
    function r() {
      e = new WeakMap();
    }
    return { get: n, dispose: r };
  }
  var Os = 4,
    Yu = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
    qi = 20,
    zc = new zi(),
    Zu = new Ze(),
    kc = null,
    Vc = 0,
    Hc = 0,
    Gc = !1,
    Xi = (1 + Math.sqrt(5)) / 2,
    Fs = 1 / Xi,
    Ju = [
      new D(-Xi, Fs, 0),
      new D(Xi, Fs, 0),
      new D(-Fs, 0, Xi),
      new D(Fs, 0, Xi),
      new D(0, Xi, -Fs),
      new D(0, Xi, Fs),
      new D(-1, 1, -1),
      new D(1, 1, -1),
      new D(-1, 1, 1),
      new D(1, 1, 1),
    ],
    Hg = new D(),
    ol = class {
      constructor(e) {
        ((this._renderer = e),
          (this._pingPongRenderTarget = null),
          (this._lodMax = 0),
          (this._cubeSize = 0),
          (this._lodPlanes = []),
          (this._sizeLods = []),
          (this._sigmas = []),
          (this._blurMaterial = null),
          (this._cubemapMaterial = null),
          (this._equirectMaterial = null),
          this._compileMaterial(this._blurMaterial));
      }
      fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
        let { size: a = 256, position: o = Hg } = r;
        ((kc = this._renderer.getRenderTarget()),
          (Vc = this._renderer.getActiveCubeFace()),
          (Hc = this._renderer.getActiveMipmapLevel()),
          (Gc = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1),
          this._setSize(a));
        let l = this._allocateTargets();
        return (
          (l.depthBuffer = !0),
          this._sceneToCubeUV(e, n, s, l, o),
          t > 0 && this._blur(l, 0, 0, t),
          this._applyPMREM(l),
          this._cleanup(l),
          l
        );
      }
      fromEquirectangular(e, t = null) {
        return this._fromTexture(e, t);
      }
      fromCubemap(e, t = null) {
        return this._fromTexture(e, t);
      }
      compileCubemapShader() {
        this._cubemapMaterial === null &&
          ((this._cubemapMaterial = ju()),
          this._compileMaterial(this._cubemapMaterial));
      }
      compileEquirectangularShader() {
        this._equirectMaterial === null &&
          ((this._equirectMaterial = Ku()),
          this._compileMaterial(this._equirectMaterial));
      }
      dispose() {
        (this._dispose(),
          this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
          this._equirectMaterial !== null && this._equirectMaterial.dispose());
      }
      _setSize(e) {
        ((this._lodMax = Math.floor(Math.log2(e))),
          (this._cubeSize = Math.pow(2, this._lodMax)));
      }
      _dispose() {
        (this._blurMaterial !== null && this._blurMaterial.dispose(),
          this._pingPongRenderTarget !== null &&
            this._pingPongRenderTarget.dispose());
        for (let e = 0; e < this._lodPlanes.length; e++)
          this._lodPlanes[e].dispose();
      }
      _cleanup(e) {
        (this._renderer.setRenderTarget(kc, Vc, Hc),
          (this._renderer.xr.enabled = Gc),
          (e.scissorTest = !1),
          rl(e, 0, 0, e.width, e.height));
      }
      _fromTexture(e, t) {
        (e.mapping === ki || e.mapping === Vi
          ? this._setSize(
              e.image.length === 0
                ? 16
                : e.image[0].width || e.image[0].image.width,
            )
          : this._setSize(e.image.width / 4),
          (kc = this._renderer.getRenderTarget()),
          (Vc = this._renderer.getActiveCubeFace()),
          (Hc = this._renderer.getActiveMipmapLevel()),
          (Gc = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1));
        let n = t || this._allocateTargets();
        return (
          this._textureToCubeUV(e, n),
          this._applyPMREM(n),
          this._cleanup(n),
          n
        );
      }
      _allocateTargets() {
        let e = 3 * Math.max(this._cubeSize, 112),
          t = 4 * this._cubeSize,
          n = {
            magFilter: vn,
            minFilter: vn,
            generateMipmaps: !1,
            type: Ls,
            format: dn,
            colorSpace: Ui,
            depthBuffer: !1,
          },
          s = $u(e, t, n);
        if (
          this._pingPongRenderTarget === null ||
          this._pingPongRenderTarget.width !== e ||
          this._pingPongRenderTarget.height !== t
        ) {
          (this._pingPongRenderTarget !== null && this._dispose(),
            (this._pingPongRenderTarget = $u(e, t, n)));
          let { _lodMax: r } = this;
          (({
            sizeLods: this._sizeLods,
            lodPlanes: this._lodPlanes,
            sigmas: this._sigmas,
          } = Gg(r)),
            (this._blurMaterial = Wg(r, e, t)));
        }
        return s;
      }
      _compileMaterial(e) {
        let t = new Ut(this._lodPlanes[0], e);
        this._renderer.compile(t, zc);
      }
      _sceneToCubeUV(e, t, n, s, r) {
        let l = new Yt(90, 1, t, n),
          c = [1, -1, 1, 1, 1, 1],
          h = [1, 1, 1, -1, -1, -1],
          u = this._renderer,
          f = u.autoClear,
          p = u.toneMapping;
        (u.getClearColor(Zu),
          (u.toneMapping = jn),
          (u.autoClear = !1),
          u.state.buffers.depth.getReversed() &&
            (u.setRenderTarget(s), u.clearDepth(), u.setRenderTarget(null)));
        let _ = new hi({
            name: "PMREM.Background",
            side: Nt,
            depthWrite: !1,
            depthTest: !1,
          }),
          m = new Ut(new bs(), _),
          d = !1,
          T = e.background;
        T
          ? T.isColor && (_.color.copy(T), (e.background = null), (d = !0))
          : (_.color.copy(Zu), (d = !0));
        for (let S = 0; S < 6; S++) {
          let v = S % 3;
          v === 0
            ? (l.up.set(0, c[S], 0),
              l.position.set(r.x, r.y, r.z),
              l.lookAt(r.x + h[S], r.y, r.z))
            : v === 1
              ? (l.up.set(0, 0, c[S]),
                l.position.set(r.x, r.y, r.z),
                l.lookAt(r.x, r.y + h[S], r.z))
              : (l.up.set(0, c[S], 0),
                l.position.set(r.x, r.y, r.z),
                l.lookAt(r.x, r.y, r.z + h[S]));
          let C = this._cubeSize;
          (rl(s, v * C, S > 2 ? C : 0, C, C),
            u.setRenderTarget(s),
            d && u.render(m, l),
            u.render(e, l));
        }
        (m.geometry.dispose(),
          m.material.dispose(),
          (u.toneMapping = p),
          (u.autoClear = f),
          (e.background = T));
      }
      _textureToCubeUV(e, t) {
        let n = this._renderer,
          s = e.mapping === ki || e.mapping === Vi;
        s
          ? (this._cubemapMaterial === null && (this._cubemapMaterial = ju()),
            (this._cubemapMaterial.uniforms.flipEnvMap.value =
              e.isRenderTargetTexture === !1 ? -1 : 1))
          : this._equirectMaterial === null && (this._equirectMaterial = Ku());
        let r = s ? this._cubemapMaterial : this._equirectMaterial,
          a = new Ut(this._lodPlanes[0], r),
          o = r.uniforms;
        o.envMap.value = e;
        let l = this._cubeSize;
        (rl(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(a, zc));
      }
      _applyPMREM(e) {
        let t = this._renderer,
          n = t.autoClear;
        t.autoClear = !1;
        let s = this._lodPlanes.length;
        for (let r = 1; r < s; r++) {
          let a = Math.sqrt(
              this._sigmas[r] * this._sigmas[r] -
                this._sigmas[r - 1] * this._sigmas[r - 1],
            ),
            o = Ju[(s - r - 1) % Ju.length];
          this._blur(e, r - 1, r, a, o);
        }
        t.autoClear = n;
      }
      _blur(e, t, n, s, r) {
        let a = this._pingPongRenderTarget;
        (this._halfBlur(e, a, t, n, s, "latitudinal", r),
          this._halfBlur(a, e, n, n, s, "longitudinal", r));
      }
      _halfBlur(e, t, n, s, r, a, o) {
        let l = this._renderer,
          c = this._blurMaterial;
        a !== "latitudinal" &&
          a !== "longitudinal" &&
          console.error(
            "blur direction must be either latitudinal or longitudinal!",
          );
        let h = 3,
          u = new Ut(this._lodPlanes[s], c),
          f = c.uniforms,
          p = this._sizeLods[n] - 1,
          g = isFinite(r) ? Math.PI / (2 * p) : (2 * Math.PI) / (2 * qi - 1),
          _ = r / g,
          m = isFinite(r) ? 1 + Math.floor(h * _) : qi;
        m > qi &&
          console.warn(
            `sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`,
          );
        let d = [],
          T = 0;
        for (let I = 0; I < qi; ++I) {
          let L = I / _,
            b = Math.exp((-L * L) / 2);
          (d.push(b), I === 0 ? (T += b) : I < m && (T += 2 * b));
        }
        for (let I = 0; I < d.length; I++) d[I] = d[I] / T;
        ((f.envMap.value = e.texture),
          (f.samples.value = m),
          (f.weights.value = d),
          (f.latitudinal.value = a === "latitudinal"),
          o && (f.poleAxis.value = o));
        let { _lodMax: S } = this;
        ((f.dTheta.value = g), (f.mipInt.value = S - n));
        let v = this._sizeLods[s],
          C = 3 * v * (s > S - Os ? s - S + Os : 0),
          E = 4 * (this._cubeSize - v);
        (rl(t, C, E, 3 * v, 2 * v), l.setRenderTarget(t), l.render(u, zc));
      }
    };
  function Gg(i) {
    let e = [],
      t = [],
      n = [],
      s = i,
      r = i - Os + 1 + Yu.length;
    for (let a = 0; a < r; a++) {
      let o = Math.pow(2, s);
      t.push(o);
      let l = 1 / o;
      (a > i - Os ? (l = Yu[a - i + Os - 1]) : a === 0 && (l = 0), n.push(l));
      let c = 1 / (o - 2),
        h = -c,
        u = 1 + c,
        f = [h, h, u, h, u, u, h, h, u, u, h, u],
        p = 6,
        g = 6,
        _ = 3,
        m = 2,
        d = 1,
        T = new Float32Array(_ * g * p),
        S = new Float32Array(m * g * p),
        v = new Float32Array(d * g * p);
      for (let E = 0; E < p; E++) {
        let I = ((E % 3) * 2) / 3 - 1,
          L = E > 2 ? 0 : -1,
          b = [
            I,
            L,
            0,
            I + 2 / 3,
            L,
            0,
            I + 2 / 3,
            L + 1,
            0,
            I,
            L,
            0,
            I + 2 / 3,
            L + 1,
            0,
            I,
            L + 1,
            0,
          ];
        (T.set(b, _ * g * E), S.set(f, m * g * E));
        let y = [E, E, E, E, E, E];
        v.set(y, d * g * E);
      }
      let C = new sn();
      (C.setAttribute("position", new nn(T, _)),
        C.setAttribute("uv", new nn(S, m)),
        C.setAttribute("faceIndex", new nn(v, d)),
        e.push(C),
        s > Os && s--);
    }
    return { lodPlanes: e, sizeLods: t, sigmas: n };
  }
  function $u(i, e, t) {
    let n = new An(i, e, t);
    return (
      (n.texture.mapping = Fr),
      (n.texture.name = "PMREM.cubeUv"),
      (n.scissorTest = !0),
      n
    );
  }
  function rl(i, e, t, n, s) {
    (i.viewport.set(e, t, n, s), i.scissor.set(e, t, n, s));
  }
  function Wg(i, e, t) {
    let n = new Float32Array(qi),
      s = new D(0, 1, 0);
    return new Mn({
      name: "SphericalGaussianBlur",
      defines: {
        n: qi,
        CUBEUV_TEXEL_WIDTH: 1 / e,
        CUBEUV_TEXEL_HEIGHT: 1 / t,
        CUBEUV_MAX_MIP: `${i}.0`,
      },
      uniforms: {
        envMap: { value: null },
        samples: { value: 1 },
        weights: { value: n },
        latitudinal: { value: !1 },
        dTheta: { value: 0 },
        mipInt: { value: 0 },
        poleAxis: { value: s },
      },
      vertexShader: Qc(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
      blending: Kn,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Ku() {
    return new Mn({
      name: "EquirectangularToCubeUV",
      uniforms: { envMap: { value: null } },
      vertexShader: Qc(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
      blending: Kn,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function ju() {
    return new Mn({
      name: "CubemapToCubeUV",
      uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
      vertexShader: Qc(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
      blending: Kn,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Qc() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function Xg(i) {
    let e = new WeakMap(),
      t = null;
    function n(o) {
      if (o && o.isTexture) {
        let l = o.mapping,
          c = l === Mo || l === So,
          h = l === ki || l === Vi;
        if (c || h) {
          let u = e.get(o),
            f = u !== void 0 ? u.texture.pmremVersion : 0;
          if (o.isRenderTargetTexture && o.pmremVersion !== f)
            return (
              t === null && (t = new ol(i)),
              (u = c ? t.fromEquirectangular(o, u) : t.fromCubemap(o, u)),
              (u.texture.pmremVersion = o.pmremVersion),
              e.set(o, u),
              u.texture
            );
          if (u !== void 0) return u.texture;
          {
            let p = o.image;
            return (c && p && p.height > 0) || (h && p && s(p))
              ? (t === null && (t = new ol(i)),
                (u = c ? t.fromEquirectangular(o) : t.fromCubemap(o)),
                (u.texture.pmremVersion = o.pmremVersion),
                e.set(o, u),
                o.addEventListener("dispose", r),
                u.texture)
              : null;
          }
        }
      }
      return o;
    }
    function s(o) {
      let l = 0,
        c = 6;
      for (let h = 0; h < c; h++) o[h] !== void 0 && l++;
      return l === c;
    }
    function r(o) {
      let l = o.target;
      l.removeEventListener("dispose", r);
      let c = e.get(l);
      c !== void 0 && (e.delete(l), c.dispose());
    }
    function a() {
      ((e = new WeakMap()), t !== null && (t.dispose(), (t = null)));
    }
    return { get: n, dispose: a };
  }
  function qg(i) {
    let e = {};
    function t(n) {
      if (e[n] !== void 0) return e[n];
      let s;
      switch (n) {
        case "WEBGL_depth_texture":
          s =
            i.getExtension("WEBGL_depth_texture") ||
            i.getExtension("MOZ_WEBGL_depth_texture") ||
            i.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          s =
            i.getExtension("EXT_texture_filter_anisotropic") ||
            i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
            i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          s =
            i.getExtension("WEBGL_compressed_texture_s3tc") ||
            i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          s =
            i.getExtension("WEBGL_compressed_texture_pvrtc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          s = i.getExtension(n);
      }
      return ((e[n] = s), s);
    }
    return {
      has: function (n) {
        return t(n) !== null;
      },
      init: function () {
        (t("EXT_color_buffer_float"),
          t("WEBGL_clip_cull_distance"),
          t("OES_texture_float_linear"),
          t("EXT_color_buffer_half_float"),
          t("WEBGL_multisampled_render_to_texture"),
          t("WEBGL_render_shared_exponent"));
      },
      get: function (n) {
        let s = t(n);
        return (
          s === null &&
            vs("THREE.WebGLRenderer: " + n + " extension not supported."),
          s
        );
      },
    };
  }
  function Yg(i, e, t, n) {
    let s = {},
      r = new WeakMap();
    function a(u) {
      let f = u.target;
      f.index !== null && e.remove(f.index);
      for (let g in f.attributes) e.remove(f.attributes[g]);
      (f.removeEventListener("dispose", a), delete s[f.id]);
      let p = r.get(f);
      (p && (e.remove(p), r.delete(f)),
        n.releaseStatesOfGeometry(f),
        f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount,
        t.memory.geometries--);
    }
    function o(u, f) {
      return (
        s[f.id] === !0 ||
          (f.addEventListener("dispose", a),
          (s[f.id] = !0),
          t.memory.geometries++),
        f
      );
    }
    function l(u) {
      let f = u.attributes;
      for (let p in f) e.update(f[p], i.ARRAY_BUFFER);
    }
    function c(u) {
      let f = [],
        p = u.index,
        g = u.attributes.position,
        _ = 0;
      if (p !== null) {
        let T = p.array;
        _ = p.version;
        for (let S = 0, v = T.length; S < v; S += 3) {
          let C = T[S + 0],
            E = T[S + 1],
            I = T[S + 2];
          f.push(C, E, E, I, I, C);
        }
      } else if (g !== void 0) {
        let T = g.array;
        _ = g.version;
        for (let S = 0, v = T.length / 3 - 1; S < v; S += 3) {
          let C = S + 0,
            E = S + 1,
            I = S + 2;
          f.push(C, E, E, I, I, C);
        }
      } else return;
      let m = new (Dc(f) ? ur : hr)(f, 1);
      m.version = _;
      let d = r.get(u);
      (d && e.remove(d), r.set(u, m));
    }
    function h(u) {
      let f = r.get(u);
      if (f) {
        let p = u.index;
        p !== null && f.version < p.version && c(u);
      } else c(u);
      return r.get(u);
    }
    return { get: o, update: l, getWireframeAttribute: h };
  }
  function Zg(i, e, t) {
    let n;
    function s(f) {
      n = f;
    }
    let r, a;
    function o(f) {
      ((r = f.type), (a = f.bytesPerElement));
    }
    function l(f, p) {
      (i.drawElements(n, p, r, f * a), t.update(p, n, 1));
    }
    function c(f, p, g) {
      g !== 0 &&
        (i.drawElementsInstanced(n, p, r, f * a, g), t.update(p, n, g));
    }
    function h(f, p, g) {
      if (g === 0) return;
      e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, f, 0, g);
      let m = 0;
      for (let d = 0; d < g; d++) m += p[d];
      t.update(m, n, 1);
    }
    function u(f, p, g, _) {
      if (g === 0) return;
      let m = e.get("WEBGL_multi_draw");
      if (m === null)
        for (let d = 0; d < f.length; d++) c(f[d] / a, p[d], _[d]);
      else {
        m.multiDrawElementsInstancedWEBGL(n, p, 0, r, f, 0, _, 0, g);
        let d = 0;
        for (let T = 0; T < g; T++) d += p[T] * _[T];
        t.update(d, n, 1);
      }
    }
    ((this.setMode = s),
      (this.setIndex = o),
      (this.render = l),
      (this.renderInstances = c),
      (this.renderMultiDraw = h),
      (this.renderMultiDrawInstances = u));
  }
  function Jg(i) {
    let e = { geometries: 0, textures: 0 },
      t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function n(r, a, o) {
      switch ((t.calls++, a)) {
        case i.TRIANGLES:
          t.triangles += o * (r / 3);
          break;
        case i.LINES:
          t.lines += o * (r / 2);
          break;
        case i.LINE_STRIP:
          t.lines += o * (r - 1);
          break;
        case i.LINE_LOOP:
          t.lines += o * r;
          break;
        case i.POINTS:
          t.points += o * r;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", a);
          break;
      }
    }
    function s() {
      ((t.calls = 0), (t.triangles = 0), (t.points = 0), (t.lines = 0));
    }
    return {
      memory: e,
      render: t,
      programs: null,
      autoReset: !0,
      reset: s,
      update: n,
    };
  }
  function $g(i, e, t) {
    let n = new WeakMap(),
      s = new vt();
    function r(a, o, l) {
      let c = a.morphTargetInfluences,
        h =
          o.morphAttributes.position ||
          o.morphAttributes.normal ||
          o.morphAttributes.color,
        u = h !== void 0 ? h.length : 0,
        f = n.get(o);
      if (f === void 0 || f.count !== u) {
        let b = function () {
          (I.dispose(), n.delete(o), o.removeEventListener("dispose", b));
        };
        f !== void 0 && f.texture.dispose();
        let p = o.morphAttributes.position !== void 0,
          g = o.morphAttributes.normal !== void 0,
          _ = o.morphAttributes.color !== void 0,
          m = o.morphAttributes.position || [],
          d = o.morphAttributes.normal || [],
          T = o.morphAttributes.color || [],
          S = 0;
        (p === !0 && (S = 1), g === !0 && (S = 2), _ === !0 && (S = 3));
        let v = o.attributes.position.count * S,
          C = 1;
        v > e.maxTextureSize &&
          ((C = Math.ceil(v / e.maxTextureSize)), (v = e.maxTextureSize));
        let E = new Float32Array(v * C * 4 * u),
          I = new cr(E, v, C, u);
        ((I.type = Ln), (I.needsUpdate = !0));
        let L = S * 4;
        for (let y = 0; y < u; y++) {
          let R = m[y],
            O = d[y],
            B = T[y],
            H = v * C * 4 * y;
          for (let X = 0; X < R.count; X++) {
            let G = X * L;
            (p === !0 &&
              (s.fromBufferAttribute(R, X),
              (E[H + G + 0] = s.x),
              (E[H + G + 1] = s.y),
              (E[H + G + 2] = s.z),
              (E[H + G + 3] = 0)),
              g === !0 &&
                (s.fromBufferAttribute(O, X),
                (E[H + G + 4] = s.x),
                (E[H + G + 5] = s.y),
                (E[H + G + 6] = s.z),
                (E[H + G + 7] = 0)),
              _ === !0 &&
                (s.fromBufferAttribute(B, X),
                (E[H + G + 8] = s.x),
                (E[H + G + 9] = s.y),
                (E[H + G + 10] = s.z),
                (E[H + G + 11] = B.itemSize === 4 ? s.w : 1)));
          }
        }
        ((f = { count: u, texture: I, size: new me(v, C) }),
          n.set(o, f),
          o.addEventListener("dispose", b));
      }
      if (a.isInstancedMesh === !0 && a.morphTexture !== null)
        l.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
      else {
        let p = 0;
        for (let _ = 0; _ < c.length; _++) p += c[_];
        let g = o.morphTargetsRelative ? 1 : 1 - p;
        (l.getUniforms().setValue(i, "morphTargetBaseInfluence", g),
          l.getUniforms().setValue(i, "morphTargetInfluences", c));
      }
      (l.getUniforms().setValue(i, "morphTargetsTexture", f.texture, t),
        l.getUniforms().setValue(i, "morphTargetsTextureSize", f.size));
    }
    return { update: r };
  }
  function Kg(i, e, t, n) {
    let s = new WeakMap();
    function r(l) {
      let c = n.render.frame,
        h = l.geometry,
        u = e.get(l, h);
      if (
        (s.get(u) !== c && (e.update(u), s.set(u, c)),
        l.isInstancedMesh &&
          (l.hasEventListener("dispose", o) === !1 &&
            l.addEventListener("dispose", o),
          s.get(l) !== c &&
            (t.update(l.instanceMatrix, i.ARRAY_BUFFER),
            l.instanceColor !== null &&
              t.update(l.instanceColor, i.ARRAY_BUFFER),
            s.set(l, c))),
        l.isSkinnedMesh)
      ) {
        let f = l.skeleton;
        s.get(f) !== c && (f.update(), s.set(f, c));
      }
      return u;
    }
    function a() {
      s = new WeakMap();
    }
    function o(l) {
      let c = l.target;
      (c.removeEventListener("dispose", o),
        t.remove(c.instanceMatrix),
        c.instanceColor !== null && t.remove(c.instanceColor));
    }
    return { update: r, dispose: a };
  }
  var _d = new Zt(),
    Qu = new mr(1, 1),
    xd = new cr(),
    vd = new Ha(),
    yd = new fr(),
    ed = [],
    td = [],
    nd = new Float32Array(16),
    id = new Float32Array(9),
    sd = new Float32Array(4);
  function zs(i, e, t) {
    let n = i[0];
    if (n <= 0 || n > 0) return i;
    let s = e * t,
      r = ed[s];
    if ((r === void 0 && ((r = new Float32Array(s)), (ed[s] = r)), e !== 0)) {
      n.toArray(r, 0);
      for (let a = 1, o = 0; a !== e; ++a) ((o += t), i[a].toArray(r, o));
    }
    return r;
  }
  function Ct(i, e) {
    if (i.length !== e.length) return !1;
    for (let t = 0, n = i.length; t < n; t++) if (i[t] !== e[t]) return !1;
    return !0;
  }
  function Rt(i, e) {
    for (let t = 0, n = e.length; t < n; t++) i[t] = e[t];
  }
  function cl(i, e) {
    let t = td[e];
    t === void 0 && ((t = new Int32Array(e)), (td[e] = t));
    for (let n = 0; n !== e; ++n) t[n] = i.allocateTextureUnit();
    return t;
  }
  function jg(i, e) {
    let t = this.cache;
    t[0] !== e && (i.uniform1f(this.addr, e), (t[0] = e));
  }
  function Qg(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y) &&
        (i.uniform2f(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
    else {
      if (Ct(t, e)) return;
      (i.uniform2fv(this.addr, e), Rt(t, e));
    }
  }
  function e0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
        (i.uniform3f(this.addr, e.x, e.y, e.z),
        (t[0] = e.x),
        (t[1] = e.y),
        (t[2] = e.z));
    else if (e.r !== void 0)
      (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) &&
        (i.uniform3f(this.addr, e.r, e.g, e.b),
        (t[0] = e.r),
        (t[1] = e.g),
        (t[2] = e.b));
    else {
      if (Ct(t, e)) return;
      (i.uniform3fv(this.addr, e), Rt(t, e));
    }
  }
  function t0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
        (i.uniform4f(this.addr, e.x, e.y, e.z, e.w),
        (t[0] = e.x),
        (t[1] = e.y),
        (t[2] = e.z),
        (t[3] = e.w));
    else {
      if (Ct(t, e)) return;
      (i.uniform4fv(this.addr, e), Rt(t, e));
    }
  }
  function n0(i, e) {
    let t = this.cache,
      n = e.elements;
    if (n === void 0) {
      if (Ct(t, e)) return;
      (i.uniformMatrix2fv(this.addr, !1, e), Rt(t, e));
    } else {
      if (Ct(t, n)) return;
      (sd.set(n), i.uniformMatrix2fv(this.addr, !1, sd), Rt(t, n));
    }
  }
  function i0(i, e) {
    let t = this.cache,
      n = e.elements;
    if (n === void 0) {
      if (Ct(t, e)) return;
      (i.uniformMatrix3fv(this.addr, !1, e), Rt(t, e));
    } else {
      if (Ct(t, n)) return;
      (id.set(n), i.uniformMatrix3fv(this.addr, !1, id), Rt(t, n));
    }
  }
  function s0(i, e) {
    let t = this.cache,
      n = e.elements;
    if (n === void 0) {
      if (Ct(t, e)) return;
      (i.uniformMatrix4fv(this.addr, !1, e), Rt(t, e));
    } else {
      if (Ct(t, n)) return;
      (nd.set(n), i.uniformMatrix4fv(this.addr, !1, nd), Rt(t, n));
    }
  }
  function r0(i, e) {
    let t = this.cache;
    t[0] !== e && (i.uniform1i(this.addr, e), (t[0] = e));
  }
  function a0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y) &&
        (i.uniform2i(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
    else {
      if (Ct(t, e)) return;
      (i.uniform2iv(this.addr, e), Rt(t, e));
    }
  }
  function o0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
        (i.uniform3i(this.addr, e.x, e.y, e.z),
        (t[0] = e.x),
        (t[1] = e.y),
        (t[2] = e.z));
    else {
      if (Ct(t, e)) return;
      (i.uniform3iv(this.addr, e), Rt(t, e));
    }
  }
  function l0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
        (i.uniform4i(this.addr, e.x, e.y, e.z, e.w),
        (t[0] = e.x),
        (t[1] = e.y),
        (t[2] = e.z),
        (t[3] = e.w));
    else {
      if (Ct(t, e)) return;
      (i.uniform4iv(this.addr, e), Rt(t, e));
    }
  }
  function c0(i, e) {
    let t = this.cache;
    t[0] !== e && (i.uniform1ui(this.addr, e), (t[0] = e));
  }
  function h0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y) &&
        (i.uniform2ui(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
    else {
      if (Ct(t, e)) return;
      (i.uniform2uiv(this.addr, e), Rt(t, e));
    }
  }
  function u0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
        (i.uniform3ui(this.addr, e.x, e.y, e.z),
        (t[0] = e.x),
        (t[1] = e.y),
        (t[2] = e.z));
    else {
      if (Ct(t, e)) return;
      (i.uniform3uiv(this.addr, e), Rt(t, e));
    }
  }
  function d0(i, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
        (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w),
        (t[0] = e.x),
        (t[1] = e.y),
        (t[2] = e.z),
        (t[3] = e.w));
    else {
      if (Ct(t, e)) return;
      (i.uniform4uiv(this.addr, e), Rt(t, e));
    }
  }
  function f0(i, e, t) {
    let n = this.cache,
      s = t.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
    let r;
    (this.type === i.SAMPLER_2D_SHADOW
      ? ((Qu.compareFunction = Pc), (r = Qu))
      : (r = _d),
      t.setTexture2D(e || r, s));
  }
  function p0(i, e, t) {
    let n = this.cache,
      s = t.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      t.setTexture3D(e || vd, s));
  }
  function m0(i, e, t) {
    let n = this.cache,
      s = t.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      t.setTextureCube(e || yd, s));
  }
  function g0(i, e, t) {
    let n = this.cache,
      s = t.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      t.setTexture2DArray(e || xd, s));
  }
  function _0(i) {
    switch (i) {
      case 5126:
        return jg;
      case 35664:
        return Qg;
      case 35665:
        return e0;
      case 35666:
        return t0;
      case 35674:
        return n0;
      case 35675:
        return i0;
      case 35676:
        return s0;
      case 5124:
      case 35670:
        return r0;
      case 35667:
      case 35671:
        return a0;
      case 35668:
      case 35672:
        return o0;
      case 35669:
      case 35673:
        return l0;
      case 5125:
        return c0;
      case 36294:
        return h0;
      case 36295:
        return u0;
      case 36296:
        return d0;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return f0;
      case 35679:
      case 36299:
      case 36307:
        return p0;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return m0;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return g0;
    }
  }
  function x0(i, e) {
    i.uniform1fv(this.addr, e);
  }
  function v0(i, e) {
    let t = zs(e, this.size, 2);
    i.uniform2fv(this.addr, t);
  }
  function y0(i, e) {
    let t = zs(e, this.size, 3);
    i.uniform3fv(this.addr, t);
  }
  function M0(i, e) {
    let t = zs(e, this.size, 4);
    i.uniform4fv(this.addr, t);
  }
  function S0(i, e) {
    let t = zs(e, this.size, 4);
    i.uniformMatrix2fv(this.addr, !1, t);
  }
  function b0(i, e) {
    let t = zs(e, this.size, 9);
    i.uniformMatrix3fv(this.addr, !1, t);
  }
  function w0(i, e) {
    let t = zs(e, this.size, 16);
    i.uniformMatrix4fv(this.addr, !1, t);
  }
  function T0(i, e) {
    i.uniform1iv(this.addr, e);
  }
  function E0(i, e) {
    i.uniform2iv(this.addr, e);
  }
  function A0(i, e) {
    i.uniform3iv(this.addr, e);
  }
  function C0(i, e) {
    i.uniform4iv(this.addr, e);
  }
  function R0(i, e) {
    i.uniform1uiv(this.addr, e);
  }
  function I0(i, e) {
    i.uniform2uiv(this.addr, e);
  }
  function P0(i, e) {
    i.uniform3uiv(this.addr, e);
  }
  function L0(i, e) {
    i.uniform4uiv(this.addr, e);
  }
  function D0(i, e, t) {
    let n = this.cache,
      s = e.length,
      r = cl(t, s);
    Ct(n, r) || (i.uniform1iv(this.addr, r), Rt(n, r));
    for (let a = 0; a !== s; ++a) t.setTexture2D(e[a] || _d, r[a]);
  }
  function U0(i, e, t) {
    let n = this.cache,
      s = e.length,
      r = cl(t, s);
    Ct(n, r) || (i.uniform1iv(this.addr, r), Rt(n, r));
    for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || vd, r[a]);
  }
  function N0(i, e, t) {
    let n = this.cache,
      s = e.length,
      r = cl(t, s);
    Ct(n, r) || (i.uniform1iv(this.addr, r), Rt(n, r));
    for (let a = 0; a !== s; ++a) t.setTextureCube(e[a] || yd, r[a]);
  }
  function F0(i, e, t) {
    let n = this.cache,
      s = e.length,
      r = cl(t, s);
    Ct(n, r) || (i.uniform1iv(this.addr, r), Rt(n, r));
    for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || xd, r[a]);
  }
  function O0(i) {
    switch (i) {
      case 5126:
        return x0;
      case 35664:
        return v0;
      case 35665:
        return y0;
      case 35666:
        return M0;
      case 35674:
        return S0;
      case 35675:
        return b0;
      case 35676:
        return w0;
      case 5124:
      case 35670:
        return T0;
      case 35667:
      case 35671:
        return E0;
      case 35668:
      case 35672:
        return A0;
      case 35669:
      case 35673:
        return C0;
      case 5125:
        return R0;
      case 36294:
        return I0;
      case 36295:
        return P0;
      case 36296:
        return L0;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return D0;
      case 35679:
      case 36299:
      case 36307:
        return U0;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return N0;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return F0;
    }
  }
  var Xc = class {
      constructor(e, t, n) {
        ((this.id = e),
          (this.addr = n),
          (this.cache = []),
          (this.type = t.type),
          (this.setValue = _0(t.type)));
      }
    },
    qc = class {
      constructor(e, t, n) {
        ((this.id = e),
          (this.addr = n),
          (this.cache = []),
          (this.type = t.type),
          (this.size = t.size),
          (this.setValue = O0(t.type)));
      }
    },
    Yc = class {
      constructor(e) {
        ((this.id = e), (this.seq = []), (this.map = {}));
      }
      setValue(e, t, n) {
        let s = this.seq;
        for (let r = 0, a = s.length; r !== a; ++r) {
          let o = s[r];
          o.setValue(e, t[o.id], n);
        }
      }
    },
    Wc = /(\w+)(\])?(\[|\.)?/g;
  function rd(i, e) {
    (i.seq.push(e), (i.map[e.id] = e));
  }
  function B0(i, e, t) {
    let n = i.name,
      s = n.length;
    for (Wc.lastIndex = 0; ;) {
      let r = Wc.exec(n),
        a = Wc.lastIndex,
        o = r[1],
        l = r[2] === "]",
        c = r[3];
      if ((l && (o = o | 0), c === void 0 || (c === "[" && a + 2 === s))) {
        rd(t, c === void 0 ? new Xc(o, i, e) : new qc(o, i, e));
        break;
      } else {
        let u = t.map[o];
        (u === void 0 && ((u = new Yc(o)), rd(t, u)), (t = u));
      }
    }
  }
  var Bs = class {
    constructor(e, t) {
      ((this.seq = []), (this.map = {}));
      let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
      for (let s = 0; s < n; ++s) {
        let r = e.getActiveUniform(t, s),
          a = e.getUniformLocation(t, r.name);
        B0(r, a, this);
      }
    }
    setValue(e, t, n, s) {
      let r = this.map[t];
      r !== void 0 && r.setValue(e, n, s);
    }
    setOptional(e, t, n) {
      let s = t[n];
      s !== void 0 && this.setValue(e, n, s);
    }
    static upload(e, t, n, s) {
      for (let r = 0, a = t.length; r !== a; ++r) {
        let o = t[r],
          l = n[o.id];
        l.needsUpdate !== !1 && o.setValue(e, l.value, s);
      }
    }
    static seqWithValue(e, t) {
      let n = [];
      for (let s = 0, r = e.length; s !== r; ++s) {
        let a = e[s];
        a.id in t && n.push(a);
      }
      return n;
    }
  };
  function ad(i, e, t) {
    let n = i.createShader(e);
    return (i.shaderSource(n, t), i.compileShader(n), n);
  }
  var z0 = 37297,
    k0 = 0;
  function V0(i, e) {
    let t = i.split(`
`),
      n = [],
      s = Math.max(e - 6, 0),
      r = Math.min(e + 6, t.length);
    for (let a = s; a < r; a++) {
      let o = a + 1;
      n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
    }
    return n.join(`
`);
  }
  var od = new We();
  function H0(i) {
    tt._getMatrix(od, tt.workingColorSpace, i);
    let e = `mat3( ${od.elements.map((t) => t.toFixed(4))} )`;
    switch (tt.getTransfer(i)) {
      case ar:
        return [e, "LinearTransferOETF"];
      case rt:
        return [e, "sRGBTransferOETF"];
      default:
        return (
          console.warn("THREE.WebGLProgram: Unsupported color space: ", i),
          [e, "LinearTransferOETF"]
        );
    }
  }
  function ld(i, e, t) {
    let n = i.getShaderParameter(e, i.COMPILE_STATUS),
      r = (i.getShaderInfoLog(e) || "").trim();
    if (n && r === "") return "";
    let a = /ERROR: 0:(\d+)/.exec(r);
    if (a) {
      let o = parseInt(a[1]);
      return (
        t.toUpperCase() +
        `

` +
        r +
        `

` +
        V0(i.getShaderSource(e), o)
      );
    } else return r;
  }
  function G0(i, e) {
    let t = H0(e);
    return [
      `vec4 ${i}( vec4 value ) {`,
      `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
      "}",
    ].join(`
`);
  }
  function W0(i, e) {
    let t;
    switch (e) {
      case yu:
        t = "Linear";
        break;
      case Mu:
        t = "Reinhard";
        break;
      case Su:
        t = "Cineon";
        break;
      case bu:
        t = "ACESFilmic";
        break;
      case Tu:
        t = "AgX";
        break;
      case Eu:
        t = "Neutral";
        break;
      case wu:
        t = "Custom";
        break;
      default:
        (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e),
          (t = "Linear"));
    }
    return (
      "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }"
    );
  }
  var al = new D();
  function X0() {
    tt.getLuminanceCoefficients(al);
    let i = al.x.toFixed(4),
      e = al.y.toFixed(4),
      t = al.z.toFixed(4);
    return [
      "float luminance( const in vec3 rgb ) {",
      `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
      "	return dot( weights, rgb );",
      "}",
    ].join(`
`);
  }
  function q0(i) {
    return [
      i.extensionClipCullDistance
        ? "#extension GL_ANGLE_clip_cull_distance : require"
        : "",
      i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
    ].filter(Hr).join(`
`);
  }
  function Y0(i) {
    let e = [];
    for (let t in i) {
      let n = i[t];
      n !== !1 && e.push("#define " + t + " " + n);
    }
    return e.join(`
`);
  }
  function Z0(i, e) {
    let t = {},
      n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
    for (let s = 0; s < n; s++) {
      let r = i.getActiveAttrib(e, s),
        a = r.name,
        o = 1;
      (r.type === i.FLOAT_MAT2 && (o = 2),
        r.type === i.FLOAT_MAT3 && (o = 3),
        r.type === i.FLOAT_MAT4 && (o = 4),
        (t[a] = {
          type: r.type,
          location: i.getAttribLocation(e, a),
          locationSize: o,
        }));
    }
    return t;
  }
  function Hr(i) {
    return i !== "";
  }
  function cd(i, e) {
    let t =
      e.numSpotLightShadows +
      e.numSpotLightMaps -
      e.numSpotLightShadowsWithMaps;
    return i
      .replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
      .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
      .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
      .replace(/NUM_SPOT_LIGHT_COORDS/g, t)
      .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
      .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
      .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
      .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
      .replace(
        /NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,
        e.numSpotLightShadowsWithMaps,
      )
      .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
      .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
  }
  function hd(i, e) {
    return i
      .replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes)
      .replace(
        /UNION_CLIPPING_PLANES/g,
        e.numClippingPlanes - e.numClipIntersection,
      );
  }
  var J0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function Zc(i) {
    return i.replace(J0, K0);
  }
  var $0 = new Map();
  function K0(i, e) {
    let t = Ye[e];
    if (t === void 0) {
      let n = $0.get(e);
      if (n !== void 0)
        ((t = Ye[n]),
          console.warn(
            'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
            e,
            n,
          ));
      else throw new Error("Can not resolve #include <" + e + ">");
    }
    return Zc(t);
  }
  var j0 =
    /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function ud(i) {
    return i.replace(j0, Q0);
  }
  function Q0(i, e, t, n) {
    let s = "";
    for (let r = parseInt(e); r < parseInt(t); r++)
      s += n
        .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
        .replace(/UNROLLED_LOOP_INDEX/g, r);
    return s;
  }
  function dd(i) {
    let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
    return (
      i.precision === "highp"
        ? (e += `
#define HIGH_PRECISION`)
        : i.precision === "mediump"
          ? (e += `
#define MEDIUM_PRECISION`)
          : i.precision === "lowp" &&
            (e += `
#define LOW_PRECISION`),
      e
    );
  }
  function e_(i) {
    let e = "SHADOWMAP_TYPE_BASIC";
    return (
      i.shadowMapType === gc
        ? (e = "SHADOWMAP_TYPE_PCF")
        : i.shadowMapType === fo
          ? (e = "SHADOWMAP_TYPE_PCF_SOFT")
          : i.shadowMapType === In && (e = "SHADOWMAP_TYPE_VSM"),
      e
    );
  }
  function t_(i) {
    let e = "ENVMAP_TYPE_CUBE";
    if (i.envMap)
      switch (i.envMapMode) {
        case ki:
        case Vi:
          e = "ENVMAP_TYPE_CUBE";
          break;
        case Fr:
          e = "ENVMAP_TYPE_CUBE_UV";
          break;
      }
    return e;
  }
  function n_(i) {
    let e = "ENVMAP_MODE_REFLECTION";
    return (
      i.envMap && i.envMapMode === Vi && (e = "ENVMAP_MODE_REFRACTION"),
      e
    );
  }
  function i_(i) {
    let e = "ENVMAP_BLENDING_NONE";
    if (i.envMap)
      switch (i.combine) {
        case yc:
          e = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case xu:
          e = "ENVMAP_BLENDING_MIX";
          break;
        case vu:
          e = "ENVMAP_BLENDING_ADD";
          break;
      }
    return e;
  }
  function s_(i) {
    let e = i.envMapCubeUVHeight;
    if (e === null) return null;
    let t = Math.log2(e) - 2,
      n = 1 / e;
    return {
      texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)),
      texelHeight: n,
      maxMip: t,
    };
  }
  function r_(i, e, t, n) {
    let s = i.getContext(),
      r = t.defines,
      a = t.vertexShader,
      o = t.fragmentShader,
      l = e_(t),
      c = t_(t),
      h = n_(t),
      u = i_(t),
      f = s_(t),
      p = q0(t),
      g = Y0(r),
      _ = s.createProgram(),
      m,
      d,
      T = t.glslVersion
        ? "#version " +
          t.glslVersion +
          `
`
        : "";
    (t.isRawShaderMaterial
      ? ((m = [
          "#define SHADER_TYPE " + t.shaderType,
          "#define SHADER_NAME " + t.shaderName,
          g,
        ].filter(Hr).join(`
`)),
        m.length > 0 &&
          (m += `
`),
        (d = [
          "#define SHADER_TYPE " + t.shaderType,
          "#define SHADER_NAME " + t.shaderName,
          g,
        ].filter(Hr).join(`
`)),
        d.length > 0 &&
          (d += `
`))
      : ((m = [
          dd(t),
          "#define SHADER_TYPE " + t.shaderType,
          "#define SHADER_NAME " + t.shaderName,
          g,
          t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
          t.batching ? "#define USE_BATCHING" : "",
          t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
          t.instancing ? "#define USE_INSTANCING" : "",
          t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
          t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
          t.useFog && t.fog ? "#define USE_FOG" : "",
          t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
          t.map ? "#define USE_MAP" : "",
          t.envMap ? "#define USE_ENVMAP" : "",
          t.envMap ? "#define " + h : "",
          t.lightMap ? "#define USE_LIGHTMAP" : "",
          t.aoMap ? "#define USE_AOMAP" : "",
          t.bumpMap ? "#define USE_BUMPMAP" : "",
          t.normalMap ? "#define USE_NORMALMAP" : "",
          t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
          t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          t.anisotropy ? "#define USE_ANISOTROPY" : "",
          t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          t.iridescenceThicknessMap
            ? "#define USE_IRIDESCENCE_THICKNESSMAP"
            : "",
          t.specularMap ? "#define USE_SPECULARMAP" : "",
          t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          t.metalnessMap ? "#define USE_METALNESSMAP" : "",
          t.alphaMap ? "#define USE_ALPHAMAP" : "",
          t.alphaHash ? "#define USE_ALPHAHASH" : "",
          t.transmission ? "#define USE_TRANSMISSION" : "",
          t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          t.mapUv ? "#define MAP_UV " + t.mapUv : "",
          t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
          t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
          t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
          t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
          t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
          t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
          t.displacementMapUv
            ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv
            : "",
          t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
          t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
          t.anisotropyMapUv
            ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv
            : "",
          t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
          t.clearcoatNormalMapUv
            ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv
            : "",
          t.clearcoatRoughnessMapUv
            ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv
            : "",
          t.iridescenceMapUv
            ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv
            : "",
          t.iridescenceThicknessMapUv
            ? "#define IRIDESCENCE_THICKNESSMAP_UV " +
              t.iridescenceThicknessMapUv
            : "",
          t.sheenColorMapUv
            ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv
            : "",
          t.sheenRoughnessMapUv
            ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv
            : "",
          t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
          t.specularColorMapUv
            ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv
            : "",
          t.specularIntensityMapUv
            ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv
            : "",
          t.transmissionMapUv
            ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv
            : "",
          t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
          t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
          t.vertexColors ? "#define USE_COLOR" : "",
          t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          t.vertexUv1s ? "#define USE_UV1" : "",
          t.vertexUv2s ? "#define USE_UV2" : "",
          t.vertexUv3s ? "#define USE_UV3" : "",
          t.pointsUvs ? "#define USE_POINTS_UV" : "",
          t.flatShading ? "#define FLAT_SHADED" : "",
          t.skinning ? "#define USE_SKINNING" : "",
          t.morphTargets ? "#define USE_MORPHTARGETS" : "",
          t.morphNormals && t.flatShading === !1
            ? "#define USE_MORPHNORMALS"
            : "",
          t.morphColors ? "#define USE_MORPHCOLORS" : "",
          t.morphTargetsCount > 0
            ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride
            : "",
          t.morphTargetsCount > 0
            ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount
            : "",
          t.doubleSided ? "#define DOUBLE_SIDED" : "",
          t.flipSided ? "#define FLIP_SIDED" : "",
          t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          t.shadowMapEnabled ? "#define " + l : "",
          t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
          t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          t.logarithmicDepthBuffer
            ? "#define USE_LOGARITHMIC_DEPTH_BUFFER"
            : "",
          t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 modelMatrix;",
          "uniform mat4 modelViewMatrix;",
          "uniform mat4 projectionMatrix;",
          "uniform mat4 viewMatrix;",
          "uniform mat3 normalMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          "#ifdef USE_INSTANCING",
          "	attribute mat4 instanceMatrix;",
          "#endif",
          "#ifdef USE_INSTANCING_COLOR",
          "	attribute vec3 instanceColor;",
          "#endif",
          "#ifdef USE_INSTANCING_MORPH",
          "	uniform sampler2D morphTexture;",
          "#endif",
          "attribute vec3 position;",
          "attribute vec3 normal;",
          "attribute vec2 uv;",
          "#ifdef USE_UV1",
          "	attribute vec2 uv1;",
          "#endif",
          "#ifdef USE_UV2",
          "	attribute vec2 uv2;",
          "#endif",
          "#ifdef USE_UV3",
          "	attribute vec2 uv3;",
          "#endif",
          "#ifdef USE_TANGENT",
          "	attribute vec4 tangent;",
          "#endif",
          "#if defined( USE_COLOR_ALPHA )",
          "	attribute vec4 color;",
          "#elif defined( USE_COLOR )",
          "	attribute vec3 color;",
          "#endif",
          "#ifdef USE_SKINNING",
          "	attribute vec4 skinIndex;",
          "	attribute vec4 skinWeight;",
          "#endif",
          `
`,
        ].filter(Hr).join(`
`)),
        (d = [
          dd(t),
          "#define SHADER_TYPE " + t.shaderType,
          "#define SHADER_NAME " + t.shaderName,
          g,
          t.useFog && t.fog ? "#define USE_FOG" : "",
          t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
          t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
          t.map ? "#define USE_MAP" : "",
          t.matcap ? "#define USE_MATCAP" : "",
          t.envMap ? "#define USE_ENVMAP" : "",
          t.envMap ? "#define " + c : "",
          t.envMap ? "#define " + h : "",
          t.envMap ? "#define " + u : "",
          f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
          f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
          f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
          t.lightMap ? "#define USE_LIGHTMAP" : "",
          t.aoMap ? "#define USE_AOMAP" : "",
          t.bumpMap ? "#define USE_BUMPMAP" : "",
          t.normalMap ? "#define USE_NORMALMAP" : "",
          t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          t.anisotropy ? "#define USE_ANISOTROPY" : "",
          t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          t.clearcoat ? "#define USE_CLEARCOAT" : "",
          t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          t.dispersion ? "#define USE_DISPERSION" : "",
          t.iridescence ? "#define USE_IRIDESCENCE" : "",
          t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          t.iridescenceThicknessMap
            ? "#define USE_IRIDESCENCE_THICKNESSMAP"
            : "",
          t.specularMap ? "#define USE_SPECULARMAP" : "",
          t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          t.metalnessMap ? "#define USE_METALNESSMAP" : "",
          t.alphaMap ? "#define USE_ALPHAMAP" : "",
          t.alphaTest ? "#define USE_ALPHATEST" : "",
          t.alphaHash ? "#define USE_ALPHAHASH" : "",
          t.sheen ? "#define USE_SHEEN" : "",
          t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          t.transmission ? "#define USE_TRANSMISSION" : "",
          t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
          t.vertexColors || t.instancingColor || t.batchingColor
            ? "#define USE_COLOR"
            : "",
          t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          t.vertexUv1s ? "#define USE_UV1" : "",
          t.vertexUv2s ? "#define USE_UV2" : "",
          t.vertexUv3s ? "#define USE_UV3" : "",
          t.pointsUvs ? "#define USE_POINTS_UV" : "",
          t.gradientMap ? "#define USE_GRADIENTMAP" : "",
          t.flatShading ? "#define FLAT_SHADED" : "",
          t.doubleSided ? "#define DOUBLE_SIDED" : "",
          t.flipSided ? "#define FLIP_SIDED" : "",
          t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          t.shadowMapEnabled ? "#define " + l : "",
          t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
          t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
          t.decodeVideoTextureEmissive
            ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
            : "",
          t.logarithmicDepthBuffer
            ? "#define USE_LOGARITHMIC_DEPTH_BUFFER"
            : "",
          t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 viewMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          t.toneMapping !== jn ? "#define TONE_MAPPING" : "",
          t.toneMapping !== jn ? Ye.tonemapping_pars_fragment : "",
          t.toneMapping !== jn ? W0("toneMapping", t.toneMapping) : "",
          t.dithering ? "#define DITHERING" : "",
          t.opaque ? "#define OPAQUE" : "",
          Ye.colorspace_pars_fragment,
          G0("linearToOutputTexel", t.outputColorSpace),
          X0(),
          t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
          `
`,
        ].filter(Hr).join(`
`))),
      (a = Zc(a)),
      (a = cd(a, t)),
      (a = hd(a, t)),
      (o = Zc(o)),
      (o = cd(o, t)),
      (o = hd(o, t)),
      (a = ud(a)),
      (o = ud(o)),
      t.isRawShaderMaterial !== !0 &&
        ((T = `#version 300 es
`),
        (m =
          [
            p,
            "#define attribute in",
            "#define varying out",
            "#define texture2D texture",
          ].join(`
`) +
          `
` +
          m),
        (d =
          [
            "#define varying in",
            t.glslVersion === Lc
              ? ""
              : "layout(location = 0) out highp vec4 pc_fragColor;",
            t.glslVersion === Lc ? "" : "#define gl_FragColor pc_fragColor",
            "#define gl_FragDepthEXT gl_FragDepth",
            "#define texture2D texture",
            "#define textureCube texture",
            "#define texture2DProj textureProj",
            "#define texture2DLodEXT textureLod",
            "#define texture2DProjLodEXT textureProjLod",
            "#define textureCubeLodEXT textureLod",
            "#define texture2DGradEXT textureGrad",
            "#define texture2DProjGradEXT textureProjGrad",
            "#define textureCubeGradEXT textureGrad",
          ].join(`
`) +
          `
` +
          d)));
    let S = T + m + a,
      v = T + d + o,
      C = ad(s, s.VERTEX_SHADER, S),
      E = ad(s, s.FRAGMENT_SHADER, v);
    (s.attachShader(_, C),
      s.attachShader(_, E),
      t.index0AttributeName !== void 0
        ? s.bindAttribLocation(_, 0, t.index0AttributeName)
        : t.morphTargets === !0 && s.bindAttribLocation(_, 0, "position"),
      s.linkProgram(_));
    function I(R) {
      if (i.debug.checkShaderErrors) {
        let O = s.getProgramInfoLog(_) || "",
          B = s.getShaderInfoLog(C) || "",
          H = s.getShaderInfoLog(E) || "",
          X = O.trim(),
          G = B.trim(),
          ee = H.trim(),
          V = !0,
          he = !0;
        if (s.getProgramParameter(_, s.LINK_STATUS) === !1)
          if (((V = !1), typeof i.debug.onShaderError == "function"))
            i.debug.onShaderError(s, _, C, E);
          else {
            let ue = ld(s, C, "vertex"),
              _e = ld(s, E, "fragment");
            console.error(
              "THREE.WebGLProgram: Shader Error " +
                s.getError() +
                " - VALIDATE_STATUS " +
                s.getProgramParameter(_, s.VALIDATE_STATUS) +
                `

Material Name: ` +
                R.name +
                `
Material Type: ` +
                R.type +
                `

Program Info Log: ` +
                X +
                `
` +
                ue +
                `
` +
                _e,
            );
          }
        else
          X !== ""
            ? console.warn("THREE.WebGLProgram: Program Info Log:", X)
            : (G === "" || ee === "") && (he = !1);
        he &&
          (R.diagnostics = {
            runnable: V,
            programLog: X,
            vertexShader: { log: G, prefix: m },
            fragmentShader: { log: ee, prefix: d },
          });
      }
      (s.deleteShader(C),
        s.deleteShader(E),
        (L = new Bs(s, _)),
        (b = Z0(s, _)));
    }
    let L;
    this.getUniforms = function () {
      return (L === void 0 && I(this), L);
    };
    let b;
    this.getAttributes = function () {
      return (b === void 0 && I(this), b);
    };
    let y = t.rendererExtensionParallelShaderCompile === !1;
    return (
      (this.isReady = function () {
        return (y === !1 && (y = s.getProgramParameter(_, z0)), y);
      }),
      (this.destroy = function () {
        (n.releaseStatesOfProgram(this),
          s.deleteProgram(_),
          (this.program = void 0));
      }),
      (this.type = t.shaderType),
      (this.name = t.shaderName),
      (this.id = k0++),
      (this.cacheKey = e),
      (this.usedTimes = 1),
      (this.program = _),
      (this.vertexShader = C),
      (this.fragmentShader = E),
      this
    );
  }
  var a_ = 0,
    Jc = class {
      constructor() {
        ((this.shaderCache = new Map()), (this.materialCache = new Map()));
      }
      update(e) {
        let t = e.vertexShader,
          n = e.fragmentShader,
          s = this._getShaderStage(t),
          r = this._getShaderStage(n),
          a = this._getShaderCacheForMaterial(e);
        return (
          a.has(s) === !1 && (a.add(s), s.usedTimes++),
          a.has(r) === !1 && (a.add(r), r.usedTimes++),
          this
        );
      }
      remove(e) {
        let t = this.materialCache.get(e);
        for (let n of t)
          (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
        return (this.materialCache.delete(e), this);
      }
      getVertexShaderID(e) {
        return this._getShaderStage(e.vertexShader).id;
      }
      getFragmentShaderID(e) {
        return this._getShaderStage(e.fragmentShader).id;
      }
      dispose() {
        (this.shaderCache.clear(), this.materialCache.clear());
      }
      _getShaderCacheForMaterial(e) {
        let t = this.materialCache,
          n = t.get(e);
        return (n === void 0 && ((n = new Set()), t.set(e, n)), n);
      }
      _getShaderStage(e) {
        let t = this.shaderCache,
          n = t.get(e);
        return (n === void 0 && ((n = new $c(e)), t.set(e, n)), n);
      }
    },
    $c = class {
      constructor(e) {
        ((this.id = a_++), (this.code = e), (this.usedTimes = 0));
      }
    };
  function o_(i, e, t, n, s, r, a) {
    let o = new Ss(),
      l = new Jc(),
      c = new Set(),
      h = [],
      u = s.logarithmicDepthBuffer,
      f = s.vertexTextures,
      p = s.precision,
      g = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite",
      };
    function _(b) {
      return (c.add(b), b === 0 ? "uv" : `uv${b}`);
    }
    function m(b, y, R, O, B) {
      let H = O.fog,
        X = B.geometry,
        G = b.isMeshStandardMaterial ? O.environment : null,
        ee = (b.isMeshStandardMaterial ? t : e).get(b.envMap || G),
        V = ee && ee.mapping === Fr ? ee.image.height : null,
        he = g[b.type];
      b.precision !== null &&
        ((p = s.getMaxPrecision(b.precision)),
        p !== b.precision &&
          console.warn(
            "THREE.WebGLProgram.getParameters:",
            b.precision,
            "not supported, using",
            p,
            "instead.",
          ));
      let ue =
          X.morphAttributes.position ||
          X.morphAttributes.normal ||
          X.morphAttributes.color,
        _e = ue !== void 0 ? ue.length : 0,
        Be = 0;
      (X.morphAttributes.position !== void 0 && (Be = 1),
        X.morphAttributes.normal !== void 0 && (Be = 2),
        X.morphAttributes.color !== void 0 && (Be = 3));
      let Je, et, Ke, Y;
      if (he) {
        let it = Dn[he];
        ((Je = it.vertexShader), (et = it.fragmentShader));
      } else
        ((Je = b.vertexShader),
          (et = b.fragmentShader),
          l.update(b),
          (Ke = l.getVertexShaderID(b)),
          (Y = l.getFragmentShaderID(b)));
      let Q = i.getRenderTarget(),
        ye = i.state.buffers.depth.getReversed(),
        Ie = B.isInstancedMesh === !0,
        Se = B.isBatchedMesh === !0,
        $e = !!b.map,
        ot = !!b.matcap,
        A = !!ee,
        ne = !!b.aoMap,
        $ = !!b.lightMap,
        J = !!b.bumpMap,
        Z = !!b.normalMap,
        de = !!b.displacementMap,
        ie = !!b.emissiveMap,
        fe = !!b.metalnessMap,
        He = !!b.roughnessMap,
        ke = b.anisotropy > 0,
        w = b.clearcoat > 0,
        x = b.dispersion > 0,
        F = b.iridescence > 0,
        W = b.sheen > 0,
        te = b.transmission > 0,
        q = ke && !!b.anisotropyMap,
        Re = w && !!b.clearcoatMap,
        ce = w && !!b.clearcoatNormalMap,
        Ee = w && !!b.clearcoatRoughnessMap,
        Ae = F && !!b.iridescenceMap,
        se = F && !!b.iridescenceThicknessMap,
        Me = W && !!b.sheenColorMap,
        Oe = W && !!b.sheenRoughnessMap,
        Pe = !!b.specularMap,
        xe = !!b.specularColorMap,
        Xe = !!b.specularIntensityMap,
        P = te && !!b.transmissionMap,
        oe = te && !!b.thicknessMap,
        pe = !!b.gradientMap,
        we = !!b.alphaMap,
        re = b.alphaTest > 0,
        K = !!b.alphaHash,
        Ce = !!b.extensions,
        Ge = jn;
      b.toneMapped &&
        (Q === null || Q.isXRRenderTarget === !0) &&
        (Ge = i.toneMapping);
      let ht = {
        shaderID: he,
        shaderType: b.type,
        shaderName: b.name,
        vertexShader: Je,
        fragmentShader: et,
        defines: b.defines,
        customVertexShaderID: Ke,
        customFragmentShaderID: Y,
        isRawShaderMaterial: b.isRawShaderMaterial === !0,
        glslVersion: b.glslVersion,
        precision: p,
        batching: Se,
        batchingColor: Se && B._colorsTexture !== null,
        instancing: Ie,
        instancingColor: Ie && B.instanceColor !== null,
        instancingMorph: Ie && B.morphTexture !== null,
        supportsVertexTextures: f,
        outputColorSpace:
          Q === null
            ? i.outputColorSpace
            : Q.isXRRenderTarget === !0
              ? Q.texture.colorSpace
              : Ui,
        alphaToCoverage: !!b.alphaToCoverage,
        map: $e,
        matcap: ot,
        envMap: A,
        envMapMode: A && ee.mapping,
        envMapCubeUVHeight: V,
        aoMap: ne,
        lightMap: $,
        bumpMap: J,
        normalMap: Z,
        displacementMap: f && de,
        emissiveMap: ie,
        normalMapObjectSpace: Z && b.normalMapType === Iu,
        normalMapTangentSpace: Z && b.normalMapType === Ic,
        metalnessMap: fe,
        roughnessMap: He,
        anisotropy: ke,
        anisotropyMap: q,
        clearcoat: w,
        clearcoatMap: Re,
        clearcoatNormalMap: ce,
        clearcoatRoughnessMap: Ee,
        dispersion: x,
        iridescence: F,
        iridescenceMap: Ae,
        iridescenceThicknessMap: se,
        sheen: W,
        sheenColorMap: Me,
        sheenRoughnessMap: Oe,
        specularMap: Pe,
        specularColorMap: xe,
        specularIntensityMap: Xe,
        transmission: te,
        transmissionMap: P,
        thicknessMap: oe,
        gradientMap: pe,
        opaque:
          b.transparent === !1 && b.blending === Li && b.alphaToCoverage === !1,
        alphaMap: we,
        alphaTest: re,
        alphaHash: K,
        combine: b.combine,
        mapUv: $e && _(b.map.channel),
        aoMapUv: ne && _(b.aoMap.channel),
        lightMapUv: $ && _(b.lightMap.channel),
        bumpMapUv: J && _(b.bumpMap.channel),
        normalMapUv: Z && _(b.normalMap.channel),
        displacementMapUv: de && _(b.displacementMap.channel),
        emissiveMapUv: ie && _(b.emissiveMap.channel),
        metalnessMapUv: fe && _(b.metalnessMap.channel),
        roughnessMapUv: He && _(b.roughnessMap.channel),
        anisotropyMapUv: q && _(b.anisotropyMap.channel),
        clearcoatMapUv: Re && _(b.clearcoatMap.channel),
        clearcoatNormalMapUv: ce && _(b.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: Ee && _(b.clearcoatRoughnessMap.channel),
        iridescenceMapUv: Ae && _(b.iridescenceMap.channel),
        iridescenceThicknessMapUv: se && _(b.iridescenceThicknessMap.channel),
        sheenColorMapUv: Me && _(b.sheenColorMap.channel),
        sheenRoughnessMapUv: Oe && _(b.sheenRoughnessMap.channel),
        specularMapUv: Pe && _(b.specularMap.channel),
        specularColorMapUv: xe && _(b.specularColorMap.channel),
        specularIntensityMapUv: Xe && _(b.specularIntensityMap.channel),
        transmissionMapUv: P && _(b.transmissionMap.channel),
        thicknessMapUv: oe && _(b.thicknessMap.channel),
        alphaMapUv: we && _(b.alphaMap.channel),
        vertexTangents: !!X.attributes.tangent && (Z || ke),
        vertexColors: b.vertexColors,
        vertexAlphas:
          b.vertexColors === !0 &&
          !!X.attributes.color &&
          X.attributes.color.itemSize === 4,
        pointsUvs: B.isPoints === !0 && !!X.attributes.uv && ($e || we),
        fog: !!H,
        useFog: b.fog === !0,
        fogExp2: !!H && H.isFogExp2,
        flatShading: b.flatShading === !0 && b.wireframe === !1,
        sizeAttenuation: b.sizeAttenuation === !0,
        logarithmicDepthBuffer: u,
        reversedDepthBuffer: ye,
        skinning: B.isSkinnedMesh === !0,
        morphTargets: X.morphAttributes.position !== void 0,
        morphNormals: X.morphAttributes.normal !== void 0,
        morphColors: X.morphAttributes.color !== void 0,
        morphTargetsCount: _e,
        morphTextureStride: Be,
        numDirLights: y.directional.length,
        numPointLights: y.point.length,
        numSpotLights: y.spot.length,
        numSpotLightMaps: y.spotLightMap.length,
        numRectAreaLights: y.rectArea.length,
        numHemiLights: y.hemi.length,
        numDirLightShadows: y.directionalShadowMap.length,
        numPointLightShadows: y.pointShadowMap.length,
        numSpotLightShadows: y.spotShadowMap.length,
        numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
        numLightProbes: y.numLightProbes,
        numClippingPlanes: a.numPlanes,
        numClipIntersection: a.numIntersection,
        dithering: b.dithering,
        shadowMapEnabled: i.shadowMap.enabled && R.length > 0,
        shadowMapType: i.shadowMap.type,
        toneMapping: Ge,
        decodeVideoTexture:
          $e &&
          b.map.isVideoTexture === !0 &&
          tt.getTransfer(b.map.colorSpace) === rt,
        decodeVideoTextureEmissive:
          ie &&
          b.emissiveMap.isVideoTexture === !0 &&
          tt.getTransfer(b.emissiveMap.colorSpace) === rt,
        premultipliedAlpha: b.premultipliedAlpha,
        doubleSided: b.side === Pn,
        flipSided: b.side === Nt,
        useDepthPacking: b.depthPacking >= 0,
        depthPacking: b.depthPacking || 0,
        index0AttributeName: b.index0AttributeName,
        extensionClipCullDistance:
          Ce &&
          b.extensions.clipCullDistance === !0 &&
          n.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw:
          ((Ce && b.extensions.multiDraw === !0) || Se) &&
          n.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: n.has(
          "KHR_parallel_shader_compile",
        ),
        customProgramCacheKey: b.customProgramCacheKey(),
      };
      return (
        (ht.vertexUv1s = c.has(1)),
        (ht.vertexUv2s = c.has(2)),
        (ht.vertexUv3s = c.has(3)),
        c.clear(),
        ht
      );
    }
    function d(b) {
      let y = [];
      if (
        (b.shaderID
          ? y.push(b.shaderID)
          : (y.push(b.customVertexShaderID), y.push(b.customFragmentShaderID)),
        b.defines !== void 0)
      )
        for (let R in b.defines) (y.push(R), y.push(b.defines[R]));
      return (
        b.isRawShaderMaterial === !1 &&
          (T(y, b), S(y, b), y.push(i.outputColorSpace)),
        y.push(b.customProgramCacheKey),
        y.join()
      );
    }
    function T(b, y) {
      (b.push(y.precision),
        b.push(y.outputColorSpace),
        b.push(y.envMapMode),
        b.push(y.envMapCubeUVHeight),
        b.push(y.mapUv),
        b.push(y.alphaMapUv),
        b.push(y.lightMapUv),
        b.push(y.aoMapUv),
        b.push(y.bumpMapUv),
        b.push(y.normalMapUv),
        b.push(y.displacementMapUv),
        b.push(y.emissiveMapUv),
        b.push(y.metalnessMapUv),
        b.push(y.roughnessMapUv),
        b.push(y.anisotropyMapUv),
        b.push(y.clearcoatMapUv),
        b.push(y.clearcoatNormalMapUv),
        b.push(y.clearcoatRoughnessMapUv),
        b.push(y.iridescenceMapUv),
        b.push(y.iridescenceThicknessMapUv),
        b.push(y.sheenColorMapUv),
        b.push(y.sheenRoughnessMapUv),
        b.push(y.specularMapUv),
        b.push(y.specularColorMapUv),
        b.push(y.specularIntensityMapUv),
        b.push(y.transmissionMapUv),
        b.push(y.thicknessMapUv),
        b.push(y.combine),
        b.push(y.fogExp2),
        b.push(y.sizeAttenuation),
        b.push(y.morphTargetsCount),
        b.push(y.morphAttributeCount),
        b.push(y.numDirLights),
        b.push(y.numPointLights),
        b.push(y.numSpotLights),
        b.push(y.numSpotLightMaps),
        b.push(y.numHemiLights),
        b.push(y.numRectAreaLights),
        b.push(y.numDirLightShadows),
        b.push(y.numPointLightShadows),
        b.push(y.numSpotLightShadows),
        b.push(y.numSpotLightShadowsWithMaps),
        b.push(y.numLightProbes),
        b.push(y.shadowMapType),
        b.push(y.toneMapping),
        b.push(y.numClippingPlanes),
        b.push(y.numClipIntersection),
        b.push(y.depthPacking));
    }
    function S(b, y) {
      (o.disableAll(),
        y.supportsVertexTextures && o.enable(0),
        y.instancing && o.enable(1),
        y.instancingColor && o.enable(2),
        y.instancingMorph && o.enable(3),
        y.matcap && o.enable(4),
        y.envMap && o.enable(5),
        y.normalMapObjectSpace && o.enable(6),
        y.normalMapTangentSpace && o.enable(7),
        y.clearcoat && o.enable(8),
        y.iridescence && o.enable(9),
        y.alphaTest && o.enable(10),
        y.vertexColors && o.enable(11),
        y.vertexAlphas && o.enable(12),
        y.vertexUv1s && o.enable(13),
        y.vertexUv2s && o.enable(14),
        y.vertexUv3s && o.enable(15),
        y.vertexTangents && o.enable(16),
        y.anisotropy && o.enable(17),
        y.alphaHash && o.enable(18),
        y.batching && o.enable(19),
        y.dispersion && o.enable(20),
        y.batchingColor && o.enable(21),
        y.gradientMap && o.enable(22),
        b.push(o.mask),
        o.disableAll(),
        y.fog && o.enable(0),
        y.useFog && o.enable(1),
        y.flatShading && o.enable(2),
        y.logarithmicDepthBuffer && o.enable(3),
        y.reversedDepthBuffer && o.enable(4),
        y.skinning && o.enable(5),
        y.morphTargets && o.enable(6),
        y.morphNormals && o.enable(7),
        y.morphColors && o.enable(8),
        y.premultipliedAlpha && o.enable(9),
        y.shadowMapEnabled && o.enable(10),
        y.doubleSided && o.enable(11),
        y.flipSided && o.enable(12),
        y.useDepthPacking && o.enable(13),
        y.dithering && o.enable(14),
        y.transmission && o.enable(15),
        y.sheen && o.enable(16),
        y.opaque && o.enable(17),
        y.pointsUvs && o.enable(18),
        y.decodeVideoTexture && o.enable(19),
        y.decodeVideoTextureEmissive && o.enable(20),
        y.alphaToCoverage && o.enable(21),
        b.push(o.mask));
    }
    function v(b) {
      let y = g[b.type],
        R;
      if (y) {
        let O = Dn[y];
        R = Vu.clone(O.uniforms);
      } else R = b.uniforms;
      return R;
    }
    function C(b, y) {
      let R;
      for (let O = 0, B = h.length; O < B; O++) {
        let H = h[O];
        if (H.cacheKey === y) {
          ((R = H), ++R.usedTimes);
          break;
        }
      }
      return (R === void 0 && ((R = new r_(i, y, b, r)), h.push(R)), R);
    }
    function E(b) {
      if (--b.usedTimes === 0) {
        let y = h.indexOf(b);
        ((h[y] = h[h.length - 1]), h.pop(), b.destroy());
      }
    }
    function I(b) {
      l.remove(b);
    }
    function L() {
      l.dispose();
    }
    return {
      getParameters: m,
      getProgramCacheKey: d,
      getUniforms: v,
      acquireProgram: C,
      releaseProgram: E,
      releaseShaderCache: I,
      programs: h,
      dispose: L,
    };
  }
  function l_() {
    let i = new WeakMap();
    function e(a) {
      return i.has(a);
    }
    function t(a) {
      let o = i.get(a);
      return (o === void 0 && ((o = {}), i.set(a, o)), o);
    }
    function n(a) {
      i.delete(a);
    }
    function s(a, o, l) {
      i.get(a)[o] = l;
    }
    function r() {
      i = new WeakMap();
    }
    return { has: e, get: t, remove: n, update: s, dispose: r };
  }
  function c_(i, e) {
    return i.groupOrder !== e.groupOrder
      ? i.groupOrder - e.groupOrder
      : i.renderOrder !== e.renderOrder
        ? i.renderOrder - e.renderOrder
        : i.material.id !== e.material.id
          ? i.material.id - e.material.id
          : i.z !== e.z
            ? i.z - e.z
            : i.id - e.id;
  }
  function fd(i, e) {
    return i.groupOrder !== e.groupOrder
      ? i.groupOrder - e.groupOrder
      : i.renderOrder !== e.renderOrder
        ? i.renderOrder - e.renderOrder
        : i.z !== e.z
          ? e.z - i.z
          : i.id - e.id;
  }
  function pd() {
    let i = [],
      e = 0,
      t = [],
      n = [],
      s = [];
    function r() {
      ((e = 0), (t.length = 0), (n.length = 0), (s.length = 0));
    }
    function a(u, f, p, g, _, m) {
      let d = i[e];
      return (
        d === void 0
          ? ((d = {
              id: u.id,
              object: u,
              geometry: f,
              material: p,
              groupOrder: g,
              renderOrder: u.renderOrder,
              z: _,
              group: m,
            }),
            (i[e] = d))
          : ((d.id = u.id),
            (d.object = u),
            (d.geometry = f),
            (d.material = p),
            (d.groupOrder = g),
            (d.renderOrder = u.renderOrder),
            (d.z = _),
            (d.group = m)),
        e++,
        d
      );
    }
    function o(u, f, p, g, _, m) {
      let d = a(u, f, p, g, _, m);
      p.transmission > 0
        ? n.push(d)
        : p.transparent === !0
          ? s.push(d)
          : t.push(d);
    }
    function l(u, f, p, g, _, m) {
      let d = a(u, f, p, g, _, m);
      p.transmission > 0
        ? n.unshift(d)
        : p.transparent === !0
          ? s.unshift(d)
          : t.unshift(d);
    }
    function c(u, f) {
      (t.length > 1 && t.sort(u || c_),
        n.length > 1 && n.sort(f || fd),
        s.length > 1 && s.sort(f || fd));
    }
    function h() {
      for (let u = e, f = i.length; u < f; u++) {
        let p = i[u];
        if (p.id === null) break;
        ((p.id = null),
          (p.object = null),
          (p.geometry = null),
          (p.material = null),
          (p.group = null));
      }
    }
    return {
      opaque: t,
      transmissive: n,
      transparent: s,
      init: r,
      push: o,
      unshift: l,
      finish: h,
      sort: c,
    };
  }
  function h_() {
    let i = new WeakMap();
    function e(n, s) {
      let r = i.get(n),
        a;
      return (
        r === void 0
          ? ((a = new pd()), i.set(n, [a]))
          : s >= r.length
            ? ((a = new pd()), r.push(a))
            : (a = r[s]),
        a
      );
    }
    function t() {
      i = new WeakMap();
    }
    return { get: e, dispose: t };
  }
  function u_() {
    let i = {};
    return {
      get: function (e) {
        if (i[e.id] !== void 0) return i[e.id];
        let t;
        switch (e.type) {
          case "DirectionalLight":
            t = { direction: new D(), color: new Ze() };
            break;
          case "SpotLight":
            t = {
              position: new D(),
              direction: new D(),
              color: new Ze(),
              distance: 0,
              coneCos: 0,
              penumbraCos: 0,
              decay: 0,
            };
            break;
          case "PointLight":
            t = { position: new D(), color: new Ze(), distance: 0, decay: 0 };
            break;
          case "HemisphereLight":
            t = {
              direction: new D(),
              skyColor: new Ze(),
              groundColor: new Ze(),
            };
            break;
          case "RectAreaLight":
            t = {
              color: new Ze(),
              position: new D(),
              halfWidth: new D(),
              halfHeight: new D(),
            };
            break;
        }
        return ((i[e.id] = t), t);
      },
    };
  }
  function d_() {
    let i = {};
    return {
      get: function (e) {
        if (i[e.id] !== void 0) return i[e.id];
        let t;
        switch (e.type) {
          case "DirectionalLight":
            t = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new me(),
            };
            break;
          case "SpotLight":
            t = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new me(),
            };
            break;
          case "PointLight":
            t = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new me(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3,
            };
            break;
        }
        return ((i[e.id] = t), t);
      },
    };
  }
  var f_ = 0;
  function p_(i, e) {
    return (
      (e.castShadow ? 2 : 0) -
      (i.castShadow ? 2 : 0) +
      (e.map ? 1 : 0) -
      (i.map ? 1 : 0)
    );
  }
  function m_(i) {
    let e = new u_(),
      t = d_(),
      n = {
        version: 0,
        hash: {
          directionalLength: -1,
          pointLength: -1,
          spotLength: -1,
          rectAreaLength: -1,
          hemiLength: -1,
          numDirectionalShadows: -1,
          numPointShadows: -1,
          numSpotShadows: -1,
          numSpotMaps: -1,
          numLightProbes: -1,
        },
        ambient: [0, 0, 0],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0,
      };
    for (let c = 0; c < 9; c++) n.probe.push(new D());
    let s = new D(),
      r = new ut(),
      a = new ut();
    function o(c) {
      let h = 0,
        u = 0,
        f = 0;
      for (let b = 0; b < 9; b++) n.probe[b].set(0, 0, 0);
      let p = 0,
        g = 0,
        _ = 0,
        m = 0,
        d = 0,
        T = 0,
        S = 0,
        v = 0,
        C = 0,
        E = 0,
        I = 0;
      c.sort(p_);
      for (let b = 0, y = c.length; b < y; b++) {
        let R = c[b],
          O = R.color,
          B = R.intensity,
          H = R.distance,
          X = R.shadow && R.shadow.map ? R.shadow.map.texture : null;
        if (R.isAmbientLight) ((h += O.r * B), (u += O.g * B), (f += O.b * B));
        else if (R.isLightProbe) {
          for (let G = 0; G < 9; G++)
            n.probe[G].addScaledVector(R.sh.coefficients[G], B);
          I++;
        } else if (R.isDirectionalLight) {
          let G = e.get(R);
          if (
            (G.color.copy(R.color).multiplyScalar(R.intensity), R.castShadow)
          ) {
            let ee = R.shadow,
              V = t.get(R);
            ((V.shadowIntensity = ee.intensity),
              (V.shadowBias = ee.bias),
              (V.shadowNormalBias = ee.normalBias),
              (V.shadowRadius = ee.radius),
              (V.shadowMapSize = ee.mapSize),
              (n.directionalShadow[p] = V),
              (n.directionalShadowMap[p] = X),
              (n.directionalShadowMatrix[p] = R.shadow.matrix),
              T++);
          }
          ((n.directional[p] = G), p++);
        } else if (R.isSpotLight) {
          let G = e.get(R);
          (G.position.setFromMatrixPosition(R.matrixWorld),
            G.color.copy(O).multiplyScalar(B),
            (G.distance = H),
            (G.coneCos = Math.cos(R.angle)),
            (G.penumbraCos = Math.cos(R.angle * (1 - R.penumbra))),
            (G.decay = R.decay),
            (n.spot[_] = G));
          let ee = R.shadow;
          if (
            (R.map &&
              ((n.spotLightMap[C] = R.map),
              C++,
              ee.updateMatrices(R),
              R.castShadow && E++),
            (n.spotLightMatrix[_] = ee.matrix),
            R.castShadow)
          ) {
            let V = t.get(R);
            ((V.shadowIntensity = ee.intensity),
              (V.shadowBias = ee.bias),
              (V.shadowNormalBias = ee.normalBias),
              (V.shadowRadius = ee.radius),
              (V.shadowMapSize = ee.mapSize),
              (n.spotShadow[_] = V),
              (n.spotShadowMap[_] = X),
              v++);
          }
          _++;
        } else if (R.isRectAreaLight) {
          let G = e.get(R);
          (G.color.copy(O).multiplyScalar(B),
            G.halfWidth.set(R.width * 0.5, 0, 0),
            G.halfHeight.set(0, R.height * 0.5, 0),
            (n.rectArea[m] = G),
            m++);
        } else if (R.isPointLight) {
          let G = e.get(R);
          if (
            (G.color.copy(R.color).multiplyScalar(R.intensity),
            (G.distance = R.distance),
            (G.decay = R.decay),
            R.castShadow)
          ) {
            let ee = R.shadow,
              V = t.get(R);
            ((V.shadowIntensity = ee.intensity),
              (V.shadowBias = ee.bias),
              (V.shadowNormalBias = ee.normalBias),
              (V.shadowRadius = ee.radius),
              (V.shadowMapSize = ee.mapSize),
              (V.shadowCameraNear = ee.camera.near),
              (V.shadowCameraFar = ee.camera.far),
              (n.pointShadow[g] = V),
              (n.pointShadowMap[g] = X),
              (n.pointShadowMatrix[g] = R.shadow.matrix),
              S++);
          }
          ((n.point[g] = G), g++);
        } else if (R.isHemisphereLight) {
          let G = e.get(R);
          (G.skyColor.copy(R.color).multiplyScalar(B),
            G.groundColor.copy(R.groundColor).multiplyScalar(B),
            (n.hemi[d] = G),
            d++);
        }
      }
      (m > 0 &&
        (i.has("OES_texture_float_linear") === !0
          ? ((n.rectAreaLTC1 = ge.LTC_FLOAT_1),
            (n.rectAreaLTC2 = ge.LTC_FLOAT_2))
          : ((n.rectAreaLTC1 = ge.LTC_HALF_1),
            (n.rectAreaLTC2 = ge.LTC_HALF_2))),
        (n.ambient[0] = h),
        (n.ambient[1] = u),
        (n.ambient[2] = f));
      let L = n.hash;
      (L.directionalLength !== p ||
        L.pointLength !== g ||
        L.spotLength !== _ ||
        L.rectAreaLength !== m ||
        L.hemiLength !== d ||
        L.numDirectionalShadows !== T ||
        L.numPointShadows !== S ||
        L.numSpotShadows !== v ||
        L.numSpotMaps !== C ||
        L.numLightProbes !== I) &&
        ((n.directional.length = p),
        (n.spot.length = _),
        (n.rectArea.length = m),
        (n.point.length = g),
        (n.hemi.length = d),
        (n.directionalShadow.length = T),
        (n.directionalShadowMap.length = T),
        (n.pointShadow.length = S),
        (n.pointShadowMap.length = S),
        (n.spotShadow.length = v),
        (n.spotShadowMap.length = v),
        (n.directionalShadowMatrix.length = T),
        (n.pointShadowMatrix.length = S),
        (n.spotLightMatrix.length = v + C - E),
        (n.spotLightMap.length = C),
        (n.numSpotLightShadowsWithMaps = E),
        (n.numLightProbes = I),
        (L.directionalLength = p),
        (L.pointLength = g),
        (L.spotLength = _),
        (L.rectAreaLength = m),
        (L.hemiLength = d),
        (L.numDirectionalShadows = T),
        (L.numPointShadows = S),
        (L.numSpotShadows = v),
        (L.numSpotMaps = C),
        (L.numLightProbes = I),
        (n.version = f_++));
    }
    function l(c, h) {
      let u = 0,
        f = 0,
        p = 0,
        g = 0,
        _ = 0,
        m = h.matrixWorldInverse;
      for (let d = 0, T = c.length; d < T; d++) {
        let S = c[d];
        if (S.isDirectionalLight) {
          let v = n.directional[u];
          (v.direction.setFromMatrixPosition(S.matrixWorld),
            s.setFromMatrixPosition(S.target.matrixWorld),
            v.direction.sub(s),
            v.direction.transformDirection(m),
            u++);
        } else if (S.isSpotLight) {
          let v = n.spot[p];
          (v.position.setFromMatrixPosition(S.matrixWorld),
            v.position.applyMatrix4(m),
            v.direction.setFromMatrixPosition(S.matrixWorld),
            s.setFromMatrixPosition(S.target.matrixWorld),
            v.direction.sub(s),
            v.direction.transformDirection(m),
            p++);
        } else if (S.isRectAreaLight) {
          let v = n.rectArea[g];
          (v.position.setFromMatrixPosition(S.matrixWorld),
            v.position.applyMatrix4(m),
            a.identity(),
            r.copy(S.matrixWorld),
            r.premultiply(m),
            a.extractRotation(r),
            v.halfWidth.set(S.width * 0.5, 0, 0),
            v.halfHeight.set(0, S.height * 0.5, 0),
            v.halfWidth.applyMatrix4(a),
            v.halfHeight.applyMatrix4(a),
            g++);
        } else if (S.isPointLight) {
          let v = n.point[f];
          (v.position.setFromMatrixPosition(S.matrixWorld),
            v.position.applyMatrix4(m),
            f++);
        } else if (S.isHemisphereLight) {
          let v = n.hemi[_];
          (v.direction.setFromMatrixPosition(S.matrixWorld),
            v.direction.transformDirection(m),
            _++);
        }
      }
    }
    return { setup: o, setupView: l, state: n };
  }
  function md(i) {
    let e = new m_(i),
      t = [],
      n = [];
    function s(h) {
      ((c.camera = h), (t.length = 0), (n.length = 0));
    }
    function r(h) {
      t.push(h);
    }
    function a(h) {
      n.push(h);
    }
    function o() {
      e.setup(t);
    }
    function l(h) {
      e.setupView(t, h);
    }
    let c = {
      lightsArray: t,
      shadowsArray: n,
      camera: null,
      lights: e,
      transmissionRenderTarget: {},
    };
    return {
      init: s,
      state: c,
      setupLights: o,
      setupLightsView: l,
      pushLight: r,
      pushShadow: a,
    };
  }
  function g_(i) {
    let e = new WeakMap();
    function t(s, r = 0) {
      let a = e.get(s),
        o;
      return (
        a === void 0
          ? ((o = new md(i)), e.set(s, [o]))
          : r >= a.length
            ? ((o = new md(i)), a.push(o))
            : (o = a[r]),
        o
      );
    }
    function n() {
      e = new WeakMap();
    }
    return { get: t, dispose: n };
  }
  var __ = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
    x_ = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
  function v_(i, e, t) {
    let n = new Ts(),
      s = new me(),
      r = new me(),
      a = new vt(),
      o = new eo({ depthPacking: Ru }),
      l = new to(),
      c = {},
      h = t.maxTextureSize,
      u = { [Zn]: Nt, [Nt]: Zn, [Pn]: Pn },
      f = new Mn({
        defines: { VSM_SAMPLES: 8 },
        uniforms: {
          shadow_pass: { value: null },
          resolution: { value: new me() },
          radius: { value: 4 },
        },
        vertexShader: __,
        fragmentShader: x_,
      }),
      p = f.clone();
    p.defines.HORIZONTAL_PASS = 1;
    let g = new sn();
    g.setAttribute(
      "position",
      new nn(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3),
    );
    let _ = new Ut(g, f),
      m = this;
    ((this.enabled = !1),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this.type = gc));
    let d = this.type;
    this.render = function (E, I, L) {
      if (
        m.enabled === !1 ||
        (m.autoUpdate === !1 && m.needsUpdate === !1) ||
        E.length === 0
      )
        return;
      let b = i.getRenderTarget(),
        y = i.getActiveCubeFace(),
        R = i.getActiveMipmapLevel(),
        O = i.state;
      (O.setBlending(Kn),
        O.buffers.depth.getReversed() === !0
          ? O.buffers.color.setClear(0, 0, 0, 0)
          : O.buffers.color.setClear(1, 1, 1, 1),
        O.buffers.depth.setTest(!0),
        O.setScissorTest(!1));
      let B = d !== In && this.type === In,
        H = d === In && this.type !== In;
      for (let X = 0, G = E.length; X < G; X++) {
        let ee = E[X],
          V = ee.shadow;
        if (V === void 0) {
          console.warn("THREE.WebGLShadowMap:", ee, "has no shadow.");
          continue;
        }
        if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
        s.copy(V.mapSize);
        let he = V.getFrameExtents();
        if (
          (s.multiply(he),
          r.copy(V.mapSize),
          (s.x > h || s.y > h) &&
            (s.x > h &&
              ((r.x = Math.floor(h / he.x)),
              (s.x = r.x * he.x),
              (V.mapSize.x = r.x)),
            s.y > h &&
              ((r.y = Math.floor(h / he.y)),
              (s.y = r.y * he.y),
              (V.mapSize.y = r.y))),
          V.map === null || B === !0 || H === !0)
        ) {
          let _e = this.type !== In ? { minFilter: un, magFilter: un } : {};
          (V.map !== null && V.map.dispose(),
            (V.map = new An(s.x, s.y, _e)),
            (V.map.texture.name = ee.name + ".shadowMap"),
            V.camera.updateProjectionMatrix());
        }
        (i.setRenderTarget(V.map), i.clear());
        let ue = V.getViewportCount();
        for (let _e = 0; _e < ue; _e++) {
          let Be = V.getViewport(_e);
          (a.set(r.x * Be.x, r.y * Be.y, r.x * Be.z, r.y * Be.w),
            O.viewport(a),
            V.updateMatrices(ee, _e),
            (n = V.getFrustum()),
            v(I, L, V.camera, ee, this.type));
        }
        (V.isPointLightShadow !== !0 && this.type === In && T(V, L),
          (V.needsUpdate = !1));
      }
      ((d = this.type), (m.needsUpdate = !1), i.setRenderTarget(b, y, R));
    };
    function T(E, I) {
      let L = e.update(_);
      (f.defines.VSM_SAMPLES !== E.blurSamples &&
        ((f.defines.VSM_SAMPLES = E.blurSamples),
        (p.defines.VSM_SAMPLES = E.blurSamples),
        (f.needsUpdate = !0),
        (p.needsUpdate = !0)),
        E.mapPass === null && (E.mapPass = new An(s.x, s.y)),
        (f.uniforms.shadow_pass.value = E.map.texture),
        (f.uniforms.resolution.value = E.mapSize),
        (f.uniforms.radius.value = E.radius),
        i.setRenderTarget(E.mapPass),
        i.clear(),
        i.renderBufferDirect(I, null, L, f, _, null),
        (p.uniforms.shadow_pass.value = E.mapPass.texture),
        (p.uniforms.resolution.value = E.mapSize),
        (p.uniforms.radius.value = E.radius),
        i.setRenderTarget(E.map),
        i.clear(),
        i.renderBufferDirect(I, null, L, p, _, null));
    }
    function S(E, I, L, b) {
      let y = null,
        R =
          L.isPointLight === !0
            ? E.customDistanceMaterial
            : E.customDepthMaterial;
      if (R !== void 0) y = R;
      else if (
        ((y = L.isPointLight === !0 ? l : o),
        (i.localClippingEnabled &&
          I.clipShadows === !0 &&
          Array.isArray(I.clippingPlanes) &&
          I.clippingPlanes.length !== 0) ||
          (I.displacementMap && I.displacementScale !== 0) ||
          (I.alphaMap && I.alphaTest > 0) ||
          (I.map && I.alphaTest > 0) ||
          I.alphaToCoverage === !0)
      ) {
        let O = y.uuid,
          B = I.uuid,
          H = c[O];
        H === void 0 && ((H = {}), (c[O] = H));
        let X = H[B];
        (X === void 0 &&
          ((X = y.clone()), (H[B] = X), I.addEventListener("dispose", C)),
          (y = X));
      }
      if (
        ((y.visible = I.visible),
        (y.wireframe = I.wireframe),
        b === In
          ? (y.side = I.shadowSide !== null ? I.shadowSide : I.side)
          : (y.side = I.shadowSide !== null ? I.shadowSide : u[I.side]),
        (y.alphaMap = I.alphaMap),
        (y.alphaTest = I.alphaToCoverage === !0 ? 0.5 : I.alphaTest),
        (y.map = I.map),
        (y.clipShadows = I.clipShadows),
        (y.clippingPlanes = I.clippingPlanes),
        (y.clipIntersection = I.clipIntersection),
        (y.displacementMap = I.displacementMap),
        (y.displacementScale = I.displacementScale),
        (y.displacementBias = I.displacementBias),
        (y.wireframeLinewidth = I.wireframeLinewidth),
        (y.linewidth = I.linewidth),
        L.isPointLight === !0 && y.isMeshDistanceMaterial === !0)
      ) {
        let O = i.properties.get(y);
        O.light = L;
      }
      return y;
    }
    function v(E, I, L, b, y) {
      if (E.visible === !1) return;
      if (
        E.layers.test(I.layers) &&
        (E.isMesh || E.isLine || E.isPoints) &&
        (E.castShadow || (E.receiveShadow && y === In)) &&
        (!E.frustumCulled || n.intersectsObject(E))
      ) {
        E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, E.matrixWorld);
        let B = e.update(E),
          H = E.material;
        if (Array.isArray(H)) {
          let X = B.groups;
          for (let G = 0, ee = X.length; G < ee; G++) {
            let V = X[G],
              he = H[V.materialIndex];
            if (he && he.visible) {
              let ue = S(E, he, b, y);
              (E.onBeforeShadow(i, E, I, L, B, ue, V),
                i.renderBufferDirect(L, null, B, ue, E, V),
                E.onAfterShadow(i, E, I, L, B, ue, V));
            }
          }
        } else if (H.visible) {
          let X = S(E, H, b, y);
          (E.onBeforeShadow(i, E, I, L, B, X, null),
            i.renderBufferDirect(L, null, B, X, E, null),
            E.onAfterShadow(i, E, I, L, B, X, null));
        }
      }
      let O = E.children;
      for (let B = 0, H = O.length; B < H; B++) v(O[B], I, L, b, y);
    }
    function C(E) {
      E.target.removeEventListener("dispose", C);
      for (let L in c) {
        let b = c[L],
          y = E.target.uuid;
        y in b && (b[y].dispose(), delete b[y]);
      }
    }
  }
  var y_ = {
    [po]: mo,
    [go]: vo,
    [_o]: yo,
    [Di]: xo,
    [mo]: po,
    [vo]: go,
    [yo]: _o,
    [xo]: Di,
  };
  function M_(i, e) {
    function t() {
      let P = !1,
        oe = new vt(),
        pe = null,
        we = new vt(0, 0, 0, 0);
      return {
        setMask: function (re) {
          pe !== re && !P && (i.colorMask(re, re, re, re), (pe = re));
        },
        setLocked: function (re) {
          P = re;
        },
        setClear: function (re, K, Ce, Ge, ht) {
          (ht === !0 && ((re *= Ge), (K *= Ge), (Ce *= Ge)),
            oe.set(re, K, Ce, Ge),
            we.equals(oe) === !1 && (i.clearColor(re, K, Ce, Ge), we.copy(oe)));
        },
        reset: function () {
          ((P = !1), (pe = null), we.set(-1, 0, 0, 0));
        },
      };
    }
    function n() {
      let P = !1,
        oe = !1,
        pe = null,
        we = null,
        re = null;
      return {
        setReversed: function (K) {
          if (oe !== K) {
            let Ce = e.get("EXT_clip_control");
            (K
              ? Ce.clipControlEXT(Ce.LOWER_LEFT_EXT, Ce.ZERO_TO_ONE_EXT)
              : Ce.clipControlEXT(
                  Ce.LOWER_LEFT_EXT,
                  Ce.NEGATIVE_ONE_TO_ONE_EXT,
                ),
              (oe = K));
            let Ge = re;
            ((re = null), this.setClear(Ge));
          }
        },
        getReversed: function () {
          return oe;
        },
        setTest: function (K) {
          K ? Q(i.DEPTH_TEST) : ye(i.DEPTH_TEST);
        },
        setMask: function (K) {
          pe !== K && !P && (i.depthMask(K), (pe = K));
        },
        setFunc: function (K) {
          if ((oe && (K = y_[K]), we !== K)) {
            switch (K) {
              case po:
                i.depthFunc(i.NEVER);
                break;
              case mo:
                i.depthFunc(i.ALWAYS);
                break;
              case go:
                i.depthFunc(i.LESS);
                break;
              case Di:
                i.depthFunc(i.LEQUAL);
                break;
              case _o:
                i.depthFunc(i.EQUAL);
                break;
              case xo:
                i.depthFunc(i.GEQUAL);
                break;
              case vo:
                i.depthFunc(i.GREATER);
                break;
              case yo:
                i.depthFunc(i.NOTEQUAL);
                break;
              default:
                i.depthFunc(i.LEQUAL);
            }
            we = K;
          }
        },
        setLocked: function (K) {
          P = K;
        },
        setClear: function (K) {
          re !== K && (oe && (K = 1 - K), i.clearDepth(K), (re = K));
        },
        reset: function () {
          ((P = !1), (pe = null), (we = null), (re = null), (oe = !1));
        },
      };
    }
    function s() {
      let P = !1,
        oe = null,
        pe = null,
        we = null,
        re = null,
        K = null,
        Ce = null,
        Ge = null,
        ht = null;
      return {
        setTest: function (it) {
          P || (it ? Q(i.STENCIL_TEST) : ye(i.STENCIL_TEST));
        },
        setMask: function (it) {
          oe !== it && !P && (i.stencilMask(it), (oe = it));
        },
        setFunc: function (it, zn, Tn) {
          (pe !== it || we !== zn || re !== Tn) &&
            (i.stencilFunc(it, zn, Tn), (pe = it), (we = zn), (re = Tn));
        },
        setOp: function (it, zn, Tn) {
          (K !== it || Ce !== zn || Ge !== Tn) &&
            (i.stencilOp(it, zn, Tn), (K = it), (Ce = zn), (Ge = Tn));
        },
        setLocked: function (it) {
          P = it;
        },
        setClear: function (it) {
          ht !== it && (i.clearStencil(it), (ht = it));
        },
        reset: function () {
          ((P = !1),
            (oe = null),
            (pe = null),
            (we = null),
            (re = null),
            (K = null),
            (Ce = null),
            (Ge = null),
            (ht = null));
        },
      };
    }
    let r = new t(),
      a = new n(),
      o = new s(),
      l = new WeakMap(),
      c = new WeakMap(),
      h = {},
      u = {},
      f = new WeakMap(),
      p = [],
      g = null,
      _ = !1,
      m = null,
      d = null,
      T = null,
      S = null,
      v = null,
      C = null,
      E = null,
      I = new Ze(0, 0, 0),
      L = 0,
      b = !1,
      y = null,
      R = null,
      O = null,
      B = null,
      H = null,
      X = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
      G = !1,
      ee = 0,
      V = i.getParameter(i.VERSION);
    V.indexOf("WebGL") !== -1
      ? ((ee = parseFloat(/^WebGL (\d)/.exec(V)[1])), (G = ee >= 1))
      : V.indexOf("OpenGL ES") !== -1 &&
        ((ee = parseFloat(/^OpenGL ES (\d)/.exec(V)[1])), (G = ee >= 2));
    let he = null,
      ue = {},
      _e = i.getParameter(i.SCISSOR_BOX),
      Be = i.getParameter(i.VIEWPORT),
      Je = new vt().fromArray(_e),
      et = new vt().fromArray(Be);
    function Ke(P, oe, pe, we) {
      let re = new Uint8Array(4),
        K = i.createTexture();
      (i.bindTexture(P, K),
        i.texParameteri(P, i.TEXTURE_MIN_FILTER, i.NEAREST),
        i.texParameteri(P, i.TEXTURE_MAG_FILTER, i.NEAREST));
      for (let Ce = 0; Ce < pe; Ce++)
        P === i.TEXTURE_3D || P === i.TEXTURE_2D_ARRAY
          ? i.texImage3D(
              oe,
              0,
              i.RGBA,
              1,
              1,
              we,
              0,
              i.RGBA,
              i.UNSIGNED_BYTE,
              re,
            )
          : i.texImage2D(
              oe + Ce,
              0,
              i.RGBA,
              1,
              1,
              0,
              i.RGBA,
              i.UNSIGNED_BYTE,
              re,
            );
      return K;
    }
    let Y = {};
    ((Y[i.TEXTURE_2D] = Ke(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
      (Y[i.TEXTURE_CUBE_MAP] = Ke(
        i.TEXTURE_CUBE_MAP,
        i.TEXTURE_CUBE_MAP_POSITIVE_X,
        6,
      )),
      (Y[i.TEXTURE_2D_ARRAY] = Ke(
        i.TEXTURE_2D_ARRAY,
        i.TEXTURE_2D_ARRAY,
        1,
        1,
      )),
      (Y[i.TEXTURE_3D] = Ke(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
      r.setClear(0, 0, 0, 1),
      a.setClear(1),
      o.setClear(0),
      Q(i.DEPTH_TEST),
      a.setFunc(Di),
      J(!1),
      Z(mc),
      Q(i.CULL_FACE),
      ne(Kn));
    function Q(P) {
      h[P] !== !0 && (i.enable(P), (h[P] = !0));
    }
    function ye(P) {
      h[P] !== !1 && (i.disable(P), (h[P] = !1));
    }
    function Ie(P, oe) {
      return u[P] !== oe
        ? (i.bindFramebuffer(P, oe),
          (u[P] = oe),
          P === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = oe),
          P === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = oe),
          !0)
        : !1;
    }
    function Se(P, oe) {
      let pe = p,
        we = !1;
      if (P) {
        ((pe = f.get(oe)), pe === void 0 && ((pe = []), f.set(oe, pe)));
        let re = P.textures;
        if (pe.length !== re.length || pe[0] !== i.COLOR_ATTACHMENT0) {
          for (let K = 0, Ce = re.length; K < Ce; K++)
            pe[K] = i.COLOR_ATTACHMENT0 + K;
          ((pe.length = re.length), (we = !0));
        }
      } else pe[0] !== i.BACK && ((pe[0] = i.BACK), (we = !0));
      we && i.drawBuffers(pe);
    }
    function $e(P) {
      return g !== P ? (i.useProgram(P), (g = P), !0) : !1;
    }
    let ot = {
      [ci]: i.FUNC_ADD,
      [tu]: i.FUNC_SUBTRACT,
      [nu]: i.FUNC_REVERSE_SUBTRACT,
    };
    ((ot[iu] = i.MIN), (ot[su] = i.MAX));
    let A = {
      [ru]: i.ZERO,
      [au]: i.ONE,
      [ou]: i.SRC_COLOR,
      [Na]: i.SRC_ALPHA,
      [fu]: i.SRC_ALPHA_SATURATE,
      [uu]: i.DST_COLOR,
      [cu]: i.DST_ALPHA,
      [lu]: i.ONE_MINUS_SRC_COLOR,
      [Fa]: i.ONE_MINUS_SRC_ALPHA,
      [du]: i.ONE_MINUS_DST_COLOR,
      [hu]: i.ONE_MINUS_DST_ALPHA,
      [pu]: i.CONSTANT_COLOR,
      [mu]: i.ONE_MINUS_CONSTANT_COLOR,
      [gu]: i.CONSTANT_ALPHA,
      [_u]: i.ONE_MINUS_CONSTANT_ALPHA,
    };
    function ne(P, oe, pe, we, re, K, Ce, Ge, ht, it) {
      if (P === Kn) {
        _ === !0 && (ye(i.BLEND), (_ = !1));
        return;
      }
      if ((_ === !1 && (Q(i.BLEND), (_ = !0)), P !== eu)) {
        if (P !== m || it !== b) {
          if (
            ((d !== ci || v !== ci) &&
              (i.blendEquation(i.FUNC_ADD), (d = ci), (v = ci)),
            it)
          )
            switch (P) {
              case Li:
                i.blendFuncSeparate(
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                );
                break;
              case _c:
                i.blendFunc(i.ONE, i.ONE);
                break;
              case xc:
                i.blendFuncSeparate(
                  i.ZERO,
                  i.ONE_MINUS_SRC_COLOR,
                  i.ZERO,
                  i.ONE,
                );
                break;
              case vc:
                i.blendFuncSeparate(
                  i.DST_COLOR,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ZERO,
                  i.ONE,
                );
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", P);
                break;
            }
          else
            switch (P) {
              case Li:
                i.blendFuncSeparate(
                  i.SRC_ALPHA,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                );
                break;
              case _c:
                i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
                break;
              case xc:
                console.error(
                  "THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true",
                );
                break;
              case vc:
                console.error(
                  "THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true",
                );
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", P);
                break;
            }
          ((T = null),
            (S = null),
            (C = null),
            (E = null),
            I.set(0, 0, 0),
            (L = 0),
            (m = P),
            (b = it));
        }
        return;
      }
      ((re = re || oe),
        (K = K || pe),
        (Ce = Ce || we),
        (oe !== d || re !== v) &&
          (i.blendEquationSeparate(ot[oe], ot[re]), (d = oe), (v = re)),
        (pe !== T || we !== S || K !== C || Ce !== E) &&
          (i.blendFuncSeparate(A[pe], A[we], A[K], A[Ce]),
          (T = pe),
          (S = we),
          (C = K),
          (E = Ce)),
        (Ge.equals(I) === !1 || ht !== L) &&
          (i.blendColor(Ge.r, Ge.g, Ge.b, ht), I.copy(Ge), (L = ht)),
        (m = P),
        (b = !1));
    }
    function $(P, oe) {
      P.side === Pn ? ye(i.CULL_FACE) : Q(i.CULL_FACE);
      let pe = P.side === Nt;
      (oe && (pe = !pe),
        J(pe),
        P.blending === Li && P.transparent === !1
          ? ne(Kn)
          : ne(
              P.blending,
              P.blendEquation,
              P.blendSrc,
              P.blendDst,
              P.blendEquationAlpha,
              P.blendSrcAlpha,
              P.blendDstAlpha,
              P.blendColor,
              P.blendAlpha,
              P.premultipliedAlpha,
            ),
        a.setFunc(P.depthFunc),
        a.setTest(P.depthTest),
        a.setMask(P.depthWrite),
        r.setMask(P.colorWrite));
      let we = P.stencilWrite;
      (o.setTest(we),
        we &&
          (o.setMask(P.stencilWriteMask),
          o.setFunc(P.stencilFunc, P.stencilRef, P.stencilFuncMask),
          o.setOp(P.stencilFail, P.stencilZFail, P.stencilZPass)),
        ie(P.polygonOffset, P.polygonOffsetFactor, P.polygonOffsetUnits),
        P.alphaToCoverage === !0
          ? Q(i.SAMPLE_ALPHA_TO_COVERAGE)
          : ye(i.SAMPLE_ALPHA_TO_COVERAGE));
    }
    function J(P) {
      y !== P && (P ? i.frontFace(i.CW) : i.frontFace(i.CCW), (y = P));
    }
    function Z(P) {
      (P !== jh
        ? (Q(i.CULL_FACE),
          P !== R &&
            (P === mc
              ? i.cullFace(i.BACK)
              : P === Qh
                ? i.cullFace(i.FRONT)
                : i.cullFace(i.FRONT_AND_BACK)))
        : ye(i.CULL_FACE),
        (R = P));
    }
    function de(P) {
      P !== O && (G && i.lineWidth(P), (O = P));
    }
    function ie(P, oe, pe) {
      P
        ? (Q(i.POLYGON_OFFSET_FILL),
          (B !== oe || H !== pe) &&
            (i.polygonOffset(oe, pe), (B = oe), (H = pe)))
        : ye(i.POLYGON_OFFSET_FILL);
    }
    function fe(P) {
      P ? Q(i.SCISSOR_TEST) : ye(i.SCISSOR_TEST);
    }
    function He(P) {
      (P === void 0 && (P = i.TEXTURE0 + X - 1),
        he !== P && (i.activeTexture(P), (he = P)));
    }
    function ke(P, oe, pe) {
      pe === void 0 && (he === null ? (pe = i.TEXTURE0 + X - 1) : (pe = he));
      let we = ue[pe];
      (we === void 0 &&
        ((we = { type: void 0, texture: void 0 }), (ue[pe] = we)),
        (we.type !== P || we.texture !== oe) &&
          (he !== pe && (i.activeTexture(pe), (he = pe)),
          i.bindTexture(P, oe || Y[P]),
          (we.type = P),
          (we.texture = oe)));
    }
    function w() {
      let P = ue[he];
      P !== void 0 &&
        P.type !== void 0 &&
        (i.bindTexture(P.type, null), (P.type = void 0), (P.texture = void 0));
    }
    function x() {
      try {
        i.compressedTexImage2D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function F() {
      try {
        i.compressedTexImage3D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function W() {
      try {
        i.texSubImage2D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function te() {
      try {
        i.texSubImage3D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function q() {
      try {
        i.compressedTexSubImage2D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function Re() {
      try {
        i.compressedTexSubImage3D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function ce() {
      try {
        i.texStorage2D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function Ee() {
      try {
        i.texStorage3D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function Ae() {
      try {
        i.texImage2D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function se() {
      try {
        i.texImage3D(...arguments);
      } catch (P) {
        console.error("THREE.WebGLState:", P);
      }
    }
    function Me(P) {
      Je.equals(P) === !1 && (i.scissor(P.x, P.y, P.z, P.w), Je.copy(P));
    }
    function Oe(P) {
      et.equals(P) === !1 && (i.viewport(P.x, P.y, P.z, P.w), et.copy(P));
    }
    function Pe(P, oe) {
      let pe = c.get(oe);
      pe === void 0 && ((pe = new WeakMap()), c.set(oe, pe));
      let we = pe.get(P);
      we === void 0 &&
        ((we = i.getUniformBlockIndex(oe, P.name)), pe.set(P, we));
    }
    function xe(P, oe) {
      let we = c.get(oe).get(P);
      l.get(oe) !== we &&
        (i.uniformBlockBinding(oe, we, P.__bindingPointIndex), l.set(oe, we));
    }
    function Xe() {
      (i.disable(i.BLEND),
        i.disable(i.CULL_FACE),
        i.disable(i.DEPTH_TEST),
        i.disable(i.POLYGON_OFFSET_FILL),
        i.disable(i.SCISSOR_TEST),
        i.disable(i.STENCIL_TEST),
        i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
        i.blendEquation(i.FUNC_ADD),
        i.blendFunc(i.ONE, i.ZERO),
        i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
        i.blendColor(0, 0, 0, 0),
        i.colorMask(!0, !0, !0, !0),
        i.clearColor(0, 0, 0, 0),
        i.depthMask(!0),
        i.depthFunc(i.LESS),
        a.setReversed(!1),
        i.clearDepth(1),
        i.stencilMask(4294967295),
        i.stencilFunc(i.ALWAYS, 0, 4294967295),
        i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
        i.clearStencil(0),
        i.cullFace(i.BACK),
        i.frontFace(i.CCW),
        i.polygonOffset(0, 0),
        i.activeTexture(i.TEXTURE0),
        i.bindFramebuffer(i.FRAMEBUFFER, null),
        i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
        i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
        i.useProgram(null),
        i.lineWidth(1),
        i.scissor(0, 0, i.canvas.width, i.canvas.height),
        i.viewport(0, 0, i.canvas.width, i.canvas.height),
        (h = {}),
        (he = null),
        (ue = {}),
        (u = {}),
        (f = new WeakMap()),
        (p = []),
        (g = null),
        (_ = !1),
        (m = null),
        (d = null),
        (T = null),
        (S = null),
        (v = null),
        (C = null),
        (E = null),
        (I = new Ze(0, 0, 0)),
        (L = 0),
        (b = !1),
        (y = null),
        (R = null),
        (O = null),
        (B = null),
        (H = null),
        Je.set(0, 0, i.canvas.width, i.canvas.height),
        et.set(0, 0, i.canvas.width, i.canvas.height),
        r.reset(),
        a.reset(),
        o.reset());
    }
    return {
      buffers: { color: r, depth: a, stencil: o },
      enable: Q,
      disable: ye,
      bindFramebuffer: Ie,
      drawBuffers: Se,
      useProgram: $e,
      setBlending: ne,
      setMaterial: $,
      setFlipSided: J,
      setCullFace: Z,
      setLineWidth: de,
      setPolygonOffset: ie,
      setScissorTest: fe,
      activeTexture: He,
      bindTexture: ke,
      unbindTexture: w,
      compressedTexImage2D: x,
      compressedTexImage3D: F,
      texImage2D: Ae,
      texImage3D: se,
      updateUBOMapping: Pe,
      uniformBlockBinding: xe,
      texStorage2D: ce,
      texStorage3D: Ee,
      texSubImage2D: W,
      texSubImage3D: te,
      compressedTexSubImage2D: q,
      compressedTexSubImage3D: Re,
      scissor: Me,
      viewport: Oe,
      reset: Xe,
    };
  }
  function S_(i, e, t, n, s, r, a) {
    let o = e.has("WEBGL_multisampled_render_to_texture")
        ? e.get("WEBGL_multisampled_render_to_texture")
        : null,
      l =
        typeof navigator > "u"
          ? !1
          : /OculusBrowser/g.test(navigator.userAgent),
      c = new me(),
      h = new WeakMap(),
      u,
      f = new WeakMap(),
      p = !1;
    try {
      p =
        typeof OffscreenCanvas < "u" &&
        new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {}
    function g(w, x) {
      return p ? new OffscreenCanvas(w, x) : lr("canvas");
    }
    function _(w, x, F) {
      let W = 1,
        te = ke(w);
      if (
        ((te.width > F || te.height > F) &&
          (W = F / Math.max(te.width, te.height)),
        W < 1)
      )
        if (
          (typeof HTMLImageElement < "u" && w instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && w instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && w instanceof ImageBitmap) ||
          (typeof VideoFrame < "u" && w instanceof VideoFrame)
        ) {
          let q = Math.floor(W * te.width),
            Re = Math.floor(W * te.height);
          u === void 0 && (u = g(q, Re));
          let ce = x ? g(q, Re) : u;
          return (
            (ce.width = q),
            (ce.height = Re),
            ce.getContext("2d").drawImage(w, 0, 0, q, Re),
            console.warn(
              "THREE.WebGLRenderer: Texture has been resized from (" +
                te.width +
                "x" +
                te.height +
                ") to (" +
                q +
                "x" +
                Re +
                ").",
            ),
            ce
          );
        } else
          return (
            "data" in w &&
              console.warn(
                "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                  te.width +
                  "x" +
                  te.height +
                  ").",
              ),
            w
          );
      return w;
    }
    function m(w) {
      return w.generateMipmaps;
    }
    function d(w) {
      i.generateMipmap(w);
    }
    function T(w) {
      return w.isWebGLCubeRenderTarget
        ? i.TEXTURE_CUBE_MAP
        : w.isWebGL3DRenderTarget
          ? i.TEXTURE_3D
          : w.isWebGLArrayRenderTarget || w.isCompressedArrayTexture
            ? i.TEXTURE_2D_ARRAY
            : i.TEXTURE_2D;
    }
    function S(w, x, F, W, te = !1) {
      if (w !== null) {
        if (i[w] !== void 0) return i[w];
        console.warn(
          "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
            w +
            "'",
        );
      }
      let q = x;
      if (
        (x === i.RED &&
          (F === i.FLOAT && (q = i.R32F),
          F === i.HALF_FLOAT && (q = i.R16F),
          F === i.UNSIGNED_BYTE && (q = i.R8)),
        x === i.RED_INTEGER &&
          (F === i.UNSIGNED_BYTE && (q = i.R8UI),
          F === i.UNSIGNED_SHORT && (q = i.R16UI),
          F === i.UNSIGNED_INT && (q = i.R32UI),
          F === i.BYTE && (q = i.R8I),
          F === i.SHORT && (q = i.R16I),
          F === i.INT && (q = i.R32I)),
        x === i.RG &&
          (F === i.FLOAT && (q = i.RG32F),
          F === i.HALF_FLOAT && (q = i.RG16F),
          F === i.UNSIGNED_BYTE && (q = i.RG8)),
        x === i.RG_INTEGER &&
          (F === i.UNSIGNED_BYTE && (q = i.RG8UI),
          F === i.UNSIGNED_SHORT && (q = i.RG16UI),
          F === i.UNSIGNED_INT && (q = i.RG32UI),
          F === i.BYTE && (q = i.RG8I),
          F === i.SHORT && (q = i.RG16I),
          F === i.INT && (q = i.RG32I)),
        x === i.RGB_INTEGER &&
          (F === i.UNSIGNED_BYTE && (q = i.RGB8UI),
          F === i.UNSIGNED_SHORT && (q = i.RGB16UI),
          F === i.UNSIGNED_INT && (q = i.RGB32UI),
          F === i.BYTE && (q = i.RGB8I),
          F === i.SHORT && (q = i.RGB16I),
          F === i.INT && (q = i.RGB32I)),
        x === i.RGBA_INTEGER &&
          (F === i.UNSIGNED_BYTE && (q = i.RGBA8UI),
          F === i.UNSIGNED_SHORT && (q = i.RGBA16UI),
          F === i.UNSIGNED_INT && (q = i.RGBA32UI),
          F === i.BYTE && (q = i.RGBA8I),
          F === i.SHORT && (q = i.RGBA16I),
          F === i.INT && (q = i.RGBA32I)),
        x === i.RGB &&
          (F === i.UNSIGNED_INT_5_9_9_9_REV && (q = i.RGB9_E5),
          F === i.UNSIGNED_INT_10F_11F_11F_REV && (q = i.R11F_G11F_B10F)),
        x === i.RGBA)
      ) {
        let Re = te ? ar : tt.getTransfer(W);
        (F === i.FLOAT && (q = i.RGBA32F),
          F === i.HALF_FLOAT && (q = i.RGBA16F),
          F === i.UNSIGNED_BYTE && (q = Re === rt ? i.SRGB8_ALPHA8 : i.RGBA8),
          F === i.UNSIGNED_SHORT_4_4_4_4 && (q = i.RGBA4),
          F === i.UNSIGNED_SHORT_5_5_5_1 && (q = i.RGB5_A1));
      }
      return (
        (q === i.R16F ||
          q === i.R32F ||
          q === i.RG16F ||
          q === i.RG32F ||
          q === i.RGBA16F ||
          q === i.RGBA32F) &&
          e.get("EXT_color_buffer_float"),
        q
      );
    }
    function v(w, x) {
      let F;
      return (
        w
          ? x === null || x === mi || x === Ds
            ? (F = i.DEPTH24_STENCIL8)
            : x === Ln
              ? (F = i.DEPTH32F_STENCIL8)
              : x === Ps &&
                ((F = i.DEPTH24_STENCIL8),
                console.warn(
                  "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
                ))
          : x === null || x === mi || x === Ds
            ? (F = i.DEPTH_COMPONENT24)
            : x === Ln
              ? (F = i.DEPTH_COMPONENT32F)
              : x === Ps && (F = i.DEPTH_COMPONENT16),
        F
      );
    }
    function C(w, x) {
      return m(w) === !0 ||
        (w.isFramebufferTexture && w.minFilter !== un && w.minFilter !== vn)
        ? Math.log2(Math.max(x.width, x.height)) + 1
        : w.mipmaps !== void 0 && w.mipmaps.length > 0
          ? w.mipmaps.length
          : w.isCompressedTexture && Array.isArray(w.image)
            ? x.mipmaps.length
            : 1;
    }
    function E(w) {
      let x = w.target;
      (x.removeEventListener("dispose", E),
        L(x),
        x.isVideoTexture && h.delete(x));
    }
    function I(w) {
      let x = w.target;
      (x.removeEventListener("dispose", I), y(x));
    }
    function L(w) {
      let x = n.get(w);
      if (x.__webglInit === void 0) return;
      let F = w.source,
        W = f.get(F);
      if (W) {
        let te = W[x.__cacheKey];
        (te.usedTimes--,
          te.usedTimes === 0 && b(w),
          Object.keys(W).length === 0 && f.delete(F));
      }
      n.remove(w);
    }
    function b(w) {
      let x = n.get(w);
      i.deleteTexture(x.__webglTexture);
      let F = w.source,
        W = f.get(F);
      (delete W[x.__cacheKey], a.memory.textures--);
    }
    function y(w) {
      let x = n.get(w);
      if (
        (w.depthTexture && (w.depthTexture.dispose(), n.remove(w.depthTexture)),
        w.isWebGLCubeRenderTarget)
      )
        for (let W = 0; W < 6; W++) {
          if (Array.isArray(x.__webglFramebuffer[W]))
            for (let te = 0; te < x.__webglFramebuffer[W].length; te++)
              i.deleteFramebuffer(x.__webglFramebuffer[W][te]);
          else i.deleteFramebuffer(x.__webglFramebuffer[W]);
          x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[W]);
        }
      else {
        if (Array.isArray(x.__webglFramebuffer))
          for (let W = 0; W < x.__webglFramebuffer.length; W++)
            i.deleteFramebuffer(x.__webglFramebuffer[W]);
        else i.deleteFramebuffer(x.__webglFramebuffer);
        if (
          (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer),
          x.__webglMultisampledFramebuffer &&
            i.deleteFramebuffer(x.__webglMultisampledFramebuffer),
          x.__webglColorRenderbuffer)
        )
          for (let W = 0; W < x.__webglColorRenderbuffer.length; W++)
            x.__webglColorRenderbuffer[W] &&
              i.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);
        x.__webglDepthRenderbuffer &&
          i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
      }
      let F = w.textures;
      for (let W = 0, te = F.length; W < te; W++) {
        let q = n.get(F[W]);
        (q.__webglTexture &&
          (i.deleteTexture(q.__webglTexture), a.memory.textures--),
          n.remove(F[W]));
      }
      n.remove(w);
    }
    let R = 0;
    function O() {
      R = 0;
    }
    function B() {
      let w = R;
      return (
        w >= s.maxTextures &&
          console.warn(
            "THREE.WebGLTextures: Trying to use " +
              w +
              " texture units while this GPU supports only " +
              s.maxTextures,
          ),
        (R += 1),
        w
      );
    }
    function H(w) {
      let x = [];
      return (
        x.push(w.wrapS),
        x.push(w.wrapT),
        x.push(w.wrapR || 0),
        x.push(w.magFilter),
        x.push(w.minFilter),
        x.push(w.anisotropy),
        x.push(w.internalFormat),
        x.push(w.format),
        x.push(w.type),
        x.push(w.generateMipmaps),
        x.push(w.premultiplyAlpha),
        x.push(w.flipY),
        x.push(w.unpackAlignment),
        x.push(w.colorSpace),
        x.join()
      );
    }
    function X(w, x) {
      let F = n.get(w);
      if (
        (w.isVideoTexture && fe(w),
        w.isRenderTargetTexture === !1 &&
          w.isExternalTexture !== !0 &&
          w.version > 0 &&
          F.__version !== w.version)
      ) {
        let W = w.image;
        if (W === null)
          console.warn(
            "THREE.WebGLRenderer: Texture marked for update but no image data found.",
          );
        else if (W.complete === !1)
          console.warn(
            "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
          );
        else {
          Y(F, w, x);
          return;
        }
      } else
        w.isExternalTexture &&
          (F.__webglTexture = w.sourceTexture ? w.sourceTexture : null);
      t.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + x);
    }
    function G(w, x) {
      let F = n.get(w);
      if (
        w.isRenderTargetTexture === !1 &&
        w.version > 0 &&
        F.__version !== w.version
      ) {
        Y(F, w, x);
        return;
      }
      t.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + x);
    }
    function ee(w, x) {
      let F = n.get(w);
      if (
        w.isRenderTargetTexture === !1 &&
        w.version > 0 &&
        F.__version !== w.version
      ) {
        Y(F, w, x);
        return;
      }
      t.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + x);
    }
    function V(w, x) {
      let F = n.get(w);
      if (w.version > 0 && F.__version !== w.version) {
        Q(F, w, x);
        return;
      }
      t.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + x);
    }
    let he = { [_s]: i.REPEAT, [li]: i.CLAMP_TO_EDGE, [Oa]: i.MIRRORED_REPEAT },
      ue = {
        [un]: i.NEAREST,
        [Au]: i.NEAREST_MIPMAP_NEAREST,
        [Or]: i.NEAREST_MIPMAP_LINEAR,
        [vn]: i.LINEAR,
        [bo]: i.LINEAR_MIPMAP_NEAREST,
        [pi]: i.LINEAR_MIPMAP_LINEAR,
      },
      _e = {
        [Pu]: i.NEVER,
        [Ou]: i.ALWAYS,
        [Lu]: i.LESS,
        [Pc]: i.LEQUAL,
        [Du]: i.EQUAL,
        [Fu]: i.GEQUAL,
        [Uu]: i.GREATER,
        [Nu]: i.NOTEQUAL,
      };
    function Be(w, x) {
      if (
        (x.type === Ln &&
          e.has("OES_texture_float_linear") === !1 &&
          (x.magFilter === vn ||
            x.magFilter === bo ||
            x.magFilter === Or ||
            x.magFilter === pi ||
            x.minFilter === vn ||
            x.minFilter === bo ||
            x.minFilter === Or ||
            x.minFilter === pi) &&
          console.warn(
            "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
          ),
        i.texParameteri(w, i.TEXTURE_WRAP_S, he[x.wrapS]),
        i.texParameteri(w, i.TEXTURE_WRAP_T, he[x.wrapT]),
        (w === i.TEXTURE_3D || w === i.TEXTURE_2D_ARRAY) &&
          i.texParameteri(w, i.TEXTURE_WRAP_R, he[x.wrapR]),
        i.texParameteri(w, i.TEXTURE_MAG_FILTER, ue[x.magFilter]),
        i.texParameteri(w, i.TEXTURE_MIN_FILTER, ue[x.minFilter]),
        x.compareFunction &&
          (i.texParameteri(w, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
          i.texParameteri(w, i.TEXTURE_COMPARE_FUNC, _e[x.compareFunction])),
        e.has("EXT_texture_filter_anisotropic") === !0)
      ) {
        if (
          x.magFilter === un ||
          (x.minFilter !== Or && x.minFilter !== pi) ||
          (x.type === Ln && e.has("OES_texture_float_linear") === !1)
        )
          return;
        if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
          let F = e.get("EXT_texture_filter_anisotropic");
          (i.texParameterf(
            w,
            F.TEXTURE_MAX_ANISOTROPY_EXT,
            Math.min(x.anisotropy, s.getMaxAnisotropy()),
          ),
            (n.get(x).__currentAnisotropy = x.anisotropy));
        }
      }
    }
    function Je(w, x) {
      let F = !1;
      w.__webglInit === void 0 &&
        ((w.__webglInit = !0), x.addEventListener("dispose", E));
      let W = x.source,
        te = f.get(W);
      te === void 0 && ((te = {}), f.set(W, te));
      let q = H(x);
      if (q !== w.__cacheKey) {
        (te[q] === void 0 &&
          ((te[q] = { texture: i.createTexture(), usedTimes: 0 }),
          a.memory.textures++,
          (F = !0)),
          te[q].usedTimes++);
        let Re = te[w.__cacheKey];
        (Re !== void 0 &&
          (te[w.__cacheKey].usedTimes--, Re.usedTimes === 0 && b(x)),
          (w.__cacheKey = q),
          (w.__webglTexture = te[q].texture));
      }
      return F;
    }
    function et(w, x, F) {
      return Math.floor(Math.floor(w / F) / x);
    }
    function Ke(w, x, F, W) {
      let q = w.updateRanges;
      if (q.length === 0)
        t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, x.width, x.height, F, W, x.data);
      else {
        q.sort((se, Me) => se.start - Me.start);
        let Re = 0;
        for (let se = 1; se < q.length; se++) {
          let Me = q[Re],
            Oe = q[se],
            Pe = Me.start + Me.count,
            xe = et(Oe.start, x.width, 4),
            Xe = et(Me.start, x.width, 4);
          Oe.start <= Pe + 1 &&
          xe === Xe &&
          et(Oe.start + Oe.count - 1, x.width, 4) === xe
            ? (Me.count = Math.max(Me.count, Oe.start + Oe.count - Me.start))
            : (++Re, (q[Re] = Oe));
        }
        q.length = Re + 1;
        let ce = i.getParameter(i.UNPACK_ROW_LENGTH),
          Ee = i.getParameter(i.UNPACK_SKIP_PIXELS),
          Ae = i.getParameter(i.UNPACK_SKIP_ROWS);
        i.pixelStorei(i.UNPACK_ROW_LENGTH, x.width);
        for (let se = 0, Me = q.length; se < Me; se++) {
          let Oe = q[se],
            Pe = Math.floor(Oe.start / 4),
            xe = Math.ceil(Oe.count / 4),
            Xe = Pe % x.width,
            P = Math.floor(Pe / x.width),
            oe = xe,
            pe = 1;
          (i.pixelStorei(i.UNPACK_SKIP_PIXELS, Xe),
            i.pixelStorei(i.UNPACK_SKIP_ROWS, P),
            t.texSubImage2D(i.TEXTURE_2D, 0, Xe, P, oe, pe, F, W, x.data));
        }
        (w.clearUpdateRanges(),
          i.pixelStorei(i.UNPACK_ROW_LENGTH, ce),
          i.pixelStorei(i.UNPACK_SKIP_PIXELS, Ee),
          i.pixelStorei(i.UNPACK_SKIP_ROWS, Ae));
      }
    }
    function Y(w, x, F) {
      let W = i.TEXTURE_2D;
      ((x.isDataArrayTexture || x.isCompressedArrayTexture) &&
        (W = i.TEXTURE_2D_ARRAY),
        x.isData3DTexture && (W = i.TEXTURE_3D));
      let te = Je(w, x),
        q = x.source;
      t.bindTexture(W, w.__webglTexture, i.TEXTURE0 + F);
      let Re = n.get(q);
      if (q.version !== Re.__version || te === !0) {
        t.activeTexture(i.TEXTURE0 + F);
        let ce = tt.getPrimaries(tt.workingColorSpace),
          Ee = x.colorSpace === Qn ? null : tt.getPrimaries(x.colorSpace),
          Ae =
            x.colorSpace === Qn || ce === Ee ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ae));
        let se = _(x.image, !1, s.maxTextureSize);
        se = He(x, se);
        let Me = r.convert(x.format, x.colorSpace),
          Oe = r.convert(x.type),
          Pe = S(x.internalFormat, Me, Oe, x.colorSpace, x.isVideoTexture);
        Be(W, x);
        let xe,
          Xe = x.mipmaps,
          P = x.isVideoTexture !== !0,
          oe = Re.__version === void 0 || te === !0,
          pe = q.dataReady,
          we = C(x, se);
        if (x.isDepthTexture)
          ((Pe = v(x.format === Us, x.type)),
            oe &&
              (P
                ? t.texStorage2D(i.TEXTURE_2D, 1, Pe, se.width, se.height)
                : t.texImage2D(
                    i.TEXTURE_2D,
                    0,
                    Pe,
                    se.width,
                    se.height,
                    0,
                    Me,
                    Oe,
                    null,
                  )));
        else if (x.isDataTexture)
          if (Xe.length > 0) {
            P &&
              oe &&
              t.texStorage2D(i.TEXTURE_2D, we, Pe, Xe[0].width, Xe[0].height);
            for (let re = 0, K = Xe.length; re < K; re++)
              ((xe = Xe[re]),
                P
                  ? pe &&
                    t.texSubImage2D(
                      i.TEXTURE_2D,
                      re,
                      0,
                      0,
                      xe.width,
                      xe.height,
                      Me,
                      Oe,
                      xe.data,
                    )
                  : t.texImage2D(
                      i.TEXTURE_2D,
                      re,
                      Pe,
                      xe.width,
                      xe.height,
                      0,
                      Me,
                      Oe,
                      xe.data,
                    ));
            x.generateMipmaps = !1;
          } else
            P
              ? (oe &&
                  t.texStorage2D(i.TEXTURE_2D, we, Pe, se.width, se.height),
                pe && Ke(x, se, Me, Oe))
              : t.texImage2D(
                  i.TEXTURE_2D,
                  0,
                  Pe,
                  se.width,
                  se.height,
                  0,
                  Me,
                  Oe,
                  se.data,
                );
        else if (x.isCompressedTexture)
          if (x.isCompressedArrayTexture) {
            P &&
              oe &&
              t.texStorage3D(
                i.TEXTURE_2D_ARRAY,
                we,
                Pe,
                Xe[0].width,
                Xe[0].height,
                se.depth,
              );
            for (let re = 0, K = Xe.length; re < K; re++)
              if (((xe = Xe[re]), x.format !== dn))
                if (Me !== null)
                  if (P) {
                    if (pe)
                      if (x.layerUpdates.size > 0) {
                        let Ce = Bc(xe.width, xe.height, x.format, x.type);
                        for (let Ge of x.layerUpdates) {
                          let ht = xe.data.subarray(
                            (Ge * Ce) / xe.data.BYTES_PER_ELEMENT,
                            ((Ge + 1) * Ce) / xe.data.BYTES_PER_ELEMENT,
                          );
                          t.compressedTexSubImage3D(
                            i.TEXTURE_2D_ARRAY,
                            re,
                            0,
                            0,
                            Ge,
                            xe.width,
                            xe.height,
                            1,
                            Me,
                            ht,
                          );
                        }
                        x.clearLayerUpdates();
                      } else
                        t.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          re,
                          0,
                          0,
                          0,
                          xe.width,
                          xe.height,
                          se.depth,
                          Me,
                          xe.data,
                        );
                  } else
                    t.compressedTexImage3D(
                      i.TEXTURE_2D_ARRAY,
                      re,
                      Pe,
                      xe.width,
                      xe.height,
                      se.depth,
                      0,
                      xe.data,
                      0,
                      0,
                    );
                else
                  console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                  );
              else
                P
                  ? pe &&
                    t.texSubImage3D(
                      i.TEXTURE_2D_ARRAY,
                      re,
                      0,
                      0,
                      0,
                      xe.width,
                      xe.height,
                      se.depth,
                      Me,
                      Oe,
                      xe.data,
                    )
                  : t.texImage3D(
                      i.TEXTURE_2D_ARRAY,
                      re,
                      Pe,
                      xe.width,
                      xe.height,
                      se.depth,
                      0,
                      Me,
                      Oe,
                      xe.data,
                    );
          } else {
            P &&
              oe &&
              t.texStorage2D(i.TEXTURE_2D, we, Pe, Xe[0].width, Xe[0].height);
            for (let re = 0, K = Xe.length; re < K; re++)
              ((xe = Xe[re]),
                x.format !== dn
                  ? Me !== null
                    ? P
                      ? pe &&
                        t.compressedTexSubImage2D(
                          i.TEXTURE_2D,
                          re,
                          0,
                          0,
                          xe.width,
                          xe.height,
                          Me,
                          xe.data,
                        )
                      : t.compressedTexImage2D(
                          i.TEXTURE_2D,
                          re,
                          Pe,
                          xe.width,
                          xe.height,
                          0,
                          xe.data,
                        )
                    : console.warn(
                        "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                      )
                  : P
                    ? pe &&
                      t.texSubImage2D(
                        i.TEXTURE_2D,
                        re,
                        0,
                        0,
                        xe.width,
                        xe.height,
                        Me,
                        Oe,
                        xe.data,
                      )
                    : t.texImage2D(
                        i.TEXTURE_2D,
                        re,
                        Pe,
                        xe.width,
                        xe.height,
                        0,
                        Me,
                        Oe,
                        xe.data,
                      ));
          }
        else if (x.isDataArrayTexture)
          if (P) {
            if (
              (oe &&
                t.texStorage3D(
                  i.TEXTURE_2D_ARRAY,
                  we,
                  Pe,
                  se.width,
                  se.height,
                  se.depth,
                ),
              pe)
            )
              if (x.layerUpdates.size > 0) {
                let re = Bc(se.width, se.height, x.format, x.type);
                for (let K of x.layerUpdates) {
                  let Ce = se.data.subarray(
                    (K * re) / se.data.BYTES_PER_ELEMENT,
                    ((K + 1) * re) / se.data.BYTES_PER_ELEMENT,
                  );
                  t.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    0,
                    0,
                    0,
                    K,
                    se.width,
                    se.height,
                    1,
                    Me,
                    Oe,
                    Ce,
                  );
                }
                x.clearLayerUpdates();
              } else
                t.texSubImage3D(
                  i.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  0,
                  se.width,
                  se.height,
                  se.depth,
                  Me,
                  Oe,
                  se.data,
                );
          } else
            t.texImage3D(
              i.TEXTURE_2D_ARRAY,
              0,
              Pe,
              se.width,
              se.height,
              se.depth,
              0,
              Me,
              Oe,
              se.data,
            );
        else if (x.isData3DTexture)
          P
            ? (oe &&
                t.texStorage3D(
                  i.TEXTURE_3D,
                  we,
                  Pe,
                  se.width,
                  se.height,
                  se.depth,
                ),
              pe &&
                t.texSubImage3D(
                  i.TEXTURE_3D,
                  0,
                  0,
                  0,
                  0,
                  se.width,
                  se.height,
                  se.depth,
                  Me,
                  Oe,
                  se.data,
                ))
            : t.texImage3D(
                i.TEXTURE_3D,
                0,
                Pe,
                se.width,
                se.height,
                se.depth,
                0,
                Me,
                Oe,
                se.data,
              );
        else if (x.isFramebufferTexture) {
          if (oe)
            if (P) t.texStorage2D(i.TEXTURE_2D, we, Pe, se.width, se.height);
            else {
              let re = se.width,
                K = se.height;
              for (let Ce = 0; Ce < we; Ce++)
                (t.texImage2D(i.TEXTURE_2D, Ce, Pe, re, K, 0, Me, Oe, null),
                  (re >>= 1),
                  (K >>= 1));
            }
        } else if (Xe.length > 0) {
          if (P && oe) {
            let re = ke(Xe[0]);
            t.texStorage2D(i.TEXTURE_2D, we, Pe, re.width, re.height);
          }
          for (let re = 0, K = Xe.length; re < K; re++)
            ((xe = Xe[re]),
              P
                ? pe && t.texSubImage2D(i.TEXTURE_2D, re, 0, 0, Me, Oe, xe)
                : t.texImage2D(i.TEXTURE_2D, re, Pe, Me, Oe, xe));
          x.generateMipmaps = !1;
        } else if (P) {
          if (oe) {
            let re = ke(se);
            t.texStorage2D(i.TEXTURE_2D, we, Pe, re.width, re.height);
          }
          pe && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Me, Oe, se);
        } else t.texImage2D(i.TEXTURE_2D, 0, Pe, Me, Oe, se);
        (m(x) && d(W), (Re.__version = q.version), x.onUpdate && x.onUpdate(x));
      }
      w.__version = x.version;
    }
    function Q(w, x, F) {
      if (x.image.length !== 6) return;
      let W = Je(w, x),
        te = x.source;
      t.bindTexture(i.TEXTURE_CUBE_MAP, w.__webglTexture, i.TEXTURE0 + F);
      let q = n.get(te);
      if (te.version !== q.__version || W === !0) {
        t.activeTexture(i.TEXTURE0 + F);
        let Re = tt.getPrimaries(tt.workingColorSpace),
          ce = x.colorSpace === Qn ? null : tt.getPrimaries(x.colorSpace),
          Ee =
            x.colorSpace === Qn || Re === ce ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ee));
        let Ae = x.isCompressedTexture || x.image[0].isCompressedTexture,
          se = x.image[0] && x.image[0].isDataTexture,
          Me = [];
        for (let K = 0; K < 6; K++)
          (!Ae && !se
            ? (Me[K] = _(x.image[K], !0, s.maxCubemapSize))
            : (Me[K] = se ? x.image[K].image : x.image[K]),
            (Me[K] = He(x, Me[K])));
        let Oe = Me[0],
          Pe = r.convert(x.format, x.colorSpace),
          xe = r.convert(x.type),
          Xe = S(x.internalFormat, Pe, xe, x.colorSpace),
          P = x.isVideoTexture !== !0,
          oe = q.__version === void 0 || W === !0,
          pe = te.dataReady,
          we = C(x, Oe);
        Be(i.TEXTURE_CUBE_MAP, x);
        let re;
        if (Ae) {
          P &&
            oe &&
            t.texStorage2D(i.TEXTURE_CUBE_MAP, we, Xe, Oe.width, Oe.height);
          for (let K = 0; K < 6; K++) {
            re = Me[K].mipmaps;
            for (let Ce = 0; Ce < re.length; Ce++) {
              let Ge = re[Ce];
              x.format !== dn
                ? Pe !== null
                  ? P
                    ? pe &&
                      t.compressedTexSubImage2D(
                        i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                        Ce,
                        0,
                        0,
                        Ge.width,
                        Ge.height,
                        Pe,
                        Ge.data,
                      )
                    : t.compressedTexImage2D(
                        i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                        Ce,
                        Xe,
                        Ge.width,
                        Ge.height,
                        0,
                        Ge.data,
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                    )
                : P
                  ? pe &&
                    t.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                      Ce,
                      0,
                      0,
                      Ge.width,
                      Ge.height,
                      Pe,
                      xe,
                      Ge.data,
                    )
                  : t.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                      Ce,
                      Xe,
                      Ge.width,
                      Ge.height,
                      0,
                      Pe,
                      xe,
                      Ge.data,
                    );
            }
          }
        } else {
          if (((re = x.mipmaps), P && oe)) {
            re.length > 0 && we++;
            let K = ke(Me[0]);
            t.texStorage2D(i.TEXTURE_CUBE_MAP, we, Xe, K.width, K.height);
          }
          for (let K = 0; K < 6; K++)
            if (se) {
              P
                ? pe &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                    0,
                    0,
                    0,
                    Me[K].width,
                    Me[K].height,
                    Pe,
                    xe,
                    Me[K].data,
                  )
                : t.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                    0,
                    Xe,
                    Me[K].width,
                    Me[K].height,
                    0,
                    Pe,
                    xe,
                    Me[K].data,
                  );
              for (let Ce = 0; Ce < re.length; Ce++) {
                let ht = re[Ce].image[K].image;
                P
                  ? pe &&
                    t.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                      Ce + 1,
                      0,
                      0,
                      ht.width,
                      ht.height,
                      Pe,
                      xe,
                      ht.data,
                    )
                  : t.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                      Ce + 1,
                      Xe,
                      ht.width,
                      ht.height,
                      0,
                      Pe,
                      xe,
                      ht.data,
                    );
              }
            } else {
              P
                ? pe &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                    0,
                    0,
                    0,
                    Pe,
                    xe,
                    Me[K],
                  )
                : t.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                    0,
                    Xe,
                    Pe,
                    xe,
                    Me[K],
                  );
              for (let Ce = 0; Ce < re.length; Ce++) {
                let Ge = re[Ce];
                P
                  ? pe &&
                    t.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                      Ce + 1,
                      0,
                      0,
                      Pe,
                      xe,
                      Ge.image[K],
                    )
                  : t.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + K,
                      Ce + 1,
                      Xe,
                      Pe,
                      xe,
                      Ge.image[K],
                    );
              }
            }
        }
        (m(x) && d(i.TEXTURE_CUBE_MAP),
          (q.__version = te.version),
          x.onUpdate && x.onUpdate(x));
      }
      w.__version = x.version;
    }
    function ye(w, x, F, W, te, q) {
      let Re = r.convert(F.format, F.colorSpace),
        ce = r.convert(F.type),
        Ee = S(F.internalFormat, Re, ce, F.colorSpace),
        Ae = n.get(x),
        se = n.get(F);
      if (((se.__renderTarget = x), !Ae.__hasExternalTextures)) {
        let Me = Math.max(1, x.width >> q),
          Oe = Math.max(1, x.height >> q);
        te === i.TEXTURE_3D || te === i.TEXTURE_2D_ARRAY
          ? t.texImage3D(te, q, Ee, Me, Oe, x.depth, 0, Re, ce, null)
          : t.texImage2D(te, q, Ee, Me, Oe, 0, Re, ce, null);
      }
      (t.bindFramebuffer(i.FRAMEBUFFER, w),
        ie(x)
          ? o.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              W,
              te,
              se.__webglTexture,
              0,
              de(x),
            )
          : (te === i.TEXTURE_2D ||
              (te >= i.TEXTURE_CUBE_MAP_POSITIVE_X &&
                te <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
            i.framebufferTexture2D(i.FRAMEBUFFER, W, te, se.__webglTexture, q),
        t.bindFramebuffer(i.FRAMEBUFFER, null));
    }
    function Ie(w, x, F) {
      if ((i.bindRenderbuffer(i.RENDERBUFFER, w), x.depthBuffer)) {
        let W = x.depthTexture,
          te = W && W.isDepthTexture ? W.type : null,
          q = v(x.stencilBuffer, te),
          Re = x.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT,
          ce = de(x);
        (ie(x)
          ? o.renderbufferStorageMultisampleEXT(
              i.RENDERBUFFER,
              ce,
              q,
              x.width,
              x.height,
            )
          : F
            ? i.renderbufferStorageMultisample(
                i.RENDERBUFFER,
                ce,
                q,
                x.width,
                x.height,
              )
            : i.renderbufferStorage(i.RENDERBUFFER, q, x.width, x.height),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, Re, i.RENDERBUFFER, w));
      } else {
        let W = x.textures;
        for (let te = 0; te < W.length; te++) {
          let q = W[te],
            Re = r.convert(q.format, q.colorSpace),
            ce = r.convert(q.type),
            Ee = S(q.internalFormat, Re, ce, q.colorSpace),
            Ae = de(x);
          F && ie(x) === !1
            ? i.renderbufferStorageMultisample(
                i.RENDERBUFFER,
                Ae,
                Ee,
                x.width,
                x.height,
              )
            : ie(x)
              ? o.renderbufferStorageMultisampleEXT(
                  i.RENDERBUFFER,
                  Ae,
                  Ee,
                  x.width,
                  x.height,
                )
              : i.renderbufferStorage(i.RENDERBUFFER, Ee, x.width, x.height);
        }
      }
      i.bindRenderbuffer(i.RENDERBUFFER, null);
    }
    function Se(w, x) {
      if (x && x.isWebGLCubeRenderTarget)
        throw new Error(
          "Depth Texture with cube render targets is not supported",
        );
      if (
        (t.bindFramebuffer(i.FRAMEBUFFER, w),
        !(x.depthTexture && x.depthTexture.isDepthTexture))
      )
        throw new Error(
          "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
        );
      let W = n.get(x.depthTexture);
      ((W.__renderTarget = x),
        (!W.__webglTexture ||
          x.depthTexture.image.width !== x.width ||
          x.depthTexture.image.height !== x.height) &&
          ((x.depthTexture.image.width = x.width),
          (x.depthTexture.image.height = x.height),
          (x.depthTexture.needsUpdate = !0)),
        X(x.depthTexture, 0));
      let te = W.__webglTexture,
        q = de(x);
      if (x.depthTexture.format === xs)
        ie(x)
          ? o.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              i.DEPTH_ATTACHMENT,
              i.TEXTURE_2D,
              te,
              0,
              q,
            )
          : i.framebufferTexture2D(
              i.FRAMEBUFFER,
              i.DEPTH_ATTACHMENT,
              i.TEXTURE_2D,
              te,
              0,
            );
      else if (x.depthTexture.format === Us)
        ie(x)
          ? o.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              i.DEPTH_STENCIL_ATTACHMENT,
              i.TEXTURE_2D,
              te,
              0,
              q,
            )
          : i.framebufferTexture2D(
              i.FRAMEBUFFER,
              i.DEPTH_STENCIL_ATTACHMENT,
              i.TEXTURE_2D,
              te,
              0,
            );
      else throw new Error("Unknown depthTexture format");
    }
    function $e(w) {
      let x = n.get(w),
        F = w.isWebGLCubeRenderTarget === !0;
      if (x.__boundDepthTexture !== w.depthTexture) {
        let W = w.depthTexture;
        if ((x.__depthDisposeCallback && x.__depthDisposeCallback(), W)) {
          let te = () => {
            (delete x.__boundDepthTexture,
              delete x.__depthDisposeCallback,
              W.removeEventListener("dispose", te));
          };
          (W.addEventListener("dispose", te), (x.__depthDisposeCallback = te));
        }
        x.__boundDepthTexture = W;
      }
      if (w.depthTexture && !x.__autoAllocateDepthBuffer) {
        if (F)
          throw new Error(
            "target.depthTexture not supported in Cube render targets",
          );
        let W = w.texture.mipmaps;
        W && W.length > 0
          ? Se(x.__webglFramebuffer[0], w)
          : Se(x.__webglFramebuffer, w);
      } else if (F) {
        x.__webglDepthbuffer = [];
        for (let W = 0; W < 6; W++)
          if (
            (t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[W]),
            x.__webglDepthbuffer[W] === void 0)
          )
            ((x.__webglDepthbuffer[W] = i.createRenderbuffer()),
              Ie(x.__webglDepthbuffer[W], w, !1));
          else {
            let te = w.stencilBuffer
                ? i.DEPTH_STENCIL_ATTACHMENT
                : i.DEPTH_ATTACHMENT,
              q = x.__webglDepthbuffer[W];
            (i.bindRenderbuffer(i.RENDERBUFFER, q),
              i.framebufferRenderbuffer(i.FRAMEBUFFER, te, i.RENDERBUFFER, q));
          }
      } else {
        let W = w.texture.mipmaps;
        if (
          (W && W.length > 0
            ? t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[0])
            : t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer),
          x.__webglDepthbuffer === void 0)
        )
          ((x.__webglDepthbuffer = i.createRenderbuffer()),
            Ie(x.__webglDepthbuffer, w, !1));
        else {
          let te = w.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            q = x.__webglDepthbuffer;
          (i.bindRenderbuffer(i.RENDERBUFFER, q),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, te, i.RENDERBUFFER, q));
        }
      }
      t.bindFramebuffer(i.FRAMEBUFFER, null);
    }
    function ot(w, x, F) {
      let W = n.get(w);
      (x !== void 0 &&
        ye(
          W.__webglFramebuffer,
          w,
          w.texture,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          0,
        ),
        F !== void 0 && $e(w));
    }
    function A(w) {
      let x = w.texture,
        F = n.get(w),
        W = n.get(x);
      w.addEventListener("dispose", I);
      let te = w.textures,
        q = w.isWebGLCubeRenderTarget === !0,
        Re = te.length > 1;
      if (
        (Re ||
          (W.__webglTexture === void 0 &&
            (W.__webglTexture = i.createTexture()),
          (W.__version = x.version),
          a.memory.textures++),
        q)
      ) {
        F.__webglFramebuffer = [];
        for (let ce = 0; ce < 6; ce++)
          if (x.mipmaps && x.mipmaps.length > 0) {
            F.__webglFramebuffer[ce] = [];
            for (let Ee = 0; Ee < x.mipmaps.length; Ee++)
              F.__webglFramebuffer[ce][Ee] = i.createFramebuffer();
          } else F.__webglFramebuffer[ce] = i.createFramebuffer();
      } else {
        if (x.mipmaps && x.mipmaps.length > 0) {
          F.__webglFramebuffer = [];
          for (let ce = 0; ce < x.mipmaps.length; ce++)
            F.__webglFramebuffer[ce] = i.createFramebuffer();
        } else F.__webglFramebuffer = i.createFramebuffer();
        if (Re)
          for (let ce = 0, Ee = te.length; ce < Ee; ce++) {
            let Ae = n.get(te[ce]);
            Ae.__webglTexture === void 0 &&
              ((Ae.__webglTexture = i.createTexture()), a.memory.textures++);
          }
        if (w.samples > 0 && ie(w) === !1) {
          ((F.__webglMultisampledFramebuffer = i.createFramebuffer()),
            (F.__webglColorRenderbuffer = []),
            t.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer));
          for (let ce = 0; ce < te.length; ce++) {
            let Ee = te[ce];
            ((F.__webglColorRenderbuffer[ce] = i.createRenderbuffer()),
              i.bindRenderbuffer(
                i.RENDERBUFFER,
                F.__webglColorRenderbuffer[ce],
              ));
            let Ae = r.convert(Ee.format, Ee.colorSpace),
              se = r.convert(Ee.type),
              Me = S(
                Ee.internalFormat,
                Ae,
                se,
                Ee.colorSpace,
                w.isXRRenderTarget === !0,
              ),
              Oe = de(w);
            (i.renderbufferStorageMultisample(
              i.RENDERBUFFER,
              Oe,
              Me,
              w.width,
              w.height,
            ),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + ce,
                i.RENDERBUFFER,
                F.__webglColorRenderbuffer[ce],
              ));
          }
          (i.bindRenderbuffer(i.RENDERBUFFER, null),
            w.depthBuffer &&
              ((F.__webglDepthRenderbuffer = i.createRenderbuffer()),
              Ie(F.__webglDepthRenderbuffer, w, !0)),
            t.bindFramebuffer(i.FRAMEBUFFER, null));
        }
      }
      if (q) {
        (t.bindTexture(i.TEXTURE_CUBE_MAP, W.__webglTexture),
          Be(i.TEXTURE_CUBE_MAP, x));
        for (let ce = 0; ce < 6; ce++)
          if (x.mipmaps && x.mipmaps.length > 0)
            for (let Ee = 0; Ee < x.mipmaps.length; Ee++)
              ye(
                F.__webglFramebuffer[ce][Ee],
                w,
                x,
                i.COLOR_ATTACHMENT0,
                i.TEXTURE_CUBE_MAP_POSITIVE_X + ce,
                Ee,
              );
          else
            ye(
              F.__webglFramebuffer[ce],
              w,
              x,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + ce,
              0,
            );
        (m(x) && d(i.TEXTURE_CUBE_MAP), t.unbindTexture());
      } else if (Re) {
        for (let ce = 0, Ee = te.length; ce < Ee; ce++) {
          let Ae = te[ce],
            se = n.get(Ae),
            Me = i.TEXTURE_2D;
          ((w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) &&
            (Me = w.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
            t.bindTexture(Me, se.__webglTexture),
            Be(Me, Ae),
            ye(F.__webglFramebuffer, w, Ae, i.COLOR_ATTACHMENT0 + ce, Me, 0),
            m(Ae) && d(Me));
        }
        t.unbindTexture();
      } else {
        let ce = i.TEXTURE_2D;
        if (
          ((w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) &&
            (ce = w.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          t.bindTexture(ce, W.__webglTexture),
          Be(ce, x),
          x.mipmaps && x.mipmaps.length > 0)
        )
          for (let Ee = 0; Ee < x.mipmaps.length; Ee++)
            ye(F.__webglFramebuffer[Ee], w, x, i.COLOR_ATTACHMENT0, ce, Ee);
        else ye(F.__webglFramebuffer, w, x, i.COLOR_ATTACHMENT0, ce, 0);
        (m(x) && d(ce), t.unbindTexture());
      }
      w.depthBuffer && $e(w);
    }
    function ne(w) {
      let x = w.textures;
      for (let F = 0, W = x.length; F < W; F++) {
        let te = x[F];
        if (m(te)) {
          let q = T(w),
            Re = n.get(te).__webglTexture;
          (t.bindTexture(q, Re), d(q), t.unbindTexture());
        }
      }
    }
    let $ = [],
      J = [];
    function Z(w) {
      if (w.samples > 0) {
        if (ie(w) === !1) {
          let x = w.textures,
            F = w.width,
            W = w.height,
            te = i.COLOR_BUFFER_BIT,
            q = w.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            Re = n.get(w),
            ce = x.length > 1;
          if (ce)
            for (let Ae = 0; Ae < x.length; Ae++)
              (t.bindFramebuffer(
                i.FRAMEBUFFER,
                Re.__webglMultisampledFramebuffer,
              ),
                i.framebufferRenderbuffer(
                  i.FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + Ae,
                  i.RENDERBUFFER,
                  null,
                ),
                t.bindFramebuffer(i.FRAMEBUFFER, Re.__webglFramebuffer),
                i.framebufferTexture2D(
                  i.DRAW_FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + Ae,
                  i.TEXTURE_2D,
                  null,
                  0,
                ));
          t.bindFramebuffer(
            i.READ_FRAMEBUFFER,
            Re.__webglMultisampledFramebuffer,
          );
          let Ee = w.texture.mipmaps;
          Ee && Ee.length > 0
            ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Re.__webglFramebuffer[0])
            : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Re.__webglFramebuffer);
          for (let Ae = 0; Ae < x.length; Ae++) {
            if (
              (w.resolveDepthBuffer &&
                (w.depthBuffer && (te |= i.DEPTH_BUFFER_BIT),
                w.stencilBuffer &&
                  w.resolveStencilBuffer &&
                  (te |= i.STENCIL_BUFFER_BIT)),
              ce)
            ) {
              i.framebufferRenderbuffer(
                i.READ_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0,
                i.RENDERBUFFER,
                Re.__webglColorRenderbuffer[Ae],
              );
              let se = n.get(x[Ae]).__webglTexture;
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0,
                i.TEXTURE_2D,
                se,
                0,
              );
            }
            (i.blitFramebuffer(0, 0, F, W, 0, 0, F, W, te, i.NEAREST),
              l === !0 &&
                (($.length = 0),
                (J.length = 0),
                $.push(i.COLOR_ATTACHMENT0 + Ae),
                w.depthBuffer &&
                  w.resolveDepthBuffer === !1 &&
                  ($.push(q),
                  J.push(q),
                  i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, J)),
                i.invalidateFramebuffer(i.READ_FRAMEBUFFER, $)));
          }
          if (
            (t.bindFramebuffer(i.READ_FRAMEBUFFER, null),
            t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
            ce)
          )
            for (let Ae = 0; Ae < x.length; Ae++) {
              (t.bindFramebuffer(
                i.FRAMEBUFFER,
                Re.__webglMultisampledFramebuffer,
              ),
                i.framebufferRenderbuffer(
                  i.FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + Ae,
                  i.RENDERBUFFER,
                  Re.__webglColorRenderbuffer[Ae],
                ));
              let se = n.get(x[Ae]).__webglTexture;
              (t.bindFramebuffer(i.FRAMEBUFFER, Re.__webglFramebuffer),
                i.framebufferTexture2D(
                  i.DRAW_FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + Ae,
                  i.TEXTURE_2D,
                  se,
                  0,
                ));
            }
          t.bindFramebuffer(
            i.DRAW_FRAMEBUFFER,
            Re.__webglMultisampledFramebuffer,
          );
        } else if (w.depthBuffer && w.resolveDepthBuffer === !1 && l) {
          let x = w.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT;
          i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
        }
      }
    }
    function de(w) {
      return Math.min(s.maxSamples, w.samples);
    }
    function ie(w) {
      let x = n.get(w);
      return (
        w.samples > 0 &&
        e.has("WEBGL_multisampled_render_to_texture") === !0 &&
        x.__useRenderToTexture !== !1
      );
    }
    function fe(w) {
      let x = a.render.frame;
      h.get(w) !== x && (h.set(w, x), w.update());
    }
    function He(w, x) {
      let F = w.colorSpace,
        W = w.format,
        te = w.type;
      return (
        w.isCompressedTexture === !0 ||
          w.isVideoTexture === !0 ||
          (F !== Ui &&
            F !== Qn &&
            (tt.getTransfer(F) === rt
              ? (W !== dn || te !== Sn) &&
                console.warn(
                  "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
                )
              : console.error(
                  "THREE.WebGLTextures: Unsupported texture color space:",
                  F,
                ))),
        x
      );
    }
    function ke(w) {
      return (
        typeof HTMLImageElement < "u" && w instanceof HTMLImageElement
          ? ((c.width = w.naturalWidth || w.width),
            (c.height = w.naturalHeight || w.height))
          : typeof VideoFrame < "u" && w instanceof VideoFrame
            ? ((c.width = w.displayWidth), (c.height = w.displayHeight))
            : ((c.width = w.width), (c.height = w.height)),
        c
      );
    }
    ((this.allocateTextureUnit = B),
      (this.resetTextureUnits = O),
      (this.setTexture2D = X),
      (this.setTexture2DArray = G),
      (this.setTexture3D = ee),
      (this.setTextureCube = V),
      (this.rebindTextures = ot),
      (this.setupRenderTarget = A),
      (this.updateRenderTargetMipmap = ne),
      (this.updateMultisampleRenderTarget = Z),
      (this.setupDepthRenderbuffer = $e),
      (this.setupFrameBufferTexture = ye),
      (this.useMultisampledRTT = ie));
  }
  function b_(i, e) {
    function t(n, s = Qn) {
      let r,
        a = tt.getTransfer(s);
      if (n === Sn) return i.UNSIGNED_BYTE;
      if (n === To) return i.UNSIGNED_SHORT_4_4_4_4;
      if (n === Eo) return i.UNSIGNED_SHORT_5_5_5_1;
      if (n === wc) return i.UNSIGNED_INT_5_9_9_9_REV;
      if (n === Tc) return i.UNSIGNED_INT_10F_11F_11F_REV;
      if (n === Sc) return i.BYTE;
      if (n === bc) return i.SHORT;
      if (n === Ps) return i.UNSIGNED_SHORT;
      if (n === wo) return i.INT;
      if (n === mi) return i.UNSIGNED_INT;
      if (n === Ln) return i.FLOAT;
      if (n === Ls) return i.HALF_FLOAT;
      if (n === Ec) return i.ALPHA;
      if (n === Ac) return i.RGB;
      if (n === dn) return i.RGBA;
      if (n === xs) return i.DEPTH_COMPONENT;
      if (n === Us) return i.DEPTH_STENCIL;
      if (n === Cc) return i.RED;
      if (n === Ao) return i.RED_INTEGER;
      if (n === Rc) return i.RG;
      if (n === Co) return i.RG_INTEGER;
      if (n === Ro) return i.RGBA_INTEGER;
      if (n === Br || n === zr || n === kr || n === Vr)
        if (a === rt)
          if (((r = e.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
            if (n === Br) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (n === zr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (n === kr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (n === Vr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          } else return null;
        else if (((r = e.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
          if (n === Br) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (n === zr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (n === kr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (n === Vr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
      if (n === Io || n === Po || n === Lo || n === Do)
        if (((r = e.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
          if (n === Io) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (n === Po) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (n === Lo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (n === Do) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
      if (n === Uo || n === No || n === Fo)
        if (((r = e.get("WEBGL_compressed_texture_etc")), r !== null)) {
          if (n === Uo || n === No)
            return a === rt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
          if (n === Fo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
              : r.COMPRESSED_RGBA8_ETC2_EAC;
        } else return null;
      if (
        n === Oo ||
        n === Bo ||
        n === zo ||
        n === ko ||
        n === Vo ||
        n === Ho ||
        n === Go ||
        n === Wo ||
        n === Xo ||
        n === qo ||
        n === Yo ||
        n === Zo ||
        n === Jo ||
        n === $o
      )
        if (((r = e.get("WEBGL_compressed_texture_astc")), r !== null)) {
          if (n === Oo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
              : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (n === Bo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
              : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (n === zo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
              : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (n === ko)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
              : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (n === Vo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
              : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (n === Ho)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
              : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (n === Go)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
              : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (n === Wo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
              : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (n === Xo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
              : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (n === qo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
              : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (n === Yo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
              : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (n === Zo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
              : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (n === Jo)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
              : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (n === $o)
            return a === rt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
              : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
      if (n === Ko || n === jo || n === Qo)
        if (((r = e.get("EXT_texture_compression_bptc")), r !== null)) {
          if (n === Ko)
            return a === rt
              ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
              : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (n === jo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (n === Qo) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
      if (n === el || n === tl || n === nl || n === il)
        if (((r = e.get("EXT_texture_compression_rgtc")), r !== null)) {
          if (n === el) return r.COMPRESSED_RED_RGTC1_EXT;
          if (n === tl) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (n === nl) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (n === il) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
      return n === Ds ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
    }
    return { convert: t };
  }
  var w_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
    T_ = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
    Kc = class {
      constructor() {
        ((this.texture = null),
          (this.mesh = null),
          (this.depthNear = 0),
          (this.depthFar = 0));
      }
      init(e, t) {
        if (this.texture === null) {
          let n = new gr(e.texture);
          ((e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) &&
            ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
            (this.texture = n));
        }
      }
      getMesh(e) {
        if (this.texture !== null && this.mesh === null) {
          let t = e.cameras[0].viewport,
            n = new Mn({
              vertexShader: w_,
              fragmentShader: T_,
              uniforms: {
                depthColor: { value: this.texture },
                depthWidth: { value: t.z },
                depthHeight: { value: t.w },
              },
            });
          this.mesh = new Ut(new ui(20, 20), n);
        }
        return this.mesh;
      }
      reset() {
        ((this.texture = null), (this.mesh = null));
      }
      getDepthTexture() {
        return this.texture;
      }
    },
    jc = class extends Jn {
      constructor(e, t) {
        super();
        let n = this,
          s = null,
          r = 1,
          a = null,
          o = "local-floor",
          l = 1,
          c = null,
          h = null,
          u = null,
          f = null,
          p = null,
          g = null,
          _ = typeof XRWebGLBinding < "u",
          m = new Kc(),
          d = {},
          T = t.getContextAttributes(),
          S = null,
          v = null,
          C = [],
          E = [],
          I = new me(),
          L = null,
          b = new Yt();
        b.viewport = new vt();
        let y = new Yt();
        y.viewport = new vt();
        let R = [b, y],
          O = new uo(),
          B = null,
          H = null;
        ((this.cameraAutoUpdate = !0),
          (this.enabled = !1),
          (this.isPresenting = !1),
          (this.getController = function (Y) {
            let Q = C[Y];
            return (
              Q === void 0 && ((Q = new ws()), (C[Y] = Q)),
              Q.getTargetRaySpace()
            );
          }),
          (this.getControllerGrip = function (Y) {
            let Q = C[Y];
            return (
              Q === void 0 && ((Q = new ws()), (C[Y] = Q)),
              Q.getGripSpace()
            );
          }),
          (this.getHand = function (Y) {
            let Q = C[Y];
            return (
              Q === void 0 && ((Q = new ws()), (C[Y] = Q)),
              Q.getHandSpace()
            );
          }));
        function X(Y) {
          let Q = E.indexOf(Y.inputSource);
          if (Q === -1) return;
          let ye = C[Q];
          ye !== void 0 &&
            (ye.update(Y.inputSource, Y.frame, c || a),
            ye.dispatchEvent({ type: Y.type, data: Y.inputSource }));
        }
        function G() {
          (s.removeEventListener("select", X),
            s.removeEventListener("selectstart", X),
            s.removeEventListener("selectend", X),
            s.removeEventListener("squeeze", X),
            s.removeEventListener("squeezestart", X),
            s.removeEventListener("squeezeend", X),
            s.removeEventListener("end", G),
            s.removeEventListener("inputsourceschange", ee));
          for (let Y = 0; Y < C.length; Y++) {
            let Q = E[Y];
            Q !== null && ((E[Y] = null), C[Y].disconnect(Q));
          }
          ((B = null), (H = null), m.reset());
          for (let Y in d) delete d[Y];
          (e.setRenderTarget(S),
            (p = null),
            (f = null),
            (u = null),
            (s = null),
            (v = null),
            Ke.stop(),
            (n.isPresenting = !1),
            e.setPixelRatio(L),
            e.setSize(I.width, I.height, !1),
            n.dispatchEvent({ type: "sessionend" }));
        }
        ((this.setFramebufferScaleFactor = function (Y) {
          ((r = Y),
            n.isPresenting === !0 &&
              console.warn(
                "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
              ));
        }),
          (this.setReferenceSpaceType = function (Y) {
            ((o = Y),
              n.isPresenting === !0 &&
                console.warn(
                  "THREE.WebXRManager: Cannot change reference space type while presenting.",
                ));
          }),
          (this.getReferenceSpace = function () {
            return c || a;
          }),
          (this.setReferenceSpace = function (Y) {
            c = Y;
          }),
          (this.getBaseLayer = function () {
            return f !== null ? f : p;
          }),
          (this.getBinding = function () {
            return (u === null && _ && (u = new XRWebGLBinding(s, t)), u);
          }),
          (this.getFrame = function () {
            return g;
          }),
          (this.getSession = function () {
            return s;
          }),
          (this.setSession = async function (Y) {
            if (((s = Y), s !== null)) {
              if (
                ((S = e.getRenderTarget()),
                s.addEventListener("select", X),
                s.addEventListener("selectstart", X),
                s.addEventListener("selectend", X),
                s.addEventListener("squeeze", X),
                s.addEventListener("squeezestart", X),
                s.addEventListener("squeezeend", X),
                s.addEventListener("end", G),
                s.addEventListener("inputsourceschange", ee),
                T.xrCompatible !== !0 && (await t.makeXRCompatible()),
                (L = e.getPixelRatio()),
                e.getSize(I),
                _ && "createProjectionLayer" in XRWebGLBinding.prototype)
              ) {
                let ye = null,
                  Ie = null,
                  Se = null;
                T.depth &&
                  ((Se = T.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24),
                  (ye = T.stencil ? Us : xs),
                  (Ie = T.stencil ? Ds : mi));
                let $e = {
                  colorFormat: t.RGBA8,
                  depthFormat: Se,
                  scaleFactor: r,
                };
                ((u = this.getBinding()),
                  (f = u.createProjectionLayer($e)),
                  s.updateRenderState({ layers: [f] }),
                  e.setPixelRatio(1),
                  e.setSize(f.textureWidth, f.textureHeight, !1),
                  (v = new An(f.textureWidth, f.textureHeight, {
                    format: dn,
                    type: Sn,
                    depthTexture: new mr(
                      f.textureWidth,
                      f.textureHeight,
                      Ie,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      ye,
                    ),
                    stencilBuffer: T.stencil,
                    colorSpace: e.outputColorSpace,
                    samples: T.antialias ? 4 : 0,
                    resolveDepthBuffer: f.ignoreDepthValues === !1,
                    resolveStencilBuffer: f.ignoreDepthValues === !1,
                  })));
              } else {
                let ye = {
                  antialias: T.antialias,
                  alpha: !0,
                  depth: T.depth,
                  stencil: T.stencil,
                  framebufferScaleFactor: r,
                };
                ((p = new XRWebGLLayer(s, t, ye)),
                  s.updateRenderState({ baseLayer: p }),
                  e.setPixelRatio(1),
                  e.setSize(p.framebufferWidth, p.framebufferHeight, !1),
                  (v = new An(p.framebufferWidth, p.framebufferHeight, {
                    format: dn,
                    type: Sn,
                    colorSpace: e.outputColorSpace,
                    stencilBuffer: T.stencil,
                    resolveDepthBuffer: p.ignoreDepthValues === !1,
                    resolveStencilBuffer: p.ignoreDepthValues === !1,
                  })));
              }
              ((v.isXRRenderTarget = !0),
                this.setFoveation(l),
                (c = null),
                (a = await s.requestReferenceSpace(o)),
                Ke.setContext(s),
                Ke.start(),
                (n.isPresenting = !0),
                n.dispatchEvent({ type: "sessionstart" }));
            }
          }),
          (this.getEnvironmentBlendMode = function () {
            if (s !== null) return s.environmentBlendMode;
          }),
          (this.getDepthTexture = function () {
            return m.getDepthTexture();
          }));
        function ee(Y) {
          for (let Q = 0; Q < Y.removed.length; Q++) {
            let ye = Y.removed[Q],
              Ie = E.indexOf(ye);
            Ie >= 0 && ((E[Ie] = null), C[Ie].disconnect(ye));
          }
          for (let Q = 0; Q < Y.added.length; Q++) {
            let ye = Y.added[Q],
              Ie = E.indexOf(ye);
            if (Ie === -1) {
              for (let $e = 0; $e < C.length; $e++)
                if ($e >= E.length) {
                  (E.push(ye), (Ie = $e));
                  break;
                } else if (E[$e] === null) {
                  ((E[$e] = ye), (Ie = $e));
                  break;
                }
              if (Ie === -1) break;
            }
            let Se = C[Ie];
            Se && Se.connect(ye);
          }
        }
        let V = new D(),
          he = new D();
        function ue(Y, Q, ye) {
          (V.setFromMatrixPosition(Q.matrixWorld),
            he.setFromMatrixPosition(ye.matrixWorld));
          let Ie = V.distanceTo(he),
            Se = Q.projectionMatrix.elements,
            $e = ye.projectionMatrix.elements,
            ot = Se[14] / (Se[10] - 1),
            A = Se[14] / (Se[10] + 1),
            ne = (Se[9] + 1) / Se[5],
            $ = (Se[9] - 1) / Se[5],
            J = (Se[8] - 1) / Se[0],
            Z = ($e[8] + 1) / $e[0],
            de = ot * J,
            ie = ot * Z,
            fe = Ie / (-J + Z),
            He = fe * -J;
          if (
            (Q.matrixWorld.decompose(Y.position, Y.quaternion, Y.scale),
            Y.translateX(He),
            Y.translateZ(fe),
            Y.matrixWorld.compose(Y.position, Y.quaternion, Y.scale),
            Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),
            Se[10] === -1)
          )
            (Y.projectionMatrix.copy(Q.projectionMatrix),
              Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse));
          else {
            let ke = ot + fe,
              w = A + fe,
              x = de - He,
              F = ie + (Ie - He),
              W = ((ne * A) / w) * ke,
              te = (($ * A) / w) * ke;
            (Y.projectionMatrix.makePerspective(x, F, W, te, ke, w),
              Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert());
          }
        }
        function _e(Y, Q) {
          (Q === null
            ? Y.matrixWorld.copy(Y.matrix)
            : Y.matrixWorld.multiplyMatrices(Q.matrixWorld, Y.matrix),
            Y.matrixWorldInverse.copy(Y.matrixWorld).invert());
        }
        this.updateCamera = function (Y) {
          if (s === null) return;
          let Q = Y.near,
            ye = Y.far;
          (m.texture !== null &&
            (m.depthNear > 0 && (Q = m.depthNear),
            m.depthFar > 0 && (ye = m.depthFar)),
            (O.near = y.near = b.near = Q),
            (O.far = y.far = b.far = ye),
            (B !== O.near || H !== O.far) &&
              (s.updateRenderState({ depthNear: O.near, depthFar: O.far }),
              (B = O.near),
              (H = O.far)),
            (O.layers.mask = Y.layers.mask | 6),
            (b.layers.mask = O.layers.mask & 3),
            (y.layers.mask = O.layers.mask & 5));
          let Ie = Y.parent,
            Se = O.cameras;
          _e(O, Ie);
          for (let $e = 0; $e < Se.length; $e++) _e(Se[$e], Ie);
          (Se.length === 2
            ? ue(O, b, y)
            : O.projectionMatrix.copy(b.projectionMatrix),
            Be(Y, O, Ie));
        };
        function Be(Y, Q, ye) {
          (ye === null
            ? Y.matrix.copy(Q.matrixWorld)
            : (Y.matrix.copy(ye.matrixWorld),
              Y.matrix.invert(),
              Y.matrix.multiply(Q.matrixWorld)),
            Y.matrix.decompose(Y.position, Y.quaternion, Y.scale),
            Y.updateMatrixWorld(!0),
            Y.projectionMatrix.copy(Q.projectionMatrix),
            Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),
            Y.isPerspectiveCamera &&
              ((Y.fov = za * 2 * Math.atan(1 / Y.projectionMatrix.elements[5])),
              (Y.zoom = 1)));
        }
        ((this.getCamera = function () {
          return O;
        }),
          (this.getFoveation = function () {
            if (!(f === null && p === null)) return l;
          }),
          (this.setFoveation = function (Y) {
            ((l = Y),
              f !== null && (f.fixedFoveation = Y),
              p !== null &&
                p.fixedFoveation !== void 0 &&
                (p.fixedFoveation = Y));
          }),
          (this.hasDepthSensing = function () {
            return m.texture !== null;
          }),
          (this.getDepthSensingMesh = function () {
            return m.getMesh(O);
          }),
          (this.getCameraTexture = function (Y) {
            return d[Y];
          }));
        let Je = null;
        function et(Y, Q) {
          if (((h = Q.getViewerPose(c || a)), (g = Q), h !== null)) {
            let ye = h.views;
            p !== null &&
              (e.setRenderTargetFramebuffer(v, p.framebuffer),
              e.setRenderTarget(v));
            let Ie = !1;
            ye.length !== O.cameras.length &&
              ((O.cameras.length = 0), (Ie = !0));
            for (let A = 0; A < ye.length; A++) {
              let ne = ye[A],
                $ = null;
              if (p !== null) $ = p.getViewport(ne);
              else {
                let Z = u.getViewSubImage(f, ne);
                (($ = Z.viewport),
                  A === 0 &&
                    (e.setRenderTargetTextures(
                      v,
                      Z.colorTexture,
                      Z.depthStencilTexture,
                    ),
                    e.setRenderTarget(v)));
              }
              let J = R[A];
              (J === void 0 &&
                ((J = new Yt()),
                J.layers.enable(A),
                (J.viewport = new vt()),
                (R[A] = J)),
                J.matrix.fromArray(ne.transform.matrix),
                J.matrix.decompose(J.position, J.quaternion, J.scale),
                J.projectionMatrix.fromArray(ne.projectionMatrix),
                J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),
                J.viewport.set($.x, $.y, $.width, $.height),
                A === 0 &&
                  (O.matrix.copy(J.matrix),
                  O.matrix.decompose(O.position, O.quaternion, O.scale)),
                Ie === !0 && O.cameras.push(J));
            }
            let Se = s.enabledFeatures;
            if (
              Se &&
              Se.includes("depth-sensing") &&
              s.depthUsage == "gpu-optimized" &&
              _
            ) {
              u = n.getBinding();
              let A = u.getDepthInformation(ye[0]);
              A && A.isValid && A.texture && m.init(A, s.renderState);
            }
            if (Se && Se.includes("camera-access") && _) {
              (e.state.unbindTexture(), (u = n.getBinding()));
              for (let A = 0; A < ye.length; A++) {
                let ne = ye[A].camera;
                if (ne) {
                  let $ = d[ne];
                  $ || (($ = new gr()), (d[ne] = $));
                  let J = u.getCameraImage(ne);
                  $.sourceTexture = J;
                }
              }
            }
          }
          for (let ye = 0; ye < C.length; ye++) {
            let Ie = E[ye],
              Se = C[ye];
            Ie !== null && Se !== void 0 && Se.update(Ie, Q, c || a);
          }
          (Je && Je(Y, Q),
            Q.detectedPlanes &&
              n.dispatchEvent({ type: "planesdetected", data: Q }),
            (g = null));
        }
        let Ke = new gd();
        (Ke.setAnimationLoop(et),
          (this.setAnimationLoop = function (Y) {
            Je = Y;
          }),
          (this.dispose = function () {}));
      }
    },
    Wi = new yn(),
    E_ = new ut();
  function A_(i, e) {
    function t(m, d) {
      (m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix));
    }
    function n(m, d) {
      (d.color.getRGB(m.fogColor.value, Uc(i)),
        d.isFog
          ? ((m.fogNear.value = d.near), (m.fogFar.value = d.far))
          : d.isFogExp2 && (m.fogDensity.value = d.density));
    }
    function s(m, d, T, S, v) {
      d.isMeshBasicMaterial || d.isMeshLambertMaterial
        ? r(m, d)
        : d.isMeshToonMaterial
          ? (r(m, d), u(m, d))
          : d.isMeshPhongMaterial
            ? (r(m, d), h(m, d))
            : d.isMeshStandardMaterial
              ? (r(m, d), f(m, d), d.isMeshPhysicalMaterial && p(m, d, v))
              : d.isMeshMatcapMaterial
                ? (r(m, d), g(m, d))
                : d.isMeshDepthMaterial
                  ? r(m, d)
                  : d.isMeshDistanceMaterial
                    ? (r(m, d), _(m, d))
                    : d.isMeshNormalMaterial
                      ? r(m, d)
                      : d.isLineBasicMaterial
                        ? (a(m, d), d.isLineDashedMaterial && o(m, d))
                        : d.isPointsMaterial
                          ? l(m, d, T, S)
                          : d.isSpriteMaterial
                            ? c(m, d)
                            : d.isShadowMaterial
                              ? (m.color.value.copy(d.color),
                                (m.opacity.value = d.opacity))
                              : d.isShaderMaterial &&
                                (d.uniformsNeedUpdate = !1);
    }
    function r(m, d) {
      ((m.opacity.value = d.opacity),
        d.color && m.diffuse.value.copy(d.color),
        d.emissive &&
          m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),
        d.map && ((m.map.value = d.map), t(d.map, m.mapTransform)),
        d.alphaMap &&
          ((m.alphaMap.value = d.alphaMap), t(d.alphaMap, m.alphaMapTransform)),
        d.bumpMap &&
          ((m.bumpMap.value = d.bumpMap),
          t(d.bumpMap, m.bumpMapTransform),
          (m.bumpScale.value = d.bumpScale),
          d.side === Nt && (m.bumpScale.value *= -1)),
        d.normalMap &&
          ((m.normalMap.value = d.normalMap),
          t(d.normalMap, m.normalMapTransform),
          m.normalScale.value.copy(d.normalScale),
          d.side === Nt && m.normalScale.value.negate()),
        d.displacementMap &&
          ((m.displacementMap.value = d.displacementMap),
          t(d.displacementMap, m.displacementMapTransform),
          (m.displacementScale.value = d.displacementScale),
          (m.displacementBias.value = d.displacementBias)),
        d.emissiveMap &&
          ((m.emissiveMap.value = d.emissiveMap),
          t(d.emissiveMap, m.emissiveMapTransform)),
        d.specularMap &&
          ((m.specularMap.value = d.specularMap),
          t(d.specularMap, m.specularMapTransform)),
        d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
      let T = e.get(d),
        S = T.envMap,
        v = T.envMapRotation;
      (S &&
        ((m.envMap.value = S),
        Wi.copy(v),
        (Wi.x *= -1),
        (Wi.y *= -1),
        (Wi.z *= -1),
        S.isCubeTexture &&
          S.isRenderTargetTexture === !1 &&
          ((Wi.y *= -1), (Wi.z *= -1)),
        m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Wi)),
        (m.flipEnvMap.value =
          S.isCubeTexture && S.isRenderTargetTexture === !1 ? -1 : 1),
        (m.reflectivity.value = d.reflectivity),
        (m.ior.value = d.ior),
        (m.refractionRatio.value = d.refractionRatio)),
        d.lightMap &&
          ((m.lightMap.value = d.lightMap),
          (m.lightMapIntensity.value = d.lightMapIntensity),
          t(d.lightMap, m.lightMapTransform)),
        d.aoMap &&
          ((m.aoMap.value = d.aoMap),
          (m.aoMapIntensity.value = d.aoMapIntensity),
          t(d.aoMap, m.aoMapTransform)));
    }
    function a(m, d) {
      (m.diffuse.value.copy(d.color),
        (m.opacity.value = d.opacity),
        d.map && ((m.map.value = d.map), t(d.map, m.mapTransform)));
    }
    function o(m, d) {
      ((m.dashSize.value = d.dashSize),
        (m.totalSize.value = d.dashSize + d.gapSize),
        (m.scale.value = d.scale));
    }
    function l(m, d, T, S) {
      (m.diffuse.value.copy(d.color),
        (m.opacity.value = d.opacity),
        (m.size.value = d.size * T),
        (m.scale.value = S * 0.5),
        d.map && ((m.map.value = d.map), t(d.map, m.uvTransform)),
        d.alphaMap &&
          ((m.alphaMap.value = d.alphaMap), t(d.alphaMap, m.alphaMapTransform)),
        d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
    }
    function c(m, d) {
      (m.diffuse.value.copy(d.color),
        (m.opacity.value = d.opacity),
        (m.rotation.value = d.rotation),
        d.map && ((m.map.value = d.map), t(d.map, m.mapTransform)),
        d.alphaMap &&
          ((m.alphaMap.value = d.alphaMap), t(d.alphaMap, m.alphaMapTransform)),
        d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
    }
    function h(m, d) {
      (m.specular.value.copy(d.specular),
        (m.shininess.value = Math.max(d.shininess, 1e-4)));
    }
    function u(m, d) {
      d.gradientMap && (m.gradientMap.value = d.gradientMap);
    }
    function f(m, d) {
      ((m.metalness.value = d.metalness),
        d.metalnessMap &&
          ((m.metalnessMap.value = d.metalnessMap),
          t(d.metalnessMap, m.metalnessMapTransform)),
        (m.roughness.value = d.roughness),
        d.roughnessMap &&
          ((m.roughnessMap.value = d.roughnessMap),
          t(d.roughnessMap, m.roughnessMapTransform)),
        d.envMap && (m.envMapIntensity.value = d.envMapIntensity));
    }
    function p(m, d, T) {
      ((m.ior.value = d.ior),
        d.sheen > 0 &&
          (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),
          (m.sheenRoughness.value = d.sheenRoughness),
          d.sheenColorMap &&
            ((m.sheenColorMap.value = d.sheenColorMap),
            t(d.sheenColorMap, m.sheenColorMapTransform)),
          d.sheenRoughnessMap &&
            ((m.sheenRoughnessMap.value = d.sheenRoughnessMap),
            t(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
        d.clearcoat > 0 &&
          ((m.clearcoat.value = d.clearcoat),
          (m.clearcoatRoughness.value = d.clearcoatRoughness),
          d.clearcoatMap &&
            ((m.clearcoatMap.value = d.clearcoatMap),
            t(d.clearcoatMap, m.clearcoatMapTransform)),
          d.clearcoatRoughnessMap &&
            ((m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap),
            t(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
          d.clearcoatNormalMap &&
            ((m.clearcoatNormalMap.value = d.clearcoatNormalMap),
            t(d.clearcoatNormalMap, m.clearcoatNormalMapTransform),
            m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),
            d.side === Nt && m.clearcoatNormalScale.value.negate())),
        d.dispersion > 0 && (m.dispersion.value = d.dispersion),
        d.iridescence > 0 &&
          ((m.iridescence.value = d.iridescence),
          (m.iridescenceIOR.value = d.iridescenceIOR),
          (m.iridescenceThicknessMinimum.value =
            d.iridescenceThicknessRange[0]),
          (m.iridescenceThicknessMaximum.value =
            d.iridescenceThicknessRange[1]),
          d.iridescenceMap &&
            ((m.iridescenceMap.value = d.iridescenceMap),
            t(d.iridescenceMap, m.iridescenceMapTransform)),
          d.iridescenceThicknessMap &&
            ((m.iridescenceThicknessMap.value = d.iridescenceThicknessMap),
            t(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
        d.transmission > 0 &&
          ((m.transmission.value = d.transmission),
          (m.transmissionSamplerMap.value = T.texture),
          m.transmissionSamplerSize.value.set(T.width, T.height),
          d.transmissionMap &&
            ((m.transmissionMap.value = d.transmissionMap),
            t(d.transmissionMap, m.transmissionMapTransform)),
          (m.thickness.value = d.thickness),
          d.thicknessMap &&
            ((m.thicknessMap.value = d.thicknessMap),
            t(d.thicknessMap, m.thicknessMapTransform)),
          (m.attenuationDistance.value = d.attenuationDistance),
          m.attenuationColor.value.copy(d.attenuationColor)),
        d.anisotropy > 0 &&
          (m.anisotropyVector.value.set(
            d.anisotropy * Math.cos(d.anisotropyRotation),
            d.anisotropy * Math.sin(d.anisotropyRotation),
          ),
          d.anisotropyMap &&
            ((m.anisotropyMap.value = d.anisotropyMap),
            t(d.anisotropyMap, m.anisotropyMapTransform))),
        (m.specularIntensity.value = d.specularIntensity),
        m.specularColor.value.copy(d.specularColor),
        d.specularColorMap &&
          ((m.specularColorMap.value = d.specularColorMap),
          t(d.specularColorMap, m.specularColorMapTransform)),
        d.specularIntensityMap &&
          ((m.specularIntensityMap.value = d.specularIntensityMap),
          t(d.specularIntensityMap, m.specularIntensityMapTransform)));
    }
    function g(m, d) {
      d.matcap && (m.matcap.value = d.matcap);
    }
    function _(m, d) {
      let T = e.get(d).light;
      (m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),
        (m.nearDistance.value = T.shadow.camera.near),
        (m.farDistance.value = T.shadow.camera.far));
    }
    return { refreshFogUniforms: n, refreshMaterialUniforms: s };
  }
  function C_(i, e, t, n) {
    let s = {},
      r = {},
      a = [],
      o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
    function l(T, S) {
      let v = S.program;
      n.uniformBlockBinding(T, v);
    }
    function c(T, S) {
      let v = s[T.id];
      v === void 0 &&
        (g(T), (v = h(T)), (s[T.id] = v), T.addEventListener("dispose", m));
      let C = S.program;
      n.updateUBOMapping(T, C);
      let E = e.render.frame;
      r[T.id] !== E && (f(T), (r[T.id] = E));
    }
    function h(T) {
      let S = u();
      T.__bindingPointIndex = S;
      let v = i.createBuffer(),
        C = T.__size,
        E = T.usage;
      return (
        i.bindBuffer(i.UNIFORM_BUFFER, v),
        i.bufferData(i.UNIFORM_BUFFER, C, E),
        i.bindBuffer(i.UNIFORM_BUFFER, null),
        i.bindBufferBase(i.UNIFORM_BUFFER, S, v),
        v
      );
    }
    function u() {
      for (let T = 0; T < o; T++)
        if (a.indexOf(T) === -1) return (a.push(T), T);
      return (
        console.error(
          "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
        ),
        0
      );
    }
    function f(T) {
      let S = s[T.id],
        v = T.uniforms,
        C = T.__cache;
      i.bindBuffer(i.UNIFORM_BUFFER, S);
      for (let E = 0, I = v.length; E < I; E++) {
        let L = Array.isArray(v[E]) ? v[E] : [v[E]];
        for (let b = 0, y = L.length; b < y; b++) {
          let R = L[b];
          if (p(R, E, b, C) === !0) {
            let O = R.__offset,
              B = Array.isArray(R.value) ? R.value : [R.value],
              H = 0;
            for (let X = 0; X < B.length; X++) {
              let G = B[X],
                ee = _(G);
              typeof G == "number" || typeof G == "boolean"
                ? ((R.__data[0] = G),
                  i.bufferSubData(i.UNIFORM_BUFFER, O + H, R.__data))
                : G.isMatrix3
                  ? ((R.__data[0] = G.elements[0]),
                    (R.__data[1] = G.elements[1]),
                    (R.__data[2] = G.elements[2]),
                    (R.__data[3] = 0),
                    (R.__data[4] = G.elements[3]),
                    (R.__data[5] = G.elements[4]),
                    (R.__data[6] = G.elements[5]),
                    (R.__data[7] = 0),
                    (R.__data[8] = G.elements[6]),
                    (R.__data[9] = G.elements[7]),
                    (R.__data[10] = G.elements[8]),
                    (R.__data[11] = 0))
                  : (G.toArray(R.__data, H),
                    (H += ee.storage / Float32Array.BYTES_PER_ELEMENT));
            }
            i.bufferSubData(i.UNIFORM_BUFFER, O, R.__data);
          }
        }
      }
      i.bindBuffer(i.UNIFORM_BUFFER, null);
    }
    function p(T, S, v, C) {
      let E = T.value,
        I = S + "_" + v;
      if (C[I] === void 0)
        return (
          typeof E == "number" || typeof E == "boolean"
            ? (C[I] = E)
            : (C[I] = E.clone()),
          !0
        );
      {
        let L = C[I];
        if (typeof E == "number" || typeof E == "boolean") {
          if (L !== E) return ((C[I] = E), !0);
        } else if (L.equals(E) === !1) return (L.copy(E), !0);
      }
      return !1;
    }
    function g(T) {
      let S = T.uniforms,
        v = 0,
        C = 16;
      for (let I = 0, L = S.length; I < L; I++) {
        let b = Array.isArray(S[I]) ? S[I] : [S[I]];
        for (let y = 0, R = b.length; y < R; y++) {
          let O = b[y],
            B = Array.isArray(O.value) ? O.value : [O.value];
          for (let H = 0, X = B.length; H < X; H++) {
            let G = B[H],
              ee = _(G),
              V = v % C,
              he = V % ee.boundary,
              ue = V + he;
            ((v += he),
              ue !== 0 && C - ue < ee.storage && (v += C - ue),
              (O.__data = new Float32Array(
                ee.storage / Float32Array.BYTES_PER_ELEMENT,
              )),
              (O.__offset = v),
              (v += ee.storage));
          }
        }
      }
      let E = v % C;
      return (E > 0 && (v += C - E), (T.__size = v), (T.__cache = {}), this);
    }
    function _(T) {
      let S = { boundary: 0, storage: 0 };
      return (
        typeof T == "number" || typeof T == "boolean"
          ? ((S.boundary = 4), (S.storage = 4))
          : T.isVector2
            ? ((S.boundary = 8), (S.storage = 8))
            : T.isVector3 || T.isColor
              ? ((S.boundary = 16), (S.storage = 12))
              : T.isVector4
                ? ((S.boundary = 16), (S.storage = 16))
                : T.isMatrix3
                  ? ((S.boundary = 48), (S.storage = 48))
                  : T.isMatrix4
                    ? ((S.boundary = 64), (S.storage = 64))
                    : T.isTexture
                      ? console.warn(
                          "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                        )
                      : console.warn(
                          "THREE.WebGLRenderer: Unsupported uniform value type.",
                          T,
                        ),
        S
      );
    }
    function m(T) {
      let S = T.target;
      S.removeEventListener("dispose", m);
      let v = a.indexOf(S.__bindingPointIndex);
      (a.splice(v, 1), i.deleteBuffer(s[S.id]), delete s[S.id], delete r[S.id]);
    }
    function d() {
      for (let T in s) i.deleteBuffer(s[T]);
      ((a = []), (s = {}), (r = {}));
    }
    return { bind: l, update: c, dispose: d };
  }
  var ll = class {
    constructor(e = {}) {
      let {
        canvas: t = Bu(),
        context: n = null,
        depth: s = !0,
        stencil: r = !1,
        alpha: a = !1,
        antialias: o = !1,
        premultipliedAlpha: l = !0,
        preserveDrawingBuffer: c = !1,
        powerPreference: h = "default",
        failIfMajorPerformanceCaveat: u = !1,
        reversedDepthBuffer: f = !1,
      } = e;
      this.isWebGLRenderer = !0;
      let p;
      if (n !== null) {
        if (
          typeof WebGLRenderingContext < "u" &&
          n instanceof WebGLRenderingContext
        )
          throw new Error(
            "THREE.WebGLRenderer: WebGL 1 is not supported since r163.",
          );
        p = n.getContextAttributes().alpha;
      } else p = a;
      let g = new Uint32Array(4),
        _ = new Int32Array(4),
        m = null,
        d = null,
        T = [],
        S = [];
      ((this.domElement = t),
        (this.debug = { checkShaderErrors: !0, onShaderError: null }),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.sortObjects = !0),
        (this.clippingPlanes = []),
        (this.localClippingEnabled = !1),
        (this.toneMapping = jn),
        (this.toneMappingExposure = 1),
        (this.transmissionResolutionScale = 1));
      let v = this,
        C = !1;
      this._outputColorSpace = Gt;
      let E = 0,
        I = 0,
        L = null,
        b = -1,
        y = null,
        R = new vt(),
        O = new vt(),
        B = null,
        H = new Ze(0),
        X = 0,
        G = t.width,
        ee = t.height,
        V = 1,
        he = null,
        ue = null,
        _e = new vt(0, 0, G, ee),
        Be = new vt(0, 0, G, ee),
        Je = !1,
        et = new Ts(),
        Ke = !1,
        Y = !1,
        Q = new ut(),
        ye = new D(),
        Ie = new vt(),
        Se = {
          background: null,
          fog: null,
          environment: null,
          overrideMaterial: null,
          isScene: !0,
        },
        $e = !1;
      function ot() {
        return L === null ? V : 1;
      }
      let A = n;
      function ne(M, U) {
        return t.getContext(M, U);
      }
      try {
        let M = {
          alpha: !0,
          depth: s,
          stencil: r,
          antialias: o,
          premultipliedAlpha: l,
          preserveDrawingBuffer: c,
          powerPreference: h,
          failIfMajorPerformanceCaveat: u,
        };
        if (
          ("setAttribute" in t &&
            t.setAttribute("data-engine", `three.js r${"180"}`),
          t.addEventListener("webglcontextlost", pe, !1),
          t.addEventListener("webglcontextrestored", we, !1),
          t.addEventListener("webglcontextcreationerror", re, !1),
          A === null)
        ) {
          let U = "webgl2";
          if (((A = ne(U, M)), A === null))
            throw ne(U)
              ? new Error(
                  "Error creating WebGL context with your selected attributes.",
                )
              : new Error("Error creating WebGL context.");
        }
      } catch (M) {
        throw (console.error("THREE.WebGLRenderer: " + M.message), M);
      }
      let $,
        J,
        Z,
        de,
        ie,
        fe,
        He,
        ke,
        w,
        x,
        F,
        W,
        te,
        q,
        Re,
        ce,
        Ee,
        Ae,
        se,
        Me,
        Oe,
        Pe,
        xe,
        Xe;
      function P() {
        (($ = new qg(A)),
          $.init(),
          (Pe = new b_(A, $)),
          (J = new zg(A, $, e, Pe)),
          (Z = new M_(A, $)),
          J.reversedDepthBuffer && f && Z.buffers.depth.setReversed(!0),
          (de = new Jg(A)),
          (ie = new l_()),
          (fe = new S_(A, $, Z, ie, J, Pe, de)),
          (He = new Vg(v)),
          (ke = new Xg(v)),
          (w = new tp(A)),
          (xe = new Og(A, w)),
          (x = new Yg(A, w, de, xe)),
          (F = new Kg(A, x, w, de)),
          (se = new $g(A, J, fe)),
          (ce = new kg(ie)),
          (W = new o_(v, He, ke, $, J, xe, ce)),
          (te = new A_(v, ie)),
          (q = new h_()),
          (Re = new g_($)),
          (Ae = new Fg(v, He, ke, Z, F, p, l)),
          (Ee = new v_(v, F, J)),
          (Xe = new C_(A, de, J, Z)),
          (Me = new Bg(A, $, de)),
          (Oe = new Zg(A, $, de)),
          (de.programs = W.programs),
          (v.capabilities = J),
          (v.extensions = $),
          (v.properties = ie),
          (v.renderLists = q),
          (v.shadowMap = Ee),
          (v.state = Z),
          (v.info = de));
      }
      P();
      let oe = new jc(v, A);
      ((this.xr = oe),
        (this.getContext = function () {
          return A;
        }),
        (this.getContextAttributes = function () {
          return A.getContextAttributes();
        }),
        (this.forceContextLoss = function () {
          let M = $.get("WEBGL_lose_context");
          M && M.loseContext();
        }),
        (this.forceContextRestore = function () {
          let M = $.get("WEBGL_lose_context");
          M && M.restoreContext();
        }),
        (this.getPixelRatio = function () {
          return V;
        }),
        (this.setPixelRatio = function (M) {
          M !== void 0 && ((V = M), this.setSize(G, ee, !1));
        }),
        (this.getSize = function (M) {
          return M.set(G, ee);
        }),
        (this.setSize = function (M, U, z = !0) {
          if (oe.isPresenting) {
            console.warn(
              "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
            );
            return;
          }
          ((G = M),
            (ee = U),
            (t.width = Math.floor(M * V)),
            (t.height = Math.floor(U * V)),
            z === !0 &&
              ((t.style.width = M + "px"), (t.style.height = U + "px")),
            this.setViewport(0, 0, M, U));
        }),
        (this.getDrawingBufferSize = function (M) {
          return M.set(G * V, ee * V).floor();
        }),
        (this.setDrawingBufferSize = function (M, U, z) {
          ((G = M),
            (ee = U),
            (V = z),
            (t.width = Math.floor(M * z)),
            (t.height = Math.floor(U * z)),
            this.setViewport(0, 0, M, U));
        }),
        (this.getCurrentViewport = function (M) {
          return M.copy(R);
        }),
        (this.getViewport = function (M) {
          return M.copy(_e);
        }),
        (this.setViewport = function (M, U, z, k) {
          (M.isVector4 ? _e.set(M.x, M.y, M.z, M.w) : _e.set(M, U, z, k),
            Z.viewport(R.copy(_e).multiplyScalar(V).round()));
        }),
        (this.getScissor = function (M) {
          return M.copy(Be);
        }),
        (this.setScissor = function (M, U, z, k) {
          (M.isVector4 ? Be.set(M.x, M.y, M.z, M.w) : Be.set(M, U, z, k),
            Z.scissor(O.copy(Be).multiplyScalar(V).round()));
        }),
        (this.getScissorTest = function () {
          return Je;
        }),
        (this.setScissorTest = function (M) {
          Z.setScissorTest((Je = M));
        }),
        (this.setOpaqueSort = function (M) {
          he = M;
        }),
        (this.setTransparentSort = function (M) {
          ue = M;
        }),
        (this.getClearColor = function (M) {
          return M.copy(Ae.getClearColor());
        }),
        (this.setClearColor = function () {
          Ae.setClearColor(...arguments);
        }),
        (this.getClearAlpha = function () {
          return Ae.getClearAlpha();
        }),
        (this.setClearAlpha = function () {
          Ae.setClearAlpha(...arguments);
        }),
        (this.clear = function (M = !0, U = !0, z = !0) {
          let k = 0;
          if (M) {
            let N = !1;
            if (L !== null) {
              let ae = L.texture.format;
              N = ae === Ro || ae === Co || ae === Ao;
            }
            if (N) {
              let ae = L.texture.type,
                ve =
                  ae === Sn ||
                  ae === mi ||
                  ae === Ps ||
                  ae === Ds ||
                  ae === To ||
                  ae === Eo,
                Te = Ae.getClearColor(),
                be = Ae.getClearAlpha(),
                Ne = Te.r,
                ze = Te.g,
                De = Te.b;
              ve
                ? ((g[0] = Ne),
                  (g[1] = ze),
                  (g[2] = De),
                  (g[3] = be),
                  A.clearBufferuiv(A.COLOR, 0, g))
                : ((_[0] = Ne),
                  (_[1] = ze),
                  (_[2] = De),
                  (_[3] = be),
                  A.clearBufferiv(A.COLOR, 0, _));
            } else k |= A.COLOR_BUFFER_BIT;
          }
          (U && (k |= A.DEPTH_BUFFER_BIT),
            z &&
              ((k |= A.STENCIL_BUFFER_BIT),
              this.state.buffers.stencil.setMask(4294967295)),
            A.clear(k));
        }),
        (this.clearColor = function () {
          this.clear(!0, !1, !1);
        }),
        (this.clearDepth = function () {
          this.clear(!1, !0, !1);
        }),
        (this.clearStencil = function () {
          this.clear(!1, !1, !0);
        }),
        (this.dispose = function () {
          (t.removeEventListener("webglcontextlost", pe, !1),
            t.removeEventListener("webglcontextrestored", we, !1),
            t.removeEventListener("webglcontextcreationerror", re, !1),
            Ae.dispose(),
            q.dispose(),
            Re.dispose(),
            ie.dispose(),
            He.dispose(),
            ke.dispose(),
            F.dispose(),
            xe.dispose(),
            Xe.dispose(),
            W.dispose(),
            oe.dispose(),
            oe.removeEventListener("sessionstart", Tn),
            oe.removeEventListener("sessionend", _h),
            wi.stop());
        }));
      function pe(M) {
        (M.preventDefault(),
          console.log("THREE.WebGLRenderer: Context Lost."),
          (C = !0));
      }
      function we() {
        (console.log("THREE.WebGLRenderer: Context Restored."), (C = !1));
        let M = de.autoReset,
          U = Ee.enabled,
          z = Ee.autoUpdate,
          k = Ee.needsUpdate,
          N = Ee.type;
        (P(),
          (de.autoReset = M),
          (Ee.enabled = U),
          (Ee.autoUpdate = z),
          (Ee.needsUpdate = k),
          (Ee.type = N));
      }
      function re(M) {
        console.error(
          "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
          M.statusMessage,
        );
      }
      function K(M) {
        let U = M.target;
        (U.removeEventListener("dispose", K), Ce(U));
      }
      function Ce(M) {
        (Ge(M), ie.remove(M));
      }
      function Ge(M) {
        let U = ie.get(M).programs;
        U !== void 0 &&
          (U.forEach(function (z) {
            W.releaseProgram(z);
          }),
          M.isShaderMaterial && W.releaseShaderCache(M));
      }
      this.renderBufferDirect = function (M, U, z, k, N, ae) {
        U === null && (U = Se);
        let ve = N.isMesh && N.matrixWorld.determinant() < 0,
          Te = Gd(M, U, z, k, N);
        Z.setMaterial(k, ve);
        let be = z.index,
          Ne = 1;
        if (k.wireframe === !0) {
          if (((be = x.getWireframeAttribute(z)), be === void 0)) return;
          Ne = 2;
        }
        let ze = z.drawRange,
          De = z.attributes.position,
          Qe = ze.start * Ne,
          lt = (ze.start + ze.count) * Ne;
        (ae !== null &&
          ((Qe = Math.max(Qe, ae.start * Ne)),
          (lt = Math.min(lt, (ae.start + ae.count) * Ne))),
          be !== null
            ? ((Qe = Math.max(Qe, 0)), (lt = Math.min(lt, be.count)))
            : De != null &&
              ((Qe = Math.max(Qe, 0)), (lt = Math.min(lt, De.count))));
        let St = lt - Qe;
        if (St < 0 || St === 1 / 0) return;
        xe.setup(N, k, Te, z, be);
        let dt,
          ct = Me;
        if (
          (be !== null && ((dt = w.get(be)), (ct = Oe), ct.setIndex(dt)),
          N.isMesh)
        )
          k.wireframe === !0
            ? (Z.setLineWidth(k.wireframeLinewidth * ot()), ct.setMode(A.LINES))
            : ct.setMode(A.TRIANGLES);
        else if (N.isLine) {
          let Ue = k.linewidth;
          (Ue === void 0 && (Ue = 1),
            Z.setLineWidth(Ue * ot()),
            N.isLineSegments
              ? ct.setMode(A.LINES)
              : N.isLineLoop
                ? ct.setMode(A.LINE_LOOP)
                : ct.setMode(A.LINE_STRIP));
        } else
          N.isPoints
            ? ct.setMode(A.POINTS)
            : N.isSprite && ct.setMode(A.TRIANGLES);
        if (N.isBatchedMesh)
          if (N._multiDrawInstances !== null)
            (vs(
              "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
            ),
              ct.renderMultiDrawInstances(
                N._multiDrawStarts,
                N._multiDrawCounts,
                N._multiDrawCount,
                N._multiDrawInstances,
              ));
          else if ($.get("WEBGL_multi_draw"))
            ct.renderMultiDraw(
              N._multiDrawStarts,
              N._multiDrawCounts,
              N._multiDrawCount,
            );
          else {
            let Ue = N._multiDrawStarts,
              gt = N._multiDrawCounts,
              nt = N._multiDrawCount,
              jt = be ? w.get(be).bytesPerElement : 1,
              is = ie.get(k).currentProgram.getUniforms();
            for (let Qt = 0; Qt < nt; Qt++)
              (is.setValue(A, "_gl_DrawID", Qt),
                ct.render(Ue[Qt] / jt, gt[Qt]));
          }
        else if (N.isInstancedMesh) ct.renderInstances(Qe, St, N.count);
        else if (z.isInstancedBufferGeometry) {
          let Ue = z._maxInstanceCount !== void 0 ? z._maxInstanceCount : 1 / 0,
            gt = Math.min(z.instanceCount, Ue);
          ct.renderInstances(Qe, St, gt);
        } else ct.render(Qe, St);
      };
      function ht(M, U, z) {
        M.transparent === !0 && M.side === Pn && M.forceSinglePass === !1
          ? ((M.side = Nt),
            (M.needsUpdate = !0),
            aa(M, U, z),
            (M.side = Zn),
            (M.needsUpdate = !0),
            aa(M, U, z),
            (M.side = Pn))
          : aa(M, U, z);
      }
      ((this.compile = function (M, U, z = null) {
        (z === null && (z = M),
          (d = Re.get(z)),
          d.init(U),
          S.push(d),
          z.traverseVisible(function (N) {
            N.isLight &&
              N.layers.test(U.layers) &&
              (d.pushLight(N), N.castShadow && d.pushShadow(N));
          }),
          M !== z &&
            M.traverseVisible(function (N) {
              N.isLight &&
                N.layers.test(U.layers) &&
                (d.pushLight(N), N.castShadow && d.pushShadow(N));
            }),
          d.setupLights());
        let k = new Set();
        return (
          M.traverse(function (N) {
            if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite)) return;
            let ae = N.material;
            if (ae)
              if (Array.isArray(ae))
                for (let ve = 0; ve < ae.length; ve++) {
                  let Te = ae[ve];
                  (ht(Te, z, N), k.add(Te));
                }
              else (ht(ae, z, N), k.add(ae));
          }),
          (d = S.pop()),
          k
        );
      }),
        (this.compileAsync = function (M, U, z = null) {
          let k = this.compile(M, U, z);
          return new Promise((N) => {
            function ae() {
              if (
                (k.forEach(function (ve) {
                  ie.get(ve).currentProgram.isReady() && k.delete(ve);
                }),
                k.size === 0)
              ) {
                N(M);
                return;
              }
              setTimeout(ae, 10);
            }
            $.get("KHR_parallel_shader_compile") !== null
              ? ae()
              : setTimeout(ae, 10);
          });
        }));
      let it = null;
      function zn(M) {
        it && it(M);
      }
      function Tn() {
        wi.stop();
      }
      function _h() {
        wi.start();
      }
      let wi = new gd();
      (wi.setAnimationLoop(zn),
        typeof self < "u" && wi.setContext(self),
        (this.setAnimationLoop = function (M) {
          ((it = M),
            oe.setAnimationLoop(M),
            M === null ? wi.stop() : wi.start());
        }),
        oe.addEventListener("sessionstart", Tn),
        oe.addEventListener("sessionend", _h),
        (this.render = function (M, U) {
          if (U !== void 0 && U.isCamera !== !0) {
            console.error(
              "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
            );
            return;
          }
          if (C === !0) return;
          if (
            (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(),
            U.parent === null &&
              U.matrixWorldAutoUpdate === !0 &&
              U.updateMatrixWorld(),
            oe.enabled === !0 &&
              oe.isPresenting === !0 &&
              (oe.cameraAutoUpdate === !0 && oe.updateCamera(U),
              (U = oe.getCamera())),
            M.isScene === !0 && M.onBeforeRender(v, M, U, L),
            (d = Re.get(M, S.length)),
            d.init(U),
            S.push(d),
            Q.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse),
            et.setFromProjectionMatrix(Q, xn, U.reversedDepth),
            (Y = this.localClippingEnabled),
            (Ke = ce.init(this.clippingPlanes, Y)),
            (m = q.get(M, T.length)),
            m.init(),
            T.push(m),
            oe.enabled === !0 && oe.isPresenting === !0)
          ) {
            let ae = v.xr.getDepthSensingMesh();
            ae !== null && El(ae, U, -1 / 0, v.sortObjects);
          }
          (El(M, U, 0, v.sortObjects),
            m.finish(),
            v.sortObjects === !0 && m.sort(he, ue),
            ($e =
              oe.enabled === !1 ||
              oe.isPresenting === !1 ||
              oe.hasDepthSensing() === !1),
            $e && Ae.addToRenderList(m, M),
            this.info.render.frame++,
            Ke === !0 && ce.beginShadows());
          let z = d.state.shadowsArray;
          (Ee.render(z, M, U),
            Ke === !0 && ce.endShadows(),
            this.info.autoReset === !0 && this.info.reset());
          let k = m.opaque,
            N = m.transmissive;
          if ((d.setupLights(), U.isArrayCamera)) {
            let ae = U.cameras;
            if (N.length > 0)
              for (let ve = 0, Te = ae.length; ve < Te; ve++) {
                let be = ae[ve];
                vh(k, N, M, be);
              }
            $e && Ae.render(M);
            for (let ve = 0, Te = ae.length; ve < Te; ve++) {
              let be = ae[ve];
              xh(m, M, be, be.viewport);
            }
          } else
            (N.length > 0 && vh(k, N, M, U), $e && Ae.render(M), xh(m, M, U));
          (L !== null &&
            I === 0 &&
            (fe.updateMultisampleRenderTarget(L),
            fe.updateRenderTargetMipmap(L)),
            M.isScene === !0 && M.onAfterRender(v, M, U),
            xe.resetDefaultState(),
            (b = -1),
            (y = null),
            S.pop(),
            S.length > 0
              ? ((d = S[S.length - 1]),
                Ke === !0 &&
                  ce.setGlobalState(v.clippingPlanes, d.state.camera))
              : (d = null),
            T.pop(),
            T.length > 0 ? (m = T[T.length - 1]) : (m = null));
        }));
      function El(M, U, z, k) {
        if (M.visible === !1) return;
        if (M.layers.test(U.layers)) {
          if (M.isGroup) z = M.renderOrder;
          else if (M.isLOD) M.autoUpdate === !0 && M.update(U);
          else if (M.isLight) (d.pushLight(M), M.castShadow && d.pushShadow(M));
          else if (M.isSprite) {
            if (!M.frustumCulled || et.intersectsSprite(M)) {
              k && Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Q);
              let ve = F.update(M),
                Te = M.material;
              Te.visible && m.push(M, ve, Te, z, Ie.z, null);
            }
          } else if (
            (M.isMesh || M.isLine || M.isPoints) &&
            (!M.frustumCulled || et.intersectsObject(M))
          ) {
            let ve = F.update(M),
              Te = M.material;
            if (
              (k &&
                (M.boundingSphere !== void 0
                  ? (M.boundingSphere === null && M.computeBoundingSphere(),
                    Ie.copy(M.boundingSphere.center))
                  : (ve.boundingSphere === null && ve.computeBoundingSphere(),
                    Ie.copy(ve.boundingSphere.center)),
                Ie.applyMatrix4(M.matrixWorld).applyMatrix4(Q)),
              Array.isArray(Te))
            ) {
              let be = ve.groups;
              for (let Ne = 0, ze = be.length; Ne < ze; Ne++) {
                let De = be[Ne],
                  Qe = Te[De.materialIndex];
                Qe && Qe.visible && m.push(M, ve, Qe, z, Ie.z, De);
              }
            } else Te.visible && m.push(M, ve, Te, z, Ie.z, null);
          }
        }
        let ae = M.children;
        for (let ve = 0, Te = ae.length; ve < Te; ve++) El(ae[ve], U, z, k);
      }
      function xh(M, U, z, k) {
        let N = M.opaque,
          ae = M.transmissive,
          ve = M.transparent;
        (d.setupLightsView(z),
          Ke === !0 && ce.setGlobalState(v.clippingPlanes, z),
          k && Z.viewport(R.copy(k)),
          N.length > 0 && ra(N, U, z),
          ae.length > 0 && ra(ae, U, z),
          ve.length > 0 && ra(ve, U, z),
          Z.buffers.depth.setTest(!0),
          Z.buffers.depth.setMask(!0),
          Z.buffers.color.setMask(!0),
          Z.setPolygonOffset(!1));
      }
      function vh(M, U, z, k) {
        if ((z.isScene === !0 ? z.overrideMaterial : null) !== null) return;
        d.state.transmissionRenderTarget[k.id] === void 0 &&
          (d.state.transmissionRenderTarget[k.id] = new An(1, 1, {
            generateMipmaps: !0,
            type:
              $.has("EXT_color_buffer_half_float") ||
              $.has("EXT_color_buffer_float")
                ? Ls
                : Sn,
            minFilter: pi,
            samples: 4,
            stencilBuffer: r,
            resolveDepthBuffer: !1,
            resolveStencilBuffer: !1,
            colorSpace: tt.workingColorSpace,
          }));
        let ae = d.state.transmissionRenderTarget[k.id],
          ve = k.viewport || R;
        ae.setSize(
          ve.z * v.transmissionResolutionScale,
          ve.w * v.transmissionResolutionScale,
        );
        let Te = v.getRenderTarget(),
          be = v.getActiveCubeFace(),
          Ne = v.getActiveMipmapLevel();
        (v.setRenderTarget(ae),
          v.getClearColor(H),
          (X = v.getClearAlpha()),
          X < 1 && v.setClearColor(16777215, 0.5),
          v.clear(),
          $e && Ae.render(z));
        let ze = v.toneMapping;
        v.toneMapping = jn;
        let De = k.viewport;
        if (
          (k.viewport !== void 0 && (k.viewport = void 0),
          d.setupLightsView(k),
          Ke === !0 && ce.setGlobalState(v.clippingPlanes, k),
          ra(M, z, k),
          fe.updateMultisampleRenderTarget(ae),
          fe.updateRenderTargetMipmap(ae),
          $.has("WEBGL_multisampled_render_to_texture") === !1)
        ) {
          let Qe = !1;
          for (let lt = 0, St = U.length; lt < St; lt++) {
            let dt = U[lt],
              ct = dt.object,
              Ue = dt.geometry,
              gt = dt.material,
              nt = dt.group;
            if (gt.side === Pn && ct.layers.test(k.layers)) {
              let jt = gt.side;
              ((gt.side = Nt),
                (gt.needsUpdate = !0),
                yh(ct, z, k, Ue, gt, nt),
                (gt.side = jt),
                (gt.needsUpdate = !0),
                (Qe = !0));
            }
          }
          Qe === !0 &&
            (fe.updateMultisampleRenderTarget(ae),
            fe.updateRenderTargetMipmap(ae));
        }
        (v.setRenderTarget(Te, be, Ne),
          v.setClearColor(H, X),
          De !== void 0 && (k.viewport = De),
          (v.toneMapping = ze));
      }
      function ra(M, U, z) {
        let k = U.isScene === !0 ? U.overrideMaterial : null;
        for (let N = 0, ae = M.length; N < ae; N++) {
          let ve = M[N],
            Te = ve.object,
            be = ve.geometry,
            Ne = ve.group,
            ze = ve.material;
          (ze.allowOverride === !0 && k !== null && (ze = k),
            Te.layers.test(z.layers) && yh(Te, U, z, be, ze, Ne));
        }
      }
      function yh(M, U, z, k, N, ae) {
        (M.onBeforeRender(v, U, z, k, N, ae),
          M.modelViewMatrix.multiplyMatrices(
            z.matrixWorldInverse,
            M.matrixWorld,
          ),
          M.normalMatrix.getNormalMatrix(M.modelViewMatrix),
          N.onBeforeRender(v, U, z, k, M, ae),
          N.transparent === !0 && N.side === Pn && N.forceSinglePass === !1
            ? ((N.side = Nt),
              (N.needsUpdate = !0),
              v.renderBufferDirect(z, U, k, N, M, ae),
              (N.side = Zn),
              (N.needsUpdate = !0),
              v.renderBufferDirect(z, U, k, N, M, ae),
              (N.side = Pn))
            : v.renderBufferDirect(z, U, k, N, M, ae),
          M.onAfterRender(v, U, z, k, N, ae));
      }
      function aa(M, U, z) {
        U.isScene !== !0 && (U = Se);
        let k = ie.get(M),
          N = d.state.lights,
          ae = d.state.shadowsArray,
          ve = N.state.version,
          Te = W.getParameters(M, N.state, ae, U, z),
          be = W.getProgramCacheKey(Te),
          Ne = k.programs;
        ((k.environment = M.isMeshStandardMaterial ? U.environment : null),
          (k.fog = U.fog),
          (k.envMap = (M.isMeshStandardMaterial ? ke : He).get(
            M.envMap || k.environment,
          )),
          (k.envMapRotation =
            k.environment !== null && M.envMap === null
              ? U.environmentRotation
              : M.envMapRotation),
          Ne === void 0 &&
            (M.addEventListener("dispose", K),
            (Ne = new Map()),
            (k.programs = Ne)));
        let ze = Ne.get(be);
        if (ze !== void 0) {
          if (k.currentProgram === ze && k.lightsStateVersion === ve)
            return (Sh(M, Te), ze);
        } else
          ((Te.uniforms = W.getUniforms(M)),
            M.onBeforeCompile(Te, v),
            (ze = W.acquireProgram(Te, be)),
            Ne.set(be, ze),
            (k.uniforms = Te.uniforms));
        let De = k.uniforms;
        return (
          ((!M.isShaderMaterial && !M.isRawShaderMaterial) ||
            M.clipping === !0) &&
            (De.clippingPlanes = ce.uniform),
          Sh(M, Te),
          (k.needsLights = Xd(M)),
          (k.lightsStateVersion = ve),
          k.needsLights &&
            ((De.ambientLightColor.value = N.state.ambient),
            (De.lightProbe.value = N.state.probe),
            (De.directionalLights.value = N.state.directional),
            (De.directionalLightShadows.value = N.state.directionalShadow),
            (De.spotLights.value = N.state.spot),
            (De.spotLightShadows.value = N.state.spotShadow),
            (De.rectAreaLights.value = N.state.rectArea),
            (De.ltc_1.value = N.state.rectAreaLTC1),
            (De.ltc_2.value = N.state.rectAreaLTC2),
            (De.pointLights.value = N.state.point),
            (De.pointLightShadows.value = N.state.pointShadow),
            (De.hemisphereLights.value = N.state.hemi),
            (De.directionalShadowMap.value = N.state.directionalShadowMap),
            (De.directionalShadowMatrix.value =
              N.state.directionalShadowMatrix),
            (De.spotShadowMap.value = N.state.spotShadowMap),
            (De.spotLightMatrix.value = N.state.spotLightMatrix),
            (De.spotLightMap.value = N.state.spotLightMap),
            (De.pointShadowMap.value = N.state.pointShadowMap),
            (De.pointShadowMatrix.value = N.state.pointShadowMatrix)),
          (k.currentProgram = ze),
          (k.uniformsList = null),
          ze
        );
      }
      function Mh(M) {
        if (M.uniformsList === null) {
          let U = M.currentProgram.getUniforms();
          M.uniformsList = Bs.seqWithValue(U.seq, M.uniforms);
        }
        return M.uniformsList;
      }
      function Sh(M, U) {
        let z = ie.get(M);
        ((z.outputColorSpace = U.outputColorSpace),
          (z.batching = U.batching),
          (z.batchingColor = U.batchingColor),
          (z.instancing = U.instancing),
          (z.instancingColor = U.instancingColor),
          (z.instancingMorph = U.instancingMorph),
          (z.skinning = U.skinning),
          (z.morphTargets = U.morphTargets),
          (z.morphNormals = U.morphNormals),
          (z.morphColors = U.morphColors),
          (z.morphTargetsCount = U.morphTargetsCount),
          (z.numClippingPlanes = U.numClippingPlanes),
          (z.numIntersection = U.numClipIntersection),
          (z.vertexAlphas = U.vertexAlphas),
          (z.vertexTangents = U.vertexTangents),
          (z.toneMapping = U.toneMapping));
      }
      function Gd(M, U, z, k, N) {
        (U.isScene !== !0 && (U = Se), fe.resetTextureUnits());
        let ae = U.fog,
          ve = k.isMeshStandardMaterial ? U.environment : null,
          Te =
            L === null
              ? v.outputColorSpace
              : L.isXRRenderTarget === !0
                ? L.texture.colorSpace
                : Ui,
          be = (k.isMeshStandardMaterial ? ke : He).get(k.envMap || ve),
          Ne =
            k.vertexColors === !0 &&
            !!z.attributes.color &&
            z.attributes.color.itemSize === 4,
          ze = !!z.attributes.tangent && (!!k.normalMap || k.anisotropy > 0),
          De = !!z.morphAttributes.position,
          Qe = !!z.morphAttributes.normal,
          lt = !!z.morphAttributes.color,
          St = jn;
        k.toneMapped &&
          (L === null || L.isXRRenderTarget === !0) &&
          (St = v.toneMapping);
        let dt =
            z.morphAttributes.position ||
            z.morphAttributes.normal ||
            z.morphAttributes.color,
          ct = dt !== void 0 ? dt.length : 0,
          Ue = ie.get(k),
          gt = d.state.lights;
        if (Ke === !0 && (Y === !0 || M !== y)) {
          let Ht = M === y && k.id === b;
          ce.setState(k, M, Ht);
        }
        let nt = !1;
        k.version === Ue.__version
          ? ((Ue.needsLights && Ue.lightsStateVersion !== gt.state.version) ||
              Ue.outputColorSpace !== Te ||
              (N.isBatchedMesh && Ue.batching === !1) ||
              (!N.isBatchedMesh && Ue.batching === !0) ||
              (N.isBatchedMesh &&
                Ue.batchingColor === !0 &&
                N.colorTexture === null) ||
              (N.isBatchedMesh &&
                Ue.batchingColor === !1 &&
                N.colorTexture !== null) ||
              (N.isInstancedMesh && Ue.instancing === !1) ||
              (!N.isInstancedMesh && Ue.instancing === !0) ||
              (N.isSkinnedMesh && Ue.skinning === !1) ||
              (!N.isSkinnedMesh && Ue.skinning === !0) ||
              (N.isInstancedMesh &&
                Ue.instancingColor === !0 &&
                N.instanceColor === null) ||
              (N.isInstancedMesh &&
                Ue.instancingColor === !1 &&
                N.instanceColor !== null) ||
              (N.isInstancedMesh &&
                Ue.instancingMorph === !0 &&
                N.morphTexture === null) ||
              (N.isInstancedMesh &&
                Ue.instancingMorph === !1 &&
                N.morphTexture !== null) ||
              Ue.envMap !== be ||
              (k.fog === !0 && Ue.fog !== ae) ||
              (Ue.numClippingPlanes !== void 0 &&
                (Ue.numClippingPlanes !== ce.numPlanes ||
                  Ue.numIntersection !== ce.numIntersection)) ||
              Ue.vertexAlphas !== Ne ||
              Ue.vertexTangents !== ze ||
              Ue.morphTargets !== De ||
              Ue.morphNormals !== Qe ||
              Ue.morphColors !== lt ||
              Ue.toneMapping !== St ||
              Ue.morphTargetsCount !== ct) &&
            (nt = !0)
          : ((nt = !0), (Ue.__version = k.version));
        let jt = Ue.currentProgram;
        nt === !0 && (jt = aa(k, U, N));
        let is = !1,
          Qt = !1,
          Js = !1,
          _t = jt.getUniforms(),
          ln = Ue.uniforms;
        if (
          (Z.useProgram(jt.program) && ((is = !0), (Qt = !0), (Js = !0)),
          k.id !== b && ((b = k.id), (Qt = !0)),
          is || y !== M)
        ) {
          (Z.buffers.depth.getReversed() &&
            M.reversedDepth !== !0 &&
            ((M._reversedDepth = !0), M.updateProjectionMatrix()),
            _t.setValue(A, "projectionMatrix", M.projectionMatrix),
            _t.setValue(A, "viewMatrix", M.matrixWorldInverse));
          let Xt = _t.map.cameraPosition;
          (Xt !== void 0 &&
            Xt.setValue(A, ye.setFromMatrixPosition(M.matrixWorld)),
            J.logarithmicDepthBuffer &&
              _t.setValue(
                A,
                "logDepthBufFC",
                2 / (Math.log(M.far + 1) / Math.LN2),
              ),
            (k.isMeshPhongMaterial ||
              k.isMeshToonMaterial ||
              k.isMeshLambertMaterial ||
              k.isMeshBasicMaterial ||
              k.isMeshStandardMaterial ||
              k.isShaderMaterial) &&
              _t.setValue(A, "isOrthographic", M.isOrthographicCamera === !0),
            y !== M && ((y = M), (Qt = !0), (Js = !0)));
        }
        if (N.isSkinnedMesh) {
          (_t.setOptional(A, N, "bindMatrix"),
            _t.setOptional(A, N, "bindMatrixInverse"));
          let Ht = N.skeleton;
          Ht &&
            (Ht.boneTexture === null && Ht.computeBoneTexture(),
            _t.setValue(A, "boneTexture", Ht.boneTexture, fe));
        }
        N.isBatchedMesh &&
          (_t.setOptional(A, N, "batchingTexture"),
          _t.setValue(A, "batchingTexture", N._matricesTexture, fe),
          _t.setOptional(A, N, "batchingIdTexture"),
          _t.setValue(A, "batchingIdTexture", N._indirectTexture, fe),
          _t.setOptional(A, N, "batchingColorTexture"),
          N._colorsTexture !== null &&
            _t.setValue(A, "batchingColorTexture", N._colorsTexture, fe));
        let cn = z.morphAttributes;
        if (
          ((cn.position !== void 0 ||
            cn.normal !== void 0 ||
            cn.color !== void 0) &&
            se.update(N, z, jt),
          (Qt || Ue.receiveShadow !== N.receiveShadow) &&
            ((Ue.receiveShadow = N.receiveShadow),
            _t.setValue(A, "receiveShadow", N.receiveShadow)),
          k.isMeshGouraudMaterial &&
            k.envMap !== null &&
            ((ln.envMap.value = be),
            (ln.flipEnvMap.value =
              be.isCubeTexture && be.isRenderTargetTexture === !1 ? -1 : 1)),
          k.isMeshStandardMaterial &&
            k.envMap === null &&
            U.environment !== null &&
            (ln.envMapIntensity.value = U.environmentIntensity),
          Qt &&
            (_t.setValue(A, "toneMappingExposure", v.toneMappingExposure),
            Ue.needsLights && Wd(ln, Js),
            ae && k.fog === !0 && te.refreshFogUniforms(ln, ae),
            te.refreshMaterialUniforms(
              ln,
              k,
              V,
              ee,
              d.state.transmissionRenderTarget[M.id],
            ),
            Bs.upload(A, Mh(Ue), ln, fe)),
          k.isShaderMaterial &&
            k.uniformsNeedUpdate === !0 &&
            (Bs.upload(A, Mh(Ue), ln, fe), (k.uniformsNeedUpdate = !1)),
          k.isSpriteMaterial && _t.setValue(A, "center", N.center),
          _t.setValue(A, "modelViewMatrix", N.modelViewMatrix),
          _t.setValue(A, "normalMatrix", N.normalMatrix),
          _t.setValue(A, "modelMatrix", N.matrixWorld),
          k.isShaderMaterial || k.isRawShaderMaterial)
        ) {
          let Ht = k.uniformsGroups;
          for (let Xt = 0, Al = Ht.length; Xt < Al; Xt++) {
            let Ti = Ht[Xt];
            (Xe.update(Ti, jt), Xe.bind(Ti, jt));
          }
        }
        return jt;
      }
      function Wd(M, U) {
        ((M.ambientLightColor.needsUpdate = U),
          (M.lightProbe.needsUpdate = U),
          (M.directionalLights.needsUpdate = U),
          (M.directionalLightShadows.needsUpdate = U),
          (M.pointLights.needsUpdate = U),
          (M.pointLightShadows.needsUpdate = U),
          (M.spotLights.needsUpdate = U),
          (M.spotLightShadows.needsUpdate = U),
          (M.rectAreaLights.needsUpdate = U),
          (M.hemisphereLights.needsUpdate = U));
      }
      function Xd(M) {
        return (
          M.isMeshLambertMaterial ||
          M.isMeshToonMaterial ||
          M.isMeshPhongMaterial ||
          M.isMeshStandardMaterial ||
          M.isShadowMaterial ||
          (M.isShaderMaterial && M.lights === !0)
        );
      }
      ((this.getActiveCubeFace = function () {
        return E;
      }),
        (this.getActiveMipmapLevel = function () {
          return I;
        }),
        (this.getRenderTarget = function () {
          return L;
        }),
        (this.setRenderTargetTextures = function (M, U, z) {
          let k = ie.get(M);
          ((k.__autoAllocateDepthBuffer = M.resolveDepthBuffer === !1),
            k.__autoAllocateDepthBuffer === !1 && (k.__useRenderToTexture = !1),
            (ie.get(M.texture).__webglTexture = U),
            (ie.get(M.depthTexture).__webglTexture = k.__autoAllocateDepthBuffer
              ? void 0
              : z),
            (k.__hasExternalTextures = !0));
        }),
        (this.setRenderTargetFramebuffer = function (M, U) {
          let z = ie.get(M);
          ((z.__webglFramebuffer = U),
            (z.__useDefaultFramebuffer = U === void 0));
        }));
      let qd = A.createFramebuffer();
      ((this.setRenderTarget = function (M, U = 0, z = 0) {
        ((L = M), (E = U), (I = z));
        let k = !0,
          N = null,
          ae = !1,
          ve = !1;
        if (M) {
          let be = ie.get(M);
          if (be.__useDefaultFramebuffer !== void 0)
            (Z.bindFramebuffer(A.FRAMEBUFFER, null), (k = !1));
          else if (be.__webglFramebuffer === void 0) fe.setupRenderTarget(M);
          else if (be.__hasExternalTextures)
            fe.rebindTextures(
              M,
              ie.get(M.texture).__webglTexture,
              ie.get(M.depthTexture).__webglTexture,
            );
          else if (M.depthBuffer) {
            let De = M.depthTexture;
            if (be.__boundDepthTexture !== De) {
              if (
                De !== null &&
                ie.has(De) &&
                (M.width !== De.image.width || M.height !== De.image.height)
              )
                throw new Error(
                  "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
                );
              fe.setupDepthRenderbuffer(M);
            }
          }
          let Ne = M.texture;
          (Ne.isData3DTexture ||
            Ne.isDataArrayTexture ||
            Ne.isCompressedArrayTexture) &&
            (ve = !0);
          let ze = ie.get(M).__webglFramebuffer;
          (M.isWebGLCubeRenderTarget
            ? (Array.isArray(ze[U]) ? (N = ze[U][z]) : (N = ze[U]), (ae = !0))
            : M.samples > 0 && fe.useMultisampledRTT(M) === !1
              ? (N = ie.get(M).__webglMultisampledFramebuffer)
              : Array.isArray(ze)
                ? (N = ze[z])
                : (N = ze),
            R.copy(M.viewport),
            O.copy(M.scissor),
            (B = M.scissorTest));
        } else
          (R.copy(_e).multiplyScalar(V).floor(),
            O.copy(Be).multiplyScalar(V).floor(),
            (B = Je));
        if (
          (z !== 0 && (N = qd),
          Z.bindFramebuffer(A.FRAMEBUFFER, N) && k && Z.drawBuffers(M, N),
          Z.viewport(R),
          Z.scissor(O),
          Z.setScissorTest(B),
          ae)
        ) {
          let be = ie.get(M.texture);
          A.framebufferTexture2D(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0,
            A.TEXTURE_CUBE_MAP_POSITIVE_X + U,
            be.__webglTexture,
            z,
          );
        } else if (ve) {
          let be = U;
          for (let Ne = 0; Ne < M.textures.length; Ne++) {
            let ze = ie.get(M.textures[Ne]);
            A.framebufferTextureLayer(
              A.FRAMEBUFFER,
              A.COLOR_ATTACHMENT0 + Ne,
              ze.__webglTexture,
              z,
              be,
            );
          }
        } else if (M !== null && z !== 0) {
          let be = ie.get(M.texture);
          A.framebufferTexture2D(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0,
            A.TEXTURE_2D,
            be.__webglTexture,
            z,
          );
        }
        b = -1;
      }),
        (this.readRenderTargetPixels = function (
          M,
          U,
          z,
          k,
          N,
          ae,
          ve,
          Te = 0,
        ) {
          if (!(M && M.isWebGLRenderTarget)) {
            console.error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
            return;
          }
          let be = ie.get(M).__webglFramebuffer;
          if (
            (M.isWebGLCubeRenderTarget && ve !== void 0 && (be = be[ve]), be)
          ) {
            Z.bindFramebuffer(A.FRAMEBUFFER, be);
            try {
              let Ne = M.textures[Te],
                ze = Ne.format,
                De = Ne.type;
              if (!J.textureFormatReadable(ze)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
                );
                return;
              }
              if (!J.textureTypeReadable(De)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
                return;
              }
              U >= 0 &&
                U <= M.width - k &&
                z >= 0 &&
                z <= M.height - N &&
                (M.textures.length > 1 &&
                  A.readBuffer(A.COLOR_ATTACHMENT0 + Te),
                A.readPixels(U, z, k, N, Pe.convert(ze), Pe.convert(De), ae));
            } finally {
              let Ne = L !== null ? ie.get(L).__webglFramebuffer : null;
              Z.bindFramebuffer(A.FRAMEBUFFER, Ne);
            }
          }
        }),
        (this.readRenderTargetPixelsAsync = async function (
          M,
          U,
          z,
          k,
          N,
          ae,
          ve,
          Te = 0,
        ) {
          if (!(M && M.isWebGLRenderTarget))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
          let be = ie.get(M).__webglFramebuffer;
          if ((M.isWebGLCubeRenderTarget && ve !== void 0 && (be = be[ve]), be))
            if (U >= 0 && U <= M.width - k && z >= 0 && z <= M.height - N) {
              Z.bindFramebuffer(A.FRAMEBUFFER, be);
              let Ne = M.textures[Te],
                ze = Ne.format,
                De = Ne.type;
              if (!J.textureFormatReadable(ze))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
                );
              if (!J.textureTypeReadable(De))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
              let Qe = A.createBuffer();
              (A.bindBuffer(A.PIXEL_PACK_BUFFER, Qe),
                A.bufferData(A.PIXEL_PACK_BUFFER, ae.byteLength, A.STREAM_READ),
                M.textures.length > 1 && A.readBuffer(A.COLOR_ATTACHMENT0 + Te),
                A.readPixels(U, z, k, N, Pe.convert(ze), Pe.convert(De), 0));
              let lt = L !== null ? ie.get(L).__webglFramebuffer : null;
              Z.bindFramebuffer(A.FRAMEBUFFER, lt);
              let St = A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE, 0);
              return (
                A.flush(),
                await zu(A, St, 4),
                A.bindBuffer(A.PIXEL_PACK_BUFFER, Qe),
                A.getBufferSubData(A.PIXEL_PACK_BUFFER, 0, ae),
                A.deleteBuffer(Qe),
                A.deleteSync(St),
                ae
              );
            } else
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
              );
        }),
        (this.copyFramebufferToTexture = function (M, U = null, z = 0) {
          let k = Math.pow(2, -z),
            N = Math.floor(M.image.width * k),
            ae = Math.floor(M.image.height * k),
            ve = U !== null ? U.x : 0,
            Te = U !== null ? U.y : 0;
          (fe.setTexture2D(M, 0),
            A.copyTexSubImage2D(A.TEXTURE_2D, z, 0, 0, ve, Te, N, ae),
            Z.unbindTexture());
        }));
      let Yd = A.createFramebuffer(),
        Zd = A.createFramebuffer();
      ((this.copyTextureToTexture = function (
        M,
        U,
        z = null,
        k = null,
        N = 0,
        ae = null,
      ) {
        ae === null &&
          (N !== 0
            ? (vs(
                "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
              ),
              (ae = N),
              (N = 0))
            : (ae = 0));
        let ve,
          Te,
          be,
          Ne,
          ze,
          De,
          Qe,
          lt,
          St,
          dt = M.isCompressedTexture ? M.mipmaps[ae] : M.image;
        if (z !== null)
          ((ve = z.max.x - z.min.x),
            (Te = z.max.y - z.min.y),
            (be = z.isBox3 ? z.max.z - z.min.z : 1),
            (Ne = z.min.x),
            (ze = z.min.y),
            (De = z.isBox3 ? z.min.z : 0));
        else {
          let cn = Math.pow(2, -N);
          ((ve = Math.floor(dt.width * cn)),
            (Te = Math.floor(dt.height * cn)),
            M.isDataArrayTexture
              ? (be = dt.depth)
              : M.isData3DTexture
                ? (be = Math.floor(dt.depth * cn))
                : (be = 1),
            (Ne = 0),
            (ze = 0),
            (De = 0));
        }
        k !== null
          ? ((Qe = k.x), (lt = k.y), (St = k.z))
          : ((Qe = 0), (lt = 0), (St = 0));
        let ct = Pe.convert(U.format),
          Ue = Pe.convert(U.type),
          gt;
        (U.isData3DTexture
          ? (fe.setTexture3D(U, 0), (gt = A.TEXTURE_3D))
          : U.isDataArrayTexture || U.isCompressedArrayTexture
            ? (fe.setTexture2DArray(U, 0), (gt = A.TEXTURE_2D_ARRAY))
            : (fe.setTexture2D(U, 0), (gt = A.TEXTURE_2D)),
          A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, U.flipY),
          A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha),
          A.pixelStorei(A.UNPACK_ALIGNMENT, U.unpackAlignment));
        let nt = A.getParameter(A.UNPACK_ROW_LENGTH),
          jt = A.getParameter(A.UNPACK_IMAGE_HEIGHT),
          is = A.getParameter(A.UNPACK_SKIP_PIXELS),
          Qt = A.getParameter(A.UNPACK_SKIP_ROWS),
          Js = A.getParameter(A.UNPACK_SKIP_IMAGES);
        (A.pixelStorei(A.UNPACK_ROW_LENGTH, dt.width),
          A.pixelStorei(A.UNPACK_IMAGE_HEIGHT, dt.height),
          A.pixelStorei(A.UNPACK_SKIP_PIXELS, Ne),
          A.pixelStorei(A.UNPACK_SKIP_ROWS, ze),
          A.pixelStorei(A.UNPACK_SKIP_IMAGES, De));
        let _t = M.isDataArrayTexture || M.isData3DTexture,
          ln = U.isDataArrayTexture || U.isData3DTexture;
        if (M.isDepthTexture) {
          let cn = ie.get(M),
            Ht = ie.get(U),
            Xt = ie.get(cn.__renderTarget),
            Al = ie.get(Ht.__renderTarget);
          (Z.bindFramebuffer(A.READ_FRAMEBUFFER, Xt.__webglFramebuffer),
            Z.bindFramebuffer(A.DRAW_FRAMEBUFFER, Al.__webglFramebuffer));
          for (let Ti = 0; Ti < be; Ti++)
            (_t &&
              (A.framebufferTextureLayer(
                A.READ_FRAMEBUFFER,
                A.COLOR_ATTACHMENT0,
                ie.get(M).__webglTexture,
                N,
                De + Ti,
              ),
              A.framebufferTextureLayer(
                A.DRAW_FRAMEBUFFER,
                A.COLOR_ATTACHMENT0,
                ie.get(U).__webglTexture,
                ae,
                St + Ti,
              )),
              A.blitFramebuffer(
                Ne,
                ze,
                ve,
                Te,
                Qe,
                lt,
                ve,
                Te,
                A.DEPTH_BUFFER_BIT,
                A.NEAREST,
              ));
          (Z.bindFramebuffer(A.READ_FRAMEBUFFER, null),
            Z.bindFramebuffer(A.DRAW_FRAMEBUFFER, null));
        } else if (N !== 0 || M.isRenderTargetTexture || ie.has(M)) {
          let cn = ie.get(M),
            Ht = ie.get(U);
          (Z.bindFramebuffer(A.READ_FRAMEBUFFER, Yd),
            Z.bindFramebuffer(A.DRAW_FRAMEBUFFER, Zd));
          for (let Xt = 0; Xt < be; Xt++)
            (_t
              ? A.framebufferTextureLayer(
                  A.READ_FRAMEBUFFER,
                  A.COLOR_ATTACHMENT0,
                  cn.__webglTexture,
                  N,
                  De + Xt,
                )
              : A.framebufferTexture2D(
                  A.READ_FRAMEBUFFER,
                  A.COLOR_ATTACHMENT0,
                  A.TEXTURE_2D,
                  cn.__webglTexture,
                  N,
                ),
              ln
                ? A.framebufferTextureLayer(
                    A.DRAW_FRAMEBUFFER,
                    A.COLOR_ATTACHMENT0,
                    Ht.__webglTexture,
                    ae,
                    St + Xt,
                  )
                : A.framebufferTexture2D(
                    A.DRAW_FRAMEBUFFER,
                    A.COLOR_ATTACHMENT0,
                    A.TEXTURE_2D,
                    Ht.__webglTexture,
                    ae,
                  ),
              N !== 0
                ? A.blitFramebuffer(
                    Ne,
                    ze,
                    ve,
                    Te,
                    Qe,
                    lt,
                    ve,
                    Te,
                    A.COLOR_BUFFER_BIT,
                    A.NEAREST,
                  )
                : ln
                  ? A.copyTexSubImage3D(gt, ae, Qe, lt, St + Xt, Ne, ze, ve, Te)
                  : A.copyTexSubImage2D(gt, ae, Qe, lt, Ne, ze, ve, Te));
          (Z.bindFramebuffer(A.READ_FRAMEBUFFER, null),
            Z.bindFramebuffer(A.DRAW_FRAMEBUFFER, null));
        } else
          ln
            ? M.isDataTexture || M.isData3DTexture
              ? A.texSubImage3D(gt, ae, Qe, lt, St, ve, Te, be, ct, Ue, dt.data)
              : U.isCompressedArrayTexture
                ? A.compressedTexSubImage3D(
                    gt,
                    ae,
                    Qe,
                    lt,
                    St,
                    ve,
                    Te,
                    be,
                    ct,
                    dt.data,
                  )
                : A.texSubImage3D(gt, ae, Qe, lt, St, ve, Te, be, ct, Ue, dt)
            : M.isDataTexture
              ? A.texSubImage2D(
                  A.TEXTURE_2D,
                  ae,
                  Qe,
                  lt,
                  ve,
                  Te,
                  ct,
                  Ue,
                  dt.data,
                )
              : M.isCompressedTexture
                ? A.compressedTexSubImage2D(
                    A.TEXTURE_2D,
                    ae,
                    Qe,
                    lt,
                    dt.width,
                    dt.height,
                    ct,
                    dt.data,
                  )
                : A.texSubImage2D(A.TEXTURE_2D, ae, Qe, lt, ve, Te, ct, Ue, dt);
        (A.pixelStorei(A.UNPACK_ROW_LENGTH, nt),
          A.pixelStorei(A.UNPACK_IMAGE_HEIGHT, jt),
          A.pixelStorei(A.UNPACK_SKIP_PIXELS, is),
          A.pixelStorei(A.UNPACK_SKIP_ROWS, Qt),
          A.pixelStorei(A.UNPACK_SKIP_IMAGES, Js),
          ae === 0 && U.generateMipmaps && A.generateMipmap(gt),
          Z.unbindTexture());
      }),
        (this.initRenderTarget = function (M) {
          ie.get(M).__webglFramebuffer === void 0 && fe.setupRenderTarget(M);
        }),
        (this.initTexture = function (M) {
          (M.isCubeTexture
            ? fe.setTextureCube(M, 0)
            : M.isData3DTexture
              ? fe.setTexture3D(M, 0)
              : M.isDataArrayTexture || M.isCompressedArrayTexture
                ? fe.setTexture2DArray(M, 0)
                : fe.setTexture2D(M, 0),
            Z.unbindTexture());
        }),
        (this.resetState = function () {
          ((E = 0), (I = 0), (L = null), Z.reset(), xe.reset());
        }),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(
            new CustomEvent("observe", { detail: this }),
          ));
    }
    get coordinateSystem() {
      return xn;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(e) {
      this._outputColorSpace = e;
      let t = this.getContext();
      ((t.drawingBufferColorSpace = tt._getDrawingBufferColorSpace(e)),
        (t.unpackColorSpace = tt._getUnpackColorSpace()));
    }
  };
  var j = (i) => document.getElementById(i),
    at = (...i) => new D(...i),
    bi = structuredClone,
    ia = (i, e, t) => Math.min(t, Math.max(i, e)),
    bt = (i) =>
      String(i)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    Ed = {
      add: "M12 4v16M4 12h16",
      undo: "M9 4 3 10l6 6M4 10h10q7 0 7 9",
      redo: "M15 4l6 6-6 6M20 10H10q-7 0-7 9",
      copy: "M9 9h12v12H9zM4 15H3V3h12v2",
      del: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
      save: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
      open: "M3 19V5h7l2 3h9v3M3 19l3-8h16l-3 8z",
      edit: "M4 20l1-5L17 3l4 4-12 12zM14 6l4 4",
      eye: "M2 12Q12-3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
      off: "M2 2l20 20M4 9l-2 3q6 8 13 6M9 6q7-2 13 6l-2 3",
      fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
      minus: "M4 12h16",
      move: "M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",
      close: "M6 6l12 12M6 18 18 6",
      next: "M9 5l7 7-7 7",
      prev: "M15 5l-7 7 7 7",
      list: "M4 4h16v16H4zM4 9h16M4 14h16M10 9v11",
      link: "M10 13a4 4 0 0 1 0-6l3-3a5 5 0 0 1 7 7l-2 2M14 11a4 4 0 0 1 0 6l-3 3a5 5 0 0 1-7-7l2-2",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 1v1M12 17v.1",
      box: "M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10",
      explode: "M2 6l10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",
      step: "M5 3l15 9-15 9z",
    },
    Mi = (i, e = 16) =>
      i
        ? '<svg width="' +
          e +
          '" height="' +
          e +
          '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' +
          Ed[i] +
          '"/></svg>'
        : "",
    Le = (i, e, t = "", n = "", s = "", r = !1) => {
      let a = Tl.find((o) => o[1] === i)?.[3];
      return (
        a && (s = (s || e) + "  \xB7  " + a),
        '<button data-a="' +
          i +
          '" class="' +
          n +
          '" ' +
          (s ? 'title="' + s + '" aria-label="' + s + '"' : "") +
          (r ? " disabled" : "") +
          ">" +
          Mi(t) +
          e +
          "</button>"
      );
    },
    qr = (i, e, t) =>
      '<option value="' +
      i +
      '" ' +
      (i == t ? "selected" : "") +
      ">" +
      bt(e) +
      "</option>",
    th;
  function Wt(i) {
    ((j("toast").textContent = i),
      clearTimeout(th),
      (th = setTimeout(() => (j("toast").textContent = ""), 3200)));
  }
  var on = (i, e, t, n, s, r, a, o, l = 0, c = [0, 0, 0, 0]) => ({
      id: i,
      name: e,
      d: [t, n, s],
      p: [r, a, o],
      o: [
        [1, 2, 3],
        [2, -1, 3],
        [1, 3, -2],
      ][l],
      r: c,
    }),
    I_ = {
      name: "Audio cabinet",
      next: 6,
      b: [
        on(1, "Base", 600, 450, 19, 0, 9.5, 0),
        on(2, "Left side", 762, 450, 19, -290.5, 400, 0, 1),
        on(3, "Right side", 762, 450, 19, 290.5, 400, 0, 1),
        on(4, "Receiver shelf", 562, 440, 19, 0, 540, -5, 0, [0, 0, 18, 18]),
        on(5, "Top panel", 600, 450, 19, 0, 790.5, 0, 0, [0, 0, 36, 36]),
      ],
      links: [
        [2, 1, 2],
        [3, 1, 2],
        [4, 2, 1],
        [4, 3, -1],
        [5, 2, 2],
        [5, 3, 2],
      ],
    },
    P_ = {
      name: "Rounded bench",
      next: 4,
      b: [
        on(1, "Left leg", 414, 320, 36, -390, 207, 0, 1),
        on(2, "Right leg", 414, 320, 36, 390, 207, 0, 1),
        on(3, "Seat", 1e3, 390, 36, 0, 432, 0, 0, [25, 25, 105, 105]),
      ],
      links: [
        [3, 1, 2],
        [3, 2, 2],
      ],
    },
    L_ = {
      name: "Snap practice",
      next: 3,
      b: [
        on(1, "Base", 540, 360, 30, -150, 15, 0),
        on(2, "Divider", 260, 300, 24, 300, 130, 0, 1),
      ],
      links: [],
    },
    Gr = (i, e, t, n, s, r, a, o = 1) => ({
      ...on(i, e, t, n, n, s, r, a, o),
      rod: !0,
    }),
    Ad = {
      name: "Round-leg table",
      next: 6,
      b: [
        on(1, "Tabletop", 780, 490, 32, 0, 456, 0, 0, [90, 90, 90, 90]),
        Gr(2, "Back left", 440, 48, -300, 220, -158),
        Gr(3, "Back right", 440, 48, 300, 220, -158),
        Gr(4, "Front left", 440, 48, -300, 220, 158),
        Gr(5, "Front right", 440, 48, 300, 220, 158),
      ],
      links: [2, 3, 4, 5].map((i) => [i, 1, -2]),
    },
    oh = (i) => Math.abs(i.o[0]),
    ks = (i, e) => !i.rod || oh(i) === Math.abs(e);
  function D_(i) {
    let e = [];
    for (let t = 0; t < 64; t++) {
      let n = (t * Math.PI) / 32;
      for (let s of [-1, 1])
        e.push(
          Ld(i, [
            (s * i.d[0]) / 2,
            (i.d[1] / 2) * Math.cos(n),
            (i.d[1] / 2) * Math.sin(n),
          ]),
        );
    }
    return e;
  }
  function Md(i) {
    let e = bi(le),
      t = ml();
    for (let s of t) {
      let r = e.b.find((a) => a.id === s);
      if (!!r.rod === i) continue;
      // A square board and a rod can share the same bounding dimensions.
      delete r.cutFor;
      if (i) {
        let a = Math.min(r.d[1], r.d[2]);
        ((r.rod = !0), (r.d = [r.d[0], a, a]), (r.r = [0, 0, 0, 0]));
      } else delete r.rod;
    }
    let n = (s) => e.b.find((r) => r.id === s);
    for (let [s, r, a] of e.links)
      if ((t.includes(s) || t.includes(r)) && !Ki(n(s), n(r), a)) {
        Wt(
          "This would remove a joint. Detach the affected piece under Position first.",
        );
        return;
      }
    for (let s of t)
      for (let r of e.b)
        if (
          s !== r.id &&
          Si(n(s), r) === "overlap" &&
          Si(st(s), st(r.id)) !== "overlap"
        ) {
          Wt("That profile would overlap " + r.name + ".");
          return;
        }
    (Jt(),
      (le = e),
      (Bt.projects[Bt.at] = le),
      (pt = [0, 1, 2, 3]),
      Lt(!0),
      Wt(
        i
          ? "Round stock uses the smaller cross-section dimension as its diameter."
          : "Converted to square stock using the rod diameter.",
      ));
  }
  function Cd(i) {
    return (
      '<div class="row fill mt stock">' +
      Le(
        "boardShape",
        "Board",
        "board",
        "small " + (i.rod ? "" : "active"),
        "Rectangular cross-section",
        !i.rod,
      ) +
      Le(
        "roundShape",
        "Round rod",
        "rod",
        "small " + (i.rod ? "active" : ""),
        "Circular cross-section",
        !!i.rod,
      ) +
      "</div>"
    );
  }
  function Rd(i, e) {
    let t = Math.max(5, Math.min(33, (e * 75) / i)),
      n = t * 0.44;
    return (
      '<svg viewBox="0 0 260 126" width="100%" role="img" aria-label="Rod side and circular end" class="sketch mt"><defs><linearGradient id="grainRod" x2="0" y2="1"><stop stop-color="#d49e61"/><stop offset=".28" stop-color="#f6d7a9"/><stop offset=".65" stop-color="#d79c5d"/><stop offset="1" stop-color="#87522b"/></linearGradient></defs><g stroke="#76522e" stroke-width="1.1"><path fill="url(#grainRod)" d="M22 ' +
      (55 - t) +
      "h125a" +
      n +
      " " +
      t +
      " 0 0 1 0 " +
      2 * t +
      "H22a" +
      n +
      " " +
      t +
      " 0 0 1 0 " +
      -2 * t +
      'Z"/><ellipse cx="147" cy="55" rx="' +
      n +
      '" ry="' +
      t +
      '" fill="#e6b781"/><circle cx="213" cy="55" r="31" fill="#efc58e"/></g><g stroke="#146553"><path d="M22 94v8m0-4h125m0-4v8M182 55h62M182 51v8M244 51v8"/></g><g text-anchor="middle" fill="#225347" font-size="12" font-weight="600"><text x="85" y="116">' +
      i +
      ' mm</text><text x="213" y="116">\xD8 ' +
      e +
      " mm</text></g></svg>"
    );
  }
  function U_(i, e) {
    ((e.innerHTML =
      Cd(i) +
      '<div class="row between mt"><h3>Dimensions</h3><small>mm</small></div><div class="row fill mt">' +
      Qr("Length", "d0", i.d[0]) +
      Qr("Diameter (\xD8)", "d1", i.d[1]) +
      '</div><div id="rodPicture"></div><label class="mt">Adjust diameter<input id="diameter" type="range" min="1" step="0.1"></label><div class="row between"><small>1 mm</small><small id="rodMax"></small></div><hr><h3>Rod direction</h3><div class="row fill mt">' +
      ["Across", "Upright", "Depth"]
        .map((n, s) =>
          Le("axis:" + s, n, "", "small " + (oh(i) === s + 1 ? "active" : "")),
        )
        .join("") +
      '</div><p class="info mt">Drag the rod onto a flat face to snap its end in place. The curved surface stays free.</p><small class="mt">Switching to Board creates square stock with sides equal to the diameter.</small>'),
      (j("d0").onchange = (n) =>
        Yr([Ve], [readMeasurement(n.target.value), null, null])),
      (j("d1").onchange = (n) =>
        Yr(
          [Ve],
          [
            null,
            readMeasurement(n.target.value),
            readMeasurement(n.target.value),
          ],
        )));
    function t(n) {
      let s = Kt.children.find((r) => r.userData.id === i.id);
      s && (s.scale.set(1, n / i.d[1], n / i.d[1]), fn());
    }
    ((j("diameter").oninput = (n) => {
      let s = +n.target.value;
      ((j("d1").value = s), (j("rodPicture").innerHTML = Rd(i.d[0], s)), t(s));
    }),
      (j("diameter").onchange = (n) => {
        (t(i.d[1]), Yr([Ve], [null, +n.target.value, +n.target.value]));
      }),
      (j("diameter").onpointercancel = () => {
        (t(i.d[1]), Zr());
      }),
      Zr());
  }
  function N_(i) {
    let e = pn();
    if (!e.rod || oh(e) === i + 1) return;
    if (ji(Ve).length > 1)
      return Wt("Detach the rod under Position before changing direction.");
    let t = bi(e);
    if (
      ((t.o = [
        [1, 2, 3],
        [2, -1, 3],
        [3, 2, -1],
      ][i]),
      (t.p[1] += (Et(t)[1] - Et(e)[1]) / 2),
      le.b.some((n) => n !== e && Si(t, n) === "overlap"))
    )
      return Wt("Move the rod clear of other pieces before turning it.");
    (Jt(), Object.assign(e, t), Lt(!0));
  }
  var Bt = { at: 3, projects: [I_, P_, L_, Ad] },
    Id = "woodworks.study.v3";
  // A failed read must not let the first autosave replace existing projects
  // with the examples. Retry only if the storage slot is empty.
  let storageLoaded = false;
  try {
    const raw = localStorage.getItem(Id);
    if (raw !== null) {
      const saved = JSON.parse(raw);
      if (
        !Array.isArray(saved?.projects) ||
        !Number.isInteger(saved.at) ||
        !saved.projects[saved.at] ||
        !saved.projects.every(
          (project) =>
            Array.isArray(project?.b) && Array.isArray(project.links),
        )
      )
        throw new Error("Invalid local workspace");
      Bt = saved;
    }
    storageLoaded = true;
  } catch {}
  var le = Bt.projects[Bt.at],
    Ve = le === Ad ? 1 : le.b.at(-1)?.id,
    Un = "Shape",
    qe = "Design",
    pt = [0, 1, 2, 3],
    $t = new Set(),
    Mt = 0,
    Wr = 45,
    Fe = null,
    _i = [],
    Vs = [],
    fl = null,
    st = (i) => le.b.find((e) => e.id == i),
    pn = () => st(Ve),
    Nn = (i) => "B" + String(i).padStart(2, "0"),
    Ys = (i) => (i.rod ? i.d[0] + " \xD7 \xD8" + i.d[1] : i.d.join(" \xD7 ")),
    pl = "XYZ";
  function $i() {
    // Never let the browser print a previous project after a switch or edit.
    j("guide").replaceChildren();
    // Invalidate changed cuts at commit, even when browser storage is full.
    // Returning to a former size must not mark a piece cut again.
    for (const piece of le.b) {
      if (piece.cutFor && !cutComplete(piece)) delete piece.cutFor;
    }
    try {
      if (!storageLoaded && localStorage.getItem(Id) !== null)
        return showSaveState(false);
      localStorage.setItem(Id, JSON.stringify(Bt));
      storageLoaded = true;
    } catch {
      return showSaveState(false);
    }
    showSaveState(true);
  }
  function showSaveState(saved) {
    const status = j("state");
    if (!status || status.dataset.unsaved === String(!saved)) return;
    status.dataset.unsaved = String(!saved);
    status.textContent = saved ? "Saved locally" : "Unsaved locally";
    status.title = saved
      ? "Projects saved in this browser"
      : "Local save failed. Download each edited project before closing this tab.";
    const button = j("head").querySelector(".fileSave");
    button.querySelector("span").textContent = saved
      ? "Save file"
      : "Download JSON";
    button.title =
      (saved ? "Save project file" : "Download JSON for this project") +
      " · " +
      xi +
      " S";
    button.setAttribute("aria-label", button.title);
  }
  function Jt() {
    (j("head").querySelector("[data-a=undo]") &&
      ((j("head").querySelector("[data-a=undo]").disabled = !1),
      (j("head").querySelector("[data-a=redo]").disabled = !0)),
      _i.push(bi([le, Ve])),
      _i.length > 60 && _i.shift(),
      (Vs = []));
  }
  function Sd(i, e) {
    i.length &&
      (e.push(bi([le, Ve])),
      ([le, Ve] = i.pop()),
      (Bt.projects[Bt.at] = le),
      na(!1),
      $i());
  }
  var Et = (i) => {
      let e = [];
      return (
        i.o.forEach((t, n) => (e[Math.abs(t) - 1] = i.d[[0, 2, 1][n]])),
        e
      );
    },
    Pd = (i) =>
      i.rod
        ? i.rod === !0 && i.d[1] === i.d[2] && i.r.every((e) => e === 0)
        : i.r.every(
            (e, t) => e >= 0 && e + i.r[(t + 1) % 4] <= i.d[t % 2] + 1e-7,
          );
  function Sl(i) {
    let [e, t] = i.d,
      n = [];
    return (
      i.r.forEach((s, r) => {
        let a = (r === 0 || r === 3 ? -1 : 1) * (e / 2 - s),
          o = (r < 2 ? -1 : 1) * (t / 2 - s);
        for (let l = 0; l <= (s ? 16 : 0); l++) {
          let c = Math.PI * (1 + (r + l / 16) / 2),
            h = [a + s * Math.cos(c), o + s * Math.sin(c)];
          (!n.length ||
            Math.hypot(h[0] - n.at(-1)[0], h[1] - n.at(-1)[1]) > 1e-6) &&
            n.push(h);
        }
      }),
      Math.hypot(n[0][0] - n.at(-1)[0], n[0][1] - n.at(-1)[1]) < 1e-6 &&
        n.pop(),
      n
    );
  }
  function Ld(i, e) {
    let t = i.p.slice();
    return (
      i.o.forEach((n, s) => (t[Math.abs(n) - 1] += Math.sign(n) * e[s])),
      t
    );
  }
  function nh(i) {
    return i.rod
      ? D_(i)
      : Sl(i).flatMap(([t, n]) =>
          [-1, 1].map((s) => Ld(i, [t, (s * i.d[2]) / 2, n])),
        );
  }
  function Si(i, e) {
    let t = Et(i),
      n = Et(e),
      s = t.map((l, c) => Math.abs(i.p[c] - e.p[c]) - (l + n[c]) / 2);
    if (Math.max(...s) > 0.001) return "gap";
    let r = nh(i),
      a = nh(e);
    function o(l, c) {
      for (let h = 0; h < l.length; h += 2) {
        let u = at(...l[h]),
          f = at(...l[h + 1]).sub(u),
          p = at(...l[(h + 2) % l.length]).sub(u),
          g = f.cross(p).normalize();
        if (
          (g.dot(u.clone().sub(at(...l[(h + 4) % l.length]))) < 0 && g.negate(),
          c.every(
            (_) => g.x * _[0] + g.y * _[1] + g.z * _[2] - g.dot(u) > 0.001,
          ))
        )
          return !0;
      }
      return !1;
    }
    return o(r, a) || o(a, r)
      ? "gap"
      : Math.max(...s) < -0.001
        ? "overlap"
        : "touch";
  }
  function Ki(i, e, t) {
    if (!ks(i, t) || !ks(e, t)) return !1;
    let n = Math.abs(t) - 1,
      s = Math.sign(t),
      r = i.p[n] - (s * Et(i)[n]) / 2;
    if (Math.abs(r - (e.p[n] + (s * Et(e)[n]) / 2)) > 0.001) return !1;
    function a(h) {
      let u = nh(h)
        .filter((_) => Math.abs(_[n] - r) < 0.001)
        .map((_) => _.filter((m, d) => d !== n));
      u = [...new Map(u.map((_) => [_.join(), _])).values()];
      let p = u.reduce(
          ([_, m], [d, T]) => [_ + d / u.length, m + T / u.length],
          [0, 0],
        ),
        g = ([_, m]) => Math.atan2(m - p[1], _ - p[0]);
      return u.sort((_, m) => g(_) - g(m));
    }
    let o = a(i),
      l = a(e);
    function c(h, u) {
      return h.some(([f, p], g) => {
        let [_, m] = h[(g + 1) % h.length];
        return u.every(
          ([d, T]) => (_ - f) * (T - p) - (m - p) * (d - f) < 1e-6,
        );
      });
    }
    return o.length >= 3 && l.length >= 3 && !c(o, l) && !c(l, o);
  }
  function ji(i) {
    let e = new Set([i]);
    for (let t = 0; t < e.size; t++)
      for (let [n, s] of le.links)
        (e.has(n) || e.has(s)) && (e.add(n), e.add(s));
    return le.b.filter((t) => e.has(t.id));
  }
  function lh(i, e) {
    for (let t of i) t.p = t.p.map((n, s) => n + e[s]);
  }
  function Dd() {
    let i = [];
    for (let [e, t] of le.b.entries())
      for (let n of le.b.slice(0, e))
        Si(t, n) === "overlap" && i.push(Nn(t.id) + " overlaps " + Nn(n.id));
    for (let [e, t, n] of le.links)
      Ki(st(e), st(t), n) || i.push(Nn(e) + " / " + Nn(t) + " lost contact");
    return i;
  }
  function ih(i, e) {
    return [0, 2, 1][i.o.findIndex((t) => Math.abs(t) === e + 1)];
  }
  function F_(i, e, t, n) {
    let s = new Map(i.map((m, d) => [m.id, d * 2])),
      r = new Map(),
      a = 1e-6;
    function o(m, d) {
      let T = new Float64Array(i.length * 2 + 1);
      T[T.length - 1] = d;
      for (let [S, v] of m) T[S] += v;
      for (let S = 0; S < T.length - 1; S++) {
        let v = T[S];
        if (Math.abs(v) < a) continue;
        let C = r.get(S);
        if (C) for (let E = S; E < T.length; E++) T[E] -= v * C[E];
        else {
          for (let E = S; E < T.length; E++) T[E] /= v;
          return (r.set(S, T), !0);
        }
      }
      return Math.abs(T.at(-1)) < a;
    }
    let l = new Map(i.map((m) => [m.id, new Set()])),
      c = [],
      h = [],
      u = [],
      f = [],
      p = (m) => [
        [m, 0.5],
        [m + 1, 0.5],
      ],
      g = (m, d) => [...p(m), [d, -0.5], [d + 1, -0.5]];
    for (let [m, d, T] of e) {
      let S = s.get(m),
        v = s.get(d),
        C = st(m),
        E = st(d),
        I = C.p[n] - E.p[n],
        L = (Et(C)[n] - Et(E)[n]) / 2;
      if (Math.abs(T) === n + 1) {
        if (
          !o(
            [
              [S + +(T < 0), 1],
              [v + +(T > 0), -1],
            ],
            0,
          )
        )
          throw Error("The contact faces conflict.");
        (l.get(m).add(-Math.sign(T)), l.get(d).add(Math.sign(T)));
      } else {
        if (C.rod || E.rod) {
          if ((C.rod && E.rod) || Math.abs(I) < a || Math.abs(L) < a)
            h.push([g(S, v), I]);
          else {
            let y = +((C.rod ? I : -I) > 0),
              R = y ? 1 : -1;
            h.push(
              C.rod
                ? [[...p(S), [v + y, -1]], I - (R * Et(E)[n]) / 2]
                : [
                    [
                      [S + y, 1],
                      [v, -0.5],
                      [v + 1, -0.5],
                    ],
                    I + (R * Et(C)[n]) / 2,
                  ],
            );
          }
          continue;
        }
        if (Math.abs(L) > a && Math.abs(Math.abs(I) - Math.abs(L)) < a) {
          let y = +(I * L < 0);
          (c.push([
            [
              [S + y, 1],
              [v + y, -1],
            ],
            0,
          ]),
            Math.abs(L) > a && l.get(L > 0 ? m : d).add(y ? 1 : -1));
        } else {
          let y = Math.sign(-I * L),
            R = +(y > 0);
          h.push(
            Math.abs(L) > a && Math.abs(I) > a
              ? [
                  [
                    [S + R, 1],
                    [v + R, -1],
                  ],
                  I + y * L,
                ]
              : [g(S, v), I],
          );
        }
      }
    }
    for (let m of i) {
      let d = s.get(m.id),
        T = ih(m, n),
        S = t.get(m.id)?.[T],
        v = [
          [d + 1, 1],
          [d, -1],
        ];
      if (S != null) {
        if (!o(v, S))
          throw Error(
            "Those sizes conflict. Edit the matching pieces together or detach one first.",
          );
      } else
        ((!m.rod || T === 0) && T !== 2 && l.get(m.id).size === 2 ? u : f).push(
          [v, m.d[T]],
        );
    }
    for (let m of f)
      if (!o(...m))
        throw Error(
          "A fixed board blocks this size. Edit both pieces together or detach one.",
        );
    for (let m of [...c, ...u, ...h]) o(...m);
    for (let m of i) {
      let d = s.get(m.id),
        T = st(m.id);
      (n === 1 && o([[d, 1]], T.p[n] - Et(T)[n] / 2),
        o(p(d), T.p[n]),
        o([[d, 1]], T.p[n] - Et(T)[n] / 2));
    }
    let _ = new Float64Array(i.length * 2);
    for (let m = _.length - 1; m >= 0; m--) {
      let d = r.get(m);
      if (!d) throw Error("Unable to determine placement.");
      let T = d.at(-1);
      for (let S = m + 1; S < _.length; S++) T -= d[S] * _[S];
      _[m] = T;
    }
    i.forEach((m, d) => {
      let T = _[d * 2],
        S = _[d * 2 + 1],
        v = S - T;
      if (!(v >= 1 - a && v <= 5e4 + a))
        throw Error(
          "The resulting size for " +
            m.name +
            " is outside the allowed size range.",
        );
      ((m.d[ih(m, n)] = studioRound(v)),
        (m.p[n] = Math.round((S + T) * 5e5) / 1e6));
    });
  }
  var Ud = ["Length", "Width", "Thickness"];
  function Yr(i, e) {
    let t = new Map(i.map((l) => [l, e])),
      n = bi(le),
      s = new Set(),
      r = [],
      a = (l) => n.b.find((c) => c.id === l);
    try {
      if (
        e.every((l) => l == null) ||
        e.some((l) => l != null && !validSize(l))
      )
        throw Error(
          "Enter a size from 1 to 50,000 mm. Try 19.05 or 3/4 inch using the in suffix.",
        );
      for (let l of i) {
        if (s.has(l)) continue;
        let c = ji(l)
          .map((u) => a(u.id))
          .sort((u, f) => u.id - f.id);
        c.forEach((u) => s.add(u.id));
        let h = le.links.filter(([u]) => c.includes(a(u)));
        for (let u = 0; u < 3; u++)
          c.some((f) => {
            let p = ih(f, u),
              g = t.get(f.id)?.[p];
            return g != null && g !== f.d[p];
          }) && F_(c, h, t, u);
      }
      for (let l of s) {
        let c = a(l),
          h = st(l);
        if (!Pd(c))
          throw Error(
            "Reduce the corner radii on " + c.name + " before shrinking it.",
          );
        c.d.forEach((u, f) => {
          u !== h.d[f] &&
            t.get(l)?.[f] == null &&
            r.push([Nn(l) + " · " + c.name, Ud[f], h.d[f], u]);
        });
        if (!t.has(l)) {
          c.p.forEach((value, axis) => {
            if (Math.abs(value - h.p[axis]) > 1e-6)
              r.push([
                Nn(l) + " · " + c.name,
                "Centre " + pl[axis],
                h.p[axis],
                value,
              ]);
          });
        }
        for (let u of n.b)
          if (
            l !== u.id &&
            Si(c, u) === "overlap" &&
            Si(h, st(u.id)) !== "overlap"
          )
            throw Error(
              c.name +
                " would overlap " +
                u.name +
                ". The previous sizes were kept.",
            );
      }
      for (let [l, c, h] of n.links)
        if (s.has(l) && !Ki(a(l), a(c), h))
          throw Error(
            "That size would separate " +
              st(l).name +
              " and " +
              st(c).name +
              ". Adjust the sizes or detach the pieces first.",
          );
    } catch (l) {
      (Wt(l.message), i.length === 1 && Zr());
      return;
    }
    function o() {
      Jt();
      for (let l of le.b)
        if (s.has(l.id)) {
          let c = a(l.id);
          ((l.p = c.p), (l.d = c.d));
        }
      (i.length === 1
        ? (Zr(), pn().rod || yi(), ea(), Ws(), vi(), Bn(!0), $i())
        : Lt(!0),
        Wt(
          i.length === 1
            ? "Dimensions updated"
            : i.length + " pieces updated together",
        ));
    }
    r.length
      ? (Zr(),
        Xs(
          "Fit the connected pieces?",
          "<p>Keeping the joints aligned also changes these sizes or positions.</p><table><tr><th>Piece</th><th>Dimension</th><th>Before</th><th>After</th></tr>" +
            r
              .map(
                ([l, c, h, u]) =>
                  "<tr><td>" +
                  bt(l) +
                  "</td><td>" +
                  c +
                  "</td><td>" +
                  h +
                  " mm</td><td>" +
                  u +
                  " mm</td></tr>",
              )
              .join("") +
            '</table><div class="row mt">' +
            Le("dismiss", "Cancel") +
            "<button class=main id=acceptFit>Apply all sizes</button></div>",
        ),
        (j("acceptFit").onclick = () => {
          (ns(), o());
        }))
      : o();
  }
  function Zr() {
    queueMicrotask(sa);
    let i = pn();
    if (
      (i.d.forEach((e, t) => {
        j("d" + t) && (j("d" + t).value = e);
      }),
      i.rod && j("diameter"))
    ) {
      let e = i.d[1];
      ((j("diameter").max = Math.max(120, Math.ceil(e / 100) * 100)),
        (j("diameter").value = e),
        (j("rodMax").textContent = j("diameter").max + " mm"),
        (j("rodPicture").innerHTML = Rd(i.d[0], e)));
    }
  }
  var mt = new Set();
  function ml() {
    return mt.size > 1 ? [...mt] : [Ve];
  }
  function ch(i, e = !0) {
    qe !== "Design" ||
      Fe ||
      (!mt.size && e && mt.add(Ve),
      mt.has(i) ? mt.delete(i) : mt.add(i),
      mt.size && !mt.has(Ve) && (Ve = mt.values().next().value),
      (pt = [0, 1, 2, 3]),
      $t.delete(i),
      (Un = "Shape"),
      Lt());
  }
  function O_(i) {
    let e = ml().map(st),
      t = e.every((r) => r.rod),
      n = !t && e.some((r) => r.rod),
      s = t ? ["Length", "Diameter (\xD8)"] : n ? ["Length"] : Ud;
    ((i.innerHTML =
      '<div class="row between"><h2>' +
      e.length +
      " pieces</h2>" +
      Le("single", "Done", "", "small") +
      '</div><p class="info mt">Enter only the dimensions you want to change. Blank fields keep each piece\u2019s current size.</p><h3 class=mt>Edit together \xB7 mm</h3><form id=batch>' +
      s
        .map((r, a) => {
          let o = e.every((l) => l.d[a] === e[0].d[a]);
          return (
            "<label class=mt>" +
            r +
            '<input type=number min=1 max=50000 step=1 id="batch' +
            a +
            '" placeholder="' +
            (o ? "Current \xB7 " + e[0].d[a] : "Mixed sizes") +
            '"></label>'
          );
        })
        .join("") +
      '<button class="full main mt">Apply to ' +
      e.length +
      " pieces</button></form><hr><h3>Selected pieces</h3>" +
      e
        .map(
          (r) =>
            '<div class="row mt"><div class="spacer"><b class=ell>' +
            bt(r.name) +
            "</b><small>" +
            Ys(r) +
            " mm</small></div>" +
            Le("check:" + r.id, "", "close", "bare", "Remove from selection") +
            "</div>",
        )
        .join("") +
      '<div id=warning class="warn mt"></div>'),
      n
        ? j("batch").insertAdjacentHTML(
            "beforebegin",
            '<p class="sub mt">Only length is shared by boards and rods. Select just rods to change their diameter.</p>',
          )
        : i.insertAdjacentHTML(
            "beforeend",
            "<hr>" +
              Le(
                t ? "boardShape" : "roundShape",
                t ? "Convert to square stock" : "Convert to round rods",
                "",
                "full",
              ) +
              '<p class="sub mt">' +
              (t
                ? "Square sides will equal each diameter."
                : "Each diameter starts at the smaller of the width and thickness.") +
              "</p>",
          ),
      (j("batch").onsubmit = (r) => {
        r.preventDefault();
        let a = s.map((o, l) =>
          j("batch" + l).value.trim() === ""
            ? null
            : readMeasurement(j("batch" + l).value),
        );
        Yr(ml(), t ? [a[0], a[1], a[1]] : n ? [a[0], null, null] : a);
      }),
      ea());
  }
  function B_() {
    try {
      return new ll({ alpha: !0, antialias: !0, preserveDrawingBuffer: !0 });
    } catch (i) {
      throw (z_(), i);
    }
  }
  function z_() {
    document.body.innerHTML =
      '<main style="display:block;max-width:540px;margin:70px auto"><h2>Woodworks requires WebGL 2</h2><p>Open the downloaded file in a desktop browser with graphics acceleration enabled.</p></main>';
  }
  var es = B_(),
    At = es.domElement,
    Zs = new pr(),
    bn = new zi(-1, 1, 1, -1, 0.1, 1e7),
    Kt = new qn(),
    fasteners = createFastenerView({
      scene: Zs,
      Group: qn,
      Mesh: Ut,
      CylinderGeometry: _r,
      Material: hi,
      Vector3: D,
      GreaterDepth: vo,
    }),
    Ji = j("view");
  Ji.prepend(At);
  es.setPixelRatio(Math.min(devicePixelRatio, 2));
  var wn = new Dr(16774888, 2.23);
  wn.position.set(-3, 6, 4);
  Zs.add(Kt, new Lr(16775924, 15065047, 1.47), wn);
  var ei = new Nr(2e4, 400, 11184810, 14540253);
  ei.material.transparent = !0;
  ei.material.opacity = 0.3;
  Zs.add(ei);
  es.shadowMap.enabled = !0;
  es.shadowMap.type = fo;
  wn.castShadow = !0;
  wn.shadow.mapSize.set(1024, 1024);
  wn.shadow.bias = -3e-4;
  wn.shadow.normalBias = 0.5;
  var Qi = new Ut(new ui(1, 1), new Cr({ opacity: 0.078, depthWrite: !1 }));
  Qi.rotation.x = -Math.PI / 2;
  Qi.receiveShadow = !0;
  Zs.add(Qi, wn.target);
  var gl = document.createElement("canvas");
  gl.width = gl.height = 256;
  var hh = gl.getContext("2d"),
    bl = hh.createRadialGradient(128, 128, 0, 128, 128, 128);
  bl.addColorStop(0, "#39291e55");
  bl.addColorStop(0.6, "#39291e20");
  bl.addColorStop(1, "#39291e00");
  hh.fillStyle = bl;
  hh.fillRect(0, 0, 256, 256);
  var Hs = new Ut(
    new ui(1, 1),
    new hi({ map: new As(gl), transparent: !0, depthWrite: !1 }),
  );
  Hs.rotation.x = -Math.PI / 2;
  Zs.add(Hs);
  function k_() {
    let i = document.createElement("canvas");
    i.width = i.height = 1024;
    let e = i.getContext("2d"),
      t = e.createImageData(1024, 1024),
      n = t.data;
    for (let r = 0; r < 1024; r++)
      for (let a = 0; a < 1024; a++) {
        let o = (r * 1024 + a) * 4,
          l =
            r +
            6 * Math.sin(a / 220 + r / 94) +
            3 * Math.cos(a / 145 + r / 48) +
            2 * Math.sin(a / 90 + r / 30),
          c = l * 0.44 + 2 * Math.sin(l * 0.069) + 0.6 * Math.sin(l * 0.8),
          h =
            6 * Math.sin(c) +
            4 * Math.cos(l * 0.061) +
            6 * Math.cos(l * 0.018) +
            3 * Math.sin(1.7 * c) +
            10 * (Math.random() - 0.5) -
            14 * Math.pow(0.5 + 0.5 * Math.cos(c), 14),
          u = r / 123,
          f = u % 1,
          p = 11 * Math.cos(Math.floor(u) * 2.5) + 4 * Math.cos(r * 0.01),
          g = Math.sin(a / 124 + r / 31) * 0.9 + Math.cos(a / 190) * 0.9;
        ((h =
          h * 0.89 +
          p +
          3 * Math.sin(g + r / 4) +
          3 * Math.cos(l * 0.15 + a * 0.009) +
          5 * (Math.random() - 0.5) -
          (f < 0.008 ? 9 : 0)),
          (n[o] = 191 + h),
          (n[o + 1] = 128 + h * 0.97),
          (n[o + 2] = 72 + h * 0.78),
          (n[o + 3] = 255));
      }
    e.putImageData(t, 0, 0);
    let s = new As(i);
    return (
      (s.colorSpace = Gt),
      (s.anisotropy = 4),
      (s.wrapS = s.wrapT = _s),
      s
    );
  }
  var Nd = k_(),
    bd = new Ur(),
    Ot = 0.6,
    It = 0.43,
    On = 1,
    ti = at(),
    $r = 1100,
    Ft = 1,
    uh = "Isometric";
  function fn() {
    fasteners.syncPositions();
    let i = Ji.clientWidth,
      e = Ji.clientHeight;
    if (!i || !e) return;
    let t = $r / Math.max(100, Math.min(i * 0.795, (e - 121) * 0.86)) / On;
    ((Ft = t),
      Object.assign(bn, {
        left: (-i * t) / 2,
        right: (i * t) / 2,
        top: (e * t) / 2,
        bottom: (-e * t) / 2,
      }),
      bn.position
        .set(
          Math.sin(Ot) * Math.cos(It),
          Math.sin(It),
          Math.cos(Ot) * Math.cos(It),
        )
        .multiplyScalar(5e5)
        .add(ti),
      bn.lookAt(ti),
      bn.updateProjectionMatrix(),
      (ei.visible = It > 0.035),
      (Hs.visible = It > 0.035),
      (Qi.visible = It > 0.035));
    for (let n of Kt.children)
      for (let s of n.children) {
        let r = s.userData.halo;
        r &&
          s.scale.set(
            1 + (2 * Ft) / r[0],
            1 + (3 * Ft) / r[1],
            1 + (3 * Ft) / r[1],
          );
      }
    (bn.updateMatrixWorld(), J_(i, e), es.render(Zs, bn));
  }
  new ResizeObserver(() => {
    (es.setSize(Ji.clientWidth, Ji.clientHeight, !1), fn());
  }).observe(Ji);
  function Kr(i) {
    let e = new Cn();
    for (let t of i) {
      let n = at(...Et(t)).multiplyScalar(0.5);
      (e.expandByPoint(at(...t.p).add(n)), e.expandByPoint(at(...t.p).sub(n)));
    }
    return e;
  }
  function V_() {
    let i = Fe?.boards || le.b;
    if (qe === "Steps") return i.slice(0, Mt + 1);
    // A hidden board still belongs in the cut list and its 3D preview.
    if (qe === "Design")
      return studio.view === "cuts" ? i : i.filter((n) => !$t.has(n.id));
    let e = Kr(i).getCenter(at()),
      t = Kr(i).getSize(at()).length();
    return i.map((n, s) => {
      let r = at(...n.p).sub(e),
        a = r.toArray().map(Math.abs),
        o = a.indexOf(Math.max(...a));
      r.length() < t * 0.19 && (r.set(0, 0, 1), (o = 2));
      let l = n.p.slice();
      return (
        (l[o] += (Math.sign(r.getComponent(o)) || 1) * Wr * t * 0.0045),
        { ...n, p: l }
      );
    });
  }
  function Bn(i = !1) {
    for (
      Jr !== null &&
      ((Jr = null),
      document.querySelector(".item.located")?.classList.remove("located"),
      (j("hint").innerHTML = zd()),
      (At.style.cursor = ""));
      Kt.children.length;
    ) {
      let o = Kt.children[0];
      (o.traverse((l) => {
        (l.geometry?.dispose(), l.material?.dispose());
      }),
        Kt.remove(o));
    }
    let e = V_(),
      t = Kr(qe === "Steps" ? le.b : e),
      n = t.getSize(at()),
      s = t.getCenter(at());
    i &&
      (ti.copy(s),
      ($r = Math.max(
        20,
        Math.max(n.x, n.z) * 0.98 + Math.min(n.x, n.z) * 0.42,
        n.y * 0.94 + Math.hypot(n.x, n.z) * 0.36,
      )),
      t.isEmpty() && ($r = 800),
      (On = 1));
    let r = t.isEmpty() ? 0 : t.min.y,
      a = Math.max(100, n.length());
    (wn.position.copy(s).addScaledVector(at(-0.6, 2, 0.85), a),
      wn.target.position.copy(s),
      Object.assign(wn.shadow.camera, {
        left: -a,
        right: a,
        bottom: -a,
        top: a,
        near: 0.1,
        far: a * 6,
      }),
      wn.shadow.camera.updateProjectionMatrix(),
      Qi.position.set(s.x, r - 0.3, s.z),
      Qi.scale.setScalar(a * 5),
      ei.position.set(
        Math.round(s.x / 50) * 50,
        r - 1,
        Math.round(s.z / 50) * 50,
      ),
      Hs.position.set(s.x, r - 0.6, s.z),
      Hs.scale.set(n.x * 1.9, n.z * 1.9, 1));
    for (let o of e) {
      let l;
      if (o.rod)
        ((l = new _r(o.d[1] / 2, o.d[1] / 2, o.d[0], 64)),
          l.rotateZ(-Math.PI / 2));
      else {
        let m = new Rs(Sl(o).map(([d, T]) => new me(d, -T)));
        ((l = new Ar(m, { depth: o.d[2], bevelEnabled: !1 })),
          l.translate(0, 0, -o.d[2] / 2),
          l.rotateX(-Math.PI / 2));
      }
      let c = l.attributes.position,
        h = l.attributes.uv;
      for (let m = 0; m < c.count; m++)
        h.setXY(
          m,
          c.getX(m) / 1050 + 0.4,
          (c.getZ(m) + c.getY(m)) / 650 + o.id * 0.22,
        );
      let u =
          qe === "Steps"
            ? o.id == le.b[Mt]?.id
            : qe === "Design" && mt.size
              ? mt.has(o.id)
              : o.id == Ve,
        f = Fe && o.id === Fe.target,
        p = new Rr({
          color:
            qe === "Steps"
              ? u
                ? 5155822
                : 13751763
              : Fe && u
                ? 6014631
                : f
                  ? 9226995
                  : 16777215,
          map: qe === "Steps" || (Fe && (u || f)) ? null : Nd,
          roughness: 0.82,
          polygonOffset: !0,
          polygonOffsetFactor: 1,
          polygonOffsetUnits: 1,
        });
      qe === "Design" &&
        mt.size > 1 &&
        u &&
        ((p.map = null), p.color.set(6994335));
      let g = new Ut(l, p);
      ((g.receiveShadow = !0),
        (g.castShadow = !0),
        (g.userData.id = o.id),
        (g.userData.assembledPosition = st(o.id)?.p || o.p),
        g.position.set(...o.p));
      let _ = (m) => at().setComponent(Math.abs(m) - 1, Math.sign(m));
      if (
        (g.quaternion.setFromRotationMatrix(new ut().makeBasis(...o.o.map(_))),
        g.add(
          new Es(
            new xr(l, 10),
            new Fi({
              color: u ? 15292443 : qe === "Steps" ? 8161411 : 7618852,
            }),
          ),
        ),
        o.rod && u && qe === "Design" && !Fe && mt.size < 2)
      ) {
        let m = new Ut(
          l.clone(),
          new hi({ side: Nt, color: 15292443, depthWrite: !1 }),
        );
        ((m.userData.halo = o.d), g.add(m));
      }
      Kt.add(g);
    }
    ((j("empty").innerHTML = e.length
      ? ""
      : le.b.length
        ? Le("show", "Show hidden pieces", "eye")
        : "<h2>Add your first piece</h2>" +
          Le("add", "Board", "add", "main mt") +
          " " +
          Le("addRod", "Rod", "add", "main mt")),
      fn());
  }
  var yt = null,
    _l = !0,
    Gs = document.createElement("div");
  Gs.id = "snapNote";
  Gs.setAttribute("role", "status");
  Ji.append(Gs);
  function dh(i, e) {
    let t = At.getBoundingClientRect();
    return (
      bd.setFromCamera(
        {
          x: ((i.clientX - t.left) * 2) / t.width - 1,
          y: 1 - ((i.clientY - t.top) * 2) / t.height,
        },
        bn,
      ),
      bd.intersectObjects(e, !1)[0]
    );
  }
  function dragTranslation(gesture, dx, dy) {
    const { scale, cameraRotation, pitch, yaw, vert } = gesture;
    if (vert) return [0, -dy * scale, 0];

    const screenDelta = at(dx * scale, -dy * scale, 0).applyQuaternion(
      cameraRotation,
    );
    const inclination = Math.sin(pitch);
    const angle = Math.abs(inclination);
    // Blend into screen-plane motion near a level camera, where mapping
    // vertical pixels onto the horizontal plane becomes unstable.
    const horizontalWeight = ia((angle - 0.24) / 0.16, 0, 1);
    if (!horizontalWeight) return screenDelta.toArray();
    const horizontalDelta = at(
      dx * scale * Math.cos(yaw) + (dy * scale * Math.sin(yaw)) / inclination,
      0,
      -dx * scale * Math.sin(yaw) + (dy * scale * Math.cos(yaw)) / inclination,
    );
    return screenDelta.lerp(horizontalDelta, horizontalWeight).toArray();
  }
  function jr(i, e) {
    return { ...i, p: i.p.map((t, n) => t + e[n]) };
  }
  function Fd(i, e) {
    for (let t of i.list) {
      let n = jr(t, e);
      for (let s of i.others) if (Si(n, s) === "overlap") return s;
    }
    return null;
  }
  function G_(i, e, t) {
    let n = Ft * 13,
      s = dh(e, i.meshes),
      r = [];
    if (!i.vert && s) {
      let a = s.face.normal
          .clone()
          .transformDirection(s.object.matrixWorld)
          .toArray(),
        o = a.findIndex((l) => Math.abs(l) > 0.99999);
      if (o >= 0) {
        let l = st(s.object.userData.id),
          c = Math.sign(a[o]) * (o + 1);
        r.push({
          a: st(i.i),
          t: l,
          k: o,
          dir: c,
          at: s.point.toArray(),
          rank: -100,
        });
      }
    }
    for (let a of i.list) {
      if ($t.has(a.id)) continue;
      let o = jr(a, t).p,
        l = Et(a);
      for (let c of i.others) {
        if ($t.has(c.id)) continue;
        let h = Et(c);
        for (let u = 0; u < 3; u++) {
          let f = (l[u] + h[u]) / 2,
            p = Math.sign(o[u] - c.p[u]),
            g = Math.abs(Math.abs(o[u] - c.p[u]) - f);
          if (
            !p ||
            g > Math.min(n, f * 0.65) ||
            (i.vert && u !== 1) ||
            o.some(
              (d, T) =>
                T !== u && Math.abs(d - c.p[T]) >= (l[T] + h[T]) / 2 - 1e-5,
            )
          )
            continue;
          let _ = p * (u + 1),
            m = i.snap?.dir === _ && i.snap.t === c && i.snap.a === a;
          r.push({ a, t: c, k: u, dir: _, at: o, rank: g / Ft - (m ? 3 : 0) });
        }
      }
    }
    r.sort((a, o) => a.rank - o.rank);
    for (let a of r) {
      let { a: o, t: l, k: c, dir: h, at: u } = a,
        f = Et(o),
        p = Et(l),
        g = [],
        _ = u.map((m, d) => {
          if (d === c)
            return l.p[d] + (Math.sign(h) * (p[d] + f[d])) / 2 - o.p[d];
          if (i.vert) return t[d];
          let T = m - l.p[d],
            S = (p[d] - f[d]) / 2,
            v = [0, -S, S].sort((C, E) => Math.abs(C - T) - Math.abs(E - T))[0];
          return Math.abs(v - T) <=
            Math.min(14 * Ft, Math.max(4, Math.max(p[d], f[d]) * 0.21))
            ? (g.push(pl[d] + (v === 0 ? " centred" : " flush")),
              l.p[d] + v - o.p[d])
            : Math.round(m - o.p[d]);
        });
      if (!(!Ki(jr(o, _), l, h) || Fd(i, _))) return { ...a, q: _, labels: g };
    }
    return null;
  }
  function Od(i, e) {
    let t = dragTranslation(i, e.clientX - i.x, e.clientY - i.y).map(
      Math.round,
    );
    i.snap = _l && !e.ctrlKey && !e.metaKey ? G_(i, e, t) : null;
    let n = i.snap;
    ((i.q = n?.q || t), (i.block = n ? null : Fd(i, i.q)));
    let s = n
      ? ta.find((r) => r[0] === n.dir)[1] +
        " \xB7 " +
        n.t.name +
        (n.labels.length ? "  /  " + n.labels.join(" \xB7 ") : "")
      : i.block
        ? "Overlaps " + i.block.name
        : "Free move";
    ((Gs.className = n ? "locked" : i.block ? "blocked" : ""),
      (Gs.innerHTML =
        "<b>" +
        bt(s) +
        "</b><span>" +
        (n
          ? "Release to attach"
          : i.block
            ? "Move clear or press Esc"
            : "Release to place") +
        "</span>"));
    for (let r of Kt.children) {
      let a = st(r.userData.id),
        o = i.list.includes(a),
        l = a === n?.t;
      (o && r.position.set(...jr(a, i.q).p),
        r.material.color.set(
          o
            ? i.block
              ? 15695973
              : n
                ? 5559722
                : 15525318
            : l
              ? 8439548
              : 16777215,
        ));
      let c = l || (o && (n || i.block)) ? null : Nd;
      (r.material.map !== c &&
        ((r.material.map = c), (r.material.needsUpdate = !0)),
        r.children[0].material.color.set(o ? 22081 : l ? 20892 : 7618852));
    }
    (j("xyz0") &&
      Ve === i.i &&
      jr(st(i.i), i.q).p.forEach(
        (r, a) => (j("xyz" + a).value = +r.toFixed(2)),
      ),
      fn());
  }
  function sh(releaseCapture = true) {
    let i = yt;
    return (
      (yt = null),
      (Gs.innerHTML = ""),
      (At.style.cursor = ""),
      releaseCapture &&
        i &&
        At.hasPointerCapture(i.pid) &&
        At.releasePointerCapture(i.pid),
      i
    );
  }
  const touchPointers = new Map();
  let touchNavigation = false;
  let pinchFrame = null;

  function cancelDrag() {
    const gesture = sh();
    if (gesture?.list && gesture.moved) {
      Lt();
      Wt("Move cancelled");
    }
  }
  function cancelViewportGesture() {
    cancelDrag();
    const captured = [...touchPointers.keys()];
    touchPointers.clear();
    touchNavigation = false;
    pinchFrame = null;
    for (const id of captured) {
      if (At.hasPointerCapture(id)) At.releasePointerCapture(id);
    }
  }
  function currentPinchFrame() {
    const [first, second] = touchPointers.values();
    return {
      x: (first.x + second.x) / 2,
      y: (first.y + second.y) / 2,
      distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
    };
  }
  function viewportZoom(zoom, fromX, fromY, toX = fromX, toY = fromY) {
    const bounds = At.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const nextZoom = ia(zoom, 0.08, 25);
    const nextScale = (Ft * On) / nextZoom;
    ti.add(
      at(
        (fromX - centerX) * Ft - (toX - centerX) * nextScale,
        (centerY - fromY) * Ft - (centerY - toY) * nextScale,
        0,
      ).applyQuaternion(bn.quaternion),
    );
    On = nextZoom;
    fn();
  }
  At.onpointerdown = (event) => {
    const { pointerId, clientX, clientY, pointerType, button } = event;
    if (button < 0 || button > 2) return;
    if (pointerType === "touch") {
      if (yt && !touchPointers.has(yt.pid)) return;
      touchPointers.set(pointerId, { x: clientX, y: clientY });
      if (touchNavigation || touchPointers.size > 1) {
        // Clear the provisional part drag before navigating with two fingers.
        // Keep the first finger captured so it can still drive the pinch.
        const gesture = sh(false);
        if (gesture?.list && gesture.moved) Lt();
        touchNavigation = true;
        if (touchPointers.size >= 2) pinchFrame = currentPinchFrame();
        At.setPointerCapture(pointerId);
        return;
      }
    }
    if (yt || touchNavigation) return;

    const pan = studio.panMode || button !== 0 || event.altKey;
    const partId =
      pan || studio.view ? null : dh(event, Kt.children)?.object.userData.id;
    const gesture = (yt = {
      pid: pointerId,
      x: clientX,
      y: clientY,
      yaw: Ot,
      pitch: It,
      target: ti.clone(),
      scale: Ft,
      cameraRotation: bn.quaternion.clone(),
      i: partId,
      pan,
      vert: event.shiftKey,
      threshold: pointerType === "touch" ? 8 : 4,
    });
    At.setPointerCapture(pointerId);
    if (partId && qe === "Design" && !Fe) {
      gesture.selection = mt.has(partId) && mt.size > 1 ? [...mt] : null;
      const parts = new Set((gesture.selection || [partId]).flatMap(ji));
      gesture.list = [...parts];
      gesture.others = le.b.filter((part) => !parts.has(part));
      gesture.meshes = Kt.children.filter(
        (mesh) => !parts.has(st(mesh.userData.id)),
      );
    }
  };
  At.oncontextmenu = (event) => event.preventDefault();
  At.onpointermove = (event) => {
    const { pointerId, clientX, clientY } = event;
    if (touchPointers.has(pointerId)) {
      touchPointers.set(pointerId, { x: clientX, y: clientY });
      if (touchNavigation) {
        if (pinchFrame) {
          const next = currentPinchFrame();
          viewportZoom(
            (On * next.distance) / pinchFrame.distance,
            pinchFrame.x,
            pinchFrame.y,
            next.x,
            next.y,
          );
          pinchFrame = next;
        }
        return;
      }
    }
    const gesture = yt;
    if (!gesture || gesture.pid !== pointerId) return;
    const dx = clientX - gesture.x;
    const dy = clientY - gesture.y;
    if (!gesture.moved && Math.hypot(dx, dy) < gesture.threshold) return;

    gesture.moved = true;
    At.style.cursor = "grabbing";
    if (gesture.list) {
      Od(gesture, event);
      return;
    }
    if (gesture.pan) {
      ti.copy(gesture.target).add(
        at(-dx * gesture.scale, dy * gesture.scale, 0).applyQuaternion(
          gesture.cameraRotation,
        ),
      );
    } else {
      Ot = gesture.yaw - dx * 0.009;
      It = ia(gesture.pitch + dy * 0.009, -1.57079, 1.57079);
      uh = "Orbit";
      j("cam").value = "Orbit";
    }
    fn();
  };
  function finishTouch(pointerId) {
    if (!touchPointers.delete(pointerId) || !touchNavigation) return false;
    pinchFrame = touchPointers.size >= 2 ? currentPinchFrame() : null;
    if (!touchPointers.size) touchNavigation = false;
    return true;
  }
  At.onpointerup = (event) => {
    if (finishTouch(event.pointerId)) return;
    const gesture = yt;
    if (!gesture || gesture.pid !== event.pointerId) return;
    if (gesture.list && gesture.moved) {
      Od(gesture, event);
      sh();
      if (gesture.block) {
        Lt();
        Wt("Move cancelled. The pieces would overlap.");
        return;
      }
      if (gesture.snap || gesture.q.some((offset) => offset !== 0)) {
        Jt();
        lh(gesture.list, gesture.q);
      }
      Ve = gesture.i;
      if (!gesture.selection) mt.clear();
      pt = [0, 1, 2, 3];
      if (gesture.snap) {
        const { a: part, t: target, dir } = gesture.snap;
        le.links.push([part.id, target.id, dir]);
        Wt(part.name + " attached to " + target.name);
      }
      Lt();
      return;
    }
    sh();
    if (!gesture.moved && gesture.i && qe === "Design" && !gesture.pan) {
      if (Fe) {
        if (gesture.i !== Ve) Ml(gesture.i);
      } else if (event.ctrlKey || event.metaKey || event.shiftKey) {
        ch(gesture.i);
      } else {
        gh(gesture.i);
      }
    }
  };
  function cancelPointerGesture(event) {
    if (finishTouch(event.pointerId)) return;
    if (yt?.pid === event.pointerId) cancelDrag();
  }
  At.onpointercancel = cancelPointerGesture;
  At.onlostpointercapture = cancelPointerGesture;
  window.addEventListener("blur", cancelViewportGesture);
  window.addEventListener(
    "keydown",
    (event) => {
      if (!yt && !touchNavigation) return;
      if (event.key === "Escape") cancelViewportGesture();
      if (!["Control", "Meta", "Shift", "Alt"].includes(event.key)) {
        event.preventDefault();
      }
      event.stopImmediatePropagation();
    },
    true,
  );
  At.onwheel = (event) => {
    event.preventDefault();
    if (yt || touchNavigation) return;
    const unit =
      event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? At.clientHeight : 1;
    viewportZoom(
      On * Math.exp(-event.deltaY * unit * 0.001),
      event.clientX,
      event.clientY,
    );
  };
  function fh(i) {
    ((uh = i),
      ([Ot, It] = {
        Isometric: [0.6, 0.43],
        Front: [0, 0],
        Top: [0, 1.57079],
        Right: [Math.PI / 2, 0],
        Orbit: [Ot, It],
      }[i]),
      fn());
  }
  function W_(i) {
    if (i.rod)
      return '<svg width="36" height="36" viewBox="0 0 36 36"><g transform="rotate(-33 18 18)" stroke="#805737" stroke-width="1.25"><rect x="2" y="12" width="31" height="12" rx="5" fill="#dcad75"/><path stroke="#fae3bb" d="M5 15h23"/><ellipse cx="30" cy="18" rx="3.5" ry="6" fill="#f4d4aa"/></g></svg>';
    let e = Math.abs(i.o[1]) === 1;
    return (
      '<svg width="36" height="36" viewBox="0 0 36 36"><path d="' +
      (e
        ? "M8 8L23 2l5 2v24l-15 6-5-2zM8 8l5 2 15-6M13 10v24"
        : "M1 16L15 8l20 7v5l-14 8-20-7zM1 16l20 7 14-8M21 23v5") +
      '" fill="#edcb9b" stroke="#775538" stroke-width="1.2" stroke-linejoin="round"/><path d="' +
      (e
        ? "M13 11l14-6v22.7L13 33z"
        : "M2 17l19 6.6 13-7.5v3.4l-13 7.7L2 20.6z") +
      '" fill="#8a4525" opacity=".34"/><path d="' +
      (e ? "M10 8l13-5 3 1-13 5z" : "M4 15l11-6 17 6-11 6.7z") +
      '" fill="#f9dcae"/></svg>'
    );
  }
  Object.assign(Ed, {
    logo: "M2 7l10-5 10 5-10 5zM2 11l10 5 10-5M2 15l10 5 10-5",
    chev: "M6 9l6 6 6-6",
    search: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5",
    check: "M4 12l5 5L20 6",
    keyboard:
      "M2 5h20v14H2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8",
    board: "M2 13l13-8 7 4-13 8zM2 13v3l7 4 13-8V9M9 17v3",
    rod: "M3 14L15 4c4-2 9 4 5 7L8 21c-4 2-9-5-5-7zM3 14c4-2 9 5 5 7",
    more: "M5 12h.1M12 12h.1M19 12h.1",
    hand: "M7 12V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7c-3 0-4-1-6-4l-3-5c-1-2 1-3 2-2l2 2",
    ruler: "M2 16L16 2l6 6L8 22zM6 12l3 3m1-7 2 2m2-6 3 3",
    grid: "M3 8h18M3 16h18M8 3v18M16 3v18",
    snap: "M4 4h6v9a2 2 0 0 0 4 0V4h6v9a8 8 0 1 1-16 0zM4 8h6m4 0h6",
    focus: "M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7",
    restore: "M10 3v7H3m11-7v7h7M3 14h7v7m11-7h-7v7",
    layers: "M3 7l9-5 9 5-9 5zM3 12l9 5 9-5M3 17l9 5 9-5",
    print: "M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7zM17 11h.1",
    mouse: "M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4",
    project: "M2 5h8l2 3h10v13H2zM12 11v7M8.5 14.5h7",
    arrow: "M7 17 17 7M7 7h10v10",
    controls:
      "M4 6h8m4 0h4M4 12h3m4 0h9M4 18h9m4 0h3M16 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    command:
      "M9 9H6a3 3 0 1 1 3-3v12a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V6a3 3 0 1 1 3 3z",
    sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11z",
    pin: "M9 5l7 7m-7 0L3 18m5-7L5 8l4-1 6-5 7 7-5 6-1 4-5-5z",
  });
  var X_ = /Mac|iPhone|iPad/.test(navigator.platform),
    xi = X_ ? "\u2318" : "Ctrl",
    xl = false,
    vl = !0,
    Yi = !1,
    yl = true,
    Fn = !1;
  try {
    Fn = localStorage.getItem("ww-night") === "true";
  } catch {}
  document.body.classList.toggle("night", Fn);
  const collectionLogo =
    '<svg width="29" height="29" viewBox="0 0 30 30" aria-hidden="true" fill="currentColor"><path d="M0 4H6L12 24H6ZM10 4H16L22 24H16ZM20 4H28L25 15H23Z"/></svg>';
  const Zi = (i) => "<kbd>" + bt(i) + "</kbd>";
  function ph() {
    j("head").innerHTML =
      '<button id="brand" type="button" class="row" data-collection-action="projects" aria-label="Woodworks projects">' +
      collectionLogo +
      '<span>Woodworks</span></button>' +
      '<nav aria-label="Workspace" class="collection-navigation">' +
      '<button type="button" data-collection-action="projects">Projects</button>' +
      (studio.view === "cuts"
        ? '<button type="button" data-a="mode:Design">Design</button>'
        : '<button type="button" data-collection-action="design">Design</button>') +
      '<button type="button" data-collection-action="planning">Planning</button>' +
      '<button type="button" data-studio="workshop">Workshop</button></nav>' +
      '<div class="collection-header-tools row"><div class="project row"><span class="ell">' +
      bt(le.name) +
      "</span>" +
      Mi("chev", 14) +
      '<select id="projects" aria-label="Switch project">' +
      Bt.projects.map((i, e) => qr(e, i.name, Bt.at)).join("") +
      "</select></div>" +
      Le("projectMenu", "", "more", "bare dots", "Project actions") +
      '<span id="state" role="status"></span><div class="row history">' +
      Le("undo", "", "undo", "bare", "Undo", !_i.length) +
      Le("redo", "", "redo", "bare", "Redo", !Vs.length) +
      "</div>" +
      Le("commands", "", "search", "commands", "Search commands") +
      Le("open", "", "open", "bare fileOpen", "Open project file") +
      Le("save", "<span>Save file</span>", "save", "fileSave", "Save project file") +
      Le("cut", "<span>Cut list</span>", "list", "main cut", "Cut list and print") +
      "</div>";
    j("projects").onchange = (event) => {
      Bt.at = Number(event.target.value);
      mh();
      j("projects").blur();
    };
  }
  function Ws() {
    let i = qe === "Design" && !Fe;
    j("left").innerHTML =
      '<div class="tree"><div class="row between treeHead"><h2>Pieces <span class=badge>' +
      le.b.length +
      "</span></h2>" +
      Le("new", "", "project", "bare", "New project") +
      '</div><div class="row fill addParts">' +
      Le("add", "Board", "add", "", "Add board", !!Fe) +
      Le("addRod", "Rod", "add", "", "Add rod", !!Fe) +
      '</div><div class="parts">' +
      le.b
        .map((e, t) => {
          let n = qe === "Steps" ? t === Mt : ml().includes(e.id);
          return (
            '<div class="row item ' +
            (n ? "active " : "") +
            ($t.has(e.id) && i ? "invisible" : "") +
            '" data-a="choose:' +
            e.id +
            '" tabindex=0 role=button aria-pressed="' +
            n +
            '">' +
            (qe === "Steps"
              ? '<span class="stepnum">' + (t + 1) + "</span>"
              : '<span class="thumb">' + W_(e) + "</span>") +
            '<div class="spacer"><b class="ell">' +
            bt(e.name) +
            "</b><small>" +
            Ys(e) +
            "</small></div>" +
            (qe === "Design"
              ? Le(
                  "hide:" + e.id,
                  "",
                  $t.has(e.id) ? "off" : "eye",
                  "bare",
                  "Toggle visibility",
                  !!Fe,
                )
              : "") +
            (i
              ? '<input class="multi" type=checkbox aria-label="Select ' +
                bt(e.name) +
                ' for resizing" data-a="check:' +
                e.id +
                '" ' +
                (mt.has(e.id) ? "checked" : "") +
                ">"
              : "") +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      (i && le.b.length > 1
        ? '<p class="multiHint">' + Zi(xi) + " + click to select multiple</p>"
        : "") +
      '<div hidden class="joint-summary" id="designJoints"></div><hr><div class="row between">' +
      Le(
        "collapse",
        "Attachments <span class=badge>" + le.links.length + "</span>",
        "chev",
        "bare linkTitle " + (yl ? "fold" : ""),
        "Toggle attachments",
      ) +
      "</div>" +
      (yl
        ? ""
        : '<div class="linkList">' +
          le.links
            .map(
              ([e, t], n) =>
                '<div class="row link">' +
                Mi("link", 14) +
                "<span class=ell>" +
                bt(st(e).name) +
                " <i>\xB7</i> " +
                bt(st(t).name) +
                "</span>" +
                (i
                  ? Le(
                      "detach:" + n,
                      "",
                      "close",
                      "bare",
                      "Detach these pieces",
                    )
                  : "") +
                "</div>",
            )
            .join("") +
          (le.links.length
            ? ""
            : "<small>Drag a piece onto a flat face. Release when it turns green.</small>") +
          "</div>") +
      '</div><div class="foot row">' +
      Le("keys", "Shortcuts", "keyboard", "bare", "Keyboard shortcuts") +
      "<span class=spacer></span>" +
      Le(
        "theme",
        "",
        Fn ? "sun" : "moon",
        "bare",
        Fn ? "Light theme" : "Dark theme",
      ) +
      Le("help", "", "help", "bare", "Workspace guide") +
      "</div>";
  }
  function vi() {
    (queueMicrotask(sa),
      (j("modes").innerHTML = ["Design", "Exploded", "Steps"]
        .map((i, e) =>
          Le(
            "mode:" + i,
            i,
            ["box", "explode", "step"][e],
            i === qe ? "on" : "",
            i,
            !!Fe,
          ),
        )
        .join("")),
      (j("tools").innerHTML =
        (qe === "Design"
          ? Le(
              "snap",
              "<span>Snap</span>",
              "snap",
              _l ? "active" : "",
              "Toggle snapping",
              !!Fe,
            ) + "<i></i>"
          : "") +
        Le(
          "measure",
          "",
          "ruler",
          xl ? "active" : "",
          "Show dimensions and resize handles",
          qe !== "Design",
        ) +
        Le("grid", "", "grid", vl ? "active" : "", "Floor grid") +
        "<i></i>" +
        Le("out", "", "minus", "", "Zoom out") +
        '<button data-a="fit" id="zoom" title="Reset zoom">' +
        Math.round(On * 100) +
        "%</button>" +
        Le("in", "", "add", "", "Zoom in") +
        Le("fit", "", "fit", "", "Fit model")),
      (j("north").innerHTML = Le(
        "focus",
        "",
        Yi ? "restore" : "focus",
        "bare",
        "Focus mode",
      )),
      (j("south").innerHTML =
        '<select id="cam" aria-label="Camera">' +
        ["Isometric", "Front", "Right", "Top", "Orbit"]
          .map((i) => qr(i, i, uh))
          .join("") +
        "</select>"),
      (j("cam").onchange = (i) => {
        (fh(i.target.value), i.target.blur());
      }),
      (j("hint").innerHTML = zd()),
      (j("tray").className = qe === "Design" ? "rest" : ""),
      (j("tray").innerHTML =
        qe === "Exploded"
          ? '<div class=row><b>Separation</b><input type=range id=spread aria-label="Separation" value="' +
            Wr +
            '"><span id=amount>' +
            Wr +
            "%</span></div>"
          : qe === "Steps" && le.b.length
            ? "<div class=row>" +
              Le("prev", "", "prev", "", "Previous stage", Mt === 0) +
              '<b class="ell spacer">' +
              (Mt + 1) +
              " / " +
              le.b.length +
              " &nbsp; " +
              bt(le.b[Mt].name) +
              "</b>" +
              Le("next", "", "next", "", "Next stage", Mt === le.b.length - 1) +
              "</div>"
            : ""),
      qe === "Steps" &&
        le.b.length > 1 &&
        le.b.length <= 32 &&
        j("tray").insertAdjacentHTML(
          "afterbegin",
          '<div class="progressRail">' +
            le.b
              .map(
                (i, e) =>
                  '<button aria-label="Step ' +
                  (e + 1) +
                  " \xB7 " +
                  bt(i.name) +
                  '" title="' +
                  (e + 1) +
                  " \xB7 " +
                  bt(i.name) +
                  '" data-a="choose:' +
                  i.id +
                  '" aria-current="' +
                  (e === Mt ? "step" : "false") +
                  '" class="' +
                  (e < Mt ? "complete" : "") +
                  '"></button>',
              )
              .join("") +
            "</div>",
        ),
      j("spread") &&
        (j("spread").oninput = (i) => {
          ((Wr = +i.target.value),
            (j("amount").textContent = Wr + "%"),
            Bn(!0));
        }));
  }
  var Tl = [
    ["Project", "new", "New project", "N", "project"],
    ["Project", "rename", "Rename project", "", "edit"],
    ["Project", "clone", "Duplicate project", "", "copy"],
    ["Project", "open", "Open project file", "O", "open"],
    ["Project", "save", "Save project file", xi + " S", "save"],
    ["Project", "cut", "Cut list and print", "C", "list"],
    ["Edit", "undo", "Undo", xi + " Z", "undo"],
    ["Edit", "redo", "Redo", xi + " Shift Z", "redo"],
    ["Edit", "add", "Add board", "B", "board"],
    ["Edit", "addRod", "Add round rod", "R", "rod"],
    ["Edit", "dup", "Duplicate piece", "D", "copy"],
    ["Edit", "nameEdit", "Rename piece", "F2", "edit"],
    ["Edit", "del", "Remove piece", "Delete", "del"],
    ["Edit", "toggleHide", "Hide or reveal piece", "H", "eye"],
    ["Edit", "show", "Show all pieces", "Shift H", "eye"],
    ["Edit", "snap", "Toggle snapping", "S", "snap"],
    ["Inspect", "tab:Shape", "Shape and dimensions", "Q", "controls"],
    ["Inspect", "tab:Position", "Position", "P", "move"],
    ["Inspect", "tab:Attach", "Attach", "A", "link"],
    ["Inspect", "mode:Design", "Design", "1", "box"],
    ["Inspect", "mode:Exploded", "Exploded view", "2", "explode"],
    ["Inspect", "mode:Steps", "Assembly steps", "3", "step"],
    ["Inspect", "previous", "Previous piece or step", "\u2190", "prev"],
    ["Inspect", "following", "Next piece or step", "\u2192", "next"],
    ["View", "fit", "Fit model", "F", "fit"],
    ["View", "focus", "Focus mode", "Space", "focus"],
    ["View", "measure", "Show dimensions and resize handles", "M", "ruler"],
    ["View", "grid", "Floor grid", "G", "grid"],
    ["View", "theme", "Toggle theme", "T", "moon"],
    ["View", "in", "Zoom in", "+", "add"],
    ["View", "out", "Zoom out", "\u2212", "minus"],
    ["View", "cam:Isometric", "Isometric view", "I", "box"],
    ["View", "cam:Top", "Top view", "7", "box"],
    ["View", "cam:Front", "Front view", "8", "box"],
    ["View", "cam:Right", "Right view", "9", "box"],
    ["Help", "commands", "Find a command", "/", "search"],
    ["Help", "keys", "Keyboard shortcuts", "?", "keyboard"],
    ["Help", "help", "Workspace guide", "", "help"],
  ];
  function Bd(i) {
    let e = qe === "Design" && !Fe,
      t = e && pn() && mt.size < 2;
    return i === "undo"
      ? !!_i.length && !Fe
      : i === "redo"
        ? !!Vs.length && !Fe
        : [
              "dup",
              "del",
              "nameEdit",
              "toggleHide",
              "tab:Position",
              "tab:Attach",
            ].includes(i) || i === "tab:Shape"
          ? !!t
          : i === "measure"
            ? qe === "Design"
            : ["show", "snap"].includes(i)
              ? e
              : i === "previous" || i === "following"
                ? !Fe && le.b.length > 0
                : !(
                    Fe &&
                    ![
                      "fit",
                      "grid",
                      "focus",
                      "commands",
                      "keys",
                      "help",
                      "in",
                      "out",
                      "theme",
                      "save",
                    ].includes(i) &&
                    !i.startsWith("cam:")
                  );
  }
  function Y_() {
    let i = ["Project", "Edit", "Help", "Inspect", "View"]
      .map(
        (e) =>
          "<section><h3>" +
          e +
          "</h3>" +
          Tl.filter((t) => t[0] === e && t[3])
            .map(
              (t) =>
                '<div class="row between"><span>' +
                t[2] +
                "</span>" +
                Zi(t[3]) +
                "</div>",
            )
            .join("") +
          "</section>",
      )
      .join("");
    Xs(
      "Keyboard shortcuts",
      "<p class=sub>Press Esc to close a menu or cancel a drag or attachment. Letter shortcuts pause while you type.</p><div class=keyList>" +
        i +
        '</div><div class="row between mt"><small>' +
        xi +
        " + click selects multiple pieces. Shift + drag moves a piece vertically.</small>" +
        Le("commands", "Find a command", "search") +
        "</div>",
    );
  }
  function wd(i = !1) {
    let e = [],
      t = 0;
    Xs(
      i ? "Project actions" : "Commands",
      '<div class="row finder">' +
        Mi("search", 19) +
        '<input id=search type=search role=combobox aria-expanded=true aria-controls=results aria-autocomplete=list autocomplete=off aria-label="Find command" placeholder="Search actions\u2026" autofocus>' +
        Zi("Esc") +
        '</div><div id=results role=listbox></div><div class="commandFoot row">' +
        Zi("\u2191 \u2193") +
        " Navigate " +
        Zi("Enter") +
        " Run <span class=spacer></span>" +
        Le("keys", "Shortcuts", "keyboard", "bare") +
        "</div>",
    );
    let n = j("search"),
      s = j("results");
    function r() {
      ((e = Tl.filter(
        ([o, l, c]) =>
          (!i || o === "Project") &&
          l !== "commands" &&
          Bd(l) &&
          (o + " " + c).toLowerCase().includes(n.value.toLowerCase().trim()),
      )),
        (s.innerHTML =
          e
            .map(
              ([o, l, c, h, u], f) =>
                '<button role=option id="opt' +
                f +
                '" data-a="' +
                l +
                '">' +
                Mi(u) +
                "<span>" +
                c +
                "</span><i class=spacer></i>" +
                (h ? Zi(h) : "") +
                "</button>",
            )
            .join("") || "<p>No matching actions</p>"),
        (t = 0),
        a());
    }
    function a() {
      (e.length
        ? n.setAttribute("aria-activedescendant", "opt" + t)
        : n.removeAttribute("aria-activedescendant"),
        [...s.children].forEach((o, l) =>
          o.setAttribute("aria-selected", String(l === t)),
        ),
        j("opt" + t)?.scrollIntoView({ block: "nearest" }));
    }
    ((s.onpointermove = (o) => {
      let l = o.target.closest("button");
      l &&
        (o.movementX || o.movementY) &&
        l.id !== "opt" + t &&
        ((t = +l.id.slice(3)), a());
    }),
      (n.oninput = r),
      (n.onkeydown = (o) => {
        (o.repeat && o.key === "Enter") ||
          (e.length &&
            (["ArrowUp", "ArrowDown"].includes(o.key) &&
              (o.preventDefault(),
              (t =
                (t + (o.key === "ArrowDown" ? 1 : -1) + e.length) % e.length),
              a()),
            o.key === "Enter" && (o.preventDefault(), j("opt" + t)?.click())));
      }),
      r(),
      n.focus());
  }
  function Z_(i) {
    if (
      i.isComposing ||
      yt ||
      Xr ||
      i.defaultPrevented ||
      j("studioPanels").open ||
      j("collectionBuilder")?.open ||
      j("cutPreview").open ||
      j("roomEditor")?.open ||
      j("jointEditor")?.open
    )
      return;
    if ((ts(null), j("dialog").open)) {
      i.key === "Escape" && (i.preventDefault(), ns());
      return;
    }
    let e = i.target,
      t = i.key,
      n = i.ctrlKey || i.metaKey;
    if (n && t.toLowerCase() === "s" && !i.altKey && !i.shiftKey) {
      if ((i.preventDefault(), i.repeat)) return;
      (e.matches?.("input") && e.blur(), j("dialog").open || gi("save"));
      return;
    }
    if (e.closest?.("input,textarea,select,[contenteditable=true]")) {
      (t === "Escape" && (e.blur(), Fe && gi("cancel")),
        t === "Enter" &&
          e.tagName === "INPUT" &&
          !e.closest("form") &&
          e.type !== "checkbox" &&
          (i.preventDefault(), e.blur()));
      return;
    }
    if (e.matches("summary") && (t === " " || t === "Enter")) return;
    if ((t === "Enter" || t === " ") && e.getAttribute("role") === "button") {
      i.preventDefault();
      const action = e.dataset.a;
      e.click();
      if (action?.startsWith("choose:"))
        j("left")
          .querySelector('[data-a="' + action + '"]')
          ?.focus();
      return;
    }
    if (
      (t === " " && e.closest("button") && e.matches(":focus-visible")) ||
      i.altKey
    )
      return;
    if (t === "Escape") {
      if (studio.panMode) return togglePan();
      Fe ? gi("cancel") : Yi ? gi("focus") : mt.size && gi("single");
      return;
    }
    t === "/" && i.shiftKey && (t = "?");
    let s =
      {
        ArrowLeft: "\u2190",
        ArrowRight: "\u2192",
        " ": "Space",
        "-": "\u2212",
        "=": "+",
        Delete: "Delete",
      }[t] || (t.length === 1 ? t.toUpperCase() : t);
    (n
      ? (s = xi + " " + (i.shiftKey ? "Shift " : "") + s)
      : i.shiftKey && /^[A-Z]$/.test(s) && (s = "Shift " + s),
      s === xi + " Y" && (s = xi + " Shift Z"));
    let r = Tl.find((a) => a[3] && a[3] === s)?.[1];
    !r ||
      !Bd(r) ||
      (i.preventDefault(),
      !(i.repeat && !["in", "out", "previous", "following"].includes(r)) &&
        gi(r));
  }
  function rh(i) {
    switch (i) {
      case "commands":
        wd();
        break;
      case "projectMenu":
        wd(!0);
        break;
      case "keys":
        Y_();
        break;
      case "collapse":
        ((yl = !yl), Ws());
        break;
      case "focus":
        ((Yi = !Yi), document.body.classList.toggle("focus", Yi), vi());
        break;
      case "grid":
        ((vl = !vl), vi(), fn());
        break;
      case "measure":
        ((xl = !xl), vi(), fn());
        break;
      case "theme":
        ((Fn = !Fn), document.body.classList.toggle("night", Fn));
        try {
          localStorage.setItem("ww-night", Fn ? "true" : "false");
        } catch {}
        (ph(), Ws(), $i(), fn());
        break;
      case "nameEdit":
        (Yi && rh("focus"), qs(!1), j("name")?.select());
        break;
      case "toggleHide":
        gi("hide:" + Ve);
        break;
      case "previous":
      case "following": {
        let e = qe === "Steps" ? Mt : le.b.indexOf(pn()),
          t = ia(e + (i === "following" ? 1 : -1), 0, le.b.length - 1);
        le.b[t] && gh(le.b[t].id);
        break;
      }
      default:
        if (i.startsWith("cam:")) {
          let e = i.slice(4);
          (fh(e), (j("cam").value = e));
          break;
        }
        return !1;
    }
    return !0;
  }
  var Jr = null;
  function ts(i, e = !1) {
    if (i === Jr) return;
    document.querySelector(".item.located")?.classList.remove("located");
    let t = Kt.children.find((s) => s.userData.id === Jr);
    (t && t.material.emissive.setHex(0), (Jr = i));
    let n = Kt.children.find((s) => s.userData.id === i);
    if (
      (n &&
        (n.material.emissive.setHex(6436373),
        document
          .querySelector('.item[data-a="choose:' + i + '"]')
          ?.classList.add("located")),
      e && n)
    ) {
      let s = st(i);
      ((j("hint").innerHTML =
        Mi(s.rod ? "rod" : "board", 15) +
        "<b class=ell>" +
        bt(s.name) +
        "</b><span>" +
        Ys(s) +
        " mm</span><span>Drag to move</span>"),
        (At.style.cursor = "move"));
    } else ((At.style.cursor = ""), (j("hint").innerHTML = zd()));
    (t || n) && fn();
  }
  function zd() {
    if (studio.panMode)
      return "<span>Drag anywhere to pan</span><span>Esc to exit</span>";
    if (Fe) return "Select another piece to change the target";
    return (
      Mi("mouse", 14) +
      (matchMedia("(pointer: coarse)").matches
        ? "<span>Drag empty space to orbit</span><span>Two fingers to pan or pinch</span>"
        : "<span>Drag empty space to orbit</span><span>Scroll to zoom</span><span>Right-drag to pan</span>")
    );
  }
  function kd(i) {
    return (
      !studio.view &&
      !studio.panMode &&
      i.pointerType === "mouse" &&
      !yt &&
      !Fe &&
      qe === "Design" &&
      !j("dialog").open
    );
  }
  At.addEventListener("pointermove", (i) => {
    kd(i) && ts(dh(i, Kt.children)?.object.userData.id ?? null, !0);
  });
  At.addEventListener("pointerleave", () => ts(null));
  j("left").addEventListener("pointerover", (i) => {
    if (!kd(i)) return;
    let e = i.target.closest(".item");
    ts(e ? Number(e.dataset.a.split(":")[1]) : null);
  });
  j("left").addEventListener("pointerleave", () => ts(null));
  document.addEventListener("pointerdown", () => ts(null), !0);
  function sa() {
    document
      .querySelectorAll("input[type=range]")
      .forEach((i) =>
        i.style.setProperty(
          "--fill",
          (100 * (+i.value - Number(i.min || 0))) /
            Math.max(1, Number(i.max || 100) - Number(i.min || 0)) +
            "%",
        ),
      );
  }
  document.addEventListener("input", sa);
  function J_(i, e) {
    let t = j("overlay");
    (j("zoom") && (j("zoom").textContent = Math.round(On * 100) + "%"),
      (ei.visible = vl && It > 0.035),
      ei.material.color.set(Fn ? 9211536 : 9802125),
      (ei.material.opacity = Fn ? 0.14 : 0.083));
    let n = (y) => {
        let R = y.clone().project(bn);
        return [((1 + R.x) * i) / 2, ((1 - R.y) * e) / 2];
      },
      s = "",
      r = n(ti);
    if (
      ([
        [1, 0, 0, "X", "#d96342"],
        [0, 1, 0, "Y", "#469c7b"],
        [0, 0, 1, "Z", "#537dbc"],
      ].forEach(([y, R, O, B, H]) => {
        let [X, G] = n(ti.clone().addScaledVector(at(y, R, O), Ft * 24)),
          ee = 35 + X - r[0],
          V = 35 + G - r[1];
        Math.hypot(ee - 35, V - 35) > 7 &&
          (s +=
            '<path d="M35 35L' +
            ee +
            " " +
            V +
            '" stroke="' +
            H +
            '" stroke-width="1.5"/><circle cx="' +
            ee +
            '" cy="' +
            V +
            '" r="7" fill="' +
            H +
            '"/><text x="' +
            ee +
            '" y="' +
            (V + 3) +
            '" font-size="8" fill="white" font-weight="700" text-anchor="middle">' +
            B +
            "</text>");
      }),
      (j("axis").innerHTML =
        s + '<circle cx="35" cy="35" r="3" fill="var(--quiet)"/>'),
      !xl ||
        Fe ||
        studio.view ||
        qe !== "Design" ||
        (yt?.list && yt.moved) ||
        !Kt.children.length)
    ) {
      t.innerHTML = "";
      return;
    }
    let a = Kr(le.b.filter((y) => !$t.has(y.id))),
      o = a.getSize(at()).toArray(),
      l = a.max,
      c = a.min;
    if (a.isEmpty()) {
      t.innerHTML = "";
      return;
    }
    let h = Math.cos(Ot) >= 0 ? l.x : c.x,
      u = h === l.x ? c.x : l.x,
      f = Math.cos(Ot) >= 0 ? l.z : c.z,
      p = f === l.z ? c.z : l.z;
    Math.sin(Ot) < 0 && ([h, u] = [u, h]);
    let g = It >= 0 ? c.y : l.y,
      _ = It >= 0 ? l.y : c.y,
      m = n(a.getCenter(at())),
      d = "",
      T = [];
    function S(y, R, O) {
      let [B, H] = n(y),
        [X, G] = n(R),
        ee = Math.hypot(X - B, G - H);
      if (ee < 76) return;
      let V = (X - B) / ee,
        he = (G - H) / ee,
        ue = -he,
        _e = V;
      (B - m[0]) * ue + (H - m[1]) * _e < 0 && ((ue = -ue), (_e = -_e));
      let Be = i < 540 ? 14 : 23,
        Je = B + Be * ue,
        et = H + Be * _e,
        Ke = X + Be * ue,
        Y = G + Be * _e,
        Q = (Je + Ke) / 2,
        ye = (et + Y) / 2,
        Ie = +o[O].toFixed(2) + " mm",
        Se = Ie.length * 6.4 + 15;
      Q < Se / 2 + 4 ||
        Q > i - Se / 2 - 4 ||
        ye < 55 ||
        ye > e - 52 ||
        T.some(([$e, ot]) => Math.abs($e - Q) < Se && Math.abs(ot - ye) < 25) ||
        (T.push([Q, ye]),
        (d +=
          '<g fill="none" stroke="var(--quiet)" stroke-width=".9" opacity=".72"><path d="M' +
          (B + ue * 6) +
          " " +
          (H + _e * 6) +
          "L" +
          (Je + ue * 5) +
          " " +
          (et + _e * 5) +
          "M" +
          (X + ue * 6) +
          " " +
          (G + _e * 6) +
          "L" +
          (Ke + ue * 5) +
          " " +
          (Y + _e * 5) +
          "M" +
          Je +
          " " +
          et +
          "L" +
          Ke +
          " " +
          Y +
          '"/></g><rect x="' +
          (Q - Se / 2) +
          '" y="' +
          (ye - 10) +
          '" width="' +
          Se +
          '" height="20" rx="5" fill="var(--floor)" stroke="var(--line)"/><text x="' +
          Q +
          '" y="' +
          (ye + 4) +
          '" text-anchor="middle" font-size="11" font-weight="550" fill="var(--ink)">' +
          Ie +
          "</text>"));
    }
    let v = Math.sin(Ot),
      C = v >= 0 ? l.x : c.x,
      E = v >= 0 ? c.x : l.x;
    (S(at(c.x, g, f), at(l.x, g, f), 0), S(at(C, g, c.z), at(C, g, l.z), 2));
    let I = v >= 0 ? c.x : l.x,
      b = [at(I, g, f), at(C, g, p), at(C, g, f), at(I, g, p)].sort(
        (y, R) => n(y)[0] - n(R)[0],
      )[0];
    (S(b, at(b.x, _, b.z), 1), (t.innerHTML = d));
  }
  var Qr = (i, e, t, n = 1) =>
    "<label>" +
    i +
    '<input type=number id="' +
    e +
    '" step="' +
    n +
    '" value="' +
    t +
    '"></label>';
  function Vd() {
    let i = pn(),
      e = j("right");
    if (qe === "Design" && mt.size > 1) {
      O_(e);
      return;
    }
    if (!i) {
      e.innerHTML =
        '<h2>Piece properties</h2><p class="sub mt">Choose a board or a round rod, set its dimensions and position it in 3D.</p>';
      return;
    }
    if (qe !== "Design") {
      ((i = qe === "Steps" ? le.b[Mt] : i),
        (e.innerHTML =
          '<div class="label">' +
          (qe === "Steps" ? "Assembly order" : "Exploded view") +
          "</div><h2 class=mt>" +
          bt(i.name) +
          "</h2><p>" +
          Ys(i) +
          " mm</p><hr>" +
          (qe === "Steps"
            ? '<div class=info>Blue shows the new piece. Grey pieces are already in place. Select a row on the left to jump to its stage.</div><div class="row mt">' +
              Le("earlier", "Earlier", "prev", "", "", Mt === 0) +
              Le("later", "Later", "next", "", "", Mt === le.b.length - 1) +
              "</div>"
            : "<p>Adjust separation under the model. Positions in Design stay unchanged.</p>") +
          "<hr>" +
          Le("mode:Design", "Return to design", "edit")));
      return;
    }
    ((e.innerHTML =
      '<div class="row between"><span class=label>' +
      (i.rod ? "Round rod " : "Board ") +
      Nn(Ve) +
      "</span><div class=row>" +
      Le("dup", "", "copy", "bare", "Duplicate piece", !!Fe) +
      Le("del", "", "del", "bare danger", "Remove piece", !!Fe) +
      '</div></div><input class="full" aria-label="Piece name" id=name value="' +
      bt(i.name) +
      '" maxlength=45 style="font-size:17px;font-weight:650"><div class="tabs fill mt">' +
      ["Shape", "Position", "Attach"]
        .map((n) => Le("tab:" + n, n, "", n === Un ? "on" : ""))
        .join("") +
      '</div><div id=detail></div><div id=warning class="warn mt"></div>'),
      (j("name").disabled = !!Fe),
      (j("name").onchange = (n) => {
        n.target.value.trim()
          ? (Jt(), (i.name = n.target.value.trim()), Ws(), vi(), $i())
          : (n.target.value = i.name);
      }));
    let t = j("detail");
    if (Un === "Shape" && i.rod) U_(i, t);
    else if (Un === "Shape")
      ((t.innerHTML =
        Cd(i) +
        '<div class="row between mt"><h3>Dimensions</h3><small>mm</small></div><div class="fill row mt">' +
        i.d
          .map((n, s) => Qr(["Length", "Width", "Thickness"][s], "d" + s, n))
          .join("") +
        '</div><hr><div class="row between"><h3>Corner radius</h3>' +
        Le("all", "All corners", "", "small") +
        '</div><svg viewBox="0 0 260 144" id=shape class=mt><path fill="#ebc898" stroke="#9a7046" stroke-width="1.3" id="outline"/>' +
        [0, 1, 2, 3]
          .map((n) => '<circle id="c' + n + '" r="7.5" stroke-width="2.5"/>')
          .join("") +
        '</svg><div class="corners mt">' +
        [0, 1, 3, 2]
          .map((n) =>
            Le(
              "sel:" + n,
              ["Upper left", "Upper right", "Lower right", "Lower left"][n] +
                "<b id=r" +
                n +
                "></b>",
              "",
              "corner",
            ),
          )
          .join("") +
        '</div><div class="row mt"><input aria-label="Radius slider" id=radius type=range step=any min=0><input style="width:88px" id=exact type=number step=any min=0 placeholder="Mixed" aria-label="Exact radius">mm</div><div class="row between"><small id=max></small>' +
        Le("zero", "Square off", "", "bare small") +
        "</div><small>Drag a dot to adjust the selected corners. Click a white dot to edit it alone.</small>"),
        i.d.forEach(
          (n, s) =>
            (j("d" + s).onchange = (r) =>
              Yr(
                [Ve],
                i.d.map((a, o) =>
                  o === s ? readMeasurement(r.target.value) : null,
                ),
              )),
        ),
        yi());
    else if (Un === "Position") {
      let n = ji(Ve).length;
      ((t.innerHTML =
        '<h3 class=mt>Piece centre \xB7 mm</h3><div class="fill mt">' +
        i.p.map((s, r) => Qr(pl[r], "xyz" + r, s, 0.5)).join("") +
        "</div>" +
        Le("free", "Detach this piece", "link", "full mt", "", n === 1) +
        '<p class="info mt">Moving affects ' +
        n +
        " connected piece" +
        (n === 1 ? "" : "s") +
        '. Drag horizontally on the ground plane. Hold Shift to change height.</p><hr><h3>Rotate around centre</h3><div class="fill mt">' +
        [0, 1, 2].map((s) => Le("rot:" + s, pl[s] + " +90\xB0")).join("") +
        '</div><p class="sub mt">Turns the selected piece only.</p>' +
        (n > 1
          ? '<h3 class="mt">Rotate connected pieces</h3><div class="fill mt">' +
            [0, 1, 2]
              .map((axis) => Le("rotateGroup:" + axis, pl[axis] + " +90°"))
              .join("") +
            '</div><p class="sub mt">All ' +
            n +
            " pieces turn around the selected centre.</p>"
          : "")),
        i.p.forEach(
          (s, r) =>
            (j("xyz" + r).onchange = (a) => {
              let o = a.target.valueAsNumber;
              if (!(Math.abs(o) <= 1e5)) {
                a.target.value = s;
                return;
              }
              (Jt(),
                lh(
                  ji(Ve),
                  i.p.map((l, c) => (r === c ? o - i.p[r] : 0)),
                ),
                $i(),
                Bn(!0),
                ea());
            }),
        ));
    } else $_();
    ea();
  }
  function ea() {
    j("warning") && (j("warning").textContent = Dd().join(" \xB7 "));
  }
  // Each edge must fit both of its corner arcs. Selected endpoints
  // share the space left by any fixed radius at the other endpoint.
  function ah() {
    const board = pn();
    let limit = Infinity;
    board.r.forEach((radius, index) => {
      const next = (index + 1) % 4;
      const first = pt.includes(index);
      const second = pt.includes(next);
      if (!first && !second) return;
      const fixed = (first ? 0 : radius) + (second ? 0 : board.r[next]);
      const remaining = board.d[index % 2] - fixed;
      limit = Math.min(limit, remaining / (first && second ? 2 : 1));
    });
    return Math.max(0, Number(limit.toPrecision(14)));
  }
  var Xr;
  function edgeSummary(piece) {
    const [radius] = piece.r;
    if (!piece.r.every((r) => r === radius)) return "Mixed radii";
    return radius ? `R${radius} mm` : "Square";
  }
  function yi() {
    if (j("edgeSummary")) j("edgeSummary").textContent = edgeSummary(pn());
    queueMicrotask(sa);
    let i = pn(),
      e = Math.min(224 / i.d[0], 112 / i.d[1]),
      t = ah();
    (j("outline").setAttribute(
      "d",
      "M" +
        Sl(i)
          .map(([n, s]) => [130 + n * e, 72 + s * e].join(","))
          .join("L") +
        "Z",
    ),
      i.r.forEach((n, s) => {
        let r = pt.includes(s),
          a = j("c" + s),
          o = s === 0 || s === 3 ? -1 : 1,
          l = s < 2 ? -1 : 1;
        for (let [c, h] of Object.entries({
          cx: 130 + o * ((i.d[0] * e) / 2 - 8 - n * e * 0.52),
          cy: 72 + l * ((i.d[1] * e) / 2 - 8 - n * e * 0.52),
          fill: r ? "#eb6026" : "white",
          stroke: r ? "white" : "#e46026",
        }))
          a.setAttribute(c, h);
        ((j("r" + s).textContent = "R" + n),
          j("r" + s).parentElement.classList.toggle("active", r),
          (a.onpointerdown = (c) => {
            (r || (pt = [s]),
              a.setPointerCapture(c.pointerId),
              (Xr = {
                x: c.clientX,
                y: c.clientY,
                v: n,
                dx: o,
                dy: l,
                s: e * j("shape").getScreenCTM().a,
              }),
              yi());
          }),
          (a.onpointermove = (c) => {
            if (!Xr || !a.hasPointerCapture(c.pointerId)) return;
            let h = Xr;
            ul(
              ia(
                Math.round(
                  h.v -
                    ((c.clientX - h.x) * h.dx + (c.clientY - h.y) * h.dy) /
                      (1.04 * h.s),
                ),
                0,
                ah(),
              ),
            );
          }),
          (a.onlostpointercapture = () => {
            ((Xr = null), dl());
          }));
      }),
      (j("radius").max = j("exact").max = t),
      (j("radius").value = Math.min(t, i.r[pt[0]])),
      (j("exact").value = pt.every((n) => i.r[n] === i.r[pt[0]])
        ? i.r[pt[0]]
        : ""),
      (j("max").textContent = pt.length + " selected \xB7 0\u2013" + t + " mm"),
      (j("radius").oninput = (n) =>
        ul(Math.min(ah(), studioRound(+n.target.value)))),
      (j("radius").onchange = dl),
      (j("exact").onchange = (n) => {
        (ul(n.target.valueAsNumber), dl());
      }));
  }
  function ul(i) {
    if (!Number.isFinite(i) || i < 0 || i > ah()) {
      (Wt(`Enter a radius from 0 to ${ah()} mm.`), yi());
      return;
    }
    let e = pn(),
      t = { ...e, r: e.r.map((n, s) => (pt.includes(s) ? i : n)) };
    for (let [n, s, r] of le.links)
      if (
        (n === Ve || s === Ve) &&
        Ki(st(n), st(s), r) &&
        !Ki(n === Ve ? t : st(n), s === Ve ? t : st(s), r)
      ) {
        (Wt("That curve removes a contact surface. Detach the board first."),
          yi());
        return;
      }
    (fl || (Jt(), (fl = !0)), (e.r = t.r), yi(), Bn(), ea());
  }
  function dl() {
    fl && ((fl = null), ph(), $i());
  }
  var ta = [
    [2, "Above"],
    [-2, "Below"],
    [1, "Right"],
    [-1, "Left"],
    [3, "Front"],
    [-3, "Back"],
  ];
  function Ml(i) {
    ((Fe = {
      target: i,
      dir: Fe?.dir || 2,
      align: [0, 0, 0],
      offset: [0, 0, 0],
    }),
      Vd(),
      Ws(),
      vi(),
      Bn(!0));
  }
  function $_() {
    let i = pn(),
      e = j("detail"),
      t = le.b.filter((o) => o !== i);
    if (!t.length) {
      e.innerHTML =
        '<p class="info mt">Add another piece to preview a connection.</p>';
      return;
    }
    Fe ||
      (Fe = { target: t[0].id, dir: 2, align: [0, 0, 0], offset: [0, 0, 0] });
    let n = Fe,
      s = st(n.target),
      r = ta.filter(([o]) => ks(i, o) && ks(s, o));
    r.length && !r.some(([o]) => o === n.dir) && (n.dir = r[0][0]);
    let a = Math.abs(n.dir) - 1;
    ((e.innerHTML =
      '<p class="info mt">Preview only. Green is the moving board. Blue is the target. Choose a side of the target to touch.</p><label class=mt>Target piece<select id=target>' +
      t.map((o) => qr(o.id, Nn(o.id) + " \xB7 " + o.name, n.target)).join("") +
      "</select></label><label class=mt>Place selected piece<select id=dir>" +
      (r.length ? r : ta).map(([o, l]) => qr(o, l, n.dir)).join("") +
      "</select></label>" +
      [0, 1, 2]
        .filter((o) => o !== a)
        .map(
          (o) =>
            '<div class="fill mt"><label>' +
            pl[o] +
            " alignment<select id=align" +
            o +
            ">" +
            [-1, 0, 1]
              .map((l) =>
                qr(
                  l,
                  [
                    ["Left", "Centre", "Right"],
                    ["Bottom", "Centre", "Top"],
                    ["Back", "Centre", "Front"],
                  ][o][l + 1],
                  n.align[o],
                ),
              )
              .join("") +
            "</select></label>" +
            Qr("Offset \xB7 mm", "off" + o, n.offset[o], 0.5) +
            "</div>",
        )
        .join("") +
      '<p class="sub mt" id=check></p><div class="fill mt">' +
      Le("cancel", "Cancel") +
      Le("confirm", "Attach", "link", "main") +
      "</div>"),
      (j("target").onchange = (o) => Ml(+o.target.value)),
      (j("dir").onchange = (o) => {
        ((n.dir = +o.target.value), Ml(n.target));
      }));
    for (let o = 0; o < 3; o++)
      o !== a &&
        ((j("align" + o).onchange = (l) => {
          ((n.align[o] = +l.target.value), eh());
        }),
        (j("off" + o).onchange = (l) => {
          let c = l.target.valueAsNumber;
          ((Math.abs(c) > 1e5 || !Number.isFinite(c)) && (c = 0),
            (l.target.value = n.offset[o] = c),
            eh());
        }));
    eh();
  }
  function eh() {
    let i = Fe,
      e = st(i.target),
      t = pn(),
      n = ji(Ve),
      s = n.includes(e),
      r = Math.abs(i.dir) - 1,
      a = Et(t),
      o = Et(e),
      l = e.p.map(
        (f, p) =>
          f -
          t.p[p] +
          (r === p
            ? (Math.sign(i.dir) * (a[p] + o[p])) / 2
            : (i.align[p] * (o[p] - a[p])) / 2 + i.offset[p]),
      );
    i.boards = bi(le.b);
    let c = i.boards.filter((f) => n.some((p) => p.id === f.id));
    s || lh(c, l);
    let h = i.boards.find((f) => f.id === Ve),
      u = "";
    (le.links.some(
      (f) => f.slice(0, 2).includes(Ve) && f.slice(0, 2).includes(e.id),
    )
      ? (u = "Already attached. Detach first to reposition.")
      : !ks(h, i.dir) || !ks(e, i.dir)
        ? (u = "Align the rod axes to join their flat ends.")
        : Ki(h, e, i.dir)
          ? !s &&
            c.some((f) =>
              i.boards.some((p) => !c.includes(p) && Si(f, p) === "overlap"),
            ) &&
            (u = "Another board blocks this placement.")
          : (u = s
              ? "Already in one group. Choose the side already touching or detach first."
              : "These surfaces miss. Adjust the offsets."),
      (i.ok = !u),
      (j("check").textContent =
        u ||
        (s
          ? "Add a link at the current contact."
          : "Ready to attach. Moving " + c.length + " board(s).")),
      (document.querySelector("[data-a=confirm]").disabled = !i.ok),
      Bn(!0));
  }
  function Lt(i = !1) {
    (ph(), Vd(), Ws(), vi(), Bn(i), $i(), sa());
  }
  function na(i = !0) {
    (clearTimeout(th),
      (j("toast").textContent = ""),
      mt.clear(),
      (Un = "Shape"),
      (qe = "Design"),
      (pt = [0, 1, 2, 3]),
      (Fe = null),
      $t.clear(),
      (Mt = 0),
      i && fh("Isometric"),
      Lt(!0));
  }
  function mh() {
    (qs(!1),
      (le = Bt.projects[Bt.at]),
      (Ve = le.b.at(-1)?.id),
      (_i = []),
      (Vs = []),
      na());
  }
  function gh(i) {
    if ((qs(!1), mt.clear(), qe === "Steps")) {
      ((Mt = le.b.indexOf(st(i))), Lt());
      return;
    }
    if (Fe) {
      i !== Ve && Ml(i);
      return;
    }
    ((Ve = i), $t.delete(i), (pt = [0, 1, 2, 3]), Lt());
  }
  function ns() {
    let i = j("dialog");
    (i.contains(document.activeElement) && document.activeElement.blur(),
      i.close());
  }
  function Xs(i, e) {
    (ts(null),
      (j("dialog").innerHTML =
        '<div class="row between"><h2>' +
        i +
        "</h2>" +
        Le("dismiss", "", "close", "bare", "Close") +
        "</div>" +
        e),
      j("dialog").showModal());
  }
  function K_(i) {
    (Xs(
      {
        new: "New project",
        clone: "Duplicate project",
        rename: "Rename project",
      }[i],
      '<form id=form><label class=mt>Project name<input id=title required maxlength=60 value="' +
        bt(i === "new" ? "" : le.name + (i === "clone" ? " copy" : "")) +
        '" placeholder="e.g. Entry bench"></label><button class="main mt full">' +
        (i === "rename" ? "Rename" : "Create project") +
        "</button></form>",
    ),
      j("title").focus(),
      (j("form").onsubmit = (e) => {
        e.preventDefault();
        let t = j("title").value.trim();
        if (t) {
          if ((ns(), i === "rename")) {
            ((le.name = t), Lt());
            return;
          }
          ((Bt.at =
            Bt.projects.push(
              i === "new"
                ? { b: [], links: [], next: 1, name: t }
                : { ...bi(le), name: t },
            ) - 1),
            mh());
        }
      }));
  }
  function Td(i, e) {
    let t = document.createElement("a");
    ((t.download = le.name + "." + e),
      (t.href = URL.createObjectURL(
        new Blob([i], { type: e === "json" ? "application/json" : "text/csv" }),
      )),
      t.click(),
      setTimeout(() => URL.revokeObjectURL(t.href), 2e3));
  }
  function j_(i) {
    if (i.rod)
      return (
        '<svg width="122" height="74" viewBox="0 0 122 74"><circle cx="61" cy="37" r="29" fill="#ebcc9f" stroke="#624b30"/><path d="M32 37h58" stroke="#624b30"/><text x="61" y="32" font-size="11" text-anchor="middle">\xD8' +
        i.d[1] +
        "</text></svg>"
      );
    let e = Math.min(110 / i.d[0], 63 / i.d[1]);
    return (
      '<svg width="122" height="74" viewBox="0 0 122 74"><path stroke="#624b30" fill="#ebcc9f" d="M' +
      Sl(i)
        .map(([t, n]) => [61 + t * e, 37 + n * e].join(","))
        .join("L") +
      'Z"/></svg>'
    );
  }
  function Hd(i = !1) {
    return (
      "<p>Sizes in mm. Boards show length \xD7 width \xD7 thickness. Rods show length \xD7 \xD8 diameter. Corner radii start at the upper left and run clockwise.</p><table><tr><th>ID</th><th>Piece / material</th><th>Cut size</th><th>Corners</th>" +
      (i ? "<th>Profile</th>" : "") +
      "</tr>" +
      le.b
        .map(
          (e) =>
            "<tr><td>" +
            Nn(e.id) +
            "</td><td>" +
            bt(e.name) +
            "<br>" +
            studioMaterial(e) +
            "</td><td>" +
            Ys(e) +
            "</td><td>" +
            (e.rod ? "Round rod" : e.r.join(" / ")) +
            "</td>" +
            (i ? "<td>" + j_(e) + "</td>" : "") +
            "</tr>",
        )
        .join("") +
      '</table><div class="warn mt">' +
      Dd().join(" \xB7 ") +
      "</div>"
    );
  }
  function jointResults() {
    return le.joints?.length
      ? Joints.evaluate(le, le.joints, { candidates: false })
      : [];
  }
  function checkedPrint(print) {
    if (!le.b.length) return Wt("Add a piece before printing.");
    const results = jointResults();
    const issues = [...Dd(), ...JointReport.issues(results)];
    if (!issues.length) return print("", results);
    const warning =
      '<div class="draft-warning"><strong>Draft · Resolve before building</strong><ul>' +
      issues.map((issue) => "<li>" + bt(issue) + "</li>").join("") +
      "</ul></div>";
    Xs(
      "Review before printing",
      warning +
        '<p>These issues will appear on the draft. Verify all dimensions and contacts before use.</p><div class="row">' +
        Le("dismiss", "Cancel") +
        '<button class="main" id="confirmDraft">Print draft</button></div>',
    );
    j("confirmDraft").onclick = () => {
      ns();
      print(warning, results);
    };
  }
  function Q_() {
    return checkedPrint(assemblyGuide);
  }
  let printJoints;
  function assemblyGuide(warning, results) {
    const rendererState = [qe, Mt, Ot, It, On, ti.clone(), $r, Fe];
    const stage = j("stage");
    const offscreen = !Ji.clientWidth || !Ji.clientHeight;
    const rendererSize = offscreen ? es.getSize(new me()) : null;
    printJoints = results;
    try {
      if (offscreen) {
        stage.classList.add("collection-guide-capture");
        es.setSize(Ji.clientWidth, Ji.clientHeight, false);
      }
      qe = "Steps";
      Fe = null;
      Ot = 0.58;
      It = 0.39;
      const e = bt(le.name);
      j("guide").innerHTML =
        warning +
        "<div class=label>Woodworks &nbsp; / &nbsp; Assembly guide</div><h1>" +
        e +
        " \xB7 Cut list</h1><p class=intro>" +
        le.b.length +
        " pieces &nbsp; / &nbsp; " +
        le.links.length +
        " connections &nbsp; / &nbsp; " +
        le.b.length +
        " stages</p>" +
        Hd(!0) +
        JointReport.html(results) +
        "<p class=sub>Face views are scaled individually. Use the dimensions shown. Blue identifies the board added at each stage. Grey shows earlier pieces. Review the assembly order, fit and joinery before building.</p>" +
        le.b
          .map((t, n) => {
            ((Mt = n),
              Bn(!0),
              (ei.visible = !1),
              (Hs.visible = !1),
              (Qi.visible = !1),
              es.render(Zs, bn));
            let s = le.links
              .filter(([r, a]) => r === t.id || a === t.id)
              .map(([r, a, o]) => [r === t.id ? a : r, r === t.id ? o : -o])
              .filter(([r]) => le.b.indexOf(st(r)) < n)
              .map(
                ([r, a]) =>
                  ta.find((o) => o[0] === a)[1] +
                  " \xB7 " +
                  Nn(r) +
                  " " +
                  bt(st(r).name),
              );
            return (
              (n % 3 === 0
                ? "<div class=sheet><div class=label>Woodworks &nbsp; / &nbsp; " +
                  e +
                  "</div><h2>" +
                  (warning ? '<span class="draft-label">Draft · </span>' : "") +
                  "Assembly sequence</h2>"
                : "") +
              '<section><img src="' +
              At.toDataURL() +
              '"><div><div class=label>Stage ' +
              (n + 1) +
              " of " +
              le.b.length +
              "</div><h3>" +
              Nn(t.id) +
              " \xB7 " +
              bt(t.name) +
              "</h3><p>" +
              Ys(t) +
              " mm · " +
              studioMaterial(t) +
              "</p><p>" +
              (s.join("<br>") ||
                (n === 0 ? "Starting piece" : "Position as shown")) +
              "</p><small>Centre XYZ (mm)<br>" +
              t.p.map((r) => +r.toFixed(2)).join(" / ") +
              "</small>" +
              results
                .filter((r) => r.stage === n + 1)
                .map(
                  (r) =>
                    "<p>" +
                    JointReport.label(r.joint) +
                    " · " +
                    bt(r.status) +
                    "</p>",
                )
                .join("") +
              "</div></section>" +
              (n % 3 === 2 || n === le.b.length - 1 ? "</div>" : "")
            );
          })
          .join("");
    } finally {
      printJoints = null;
      [qe, Mt, Ot, It, On, ti, $r, Fe] = rendererState;
      if (offscreen) {
        stage.classList.remove("collection-guide-capture");
        es.setSize(rendererSize.x, rendererSize.y, false);
      }
      Bn();
    }
    ns();
    Promise.all(
      [...j("guide").querySelectorAll("img")].map((image) =>
        image.decode().catch(() => {}),
      ),
    ).then(() => {
      if (j("guide").childElementCount) window.print();
    });
  }
  // Rotate positions, local axes and attachment normals together.
  function quarterTurn(axis, connected) {
    const pivot = pn();
    const group = connected ? ji(Ve) : [pivot];
    const map = [
      [1, 3, -2],
      [-3, 2, 1],
      [2, -1, 3],
    ][axis];
    const turn = (direction) =>
      Math.sign(direction) * map[Math.abs(direction) - 1];
    const proposed = new Map();
    for (const piece of group) {
      const p = pivot.p.slice();
      map.forEach((direction, k) => {
        const slot = Math.abs(direction) - 1;
        p[slot] = studioRound(
          p[slot] + Math.sign(direction) * (piece.p[k] - pivot.p[k]),
        );
      });
      proposed.set(piece.id, { ...piece, p, o: piece.o.map(turn) });
    }
    const links = le.links.map(([a, b, normal]) => [
      a,
      b,
      connected && proposed.has(a) ? turn(normal) : normal,
    ]);
    for (const [i, [a, b, normal]] of links.entries()) {
      if (!proposed.has(a) && !proposed.has(b)) continue;
      if (
        Ki(st(a), st(b), le.links[i][2]) &&
        !Ki(proposed.get(a) || st(a), proposed.get(b) || st(b), normal)
      )
        return Wt(
          Nn(a) +
            " and " +
            Nn(b) +
            " would lose contact. Rotate the connected pieces or detach first.",
        );
    }
    for (const piece of proposed.values()) {
      for (const other of le.b) {
        if (
          !proposed.has(other.id) &&
          Si(piece, other) === "overlap" &&
          Si(st(piece.id), other) !== "overlap"
        )
          return Wt(Nn(piece.id) + " would overlap " + Nn(other.id) + ".");
      }
    }
    Jt();
    le.links = links;
    le.b = le.b.map((piece) => proposed.get(piece.id) || piece);
    Lt(true);
  }
  function gi(i) {
    if (rh(i)) return;
    (i.startsWith("tab:") && qs(!1),
      (["add", "addRod", "dup", "del"].includes(i) ||
        i.startsWith("choose:") ||
        i.startsWith("mode:")) &&
        qs(!1),
      Yi &&
        [
          "add",
          "addRod",
          "dup",
          "tab:Shape",
          "tab:Attach",
          "tab:Position",
        ].includes(i) &&
        rh("focus"));
    let [e, t] = i.split(":"),
      n = +t,
      s = pn();
    switch (e) {
      case "undo":
        return Sd(_i, Vs);
      case "redo":
        return Sd(Vs, _i);
      case "new":
      case "clone":
      case "rename":
        return K_(e);
      case "open":
        return j("upload").click();
      case "save":
        return Td(JSON.stringify(le, null, 2), "json");
      case "dismiss":
        return ns();
      case "cut":
        return Xs(
          "Cut list",
          Hd() +
            '<div class="row mt">' +
            Le("csv", "Export CSV", "save") +
            Le(
              "print",
              "Print assembly guide",
              "list",
              "main",
              "",
              !le.b.length,
            ) +
            "</div>",
        );
      case "csv":
        return Td(
          [
            "Piece ID,Name,Type,Length (mm),Width (mm),Thickness (mm),Diameter (mm),Upper left,Upper right,Lower right,Lower left",
            ...le.b.map((r) =>
              [
                Nn(r.id),
                '"' +
                  (/^[=+@-]/.test(r.name) ? "'" : "") +
                  r.name.replaceAll('"', '""') +
                  '"',
                ...(r.rod
                  ? ["Rod", r.d[0], "", "", r.d[1], "", "", "", ""]
                  : ["Board", ...r.d, "", ...r.r]),
              ].join(","),
            ),
          ].join(`
`),
          "csv",
        );
      case "print":
        return Q_();
      case "help":
        return Xs(
          "Workspace guide",
          `<p><b>Start a design.</b> Press N for a blank project or select an example in the header. Press / to search Commands. Save file downloads a JSON copy. Open project file adds a separate project. Local saves stay in this browser.</p>
          <p><b>Shape a piece.</b> Add a board or rod. Geometry accepts millimetres and explicit inches or feet, including 3/4 in. Open Edges &amp; corners to change a radius. Press M to show measurements and resize handles. Corner names follow the unrotated board. Check matching pieces to edit together. Blank batch fields stay unchanged.</p>
          <p><b>Move and attach.</b> Y is height and positive Z faces forward. Drag a loose piece to a flat face. The target turns blue and the moving part turns green. Release to attach or press Esc to cancel. Rods attach at their ends. Use Connections for exact offsets. Transform moves linked pieces together and can rotate them around the selected centre.</p>
          <p><b>Inspect the space.</b> Drag empty space to orbit. Choose Pan to drag anywhere, or right-drag to pan temporarily. Scroll to zoom at the pointer. On touchscreens, use two fingers to pan or pinch. In Room, try the angled alcove. Choose a wall, enter a gap and align the furniture. Apply keeps the placement separate from the cut list.</p>
          <p><b>Plan drilling.</b> Search Commands for New joinery example. In Joinery, choose two touching boards and review each hole in Section and Pattern. A Review result means that some assumptions still need checking. Confirm dimensions, hardware, tool access and strength before building.</p>
          <p><b>Prepare the workshop.</b> Use Assembly to reorder pieces. Press C to see what to buy. Expand each stock size for the shop cuts. Set kerf, maximum length and milling service before printing. Press W for the per-piece checklist and stage instructions. Transfer a saved JSON copy to another device and return the updated file before resuming here.</p>`,
        );
      case "snap":
        ((_l = !_l), vi());
        return;
      case "check":
        return ch(n, !1);
      case "single":
        return (mt.clear(), Lt());
      case "choose":
        return gh(n);
      case "hide":
        $t.has(n) ? $t.delete(n) : $t.add(n);
        break;
      case "show":
        $t.clear();
        break;
      case "mode":
        return (
          mt.clear(),
          (qe = t),
          (Fe = null),
          (Un = "Shape"),
          (Mt = 0),
          Lt(!0)
        );
      case "tab":
        return (mt.clear(), (Fe = null), (Un = t), $t.clear(), Lt(!0));
      case "fit":
        return Bn(!0);
      case "in":
      case "out":
        return ((On = ia(On * (e === "in" ? 1.2 : 1 / 1.2), 0.08, 25)), fn());
      case "prev":
      case "next":
        Mt += e === "prev" ? -1 : 1;
        break;
      case "earlier":
      case "later":
        (Jt(),
          le.b.splice(
            Mt + (e === "earlier" ? -1 : 1),
            0,
            le.b.splice(Mt, 1)[0],
          ),
          (Mt += e === "earlier" ? -1 : 1));
        break;
      case "all":
        return ((pt = [0, 1, 2, 3]), yi());
      case "sel":
        return (
          pt.length === 4
            ? (pt = [n])
            : pt.includes(n)
              ? pt.length > 1 && (pt = pt.filter((r) => r !== n))
              : pt.push(n),
          yi()
        );
      case "zero":
        return (ul(0), dl());
      case "rot":
      case "rotateGroup":
        return quarterTurn(n, e === "rotateGroup");
      case "detach":
        (Jt(), le.links.splice(n, 1));
        break;
      case "free":
        (Jt(), (le.links = le.links.filter(([r, a]) => r !== Ve && a !== Ve)));
        break;
      case "cancel":
        return ((Un = "Position"), (Fe = null), Lt(!0));
      case "confirm":
        return Fe?.ok
          ? (Jt(),
            (le.b = Fe.boards),
            le.links.push([Ve, Fe.target, Fe.dir]),
            (Fe = null),
            (Un = "Position"),
            Wt("Pieces attached"),
            Lt(!0))
          : void 0;
      case "del":
        return (
          Jt(),
          (le.links = le.links.filter(([r, a]) => r !== Ve && a !== Ve)),
          (le.b = le.b.filter((r) => r !== s)),
          le.joints &&
            (le.joints = le.joints.filter(
              (joint) => joint.entry !== Ve && joint.receiver !== Ve,
            )),
          (Ve = le.b.at(-1)?.id),
          na(!1)
        );
      case "axis":
        return N_(n);
      case "boardShape":
        return Md(!1);
      case "roundShape":
        return Md(!0);
      case "addRod":
      case "dup":
      case "add": {
        Jt();
        let r = Kr(le.b);
        Ve = le.next++;
        let a =
          e === "addRod"
            ? Gr(Ve, "Rod " + Ve, 450, 32, 0, 225, 0)
            : e === "dup"
              ? { ...bi(s), id: Ve, name: s.name + " copy" }
              : on(Ve, "Board " + Ve, 600, 300, 19, 0, 9.5, 0);
        delete a.cutFor;
        (le.b.length && (a.p[0] = r.max.x + 65 + Et(a)[0] / 2),
          le.b.push(a),
          na(!1),
          j("name").select());
        return;
      }
    }
    Lt();
  }
  document.addEventListener("click", (i) => {
    let e = i.target.closest("[data-a]");
    e && !e.matches(":disabled") &&
      (e.dataset.a.startsWith("choose:") &&
      (i.shiftKey || i.ctrlKey || i.metaKey) &&
      qe === "Design" &&
      !Fe
        ? ch(+e.dataset.a.split(":")[1])
        : gi(e.dataset.a));
  });
  document.addEventListener("keydown", Z_);
  document.addEventListener(
    "click",
    (i) => {
      i.target.closest(
        "#results button,.commandFoot button,.keyList ~ .row button",
      ) && ns();
    },
    !0,
  );
  j("dialog").addEventListener("click", (i) => {
    if (i.target === j("dialog")) {
      let e = i.target.getBoundingClientRect();
      (i.clientX < e.left ||
        i.clientX > e.right ||
        i.clientY < e.top ||
        i.clientY > e.bottom) &&
        ns();
    }
  });
  function qs(i) {
    (document.body.classList.toggle("inventory", i),
      j("mobileTabs")
        .querySelectorAll("button")
        .forEach((e, t) => e.classList.toggle("active", t === (i ? 0 : 1))));
  }
  j("mobileTabs").onclick = (i) => {
    let e = i.target.closest("button");
    e && qs(e.id === "partsTab");
  };
  function projectImportError(project) {
    const isObject = (value) =>
      value !== null && typeof value === "object" && !Array.isArray(value);
    const isVector = (value, length, check) =>
      Array.isArray(value) && value.length === length && value.every(check);

    if (!isObject(project)) return "Expected a Woodworks project object.";
    if (typeof project.name !== "string")
      return "The project needs a text name.";
    if (!Array.isArray(project.b))
      return "The project is missing its piece list.";
    if (project.b.length > 250)
      return "A project can contain at most 250 pieces.";
    if (!Array.isArray(project.links))
      return "The project is missing its connection list.";
    if (!Number.isSafeInteger(project.next) || project.next < 1)
      return "The project has an invalid next piece ID.";

    const ids = new Set();
    for (const [index, piece] of project.b.entries()) {
      const row = `Piece ${index + 1}`;
      if (!isObject(piece)) return `${row} must be an object.`;
      if (!Number.isSafeInteger(piece.id) || piece.id < 1)
        return `${row} has an invalid ID.`;

      const label = Nn(piece.id);
      if (ids.has(piece.id)) return `Duplicate piece ID ${label}.`;
      if (piece.id >= project.next)
        return `The next piece ID must be greater than ${label}.`;
      if (typeof piece.name !== "string") return `${label} needs a text name.`;
      if (!isVector(piece.d, 3, validSize))
        return `${label} needs three dimensions between 1 and 50,000 mm.`;
      if (
        !isVector(
          piece.p,
          3,
          (value) => Number.isFinite(value) && Math.abs(value) < 1e6,
        )
      )
        return `${label} has a position outside the supported range.`;
      if (
        !isVector(
          piece.o,
          3,
          (value) =>
            Number.isInteger(value) &&
            Math.abs(value) >= 1 &&
            Math.abs(value) <= 3,
        ) ||
        new Set(piece.o.map(Math.abs)).size !== 3
      )
        return `${label} has an invalid orientation.`;
      if (piece.rod !== undefined && typeof piece.rod !== "boolean")
        return `${label} has an invalid shape type.`;
      if (!isVector(piece.r, 4, Number.isFinite) || !Pd(piece))
        return piece.rod
          ? `${label} has an invalid round rod profile.`
          : `${label} has an invalid corner profile.`;
      if (piece.material !== undefined && typeof piece.material !== "string")
        return `${label} has an invalid material.`;
      if (piece.cutFor !== undefined && typeof piece.cutFor !== "string")
        return `${label} has invalid cut progress.`;
      ids.add(piece.id);
    }

    try {
      Joints.validate(project);
      if (
        project.nextJoint !== undefined &&
        (!Number.isSafeInteger(project.nextJoint) ||
          project.nextJoint < 1 ||
          project.nextJoint >= Number.MAX_SAFE_INTEGER - 100)
      )
        return "Invalid next joint ID.";
    } catch (error) {
      return error.message;
    }
    if (project.room !== undefined) {
      try {
        RoomGeometry.compute(project.room, project.b);
      } catch (error) {
        return "Invalid room. " + error.message;
      }
    }
    for (const [index, link] of project.links.entries()) {
      const label = `Connection ${index + 1}`;
      if (!Array.isArray(link) || link.length !== 3)
        return `${label} needs two piece IDs and a direction.`;
      const [from, to, direction] = link;
      if (!ids.has(from) || !ids.has(to))
        return `${label} refers to a missing piece.`;
      if (from === to) return `${label} connects a piece to itself.`;
      if (!ta.some(([axis]) => axis === direction))
        return `${label} has an invalid direction.`;
    }
  }
  async function readProjectImport(file) {
    if (file.size > 2e6)
      throw new Error("The file exceeds the 2,000,000-byte limit.");
    let source;
    try {
      source = await file.text();
    } catch {
      throw new Error("The file could not be read.");
    }

    let project;
    try {
      project = JSON.parse(source);
    } catch {
      throw new Error("The file contains invalid JSON.");
    }
    const error = projectImportError(project);
    if (error) throw new Error(error);
    for (const piece of project.b) {
      const checked = cutComplete(piece);
      piece.d = piece.d.map(studioRound);
      piece.r = piece.r.map(studioRound);
      if (!Pd(piece))
        throw new Error(Nn(piece.id) + " has invalid rounded dimensions.");
      if (checked)
        piece.cutFor = JSON.stringify([
          piece.d,
          piece.r,
          studioMaterial(piece),
        ]);
    }
    return project;
  }
  j("upload").onchange = async (event) => {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    let project;
    try {
      project = await readProjectImport(file);
    } catch (error) {
      Wt(`Could not open project. ${error.message}`);
      return;
    } finally {
      input.value = "";
    }

    project.name += " (imported)";
    Bt.at = Bt.projects.push(project) - 1;
    mh();
  };
  // Studio workspace extensions. Keep the existing renderer and geometry validation.
  const studio = {
    view: "",
    selected: "",
    side: { left: false, right: false },
    groupOpen: true,
    radiusOpen: false,
    panMode: false,
    filter: "",
    kerf: 3,
    maxFeet: 16,
    crosscutsOnly: false,
    workshopTab: "cuts",
    workshopPiece: null,
    isolateCut: false,
    step: 0,
    materials: {
      Unspecified: 0xffffff,
      Oak: 0xffffff,
      Maple: 0xfff2d8,
      Walnut: 0xb2856b,
      Pine: 0xffecbc,
    },
  };
  const studioRound = (value) => Number(value.toFixed(6));
  const validSize = (value) =>
    Number.isFinite(value) && value >= 1 && value <= 50000;
  function readMeasurement(value) {
    const match = value
      .trim()
      .match(/^([\d.]+(?:\s+\d+\/\d+)?|\d+\/\d+)\s*(mm|in|ft|["'])?$/i);
    if (match) {
      const terms = match[1].split(/\s+/);
      const total = terms.reduce((sum, term) => {
        const [numerator, denominator] = term.split("/");
        return (
          sum +
          (denominator === undefined
            ? Number(numerator)
            : Number(numerator) / Number(denominator))
        );
      }, 0);
      const unit = match[2]?.toLowerCase();
      const result =
        total *
        (unit === "in" || unit === '"'
          ? 25.4
          : unit === "ft" || unit === "'"
            ? 304.8
            : 1);
      if (Number.isFinite(result)) return studioRound(result);
    }
    return NaN;
  }
  function measurementField(field) {
    field.type = "text";
    field.inputMode = "decimal";
    field.title = 'Millimetres by default. Also accepts 19.05, 3/4", or 2 ft.';
    field.addEventListener("input", () =>
      field.removeAttribute("aria-invalid"),
    );
  }
  function studioMaterial(piece) {
    return Object.hasOwn(studio.materials, piece.material)
      ? piece.material
      : "Unspecified";
  }
  function cutGroups() {
    const groups = new Map();
    for (const piece of le.b) {
      const key = JSON.stringify([
        !!piece.rod,
        piece.d,
        piece.r,
        studioMaterial(piece),
      ]);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(piece);
    }
    return [...groups.values()];
  }
  function groupTitle(group) {
    return group.length === 1
      ? group[0].name
      : group[0].rod
        ? "Matching round rods"
        : "Matching boards";
  }
  function cutComplete(piece) {
    return (
      piece.cutFor === JSON.stringify([piece.d, piece.r, studioMaterial(piece)])
    );
  }
  const collectionWood = {
    Oak: ["#c59465", "#b17b52", "#8d5b3d"],
    Maple: ["#e0c297", "#c7a578", "#a37c53"],
    Walnut: ["#ac7753", "#875638", "#683f29"],
    Pine: ["#d5ad78", "#ba8a59", "#956940"],
    Unspecified: ["#c9a07b", "#ac805c", "#876042"],
  };
  function collectionShopArt(pieces, selected = null, assembled = false) {
    const depth = ([x,y,z]) => .36 * x + .41 * y + z;
    const project = ([x,y,z]) => [.94 * x - .34 * z, .12 * x - .91 * y + .33 * z];
    const objects = pieces.map((piece) => {
      const [length,width,thickness] = piece.d;
      const transform = assembled
        ? (point) => Ld(piece, point)
        : (point) => point;
      const roundedEnd = (x) => Array.from({ length: 16 }, (_, i) => {
        const angle = i * Math.PI / 8;
        return transform([x, width * Math.cos(angle) / 2, width * Math.sin(angle) / 2]);
      });
      const faces = piece.rod
        ? [roundedEnd(-length / 2), roundedEnd(length / 2)]
        : [-1, 1].map((side) => Sl(piece).map(([x,z]) => transform([x, side * thickness / 2, z])));
      const [lower,upper] = faces;
      return { piece, faces: [...faces, ...lower.map((a, i) => {
        const next = (i + 1) % lower.length;
        return [a, lower[next], upper[next], upper[i]];
      })] };
    });
    const projected = objects.flatMap(({ piece, faces }) => faces.map((face) => {
      const points = face.map(project);
      const average = face.reduce((total, point) => total + depth(point) / face.length, 0);
      const normal = at(...face[1]).sub(at(...face[0])).cross(at(...face[2]).sub(at(...face[0])));
      const axis = normal.lengthSq() ? normal.normalize() : normal;
      const color = collectionWood[studioMaterial(piece)][Math.abs(axis.y) > .7 ? 0 : Math.abs(axis.z) > .7 ? 1 : 2];
      const highlighted = selected?.id === piece.id;
      return { points, average, color, highlighted };
    })).sort((a,b) => a.average - b.average);
    if (!projected.length) return "";
    const bounds = projected.flatMap(({ points }) => points).reduce(
      ([left, top, right, bottom], [x, y]) => [Math.min(left,x),Math.min(top,y),Math.max(right,x),Math.max(bottom,y)],
      [Infinity,Infinity,-Infinity,-Infinity],
    );
    const [left,top,right,bottom] = bounds;
    const width = right - left;
    const height = bottom - top;
    const pad = Math.max(width, height) * .12;
    const stroke = pad * .018;
    const shapes = projected.map(({ points, color, highlighted }) =>
      `<polygon points="${points.map(([x,y]) => x.toFixed(3) + "," + y.toFixed(3)).join(" ")}" fill="${color}" stroke="${highlighted ? "#a63b20" : "#62432f"}" stroke-width="${highlighted ? stroke * 2 : stroke}"/>`,
    ).join("");
    return `<svg class="collection-shop-art" aria-hidden="true" viewBox="${left-pad} ${top-pad} ${width+2*pad} ${height+2.35*pad}"><ellipse cx="${(left+right)/2}" cy="${bottom+.22*pad}" rx="${width*.47}" ry="${pad*.17}" fill="#654126" opacity=".15"/><g stroke-linejoin="round">${shapes}</g></svg>`;
  }
  function collectionShopHeading(area, title, description, actions) {
    return `<div class="row between studio-heading collection-shop-head">
      <div><small class="collection-shop-kicker">${bt(le.name)} / ${area}</small><h1>${title}</h1><p>${description}</p></div>
      <div class="row collection-shop-actions">${actions}</div>
    </div>`;
  }
  function collectionShopProgress(label, count, total) {
    return `<div class="collection-shop-progress"><div class="row between"><b>${label}</b><span>${count} / ${total}</span></div>
      <progress aria-label="${label}" max="${total || 1}" value="${count}"></progress></div>`;
  }
  function shoppingList(print = false) {
    const { orders, approximate } = StockPlanner.plan(le.b, studio);
    const purchases = new Map();
    for (const order of orders) {
      const { stock, material, parts } = order;
      const label = stock
        ? stock.name + " × " + stock.feet + " ft"
        : "Custom " +
          (parts[0].rod ? "dowel" : "blank") +
          " · " +
          Ys(parts[0]) +
          " mm";
      const key = material + "|" + label;
      if (!purchases.has(key))
        purchases.set(key, { label, material, stock, boards: [] });
      purchases.get(key).boards.push(order);
    }
    const options = print
      ? ""
      : `<div class="shop-options">
      <label>Saw kerf (mm)<input id="studioKerf" type="number" min="0" max="25" step="0.1" value="${studio.kerf}"></label>
      <label>Max stock length<select id="shopLength">${[6, 8, 10, 12, 16].map((n) => qr(n, n + " ft", studio.maxFeet)).join("")}</select></label>
      <label>Shop service<select id="shopService">${qr("mill", "Rip & plane", !studio.crosscutsOnly ? "mill" : "")}${qr("cross", "Crosscuts only", studio.crosscutsOnly ? "cross" : "")}</select></label>
      </div>`;
    const lines = [...purchases.values()]
      .map(({ label, material, stock, boards }) => {
        const actual = stock
          ? `Actual ${stock.length} × ${boards[0].parts[0].rod ? "Ø" + stock.width : stock.width + " × " + stock.thickness} mm`
          : "Ask for a cut-to-size quote";
        const title = `<b>${boards.length} × ${bt(label)}</b> · ${bt(material)}<small>${actual}</small>`;
        const cuts = boards
          .map(({ parts, remaining, used }, index) => {
            const instructions = parts
              .map((p) => {
                const trim = [];
                if (stock && !p.rod) {
                  const [, w, t] = p.d;
                  if (Math.max(w, t) < stock.width)
                    trim.push("rip to " + Math.max(w, t) + " mm");
                  if (Math.min(w, t) < stock.thickness)
                    trim.push("plane to " + Math.min(w, t) + " mm");
                }
                return `<li><b>${Nn(p.id)}</b> ${bt(p.name)} · ${Ys(p)} mm${trim.length ? " · " + trim.join(", ") : ""}</li>`;
              })
              .join("");
            const bar =
              stock && !print
                ? `<div class="shop-bar" aria-hidden="true">${parts.map((p) => `<i style="width:${(100 * p.d[0]) / stock.length}%">${Nn(p.id)}</i>`).join("")}</div>`
                : "";
            return `<div class="shop-ticket"><b>${stock ? "Stock" : "Blank"} ${index + 1}</b>${stock ? ` · ${used} mm used · ${remaining} mm spare` : ""}${bar}<ul>${instructions}</ul></div>`;
          })
          .join("");
        return print
          ? `<div>${title}${cuts}</div>`
          : `<details class="shop-line"><summary>${title}</summary>${cuts}</details>`;
      })
      .join("");
    const note = `${approximate ? "Estimated layout for large mixed groups." : "Minimum stock volume, then fewest boards."} Crosscut first, one blank per length. ${studio.kerf} mm kerf between pieces. Spare length is before final separation and end trimming. Confirm actual sizes, milling and availability with the shop.`;
    const catalog = `Nominal 1× and 2× lumber in widths 2, 3, 4, 6, 8, 10 and 12, plus 4×4. Lengths 6, 8, 10, 12 and 16 ft. Dowels at the specified diameter in 3, 4, 6 or 8 ft lengths. Limit ${studio.maxFeet} ft. ${studio.crosscutsOnly ? "Exact sections only." : "Ripping and planing allowed."} No side-by-side cuts, glue-ups, defects or price estimates.`;
    if (print)
      return `<div class="shop-plan"><h2>Shopping list</h2>${lines}<p>${note} ${catalog}</p></div>`;
    return `<section class="shop-plan collection-shop-purchase" id="collection-stock" tabindex="-1">
      <div class="collection-shop-columns">
        <div class="studio-card">
          <div class="collection-shop-card-head row between"><h2>What to buy</h2><span class="collection-shop-badge">${orders.length} stock ${orders.length === 1 ? "piece" : "pieces"}</span></div>
          <p class="collection-shop-stock-intro">Expand a stock line to see its assigned pieces and milling instructions.</p>
          ${lines}
        </div>
        <div class="collection-shop-stack">
          <div class="studio-card collection-shop-pad"><h2>Shop settings</h2>${options}</div>
          <details class="shop-note"><summary>${approximate ? "Estimated layout · " : ""}Stock sizes & assumptions</summary><p>${note}</p><p>${catalog}</p></details>
        </div>
      </div>
    </section>`;
  }
  function renderCutList() {
    const groups = cutGroups();
    const group =
      groups.find((row) =>
        row.some((piece) => String(piece.id) === studio.selected),
      ) ||
      groups[0] ||
      [];
    studio.selected = group.length ? String(group[0].id) : "";
    const selected = group[0];
    const rows = groups
      .map((row) => {
        const piece = row[0];
        return `<tr class="${row === group ? "chosen" : ""}">
      <th scope="row"><button data-studio="cut:${piece.id}" aria-pressed="${row === group}">${collectionShopArt([piece])}<span><b>${bt(groupTitle(row))}</b>
      <small>${row.map((p) => bt(Nn(p.id))).join(" · ")}</small><small class="mobile-material">${studioMaterial(piece)}</small></span></button></th>
      <td>${row.length}</td><td>${Ys(piece)}</td><td>${studioMaterial(piece)}</td></tr>`;
      })
      .join("");
    let stock = "";
    if (selected?.rod) {
      const total = studioRound(
        group.length * selected.d[0] + (group.length - 1) * studio.kerf,
      );
      stock = `<div class="studio-stick" aria-hidden="true">${group
        .slice(0, 16)
        .map(() => "<div></div>")
        .join("")}</div>
      <p>${group.length} × ${selected.d[0]} mm at Ø${selected.d[1]} mm</p>
      <p><strong>${total} mm</strong> including kerf between pieces. Allow extra stock for end trimming and defects.</p>`;
    } else if (selected) {
      stock = `<div class="studio-profile" style="--profile-ratio:${selected.d[0]}/${selected.d[1]}">${j_(selected)}</div>
      <p>${group.length} × ${Ys(selected)} mm</p>
      <small>Finished profiles. Allow for kerf, trimming and grain direction when laying out stock.</small>`;
    }
    const issues = Dd();
    const disabled = le.b.length ? "" : "disabled";
    j("studioPane").innerHTML = `
    ${collectionShopHeading("Planning", "Cut list",
      `Finished dimensions for ${le.b.length} ${le.b.length === 1 ? "piece" : "pieces"}, grouped by matching size.`,
      `<button data-studio="guide" ${disabled}>Assembly guide</button><button data-studio="print" ${disabled}>Print / PDF</button>${groups.length ? '<a class="collection-shop-button collection-shop-primary" href="#collection-stock">What to buy →</a>' : ""}`)}
    ${groups.length ? `<nav class="collection-shop-tabs row" aria-label="Planning"><a class="collection-shop-button is-active" href="#collection-cut-groups">Cut list</a><a class="collection-shop-button" href="#collection-stock">What to buy</a>${le.joints?.length ? '<a class="collection-shop-button" href="#collection-machining">Drilling</a>' : ""}</nav>
    <div class="collection-shop-columns" id="collection-cut-groups" tabindex="-1">
      <div class="studio-card">
        <div class="collection-shop-card-head row between"><h2>Cut groups</h2><span class="collection-shop-badge">${groups.length} ${groups.length === 1 ? "group" : "groups"}</span></div>
        <div class="studio-scroll"><table aria-label="Grouped cuts"><thead><tr><th>Part</th><th>Qty</th><th>Dimensions (mm)</th><th>Material</th></tr></thead><tbody>${rows}</tbody></table></div>
        <div class="collection-shop-card-foot row between"><small>Finished dimensions in mm</small><button data-a="csv" title="One row per piece. Excludes material and hardware.">Export CSV ↓</button></div>
      </div>
      <aside class="collection-shop-stack">
        <figure class="collection-shop-plate"><figcaption class="row between"><small class="collection-shop-kicker">Selected cut</small><span>${bt(groupTitle(group))}</span></figcaption>
          ${collectionShopArt([selected])}
          <button type="button" class="collection-locate" data-studio="locate">Locate in 3D</button>
        </figure>
        <section class="studio-card studio-stock collection-shop-pad"><h2>Finished size</h2>${stock}</section>
      </aside>
    </div>${shoppingList()}` : "<p>Add a board or rod in Design to create a cut list.</p>"}
    <section id="collection-machining" tabindex="-1">${JointReport.html(jointResults())}</section>
    <small class="csv-note">CSV includes one row per piece. Material and hardware are only on the print sheets.</small>
    <details class="studio-card studio-stock"><summary>Design checks · ${issues.length} geometry issues</summary>
      <p>${issues.length ? issues.map(bt).join("<br>") : "No overlaps or lost attachment contacts detected."}</p>
      <small>Geometry checks cover overlap and contact. Review joinery and load capacity before building.</small></details>`;
    j("studioPane").querySelectorAll('a[href^="#collection-"]').forEach((link) => {
      link.onclick = (event) => {
        event.preventDefault();
        const target = j(link.hash.slice(1));
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
      };
    });
    for (const id of ["shopLength", "shopService"]) {
      const control = j(id);
      if (control)
        control.onchange = () => {
          if (id === "shopLength") studio.maxFeet = Number(control.value);
          else studio.crosscutsOnly = control.value === "cross";
          renderCutList();
          j(id).focus();
        };
    }
    const kerf = j("studioKerf");
    if (kerf)
      kerf.onchange = () => {
        if (
          Number.isFinite(kerf.valueAsNumber) &&
          kerf.valueAsNumber >= 0 &&
          kerf.valueAsNumber <= 25
        )
          studio.kerf = kerf.valueAsNumber;
        renderCutList();
        j("studioKerf")?.focus();
      };
  }
  const workshopLabel = (piece) => Nn(piece.id) + " · " + bt(piece.name);
  function renderWorkshop() {
    const done = le.b.filter(cutComplete).length;
    const drilling = jointResults();
    studio.step = Math.max(0, Math.min(studio.step, le.b.length - 1));
    const assembly = studio.workshopTab === "assembly";
    const active = assembly
      ? le.b[studio.step]
      : st(studio.workshopPiece) ||
        le.b.find((piece) => !cutComplete(piece)) ||
        le.b[0];
    const preview = active
      ? `<figure class="studio-card workshop-part collection-shop-plate">
        <figcaption class="row between"><small class="collection-shop-kicker">${assembly ? `Stage ${studio.step + 1} of ${le.b.length}` : "Selected piece"}</small><span>${workshopLabel(active)}</span></figcaption>
        ${!assembly && studio.isolateCut
          ? collectionShopArt([active], active)
          : collectionShopArt(assembly ? le.b.slice(0, studio.step + 1) : le.b, active, true)}
        ${assembly ? "" : `<button type="button" class="collection-locate" data-studio="isolate">${studio.isolateCut ? "Show in model" : "Isolate piece"}</button>`}
        <div class="collection-shop-plate-foot row between"><strong>${Ys(active)} mm</strong><p>${studioMaterial(active)}</p></div>
      </figure>`
      : "<p>Add pieces in Design to begin.</p>";
    const links = active
      ? le.links
          .filter(([a, b]) => [a, b].includes(active.id))
          .map(([a, b]) => st(a === active.id ? b : a))
          .filter((piece) => le.b.indexOf(piece) < studio.step)
          .map((piece) => workshopLabel(piece))
      : [];
    const stageControls = `<div class="row between collection-shop-stage-nav">
      <button data-studio="prev" ${studio.step === 0 ? "disabled" : ""}>Previous</button>
      <button class="main" data-studio="next" ${studio.step >= le.b.length - 1 ? "disabled" : ""}>Next stage →</button>
      </div>`;
    const stages = le.b.map((piece, index) => `<button class="collection-shop-stage ${index === studio.step ? "chosen" : ""}" type="button" data-collection-stage="${index}" aria-current="${index === studio.step ? "step" : "false"}"><span>${index + 1}</span><b>${bt(piece.name)}</b></button>`).join("");
    j("studioPane").innerHTML = `
    ${collectionShopHeading("Workshop", assembly ? "Assembly" : "Cutting bench",
      assembly ? "Follow the assembly in order and review drilling as parts come together." : "Identify pieces in the model and track their cutting progress.",
      `<button data-studio="design">Design</button><button data-studio="guide" ${active ? "" : "disabled"}>Illustrated guide</button><button data-studio="print" ${active ? "" : "disabled"}>Print / PDF</button>`)}
    <nav class="row workshop-tabs collection-shop-tabs" aria-label="Workshop"><button data-studio="workshop-cuts" aria-pressed="${!assembly}">Cutting</button><button data-studio="workshop-assembly" aria-pressed="${assembly}">Assembly</button></nav>
    ${active ? `<div class="collection-shop-columns collection-shop-workbench">
      <div class="collection-shop-stack">${preview}
        ${assembly ? `<div class="studio-card collection-shop-pad"><h2>${bt(active.name)}</h2><p>${links.length ? "Connect to " + links.join(", ") : "Position this piece in the assembly."}</p>
          ${JointReport.html(drilling.filter((r) => r.stage === studio.step + 1))}</div>` : JointReport.html(drilling)}
      </div>
      <aside class="studio-card collection-shop-check">
      ${assembly ? `${collectionShopProgress("Current stage", studio.step + 1, le.b.length)}<div class="collection-shop-stages">${stages}</div>${stageControls}`
        : `${collectionShopProgress("Pieces cut", done, le.b.length)}<div class="workshop-checklist">${le.b.map(
          (piece) => `<div class="row ${active === piece ? "chosen" : ""}">
        <input type="checkbox" data-cut-check="${piece.id}" aria-label="Mark ${workshopLabel(piece)} cut" ${cutComplete(piece) ? "checked" : ""}>
        <button data-studio="piece:${piece.id}" aria-pressed="${active === piece}">${collectionShopArt([piece])}<span><b>${workshopLabel(piece)}</b><small>${Ys(piece)} mm</small></span></button></div>`,
        ).join("")}</div>
        ${!cutComplete(active) ? `<div class="workshop-action"><button class="main full" data-studio="done:${active.id}">Mark ${workshopLabel(active)} cut</button></div>` : ""}`}
      </aside>
    </div>` : preview}`;
    j("studioPane").querySelectorAll("[data-collection-stage]").forEach((button) => {
      button.onclick = () => {
        const stage = button.dataset.collectionStage;
        studio.step = Number(stage);
        renderWorkshop();
        j("studioPane").querySelector('[data-collection-stage="' + stage + '"]')?.focus();
      };
    });
  }
  function showStudio(view) {
    if (Fe) return Wt("Finish or cancel the attachment first.");
    studio.view = view;
    document.body.dataset.studioView = view;
    if (qe !== "Design") originalAction("mode:Design");
    Lt(true);
  }
  function printCuts() {
    return checkedPrint((warning, results) => {
      j("guide").innerHTML =
        warning +
        "<h1>" +
        bt(le.name) +
        " · Cut list</h1>" +
        Hd(true) +
        shoppingList(true) +
        "<h2>Grouped quantities</h2><ul>" +
        cutGroups()
          .map(
            (group) =>
              "<li>" +
              group.length +
              " × " +
              bt(groupTitle(group)) +
              " · " +
              Ys(group[0]) +
              " mm · " +
              studioMaterial(group[0]) +
              "</li>",
          )
          .join("") +
        "</ul>" +
        JointReport.html(results);
      window.print();
    });
  }
  function setCut(piece, checked) {
    if (checked)
      piece.cutFor = JSON.stringify([piece.d, piece.r, studioMaterial(piece)]);
    else delete piece.cutFor;
    $i();
    renderWorkshop();
  }
  document.addEventListener("change", (event) => {
    if (!event.target.matches("[data-cut-check]")) return;
    const id = event.target.dataset.cutCheck;
    setCut(st(Number(id)), event.target.checked);
    j("studioPane")
      .querySelector('[data-cut-check="' + id + '"]')
      ?.focus();
  });
  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-studio]");
    if (!action || action.matches(":disabled")) return;
    const [name, id] = action.dataset.studio.split(":");
    if (name === "pan") return togglePan();
    if (name === "design") return showStudio("");
    if (name === "cutlist") return showStudio("cuts");
    if (name === "workshop") return showStudio("workshop");
    if (name === "locate") {
      // Reuse the live highlight and camera, keeping the cut list in place.
      const stage = j("stage");
      const dialog = j("cutPreview");
      dialog.append(stage);
      dialog.showModal();
      dialog.onclose = () => {
        j("left").after(stage);
        dialog.onclose = null;
      };
      return;
    }
    if (name === "print") return printCuts();
    if (name === "guide") return gi("assemblyPrint");
    if (name === "cut") {
      studio.selected = id;
      renderCutList();
      Bn();
      j("studioPane")
        .querySelector('[data-studio="cut:' + id + '"]')
        ?.focus();
      return;
    }
    if (name === "widths") return j("studioPanels").showModal();
    if (name === "panel") {
      studio.side[id] = !studio.side[id];
      document.body.classList.toggle("studio-hide-" + id, studio.side[id]);
      updatePanelButtons();
      return;
    }
    if (name === "dim") return editCanvasSize(Number(id));
    if (name === "isolate") {
      studio.isolateCut = !studio.isolateCut;
      renderWorkshop();
      j("studioPane").querySelector('[data-studio="isolate"]')?.focus();
      return;
    }
    if (name === "piece") studio.workshopPiece = Number(id);
    if (name === "workshop-cuts" || name === "workshop-assembly")
      studio.workshopTab = name.split("-")[1];
    if (name === "prev") studio.step--;
    if (name === "next") studio.step++;
    if (name === "done") {
      studio.workshopPiece = null;
      return setCut(st(Number(id)), true);
    }
    renderWorkshop();
    j("studioPane")
      .querySelector('[data-studio="' + action.dataset.studio + '"]')
      ?.focus();
  });
  function updatePanelButtons() {
    for (const side of ["left", "right"]) {
      const button = j("studioPanels").querySelector(
        '[data-studio="panel:' + side + '"]',
      );
      button.setAttribute("aria-pressed", !studio.side[side]);
    }
  }
  for (const side of ["left", "right"]) {
    const slider = j("studioPanels").querySelector(
      '[data-width="' + side + '"]',
    );
    slider.oninput = () =>
      document.body.style.setProperty("--" + side, slider.value + "px");
  }
  const studioEnabled = Bd;
  Bd = function (action) {
    if (
      studio.view &&
      ![
        "cut",
        "workshop",
        "assemblyPrint",
        "open",
        "save",
        "csv",
        "fit",
        "in",
        "out",
        "keys",
        "commands",
        "projectMenu",
        "help",
        "theme",
      ].includes(action) &&
      !action.startsWith("mode:")
    )
      return false;
    return studioEnabled(action);
  };
  const collectionProjectColors = {
    Oak: ["#dbad78", "#ba864f", "#966036"],
    Walnut: ["#a76b43", "#875035", "#613622"],
    Maple: ["#ead5ac", "#d6bb8e", "#b39a71"],
    Pine: ["#e7c48f", "#cfa773", "#a7865a"],
  };
  const collectionProjectArt = new WeakMap();
  function projectThumbnail(project) {
    if (!project.b.length) return '<span class="collection-empty-art" aria-hidden="true">' + Mi("board", 42) + '</span>';
    const signature = JSON.stringify(project.b.map(({d, p, o, r, rod, material}) => [d, p, o, r, rod, material]));
    const cached = collectionProjectArt.get(project);
    if (cached?.signature === signature) return cached.markup;
    const points = [];
    const faces = [];
    const projected = ([x, y, z]) => [x - 0.56 * z, 0.14 * x - y + 0.32 * z];
    function addFace(vertices, fill) {
      const outline = vertices.map(projected);
      const twiceArea = outline.reduce((sum, [x, y], index) => {
        const [nextX, nextY] = outline[(index + 1) % outline.length];
        return sum + x * nextY - y * nextX;
      }, 0);
      if (twiceArea <= 0) return;
      const depth = vertices.reduce((sum, [x, y, z]) => sum + 0.56 * x + 0.4 * y + z, 0) / vertices.length;
      const coordinates = outline.map((point) => point.map((value) => value.toFixed(2)).join(",")).join(" ");
      faces.push({depth, markup:`<polygon points="${coordinates}" fill="${fill}"/>`});
    }
    for (const piece of project.b) {
      const colors = collectionProjectColors[studioMaterial(piece)] || collectionProjectColors.Walnut;
      const rim = piece.rod ? Array.from({length:20}, (_, index) => {
        const angle = index * Math.PI / 10;
        return [Math.cos(angle) * piece.d[1] / 2, Math.sin(angle) * piece.d[1] / 2];
      }) : Sl(piece);
      const [lower, upper] = [-1, 1].map((edge) =>
        rim.map(([x, y]) => Ld(piece, piece.rod
          ? [edge * piece.d[0] / 2, x, y]
          : [x, edge * piece.d[2] / 2, y])),
      );
      points.push(...lower.map(projected), ...upper.map(projected));
      if (piece.rod) {
        addFace(lower, colors[2]);
        addFace([...upper].reverse(), colors[0]);
      } else {
        addFace([...lower].reverse(), colors[2]);
        addFace(upper, colors[0]);
      }
      for (let index = 0; index < rim.length; index++) {
        const next = (index + 1) % rim.length;
        const edge = [lower[index], upper[index], upper[next], lower[next]];
        addFace(piece.rod ? edge : edge.reverse(), colors[1 + Number(index > rim.length / 2)]);
      }
    }
    const bounds = points.reduce(([left, top, right, bottom], [x, y]) =>
      [Math.min(left, x), Math.min(top, y), Math.max(right, x), Math.max(bottom, y)],
      [Infinity, Infinity, -Infinity, -Infinity]);
    const [left, top, right, bottom] = bounds;
    const width = right - left;
    const height = bottom - top;
    const pad = Math.max(width, height) * 0.13;
    faces.sort((a, b) => a.depth - b.depth);
    const markup = `<svg aria-hidden="true" viewBox="${[left - pad, top - pad, width + 2 * pad, height + 2 * pad].join(" ")}">
      <ellipse class="collection-thumbnail-shadow" cx="${left + width / 2}" cy="${bottom - height * 0.025}" rx="${width * 0.43}" ry="${height * 0.045}"/>
      <g stroke="#533421" stroke-opacity=".36" stroke-width="${pad / 75}" stroke-linejoin="round">${faces.map(face => face.markup).join("")}</g>
    </svg>`;
    collectionProjectArt.set(project, {signature, markup});
    return markup;
  }
  function collectionButton(action, label, css = "") {
    return `<button type="button" class="${css}" data-collection-action="${action}">${label}</button>`;
  }
  function renderCollectionProjects() {
    const consolePreview = globalThis.CollectionConsole?.preview();
    const projectOrder = [Bt.at, ...Bt.projects.map((_, index) => index).filter((index) => index !== Bt.at)];
    const cards = projectOrder.map((index) => {
      const project = Bt.projects[index];
      const count = project.b.length;
      const materials = [...new Set(project.b.map(studioMaterial))].filter((material) => material !== "Unspecified");
      const facts = [`${count} ${count === 1 ? "piece" : "pieces"}`, ...materials].join(" · ");
      return `<article class="collection-project-card">
        <div class="collection-project-thumbnail">${projectThumbnail(project)}</div>
        <div class="collection-project-card-info">
          <small>${index === Bt.at ? "Current project · " : ""}${bt(facts)}</small>
          <h3>${bt(project.name)}</h3>
          ${collectionButton(`open:${index}`, 'Open in editor <span aria-hidden="true">↗</span>')}
        </div>
      </article>`;
    }).join("");
    j("studioPane").innerHTML = `<div class="collection-projects">
      <div class="collection-projects-heading row between">
        <div><small>Workspace</small><h1 tabindex="-1">Projects</h1><p>Pick up a design or start a piece from scratch.</p></div>
        <div class="row collection-project-actions">
          ${Le("open", "Open project file")}
          ${collectionButton("new", "+ New project", "main")}
        </div>
      </div>
      ${consolePreview ? `<div class="collection-project-feature">
        <div class="collection-feature-art"><small>Walnut · Fluted</small>${consolePreview}<small>1,440 × 400 × 660 mm</small></div>
        <div class="collection-feature-info">
          <small>Featured design</small>
          <h2>Koto console</h2>
          <p>A low media cabinet with a recessed shelf and a fluted walnut front.</p>
          <div class="collection-feature-facts">13 pieces <span>Walnut</span></div>
          <button type="button" class="main" id="customizeKoto" data-collection-action="customize">Customize Koto <span aria-hidden="true">↗</span></button>
        </div>
      </div>` : ""}
      <div class="collection-projects-subhead row between">
        <h2>Your projects</h2>
        <div class="row collection-project-actions">
          ${collectionButton("rename", "Rename current project")}
          ${collectionButton("clone", "Duplicate current project")}
        </div>
      </div>
      <div class="collection-project-grid">${cards}</div>
    </div>`;
  }
  document.addEventListener("click", (event) => {
    const control = event.target.closest("[data-collection-action]");
    if (!control) return;
    const [action, index] = control.dataset.collectionAction.split(":");
    if (Fe) return Wt("Finish or cancel the attachment first.");
    if (action === "projects") {
      if (studio.view !== "projects") showStudio("projects");
      j("studioPane").querySelector("h1")?.focus();
    } else if (action === "design" || action === "planning") {
      showStudio(action === "planning" ? "cuts" : "");
      j("head").querySelector(`nav [data-collection-action="${action}"]`)?.focus();
    } else if (action === "open") {
      Bt.at = Number(index);
      mh();
      j("head").querySelector("nav [data-collection-action=design]")?.focus();
    } else if (action === "customize") {
      openCollectionBuilder((project) => {
        Bt.at = Bt.projects.push(project) - 1;
        mh();
      });
    } else {
      K_(action);
    }
  });
  const studioHeader = ph;
  ph = function () {
    studioHeader();
    const head = j("head");
    const active = {
      projects: "[data-collection-action=projects]",
      cuts: "[data-collection-action=planning]",
      workshop: "[data-studio=workshop]",
    }[studio.view] || "[data-collection-action=design]";
    head.querySelector(".collection-navigation " + active)?.setAttribute("aria-current", "page");
    head.querySelector(".cut")?.setAttribute("aria-pressed", studio.view === "cuts");
    head.querySelector(".cut")?.insertAdjacentHTML("beforebegin",
      '<button data-studio="widths" class="panel-launch bare" aria-label="Panels" title="Adjust side panels">' +
      Mi("controls", 17) + "</button>");
    for (const button of head.querySelectorAll(".history button")) {
      if (studio.view) button.disabled = true;
    }
    if (studio.view === "projects") renderCollectionProjects();
  };
  function togglePan() {
    studio.panMode = !studio.panMode;
    vi();
    fn();
    j("tools").querySelector("[data-studio=pan]")?.focus();
  }
  function renderCollectionModelHeading() {
    const visible = !studio.view;
    document.body.classList.toggle("collection-model", visible);
    let heading = j("collectionModelHeading");
    if (!heading) {
      heading = document.createElement("section");
      heading.id = "collectionModelHeading";
      j("stage").parentElement.prepend(heading);
    }
    heading.hidden = !visible;
    if (!visible) return;

    const pieceCount = le.b.length;
    const materials = [...new Set(le.b.map(studioMaterial))];
    const summary = [
      pieceCount + (pieceCount === 1 ? " piece" : " pieces"),
      materials.length === 1 && materials[0] !== "Unspecified" ? materials[0] : "",
    ].filter(Boolean).join(" · ");
    heading.innerHTML =
      '<div><p class="collection-model-kicker">Design / Model</p><h1>' +
      bt(le.name) +
      '</h1><p class="collection-model-summary">' +
      bt(summary) +
      '</p></div><div class="row collection-model-actions">' +
      (qe === "Design" && !Yi
        ? Le("room", "Room", "", "", "Room walls and fit", !!Fe) +
          Le("joinery", "Joinery", "", "", "Straight and pocket-hole joints", !!Fe) +
          Le("add", "Add board", "add", "main", "Add board", !!Fe)
        : "") +
      "</div>";
    const joinery = heading.querySelector('[data-a="joinery"]');
    if (joinery)
      joinery.dataset.warning = !!j("designJoints")?.querySelector(
        "[data-warning=true]",
      );
  }
  const studioModes = vi;
  vi = function () {
    if (studio.view || Fe || qe !== "Design") studio.panMode = false;
    studioModes();
    if (!studio.view && qe === "Design" && !Fe) {
      j("tools").insertAdjacentHTML(
        "afterbegin",
        `<button data-studio="pan" aria-pressed="${studio.panMode}" class="${studio.panMode ? "active" : ""}" title="Pan the view (Esc to exit)" aria-label="Pan the view">${Mi("hand", 17)}<span>Pan</span></button><i></i>`,
      );
    }
    for (const button of j("tools").querySelectorAll(
      "[data-a=measure], [data-a=grid], [data-a=snap]",
    ))
      button.setAttribute("aria-pressed", button.classList.contains("active"));
    if (!studio.view && qe === "Design" && !Fe && Yi) {
      j("modes").insertAdjacentHTML(
        "beforeend",
        '<button data-a="room" title="Room walls and fit">Room</button><button data-a="joinery" title="Straight and pocket-hole joints">Joinery</button>',
      );
    }
    renderCollectionModelHeading();
    const joinery = document.querySelector('[data-a="joinery"]');
    if (joinery)
      joinery.dataset.warning = !!j("designJoints")?.querySelector(
        "[data-warning=true]",
      );
    const assembly = j("modes").querySelector('[data-a="mode:Steps"]');
    if (assembly?.lastChild?.nodeType === Node.TEXT_NODE)
      assembly.lastChild.textContent = "Assembly";
    if (studio.view === "cuts") {
      // Planning uses the workspace navigation. Its model preview is read-only.
      j("modes").replaceChildren();
      renderCutList();
    }
    if (studio.view === "workshop") renderWorkshop();
    updateCanvasSizes();
  };
  const originalAction = gi;
  gi = function (action) {
    if (
      (action === "joinery" || action.startsWith("joinery:")) &&
      !Fe &&
      !studio.view
    ) {
      return openJointEditor(
        le,
        (joints) => {
          if (JSON.stringify(joints) === JSON.stringify(le.joints || []))
            return;
          Joints.validate({ ...le, joints });
          Jt();
          le.nextJoint = Math.max(
            le.nextJoint || 1,
            ...(le.joints || []).map((joint) => joint.id + 1),
            ...joints.map((joint) => joint.id + 1),
          );
          le.joints = joints.map((joint) => ({
            ...joint,
            ruleSource: JointReport.source(joint),
            ruleVersion: Hardware.version,
          }));
          Lt();
        },
        Number(action.split(":")[1] || 0),
      );
    }
    if (action === "jointExample" && !Fe && !studio.view) {
      const project = {
        name: "Joinery study",
        next: 4,
        links: [
          [2, 1, 2],
          [3, 1, 3],
        ],
        b: [
          on(1, "Panel", 400, 200, 19.05, 0, 9.525, -100),
          on(2, "Overlay", 400, 100, 19.05, 0, 28.575, -145),
          on(3, "Front rail", 400, 19.05, 19.05, 0, 9.525, 9.525),
        ],
      };
      project.b.forEach((piece) => (piece.material = "Oak"));
      project.joints = [
        { ...Joints.defaults(project, 2, 1, "straight"), id: 1, pilotDepth: 8 },
        {
          ...Joints.defaults(project, 1, 3, "pocket"),
          id: 2,
          offset: 80,
          count: 3,
          spacing: 120,
          flip: true,
        },
      ].map((joint) => ({
        ...joint,
        ruleSource: JointReport.source(joint),
        ruleVersion: Hardware.version,
      }));
      project.nextJoint = 3;
      Bt.at = Bt.projects.push(project) - 1;
      mh();
      return;
    }
    if (action === "room" && !Fe && !studio.view) {
      return openRoomEditor(le, (room) => {
        Jt();
        le.room = room;
        Lt();
      });
    }
    if (action === "workshop")
      return showStudio(studio.view === "workshop" ? "" : "workshop");
    if (action === "assemblyPrint") return Q_();
    if (studio.view === "cuts" && ["add", "addRod", "show"].includes(action))
      showStudio("");
    if (action === "cut")
      return showStudio(studio.view === "cuts" ? "" : "cuts");
    if (action.startsWith("mode:") && studio.view) {
      studio.view = "";
      document.body.dataset.studioView = "";
    }
    if (
      ["dismiss", "fit", "in", "out"].includes(action) ||
      action === "open" ||
      action === "save" ||
      action === "csv" ||
      action === "print" ||
      action === "keys" ||
      action === "commands" ||
      action === "projectMenu" ||
      action === "help" ||
      action === "theme" ||
      action.startsWith("mode:") ||
      !studio.view
    )
      return originalAction(action);
  };
  const resetStudio = mh;
  mh = function () {
    studio.view = "";
    studio.panMode = false;
    studio.selected = "";
    studio.workshopPiece = null;
    studio.isolateCut = false;
    studio.step = 0;
    studio.filter = "";
    document.body.dataset.studioView = "";
    resetStudio();
  };
  function drawJointSummary(results) {
    const summary = j("designJoints");
    if (summary) {
      summary.hidden = !results.length;
      summary.innerHTML = results
        .map(
          (r, index) =>
            `<button data-a="joinery:${index}" data-warning="${r.status !== "Fits"}">${JointReport.label(r.joint)} · ${bt(r.status)}</button>`,
        )
        .join("");
    }
  }
  const studioTree = Ws;
  Ws = function () {
    studioTree();
    if (qe !== "Design" || Fe) return;
    j("left").querySelector(".linkTitle").setAttribute("aria-expanded", !yl);
    const list = j("left").querySelector(".parts");
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Find a piece";
    search.setAttribute("aria-label", "Find a piece");
    search.className = "studio-search full";
    search.value = studio.filter;
    list.before(search);
    const rods = le.b.filter((piece) => piece.rod);
    if (rods.length > 1) {
      const group = document.createElement("details");
      group.className = "studio-group";
      group.open = studio.groupOpen || !!studio.filter;
      group.innerHTML =
        "<summary>Round rods <small>" + rods.length + "</small></summary>";
      const rodList = document.createElement("div");
      rodList.className = "collection-rod-list";
      group.append(rodList);
      list.append(group);
      rods.forEach((piece) =>
        rodList.append(list.querySelector('[data-a="choose:' + piece.id + '"]')),
      );
      group.ontoggle = () => {
        if (!studio.filter) studio.groupOpen = group.open;
      };
    }
    function filterRows() {
      studio.filter = search.value;
      const term = studio.filter.trim().toLowerCase();
      list.querySelectorAll(".item").forEach((row) => {
        row.hidden = !row
          .querySelector("b")
          .textContent.toLowerCase()
          .includes(term);
      });
      if (term && list.querySelector("details"))
        list.querySelector("details").open = true;
    }
    drawJointSummary(jointResults());
    search.oninput = filterRows;
    filterRows();
  };
  const studioInspector = Vd;
  Vd = function () {
    studioInspector();
    j("right")
      .querySelectorAll("#batch input, #d0, #d1, #d2")
      .forEach(measurementField);
    const piece = pn();
    if (qe !== "Design" || Fe || mt.size > 1 || !piece) return;
    const tabs = j("right").querySelector(".tabs");
    tabs.querySelectorAll("button").forEach((button, index) => {
      button.textContent = ["Geometry", "Transform", "Connections"][index];
    });
    if (Un !== "Shape") return;
    const detail = j("detail");
    const hr = piece.rod ? null : detail.querySelector("hr");
    if (hr) {
      const edges = document.createElement("details");
      edges.className = "studio-card studio-inspector";
      edges.open = studio.radiusOpen;
      edges.innerHTML = `<summary>Edges &amp; corners <small id="edgeSummary"></small></summary>`;
      edges.querySelector("small").textContent = edgeSummary(piece);
      edges.ontoggle = () => {
        studio.radiusOpen = edges.open;
      };
      while (hr.nextSibling) edges.append(hr.nextSibling);
      hr.replaceWith(edges);
    }
    const material = document.createElement("label");
    material.className = "studio-material";
    material.innerHTML =
      'Material<select id="studioMaterial">' +
      Object.keys(studio.materials)
        .map((name) => qr(name, name, studioMaterial(piece)))
        .join("") +
      "</select>";
    if (hr) detail.querySelector("details").before(material);
    else detail.append(material);
    const select = j("studioMaterial");
    const swatches = document.createElement("div");
    swatches.className = "collection-material-swatches";
    swatches.setAttribute("role", "group");
    swatches.setAttribute("aria-label", "Wood species");
    const featuredMaterials = ["Oak", "Walnut", "Maple"];
    function markSwatches() {
      for (const button of swatches.querySelectorAll("button"))
        button.setAttribute("aria-pressed", button.value === select.value);
    }
    for (const name of featuredMaterials) {
      const button = document.createElement("button");
      button.type = "button";
      button.value = name;
      button.className = "collection-swatch";
      button.dataset.material = name.toLowerCase();
      button.textContent = name;
      button.onclick = () => {
        if (select.value === name) return;
        select.value = name;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      };
      swatches.append(button);
    }
    material.after(swatches);
    markSwatches();
    select.onchange = (event) => {
      Jt();
      piece.material = event.target.value;
      markSwatches();
      renderCollectionModelHeading();
      Bn();
      $i();
    };
  };
  function updateCanvasSizes() {
    const piece = pn();
    const panel = j("studioDimensions");
    panel.hidden =
      !!studio.view ||
      qe !== "Design" ||
      !piece ||
      !xl ||
      Fe ||
      mt.size > 1 ||
      $t.has(piece.id);
    if (panel.hidden) return;
    const names = piece.rod
      ? ["Length", "Diameter"]
      : ["Length", "Width", "Thickness"];
    panel.innerHTML = names
      .map(
        (label, index) =>
          `<button data-studio="dim:${index}" aria-label="Edit ${label.toLowerCase()} of ${bt(piece.name)}"><small>${label}</small> ${piece.d[index]} mm</button>`,
      )
      .join("");
  }
  function editCanvasSize(index) {
    const piece = pn();
    const label = piece.rod && index === 1 ? "Diameter" : Ud[index];
    Xs(
      "Edit " + label.toLowerCase(),
      '<form id="studioSize"><label>' +
        label +
        ' (mm)<input id="studioSizeValue" value="' +
        piece.d[index] +
        '"></label><p class="sub">Enter millimetres, inches or feet. Example 3/4&quot;</p><div class="warn" role="alert" id="studioSizeError"></div><button class="main mt">Apply</button></form>',
    );
    const field = j("studioSizeValue");
    measurementField(field);
    field.select();
    j("studioSize").onsubmit = (event) => {
      event.preventDefault();
      const size = readMeasurement(field.value);
      if (!validSize(size)) {
        field.setAttribute("aria-invalid", "true");
        j("studioSizeError").textContent = "Enter a size from 1 to 50,000 mm.";
        return;
      }
      const dimensions = [null, null, null];
      dimensions[index] = size;
      if (piece.rod && index === 1) dimensions[2] = size;
      ns();
      Yr([piece.id], dimensions);
      updateCanvasSizes();
      j("studioDimensions")
        .querySelector('[data-studio="dim:' + index + '"]')
        ?.focus();
    };
  }
  const studioScene = Bn;
  Bn = function (fit = false) {
    studioScene(fit);
    const results = printJoints ?? (studio.view || Fe ? [] : jointResults());
    fasteners(results, Kt.children, qe, Mt + 1);
    if (qe !== "Design") {
      fn();
      return;
    }
    drawJointSummary(results);
    const opener = document.querySelector('[data-a="joinery"]');
    if (opener)
      opener.dataset.warning = results.some((r) => r.status !== "Fits");
    const selected =
      studio.view === "cuts"
        ? cutGroups().find((row) => String(row[0].id) === studio.selected) || []
        : [];
    for (const mesh of Kt.children) {
      const piece = st(mesh.userData.id);
      if (!piece || Fe) continue;
      if (studio.view === "cuts") {
        const active = selected.includes(piece);
        mesh.material.color.setHex(active ? 0xff9b52 : 0xe2d8ca);
        mesh.material.transparent = !active;
        mesh.material.opacity = active ? 1 : 0.28;
        mesh.material.depthWrite = active;
        mesh.castShadow = active;
        for (const edge of mesh.children) edge.visible = active;
      } else if (mesh.material.map) {
        mesh.material.color.setHex(studio.materials[studioMaterial(piece)]);
      }
    }
    fn();
  };
  Tl.push(
    ["Project", "jointExample", "New joinery example", "", "project"],
    ["Project", "joinery", "Joinery · screws and drilling", "", "link"],
    ["Project", "room", "Room walls and fit", "", "grid"],
    ["Project", "workshop", "Workshop mode", "W", "list"],
    ["Project", "assemblyPrint", "Print assembly guide", "", "step"],
  );
  updatePanelButtons();
  // Handles project the selected piece's local axes onto the canvas.
  // Dragging previews the size; releasing delegates to the same checks as typed edits.
  let studioResize = null;
  const studioOverlay = J_;
  J_ = function (width, height) {
    studioOverlay(width, height);
    const layer = j("studioHandles");
    layer.hidden = studio.panMode;
    if (studioResize) return;
    layer.replaceChildren();
    const piece = pn();
    if (
      studio.view ||
      qe !== "Design" ||
      !xl ||
      Fe ||
      yt ||
      mt.size > 1 ||
      !piece ||
      $t.has(piece.id)
    )
      return;
    const mesh = Kt.children.find((item) => item.userData.id === piece.id);
    if (!mesh) return;
    const project = (vector) => {
      const p = vector
        .applyQuaternion(mesh.quaternion)
        .add(mesh.position)
        .project(bn);
      return [((1 + p.x) * width) / 2, ((1 - p.y) * height) / 2];
    };
    const centre = project(at());
    const axes = piece.rod ? [0, 2] : [0, 2, 1];
    const names = piece.rod
      ? ["Length", "Diameter"]
      : ["Length", "Width", "Thickness"];
    axes.forEach((axis, index) => {
      const [x, y] = project(at().setComponent(axis, piece.d[index] / 2));
      const magnitude = (x - centre[0]) ** 2 + (y - centre[1]) ** 2;
      if (
        magnitude < 625 ||
        x < 16 ||
        x > width - 16 ||
        y < 76 ||
        y > height - 114
      )
        return;
      const handle = document.createElement("span");
      handle.className = "studio-handle";
      handle.title = "Drag to resize " + names[index].toLowerCase();
      handle.setAttribute("aria-hidden", "true");
      handle.style.left = x + "px";
      handle.style.top = y + "px";
      const label = document.createElement("output");
      label.hidden = true;
      handle.append(label);
      let proposed = piece.d[index];
      const end = (event, commit) => {
        if (studioResize !== handle) return;
        studioResize = null;
        if (commit && proposed !== piece.d[index]) {
          const sizes = [null, null, null];
          sizes[index] = proposed;
          if (piece.rod && index === 1) sizes[2] = proposed;
          Yr([piece.id], sizes);
          updateCanvasSizes();
        }
        fn();
      };
      handle.onpointerdown = (event) => {
        if (event.button !== 0 || studioResize) return;
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
        studioResize = handle;
        label.value = proposed + " mm";
        label.hidden = false;
        const startX = event.clientX;
        const startY = event.clientY;
        handle.onpointermove = (move) => {
          const delta =
            ((move.clientX - startX) * (x - centre[0]) +
              (move.clientY - startY) * (y - centre[1])) /
            magnitude;
          const bounded = Math.max(
            1,
            Math.min(50000, (1 + delta) * piece.d[index]),
          );
          proposed = Math.round(bounded * (_l ? 1 : 10)) / (_l ? 1 : 10);
          label.value = proposed + " mm";
        };
      };
      handle.onpointerup = (event) => end(event, true);
      handle.onpointercancel = (event) => end(event, false);
      handle.onlostpointercapture = (event) => end(event, false);
      layer.append(handle);
    });
  };
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && studioResize) {
        event.stopImmediatePropagation();
        studioResize.onpointercancel(event);
      }
    },
    true,
  );

  na();
})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
