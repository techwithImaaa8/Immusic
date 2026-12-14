// Divide and conquer: pecah dua, urutkan tiap bagian, lalu gabungkan.
export function mergeSort(items, cmp, trace) {
  const a = [...items];
  (function sort(lo, hi) {
    if (hi - lo < 2) return;
    const mid = (lo + hi) >> 1;
    sort(lo, mid); sort(mid, hi);
    const left = a.slice(lo, mid), right = a.slice(mid, hi);
    const out = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      trace.count++;
      out.push(cmp(left[i], right[j]) <= 0 ? left[i++] : right[j++]);
    }
    a.splice(lo, hi - lo, ...out, ...left.slice(i), ...right.slice(j));
    trace.step([...a], lo, hi, `Gabung posisi ${lo + 1}–${hi}`);
  })(0, a.length);
  return a;
}

// Decrease and conquer (kurangi satu): sisipkan elemen ke bagian yang sudah urut.
export function insertionSort(items, cmp, trace) {
  const a = [...items];
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    let j = i - 1;
    while (j >= 0) {
      trace.count++;
      if (cmp(a[j], x) <= 0) break;
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = x;
    trace.step([...a], 0, i + 1, `Sisipkan “${x.title}”`);
  }
  return a;
}

// Decrease and conquer (kurangi setengah): cari posisi pertama yang cocok.
export function binarySearchPrefix(sorted, prefix, trace) {
  const p = prefix.toLowerCase();
  let lo = 0, hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    trace.count++;
    trace.step(sorted, lo, hi, `Cek tengah: “${sorted[mid].title}”`);
    if (sorted[mid].title.toLowerCase() < p) lo = mid + 1;
    else hi = mid;
  }
  const found = [];
  while (lo < sorted.length && sorted[lo].title.toLowerCase().startsWith(p)) found.push(sorted[lo++]);
  return found;
}
