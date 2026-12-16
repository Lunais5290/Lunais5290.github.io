const A = [
  0, 1, 11, 98, 722, 6811, 10895, 38800,
  103626, 176435, 481072, 1762331, 2736570, 4567544, 7249845,
  10072158, 13227454, 18213372, 21708157, 27928862, 33003521, 38884968, 44555389,
  50010134, 56097098, 61939420, 68735305, 74804437, 80075097, 88335010, 97188304,
  108865098, 124235134, 139022022, 153141713, 164383579, 172811822, 190890054,
  200312795, 216014469, 237070344, 253638253, 283156154,
  305326650, 320201429, 338951423, 355174198, 378180071,
  409582632, 429309719, 452223522, 475275644,
  506667054, 526213934, 539896788, 563821400, 585270478,
  601099674, 654435948, 675474214,
  705132497, 728489745, 758804471,
  804685868, 831905815, 854817547, 873388121, 890422132,
  901708143, 916811461, 927752382, 940321196, 956651071,
  971808152, 980810190, 992269817, 1000000000
];

const B = [
  0, 0, 1, 18, 138, 1306, 2088, 7430,
  19788, 33584, 90368, 314035, 469769, 734958, 1072189,
  1377288, 1673153, 2069262, 2307829, 2674151, 2930773, 3192243, 3415433,
  3608553, 3803519, 3973632, 4153944, 4301402, 4420489, 4592617, 4760255,
  4959128, 5189494, 5383979, 5549496, 5669391, 5753230, 5917812,
  5996301, 6117425, 6263291, 6366558, 6529346,
  6636384, 6701868, 6777941, 6838469, 6916726,
  7010824, 7063279, 7118453, 7168292,
  7227955, 7260780, 7281943, 7315613, 7342448,
  7360370, 7410236, 7425915,
  7444661, 7456917, 7469885,
  7484060, 7489852, 7493467, 7495669, 7497193,
  7497974, 7498772, 7499196, 7499546, 7499826,
  7499952, 7499984, 7499999, 7500000
];

function alg(x) {
  if (992269817 < x && x < 1000000000) x = 992269817;
  if (1000000000 <= x) x = 1000000000;

  const n = A.length;
  let h = [], a = [], l = [], mu = [], z = [], b = [], c = [], d = [];

  for (let i = 0; i < n - 1; i++) h[i] = A[i + 1] - A[i];
  for (let i = 1; i < n - 1; i++)
    a[i] = (3 / h[i]) * (B[i + 1] - B[i]) - (3 / h[i - 1]) * (B[i] - B[i - 1]);

  l[0] = 1; mu[0] = 0; z[0] = 0;
  for (let i = 1; i < n - 1; i++) {
    l[i] = 2 * (A[i + 1] - A[i - 1]) - h[i - 1] * mu[i - 1];
    mu[i] = h[i] / l[i];
    z[i] = (a[i] - h[i - 1] * z[i - 1]) / l[i];
  }
  l[n - 1] = 1; z[n - 1] = 0; c[n - 1] = 0;

  for (let j = n - 2; j >= 0; j--) {
    c[j] = z[j] - mu[j] * c[j + 1];
    b[j] = (B[j + 1] - B[j]) / h[j] - h[j] * (c[j + 1] + 2 * c[j]) / 3;
    d[j] = (c[j + 1] - c[j]) / (3 * h[j]);
  }

  let i = n - 2;
  for (let j = 0; j < n - 1; j++) {
    if (x >= A[j] && x <= A[j + 1]) {
      i = j;
      break;
    }
  }

  let dx = x - A[i];
  return B[i] + b[i] * dx + c[i] * dx * dx + d[i] * dx * dx * dx;
}

function calculatescore() {
  const overdamageLimit = Number(document.getElementById("overdamage-limit").value) || 2;
  const mode = document.getElementById("mode").value;
  const decrease = Number(document.getElementById("decreasescore").value) || 0;
  let total = 0;

  for (let i = 1; i <= 5; i++) {
    const rawInput = parseFloat(document.getElementById(`area${i}`).value);
    if (isNaN(rawInput)) continue;

    const convertedInput = mode === "oku"
      ? rawInput * 100000000
      : mode === "man"
        ? rawInput * 10000
        : rawInput;
    const input = convertedInput / overdamageLimit;
    const base = (i === 5) ? 32500000 : 27500000;
    const add = alg(input);
    const score = Math.round(base + add);

    document.getElementById(`out${i}`).innerText = `→ ${score.toLocaleString()}`;
    total += score;
  }

  total = total - decrease;

  document.getElementById("outputscore").innerText = `合計スコア：${total.toLocaleString()}`;
}
