# VirtualDataGrid v3.0

VirtualDataGrid harici kütüphane bağımlılığı bulunmayan, binlerce kayıttan oluşan veri setlerini, sabit satır yüksekliği ve sanal kaydırma (virtual scrolling) tekniğiyle yüksek performansta listeleyen tablo bileşenidir. 

[Demo](https://novaa-git.github.io/VirtualDataGrid/)


> 🌐 **[Read in English (README.en.md)](./README.en.md)**

---

## 1. Modüler Dosya Yapısı ve Yükleme Sırası

Bileşen, bakım kolaylığı amacıyla 4 bağımsız modüle ayrılmıştır ve global `window.VDGInternal` isim alanı üzerinden haberleşir. HTML sayfasında **belirtilen sırayla** yüklenmelidir:

| Dosya | Sorumluluk Alanı | Yükleme Sırası |
| :--- | :--- | :--- |
| `vdg-styles.js` | Hazır temalar (`light`, `dark`, `emerald`, `purple`) ve dinamik CSS enjeksiyonu | **1.** (İlk sırada) |
| `vdg-data.js` | Arama filtreleme, Türkçe duyarlı sıralama, sayfalama ve CSV dışa aktarma | **2.** |
| `vdg-renderer.js` | DOM iskeleti, sürükle-bırak başlıklar, sütun boyutlandırma ve sanal satır çizimi | **3.** |
| `vdg-core.js` | `VirtualDataGrid` ana sınıfı, durum yönetimi, klavye kısayolları ve Public API | **4.** (En son) |

---

## 2. Hızlı Başlangıç

```html
<!-- 1. Tablo Konteyneri -->
<div id="gridContainer"></div>

<!-- 2. Modüllerin Sıralı Yüklenmesi -->
<script src="vdg-styles.js"></script>
<script src="vdg-data.js"></script>
<script src="vdg-renderer.js"></script>
<script src="vdg-core.js"></script>

<!-- 3. Tablonun Başlatılması -->
<script>
  const grid = new VirtualDataGrid('#gridContainer', {
    height: 460,
    rowHeight: 42,
    theme: 'light',
    storageKey: 'vdg_user_prefs',
    columns: [
      { key: 'id', title: 'ID', width: 80, sticky: true, align: 'center' },
      { key: 'name', title: 'Ad Soyad', width: 200, sticky: true, editable: true },
      { key: 'department', title: 'Departman', width: 160 },
      {
        key: 'salary',
        title: 'Maaş',
        width: 140,
        align: 'right',
        editable: true,
        render: (val) => Number(val).toLocaleString('tr-TR') + ' ₺',
        cellStyle: (val) => val >= 85000 ? { fontWeight: '700', color: '#059669' } : null
      }
    ],
    data: [
      { id: 1, name: 'Ahmet Yılmaz', department: 'Yazılım', salary: 90000 },
      { id: 2, name: 'Ayşe Kaya', department: 'Finans', salary: 65000 }
    ],
    onCellEdit: ({ row, key, oldValue, newValue }) => {
      console.log('Hücre güncellendi:', row.id, key, oldValue, '->', newValue);
    }
  });
</script>
```

---

## 3. Yapılandırma Seçenekleri (`Options`)

| Parametre | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `columns` | `Array<Object>` | `[]` | Sütun tanımları dizisi. |
| `data` | `Array<Object>` | `[]` | Tablo verisi (`id` alanı yoksa otomatik `_vdgId` atanır). |
| `rowHeight` | `Number` | `42` | Sabit satır yüksekliği (`24` - `120` px arası). |
| `height` | `Number` | `460` | Kaydırılabilir gövde yüksekliği (px). |
| `buffer` | `Number` | `6` | Görünür alanın üst ve altında önceden render edilecek yedek satır sayısı. |
| `theme` | `String` | `'light'` | Hazır tema adı: `'light'`, `'dark'`, `'emerald'`, `'purple'`. |
| `customTheme` | `Object \| null` | `null` | CSS değişkenlerini ezen özel renk nesnesi. |
| `selectable` | `Boolean` | `true` | En solda satır seçim onay kutularını gösterir. |
| `stickySelection` | `Boolean` | `true` | Seçim kutusu sütununu sola sabitler. |
| `searchable` | `Boolean` | `true` | Üst araç çubuğunda canlı arama kutusunu gösterir. |
| `exportable` | `Boolean` | `true` | Üst araç çubuğunda CSV indirme butonunu gösterir. |
| `pageSize` | `Number` | `0` | `0` = Tam sanal kaydırma. `> 0` = Sayfalama modu. |
| `storageKey` | `String \| null` | `null` | Sütun genişliği, sırası ve görünürlüğünü `localStorage`'da saklar. |
| `rowClassName` | `Function \| null` | `null` | `(row, index) => string` — Satıra koşullu CSS sınıfı ekler. |
| `rowStyle` | `Function \| null` | `null` | `(row, index) => Object \| string` — Satıra koşullu stil uygular. |
| `onCellEdit` | `Function \| null` | `null` | `({ row, key, oldValue, newValue }) => void` — Hücre düzenlendiğinde çalışır. |
| `onSelectionChange` | `Function \| null` | `null` | `(selectedRows) => void` — Seçim değiştiğinde seçili satırları döndürür. |
| `onRowClick` | `Function \| null` | `null` | `(row, index) => void` — Satıra tıklandığında çalışır. |

---

## 4. Sütun Şeması (`Column Schema`)

| Özellik | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `key` | `String` | *(Zorunlu)* | Veri nesnesindeki alan adı. |
| `title` | `String` | `key` | Başlıkta görünecek metin. |
| `width` | `Number` | `150` | Başlangıç genişliği (px, minimum `60`). |
| `visible` | `Boolean` | `true` | Başlangıç görünürlük durumu. |
| `sortable` | `Boolean` | `true` | Sıralama özelliğini açar/kapatır. |
| `editable` | `Boolean` | `false` | Çift tıklama veya `Enter` ile hücre düzenlemeyi açar. |
| `sticky` | `Boolean` | `false` | Sütunu tablonun soluna sabitler. |
| `align` | `String` | `'left'` | Hizalama: `'left'`, `'center'`, `'right'`. |
| `render` | `Function` | `null` | `(val, row, idx) => HTMLElement \| string` — Özel hücre içeriği döndürür. |
| `cellStyle` | `Function` | `null` | `(val, row, idx) => Object \| string` — Koşullu hücre stili. |
| `cellClassName` | `Function` | `null` | `(val, row, idx) => string` — Koşullu hücre CSS sınıfı. |

---

## 5. Public API Metotları

* `grid.setData(dataArray)` — Tablo verisini günceller ve seçimleri sıfırlar.
* `grid.setColumns(columnsArray)` — Sütun yapısını çalışma zamanında günceller.
* `grid.setTheme(themeName, customVars)` — Temayı değiştirir veya özel CSS değişkenleri uygular.
* `grid.setRowHeight(heightPx)` — Satır yüksekliğini (`24`–`120`) günceller.
* `grid.getSelectedRows()` — Seçili satırların veri nesnelerini dizi olarak döndürür.
* `grid.clearSelection()` — Tüm seçimleri temizler.
* `grid.exportCSV(filename)` — Görünür sütunları UTF-8 BOM CSV formatında indirir (seçim varsa yalnızca seçili satırları aktarır).
* `grid.destroy()` — Olay dinleyicilerini temizler ve DOM'u kaldırır.

---

## 6. Klavye Navigasyonu

* **Ok Tuşları (`↑` `↓` `←` `→`):** Hücreler arasında gezinmeyi sağlar ve görünümü otomatik kaydırır.
* **`Enter`:** Odaklanılan hücre düzenlenebilir (`editable: true`) ise düzenleme modunu açar.
* **`Escape`:** Açık olan hücre düzenlemesini iptal eder.
* **`Space` (Boşluk):** Aktif satırın seçim durumunu değiştirir (`selectable: true` ise).
