// Bahan Pengajaran Terbina (Sedia Cetak & Interaktif) untuk Minggu 1–15
// Menggantikan keperluan menjana bahan di Google Docs, Canva, Kahoot, atau Desmos.

window.WEEK_MATERIALS = {
  1: {
    title: "Kad Rujukan Istilah, Kad Susun Sebutan & Kuiz Diagnostik 5 Soalan",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Kad Rujukan Istilah (Saiz Kad 10×7 cm — Sedia Cetak &amp; Potong)</h4>
        <div class="card-cut-grid">
          <div class="cut-card">
            <span class="cut-badge">Istilah 1</span>
            <h5>Pembolehubah (Variable)</h5>
            <p>Simbol atau huruf yang mewakili nilai yang boleh berubah.</p>
            <p class="cut-ex">Contoh: <em>x, y, a, p, L</em> dalam 4<em>p</em> + 10</p>
          </div>
          <div class="cut-card">
            <span class="cut-badge">Istilah 2</span>
            <h5>Pekali (Coefficient)</h5>
            <p>Nombor yang didarabkan di hadapan pembolehubah.</p>
            <p class="cut-ex">Contoh: Pekali <em>x</em> dalam 7<em>x</em> − 4<em>y</em> ialah <strong>7</strong></p>
          </div>
          <div class="cut-card">
            <span class="cut-badge">Istilah 3</span>
            <h5>Pemalar (Constant)</h5>
            <p>Nombor tetap yang tidak mempunyai pembolehubah.</p>
            <p class="cut-ex">Contoh: Dalam 6<em>p</em> + 10, pemalar ialah <strong>10</strong></p>
          </div>
          <div class="cut-card">
            <span class="cut-badge">Istilah 4</span>
            <h5>Sebutan Serupa (Like Terms)</h5>
            <p>Sebutan dengan pembolehubah dan kuasa yang sama tepat.</p>
            <p class="cut-ex">Serupa: 5<em>a</em> &amp; 3<em>a</em> · Tidak serupa: 4<em>ab</em> &amp; 4<em>a</em></p>
          </div>
        </div>
      </div>
      <div class="mat-section">
        <h4>2. Set Kad Susun Sebutan (Potong &amp; Kumpulkan Sebutan Serupa)</h4>
        <div class="token-grid">
          <span class="token-card">5<em>a</em></span>
          <span class="token-card">−2<em>b</em></span>
          <span class="token-card">3<em>a</em></span>
          <span class="token-card">7<em>b</em></span>
          <span class="token-card">4<em>ab</em></span>
          <span class="token-card">−4<em>a</em></span>
          <span class="token-card">6<em>x</em></span>
          <span class="token-card">−4<em>y</em></span>
          <span class="token-card"><em>x</em></span>
          <span class="token-card">2<em>x</em>²</span>
          <span class="token-card">−<em>x</em>²</span>
          <span class="token-card">10</span>
        </div>
      </div>
    `,
    quiz: [
      { q: "Permudahkan: 5a − 2b + 3a + 7b", options: ["8a + 5b", "8a − 9b", "13ab", "2a + 5b"], correct: 0 },
      { q: "Apakah pekali bagi x dalam 6x − 4y + x?", options: ["6", "7", "−4", "1"], correct: 1 },
      { q: "Kira: 8 − 2(3 + 1)", options: ["24", "1", "0", "4"], correct: 2 },
      { q: "Kira: −(2x − 3) + 4", options: ["−2x + 1", "−2x + 7", "2x + 7", "−2x − 7"], correct: 1 },
      { q: "Adakah 4ab dan 4a sebutan serupa?", options: ["Ya, kedua-duanya ada 4a", "Tidak, pembolehubahnya berbeza (ab ≠ a)"], correct: 1 }
    ]
  },

  2: {
    title: "Lembaran Jadual 2×2 Kembangan, Kad Salah vs Betul & Plotter Graf",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Lembaran Kerja Jadual 2×2 (Kaedah Kotak)</h4>
        <div class="grid-2">
          <div class="box-grid-wrap">
            <p><strong>Contoh Terpimpin: (2<em>x</em> − 1)(<em>x</em> + 4)</strong></p>
            <table class="box-table">
              <tr><th>×</th><th><em>x</em></th><th>+4</th></tr>
              <tr><th>2<em>x</em></th><td>2<em>x</em>²</td><td>+8<em>x</em></td></tr>
              <tr><th>−1</th><td>−<em>x</em></td><td>−4</td></tr>
            </table>
            <p class="note-text">Hasil: 2<em>x</em>² + 8<em>x</em> − <em>x</em> − 4 = <strong>2<em>x</em>² + 7<em>x</em> − 4</strong></p>
          </div>
          <div class="box-grid-wrap">
            <p><strong>Latihan Kumpulan: (3<em>x</em> + 2)(<em>x</em> − 5)</strong></p>
            <table class="box-table">
              <tr><th>×</th><th><em>x</em></th><th>−5</th></tr>
              <tr><th>3<em>x</em></th><td>&nbsp;</td><td>&nbsp;</td></tr>
              <tr><th>+2</th><td>&nbsp;</td><td>&nbsp;</td></tr>
            </table>
            <p class="note-text">Hasil: _________________________</p>
          </div>
        </div>
      </div>
      <div class="mat-section">
        <h4>2. Kad Semakan: Mengapa (<em>a</em> + <em>b</em>)² ≠ <em>a</em>² + <em>b</em>²?</h4>
        <div class="compare-grid">
          <div class="compare-box compare-wrong">
            <span class="compare-label" style="color:var(--danger);">✗ Salah</span>
            (<em>a</em> + <em>b</em>)² = <em>a</em>² + <em>b</em>²<br>Uji <em>a</em>=1, <em>b</em>=1: (1+1)² = 4 ≠ 1²+1² = 2
          </div>
          <div class="compare-box compare-right">
            <span class="compare-label" style="color:var(--success);">✓ Betul</span>
            (<em>a</em> + <em>b</em>)² = (<em>a</em>+<em>b</em>)(<em>a</em>+<em>b</em>) = <em>a</em>² + 2<em>ab</em> + <em>b</em>²<br>Uji <em>a</em>=1, <em>b</em>=1: 1 + 2(1)(1) + 1 = 4 ✓
          </div>
        </div>
      </div>
    `
  },

  3: {
    title: "Kad Pemfaktoran (Padankan), Visual Timbangan & Kuiz 5 Soalan",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Set Kad Pemfaktoran (Potong &amp; Padankan Pasangan)</h4>
        <div class="card-cut-grid">
          <div class="cut-card"><strong>5<em>x</em> + 15</strong><hr>5(<em>x</em> + 3)</div>
          <div class="cut-card"><strong><em>x</em>² − 9</strong><hr>(<em>x</em> − 3)(<em>x</em> + 3)</div>
          <div class="cut-card"><strong><em>x</em>² + 7<em>x</em> + 12</strong><hr>(<em>x</em> + 3)(<em>x</em> + 4)</div>
          <div class="cut-card"><strong>6<em>x</em>² − 9<em>x</em></strong><hr>3<em>x</em>(2<em>x</em> − 3)</div>
          <div class="cut-card"><strong>4<em>y</em>² − 25</strong><hr>(2<em>y</em> − 5)(2<em>y</em> + 5)</div>
          <div class="cut-card"><strong><em>x</em>² − 16</strong><hr>(<em>x</em> − 4)(<em>x</em> + 4)</div>
        </div>
      </div>
      <div class="mat-section">
        <h4>2. Visual Timbangan Persamaan: 3<em>y</em> − 7 = 14</h4>
        <div class="compare-grid">
          <div class="compare-box compare-wrong">
            <span class="compare-label" style="color:var(--danger);">✗ Tidak Seimbang</span>
            3<em>y</em> − 7 = 14 ⇒ 3<em>y</em> = 14 − 7 (Salah tanda!)
          </div>
          <div class="compare-box compare-right">
            <span class="compare-label" style="color:var(--success);">✓ Seimbang (+7 kedua-dua sisi)</span>
            3<em>y</em> − 7 <strong>+ 7</strong> = 14 <strong>+ 7</strong> ⇒ 3<em>y</em> = 21 ⇒ <strong><em>y</em> = 7</strong>
          </div>
        </div>
      </div>
    `,
    quiz: [
      { q: "Faktorkan: 5x + 15", options: ["5(x + 3)", "5(x + 15)", "x(5 + 15)", "5x(1 + 3)"], correct: 0 },
      { q: "Faktorkan: x² − 9", options: ["(x − 9)(x + 1)", "(x − 3)²", "(x − 3)(x + 3)", "(x + 3)²"], correct: 2 },
      { q: "Faktorkan sepenuhnya: 6x² − 9x", options: ["3(2x² − 3x)", "x(6x − 9)", "3x(2x − 3)", "6x(x − 3)"], correct: 2 },
      { q: "Selesaikan: 3(x − 2) = 12", options: ["x = 2", "x = 4", "x = 6", "x = 14/3"], correct: 2 },
      { q: "Jika 3y − 7 = 14, apakah nilai y?", options: ["7/3", "4", "7", "21"], correct: 2 }
    ]
  },

  4: {
    title: "Jadual Kerja a, b, c & Plotter Paksi-x Kuadratik Terbina",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Jadual Kerja Kenal Pasti <em>a</em>, <em>b</em>, <em>c</em> (Sebelum Guna Formula Kuadratik)</h4>
        <p class="note-text" style="margin-bottom:0.5rem;">Peringatan: Masukkan <strong>nombor sahaja</strong> untuk <em>a, b, c</em>. Jangan masukkan huruf <em>x</em>!</p>
        <table class="data-table">
          <thead><tr><th>Persamaan (<em>ax</em>² + <em>bx</em> + <em>c</em> = 0)</th><th><em>a</em></th><th><em>b</em></th><th><em>c</em></th><th>Punca (<em>x</em>)</th></tr></thead>
          <tbody>
            <tr><td><em>x</em>² − 5<em>x</em> + 6 = 0</td><td>1</td><td>−5</td><td>6</td><td>2, 3</td></tr>
            <tr><td>2<em>x</em>² − 3<em>x</em> − 2 = 0</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
            <tr><td><em>x</em>² + 2<em>x</em> − 4 = 0</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
            <tr><td><em>x</em>² + 3<em>x</em> − 2 = 0</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
          </tbody>
        </table>
      </div>
    `,
    interactiveWidget: "quadratic-plotter"
  },

  5: {
    title: "Kad Formula Kejuruteraan (Transposisi) Sedia Cetak",
    printableHtml: `
      <div class="mat-section">
        <h4>Kad Formula Kejuruteraan (Latihan Tukar Subjek)</h4>
        <div class="card-cut-grid">
          <div class="cut-card"><strong>Kinematik</strong><br><em>v</em> = <em>u</em> + <em>at</em><br><span class="muted">Subjek <em>t</em>:</span> <em>t</em> = (<em>v</em> − <em>u</em>)/<em>a</em></div>
          <div class="cut-card"><strong>Geometri</strong><br><em>A</em> = ½<em>bh</em><br><span class="muted">Subjek <em>h</em>:</span> <em>h</em> = 2<em>A</em>/<em>b</em></div>
          <div class="cut-card"><strong>Hukum Ohm</strong><br><em>V</em> = <em>IR</em><br><span class="muted">Subjek <em>I</em>:</span> <em>I</em> = <em>V</em>/<em>R</em></div>
          <div class="cut-card"><strong>Persamaan Garis</strong><br><em>y</em> = <em>mx</em> + <em>c</em><br><span class="muted">Subjek <em>x</em>:</span> <em>x</em> = (<em>y</em> − <em>c</em>)/<em>m</em></div>
        </div>
      </div>
    `
  },

  6: {
    title: "Lembaran Jadual Pendaraban Polinomial & Templat Pecahan Separa",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Lembaran Jadual Pendaraban Polinomial: (<em>x</em>² + 3<em>x</em>)(<em>x</em> − 2)</h4>
        <table class="box-table" style="max-width:420px;">
          <tr><th>×</th><th><em>x</em>²</th><th>+3<em>x</em></th></tr>
          <tr><th><em>x</em></th><td><em>x</em>³</td><td>+3<em>x</em>²</td></tr>
          <tr><th>−2</th><td>−2<em>x</em>²</td><td>−6<em>x</em></td></tr>
        </table>
        <p class="note-text">Jumlahkan semua sel: <em>x</em>³ + (3<em>x</em>² − 2<em>x</em>²) − 6<em>x</em> = <strong><em>x</em>³ + <em>x</em>² − 6<em>x</em></strong></p>
      </div>
      <div class="mat-section">
        <h4>2. Templat Kerja Pecahan Separa (Faktor Linear)</h4>
        <div class="callout callout-info">
          <strong>Langkah:</strong><br>
          1. Tulis: <sup>(<em>x</em> + 5)</sup>&frasl;<sub>(<em>x</em>+1)(<em>x</em>+2)</sub> = <sup><em>A</em></sup>&frasl;<sub>(<em>x</em>+1)</sub> + <sup><em>B</em></sup>&frasl;<sub>(<em>x</em>+2)</sub><br>
          2. Darab kedua-dua sisi dengan (<em>x</em>+1)(<em>x</em>+2): <em>x</em> + 5 = <em>A</em>(<em>x</em> + 2) + <em>B</em>(<em>x</em> + 1)<br>
          3. Ganti <em>x</em> = −1 ⇒ 4 = <em>A</em>(1) ⇒ <strong><em>A</em> = 4</strong> · Ganti <em>x</em> = −2 ⇒ 3 = <em>B</em>(−1) ⇒ <strong><em>B</em> = −3</strong>
        </div>
      </div>
    `
  },

  7: {
    title: "Bukti Visual Segitiga 3-4-5 & Jadual Ukuran Objek Sedia Cetak",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Rajah Segitiga Bersudut Tegak 3-4-5 (Teorem Pythagoras: <em>a</em>² + <em>b</em>² = <em>c</em>²)</h4>
        <div class="svg-wrap">
          <svg viewBox="0 0 320 190" width="320" height="190" role="img" aria-label="Segitiga bersudut tegak 3, 4, 5">
            <polygon points="50,150 210,150 50,30" fill="rgba(29,78,216,0.12)" stroke="var(--primary)" stroke-width="2.5"/>
            <rect x="50" y="135" width="15" height="15" fill="none" stroke="var(--primary)" stroke-width="1.5"/>
            <text x="125" y="170" fill="currentColor" font-size="14" font-weight="bold">b = 4 cm</text>
            <text x="10" y="95" fill="currentColor" font-size="14" font-weight="bold">a = 3</text>
            <text x="140" y="80" fill="var(--danger)" font-size="14" font-weight="bold">c = √(3²+4²) = 5 cm</text>
          </svg>
        </div>
      </div>
    `
  },

  8: {
    title: "Rajah SOH-CAH-TOA & Panduan Kalkulator DEG (sin vs sin⁻¹)",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Rajah Label Sisi &amp; Nisbah Trigonometri (SOH-CAH-TOA)</h4>
        <div class="grid-2">
          <div class="svg-wrap">
            <svg viewBox="0 0 300 180" width="300" height="180" role="img" aria-label="Segitiga SOH CAH TOA">
              <polygon points="40,145 240,145 240,40" fill="rgba(21,128,61,0.1)" stroke="var(--success)" stroke-width="2.5"/>
              <rect x="226" y="131" width="14" height="14" fill="none" stroke="var(--success)" stroke-width="1.5"/>
              <text x="72" y="136" fill="var(--primary)" font-size="14" font-weight="bold">θ</text>
              <text x="110" y="165" fill="currentColor" font-size="13">Bersebelahan (Adj)</text>
              <text x="246" y="98" fill="currentColor" font-size="13">Bertentangan</text>
              <text x="246" y="114" fill="currentColor" font-size="13">(Opp)</text>
              <text x="95" y="80" fill="var(--danger)" font-size="13" font-weight="bold">Hipotenus (Hyp)</text>
            </svg>
          </div>
          <div class="callout callout-warning" style="margin:0;">
            <strong>Panduan Kalkulator (Pastikan Mod DEG!):</strong>
            <ul class="bullet-list">
              <li><strong>Diberi sudut, cari nisbah:</strong> Tekan <code>sin(30)</code> = 0.5</li>
              <li><strong>Diberi nisbah, cari sudut:</strong> Tekan <code>SHIFT + sin</code> → <code>sin⁻¹(0.7354)</code> = <strong>47.34°</strong></li>
              <li><em>Jangan tekan sin(0.7354)!</em></li>
            </ul>
          </div>
        </div>
      </div>
    `
  },

  9: {
    title: "Carta Kuadran ALL-SIN-TAN-COS & Plotter Graf Trigonometri Terbina",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Carta Kuadran ALL-SIN-TAN-COS (0° ≤ θ ≤ 360°)</h4>
        <div class="quadrant-grid">
          <div class="quad-box"><strong>Kuadran II (90°–180°)</strong><br><span class="badge badge-success">SIN (+)</span><br>θ = 180° − α</div>
          <div class="quad-box"><strong>Kuadran I (0°–90°)</strong><br><span class="badge badge-success">ALL (+)</span><br>θ = α</div>
          <div class="quad-box"><strong>Kuadran III (180°–270°)</strong><br><span class="badge badge-success">TAN (+)</span><br>θ = 180° + α</div>
          <div class="quad-box"><strong>Kuadran IV (270°–360°)</strong><br><span class="badge badge-success">COS (+)</span><br>θ = 360° − α</div>
        </div>
      </div>
    `,
    interactiveWidget: "trig-plotter"
  },

  10: {
    title: "Kad Soalan Semakan Kumpulan & Borang Refleksi Pelajar",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Kad Soalan Semakan Kumpulan (4 Kumpulan)</h4>
        <div class="card-cut-grid">
          <div class="cut-card"><strong>Kumpulan 1 (Operasi)</strong><br>(<em>x</em> + 2<em>y</em>) + (6<em>x</em> − 5<em>y</em>)</div>
          <div class="cut-card"><strong>Kumpulan 2 (Kuadratik)</strong><br><em>x</em>² + 3<em>x</em> − 2 = 0</div>
          <div class="cut-card"><strong>Kumpulan 3 (Polinomial)</strong><br>(5<em>x</em>⁴ + 3<em>x</em>³ + <em>x</em>² + 1)(<em>x</em>³ + 7<em>x</em>)</div>
          <div class="cut-card"><strong>Kumpulan 4 (Trigonometri)</strong><br>sin θ = 0.7354, cari θ (°)</div>
        </div>
      </div>
      <div class="mat-section">
        <h4>2. Slip Refleksi Selepas Test 1</h4>
        <div class="cut-card">
          <p><strong>Nama:</strong> _______________________ · <strong>Markah Test 1:</strong> ___ / 30</p>
          <p>1. Satu perkara yang saya faham: _______________________________________</p>
          <p>2. Satu kesilapan yang saya masih keliru: _________________________________</p>
        </div>
      </div>
    `
  },

  11: {
    title: "Carta Keputusan: Bila Guna Petua Sinus vs Petua Kosinus",
    printableHtml: `
      <div class="mat-section">
        <h4>Carta Keputusan Penyelesaian Segitiga Oblik</h4>
        <div class="grid-2">
          <div class="callout callout-info" style="margin:0;">
            <strong>Guna PETUA SINUS apabila ada:</strong>
            <ul class="bullet-list">
              <li>2 sudut + 1 sisi, ATAU</li>
              <li>2 sisi + 1 sudut bertentangan dengan salah satu sisi.</li>
            </ul>
            <p class="math" style="margin-bottom:0;"><strong>Formula:</strong> <sup><em>a</em></sup>&frasl;<sub>sin <em>A</em></sub> = <sup><em>b</em></sup>&frasl;<sub>sin <em>B</em></sub> = <sup><em>c</em></sup>&frasl;<sub>sin <em>C</em></sub></p>
          </div>
          <div class="callout callout-warning" style="margin:0;">
            <strong>Guna PETUA KOSINUS apabila ada:</strong>
            <ul class="bullet-list">
              <li>2 sisi + 1 sudut terangkum (di antara 2 sisi itu), ATAU</li>
              <li>3 sisi (untuk cari sudut).</li>
            </ul>
            <p class="math" style="margin-bottom:0;"><strong>Formula:</strong> <em>c</em>² = <em>a</em>² + <em>b</em>² − 2<em>ab</em> cos <em>C</em><br><strong>Luas:</strong> ½ <em>ab</em> sin <em>C</em></p>
          </div>
        </div>
      </div>
    `
  },

  12: {
    title: "Kad Formula Pepejal, Ukuran Membulat & Peringatan Jejari",
    printableHtml: `
      <div class="mat-section">
        <h4>Kad Rujukan Geometri &amp; Ukuran Membulat</h4>
        <div class="callout callout-danger"><strong>PENTING:</strong> Jika diberi diameter (<em>d</em>), kira <strong><em>r</em> = <em>d</em> ÷ 2</strong> dahulu!</div>
        <div class="card-cut-grid">
          <div class="cut-card"><strong>Silinder</strong><br>Isipadu: <em>V</em> = π<em>r</em>²<em>h</em><br>Luas Permukaan: <em>A</em> = 2π<em>r</em>² + 2π<em>rh</em></div>
          <div class="cut-card"><strong>Sfera</strong><br>Isipadu: <em>V</em> = ⁴⁄₃ π<em>r</em>³<br>Luas Permukaan: <em>A</em> = 4π<em>r</em>²</div>
          <div class="cut-card"><strong>Panjang Lengkok</strong><br><em>s</em> = <em>r</em>θ (θ dalam radian)</div>
          <div class="cut-card"><strong>Luas Sektor</strong><br><em>A</em> = ½ <em>r</em>²θ (θ dalam radian)</div>
        </div>
      </div>
    `
  },

  13: {
    title: "Kad Hukum Indeks & Hukum Logaritma Sedia Cetak",
    printableHtml: `
      <div class="mat-section">
        <h4>Kad Imbasan Hukum Indeks &amp; Logaritma</h4>
        <div class="grid-2">
          <div class="cut-card">
            <strong>Hukum Indeks</strong>
            <ul class="bullet-list">
              <li><em>a</em>ᵐ × <em>a</em>ⁿ = <em>a</em>ᵐ⁺ⁿ</li>
              <li><em>a</em>ᵐ ÷ <em>a</em>ⁿ = <em>a</em>ᵐ⁻ⁿ</li>
              <li>(<em>a</em>ᵐ)ⁿ = <em>a</em>ᵐⁿ</li>
              <li><em>a</em>⁰ = 1 · <em>a</em>⁻ⁿ = 1/<em>a</em>ⁿ</li>
            </ul>
          </div>
          <div class="cut-card">
            <strong>Hukum Logaritma</strong>
            <ul class="bullet-list">
              <li>logₐ(<em>MN</em>) = logₐ <em>M</em> + logₐ <em>N</em></li>
              <li>logₐ(<em>M</em>/<em>N</em>) = logₐ <em>M</em> − logₐ <em>N</em></li>
              <li>logₐ(<em>M</em>ᵏ) = <em>k</em> logₐ <em>M</em></li>
              <li>logₐ <em>a</em> = 1 · logₐ 1 = 0</li>
            </ul>
          </div>
        </div>
      </div>
    `
  },

  14: {
    title: "Kad Penukaran Bentuk Indeks ↔ Log & Jadual Kitaran Kuasa i",
    printableHtml: `
      <div class="mat-section">
        <h4>1. Kad Penukaran Bentuk: <em>y</em> = <em>a</em>ˣ ⇔ <em>x</em> = logₐ <em>y</em></h4>
        <div class="callout callout-info">
          Contoh: <strong>3⁵ = <em>y</em></strong> ⇔ <strong>log₃ <em>y</em> = 5</strong> (Asas 3 kekal sebagai asas log!).
        </div>
        <h4>2. Jadual Kitaran Kuasa <em>i</em> (<em>i</em> = √−1)</h4>
        <table class="data-table">
          <thead><tr><th>Baki <em>n</em> ÷ 4</th><th>Kuasa Asas</th><th>Nilai</th><th>Contoh</th></tr></thead>
          <tbody>
            <tr><td>Baki 1</td><td><em>i</em>¹</td><td><strong><em>i</em></strong></td><td><em>i</em>⁵ = <em>i</em></td></tr>
            <tr><td>Baki 2</td><td><em>i</em>²</td><td><strong>−1</strong></td><td><em>i</em>²² = <em>i</em>² = <strong>−1</strong></td></tr>
            <tr><td>Baki 3</td><td><em>i</em>³</td><td><strong>−<em>i</em></strong></td><td><em>i</em>⁷ = <em>i</em>³ = <strong>−<em>i</em></strong></td></tr>
            <tr><td>Baki 0 (habis bahagi)</td><td><em>i</em>⁴</td><td><strong>1</strong></td><td><em>i</em>⁸ = 1</td></tr>
          </tbody>
        </table>
      </div>
    `
  },

  15: {
    title: "Plotter Satah Argand Interaktif & Kad De Moivre (Pembetulan Rasmi)",
    printableHtml: `
      <div class="mat-section">
        <h4>Kad Bentuk Polar &amp; Teorem De Moivre (Pembetulan Silibus)</h4>
        <div class="callout callout-warning">
          <strong>Pembetulan Silibus 5.3:</strong> Bentuk standard ialah <strong><em>z</em> = <em>r</em>(cos θ + <em>i</em> sin θ)</strong> (bukan <em>r</em>(sin θ + <em>i</em> cos θ)).<br>
          <strong>Modulus:</strong> <em>r</em> = √(<em>a</em>² + <em>b</em>²) · <strong>De Moivre:</strong> <em>z</em>ⁿ = <em>r</em>ⁿ(cos <em>n</em>θ + <em>i</em> sin <em>n</em>θ)
        </div>
      </div>
    `,
    interactiveWidget: "argand-plotter"
  }
};
