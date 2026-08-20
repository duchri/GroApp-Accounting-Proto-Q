const ROLE_MAP = {
  owner:['Sarah Lestari','Owner'], admin:['Ahmad Fauzi','Administrator'], finance:['Sari Wulandari','Admin Keuangan'],
  procurement:['Rina Putri','Admin Pengadaan'], cashier:['Dimas Arga','Kasir']
};
const SCREEN_INDEX = {
  "SCR-001": {
    "name": "Akun CoA — Entry ke Jurnal Manual",
    "file": "screens/SCR-001-akun-coa-entry-ke-jurnal-manual.html"
  },
  "SCR-002": {
    "name": "Daftar Jurnal Manual",
    "file": "screens/SCR-002-daftar-jurnal-manual.html"
  },
  "SCR-003": {
    "name": "Tambah Jurnal Manual",
    "file": "screens/SCR-003-tambah-jurnal-manual.html"
  },
  "SCR-004": {
    "name": "Edit Draft Jurnal Manual",
    "file": "screens/SCR-004-edit-draft-jurnal-manual.html"
  },
  "SCR-005": {
    "name": "Detail Jurnal Manual — Draft",
    "file": "screens/SCR-005-detail-jurnal-manual-draft.html"
  },
  "SCR-006": {
    "name": "Detail Jurnal Manual — Terbit",
    "file": "screens/SCR-006-detail-jurnal-manual-terbit.html"
  },
  "SCR-007": {
    "name": "Detail Jurnal Manual — Void",
    "file": "screens/SCR-007-detail-jurnal-manual-void.html"
  },
  "SCR-008": {
    "name": "Laporan Jurnal Umum",
    "file": "screens/SCR-008-laporan-jurnal-umum-v2.html"
  },
  "SCR-009": {
    "name": "Daftar Mutasi Bank",
    "file": "screens/SCR-009-daftar-mutasi-bank.html"
  },
  "SCR-010": {
    "name": "Import Mutasi Bank",
    "file": "screens/SCR-010-import-mutasi-bank.html"
  },
  "SCR-011": {
    "name": "Workspace Rekonsiliasi",
    "file": "screens/SCR-011-workspace-rekonsiliasi.html"
  },
  "SCR-012": {
    "name": "Aktifitas Rekening — Impact Rekonsiliasi",
    "file": "screens/SCR-012-activity-rekening-impact-rekonsiliasi.html"
  },
  "SCR-013": {
    "name": "Riwayat Tutup Buku",
    "file": "screens/SCR-013-riwayat-tutup-buku.html"
  },
  "SCR-014": {
    "name": "Proses Tutup Buku",
    "file": "screens/SCR-014-proses-tutup-buku.html"
  },
  "SCR-015": {
    "name": "Processing Tutup Buku",
    "file": "screens/SCR-015-processing-tutup-buku.html"
  },
  "SCR-016": {
    "name": "Tutup Buku Berhasil",
    "file": "screens/SCR-016-tutup-buku-berhasil.html"
  },
  "SCR-017": {
    "name": "Tutup Buku Gagal",
    "file": "screens/SCR-017-tutup-buku-gagal.html"
  },
  "SCR-018": {
    "name": "Detail Riwayat Tutup Buku",
    "file": "screens/SCR-018-detail-riwayat-tutup-buku.html"
  },
  "SCR-019": {
    "name": "Daftar Rekening",
    "file": "screens/SCR-019-daftar-rekening.html"
  }
};
const SCREEN_META = {
  'SCR-001': { title: "Chart of Account", breadcrumbs: [{label:"Chart of Account", href:null}] },
  'SCR-002': { title: "Jurnal Manual", breadcrumbs: [{label:"Chart of Account", href:"SCR-001"}, {label:"Jurnal Manual", href:null}] },
  'SCR-003': { title: "Tambah Jurnal Manual", breadcrumbs: [{label:"Jurnal Manual", href:"SCR-002"}, {label:"Tambah Jurnal", href:null}] },
  'SCR-004': { title: "Edit Draft Jurnal Manual", breadcrumbs: [{label:"Jurnal Manual", href:"SCR-002"}, {label:"Edit Draft", href:null}] },
  'SCR-005': { title: "Detail Jurnal Manual", breadcrumbs: [{label:"Jurnal Manual", href:"SCR-002"}, {label:"Draft", href:null}] },
  'SCR-006': { title: "Detail Jurnal Manual", breadcrumbs: [{label:"Jurnal Manual", href:"SCR-002"}, {label:"Terbit", href:null}] },
  'SCR-007': { title: "Detail Jurnal Manual", breadcrumbs: [{label:"Jurnal Manual", href:"SCR-002"}, {label:"Void", href:null}] },
  'SCR-008': { title: "Laporan Jurnal Umum", copyId: 'CPY-008-001', breadcrumbs: [{label:"Laporan", href:null}, {label:"Laporan Jurnal Umum", href:null}] },
  'SCR-009': { title: "Detail Rekening", breadcrumbs: [{label:"Rekening Kas & Bank", href:null}, {label:"Mutasi Bank", href:null}] },
  'SCR-010': { title: "Import Mutasi Bank", breadcrumbs: [{label:"Rekening Kas & Bank", href:"SCR-009"}, {label:"Import Mutasi Bank", href:null}] },
  'SCR-011': { title: "Detail Rekening", breadcrumbs: [{label:"Rekening Kas & Bank", href:null}, {label:"Rekonsiliasi", href:null}] },
  'SCR-012': { title: "Detail Rekening", breadcrumbs: [{label:"Rekening Kas & Bank", href:null}, {label:"Aktifitas", href:null}] },
  'SCR-013': { title: "Riwayat Tutup Buku", breadcrumbs: [{label:"Chart of Account", href:"SCR-001"}, {label:"Tutup Buku", href:null}] },
  'SCR-014': { title: "Proses Tutup Buku", breadcrumbs: [{label:"Tutup Buku", href:"SCR-013"}, {label:"Proses", href:null}] },
  'SCR-015': { title: "Memproses Tutup Buku", breadcrumbs: [{label:"Tutup Buku", href:"SCR-013"}, {label:"Processing", href:null}] },
  'SCR-016': { title: "Tutup Buku Berhasil", breadcrumbs: [{label:"Tutup Buku", href:"SCR-013"}, {label:"Berhasil", href:null}] },
  'SCR-017': { title: "Tutup Buku Gagal", breadcrumbs: [{label:"Tutup Buku", href:"SCR-013"}, {label:"Gagal", href:null}] },
  'SCR-018': { title: "Detail Tutup Buku", copyId: 'CPY-018-001', breadcrumbs: [{label:"Tutup Buku", href:"SCR-013"}, {label:"Detail", href:null}] },
  'SCR-019': { title: "Daftar Rekening", breadcrumbs: [{label:"Rekening Kas & Bank", href:null}] }
};
const NAV_GROUPS = [
  {type: 'divider', items: []},
  {items:[{id:'quick',label:'Quick Action',icon:'grid',screen:null},{id:'dashboard',label:'Dashboard',icon:'dashboard',screen:null}]},
  {type: 'divider', items: []},
  {items:[{id:'coa',label:'Chart of Account',icon:'coins',screen:'SCR-001'},{id:'jm',label:'Jurnal Manual',icon:'journal',screen:'SCR-002'},{id:'rekening',label:'Rekening Kas & Bank',icon:'bank',screen:'SCR-019'}]},
  {type: 'divider', items: []},
  {items:[{id:'laporan',label:'Laporan Jurnal Umum',icon:'report',screen:'SCR-008'},{id:'closing',label:'Tutup Buku',icon:'lock',screen:'SCR-013'}]},
  {type: 'divider', items: []},
  {items:[{id:'settings',label:'Pengaturan',icon:'settings',screen:null}]}
];
const JOURNAL_DATA = [
  {"periodKey":"aug-2026","periode":"18 Agu 2026 09:15","created":"18 Agu 2026 09:14","txDate":"2026-08-18","txDateTime":"2026-08-18T09:15","createdDate":"2026-08-18","no":"JRM-202608-000088","ket":"Penyesuaian biaya admin bank","sumber":"Rekonsiliasi","ref":"SETTLEMENT-QRIS-180826","tags":["Bank","Rekonsiliasi"],"attachments":["bukti-biaya-admin-bank.pdf"],"nominal":12500,"status":"Terbit"},
  {"periodKey":"aug-2026","periode":"16 Agu 2026 16:00","created":"16 Agu 2026 16:03","txDate":"2026-08-16","txDateTime":"2026-08-16T16:00","createdDate":"2026-08-16","no":"JRM-202608-000087","ket":"Koreksi beban operasional","sumber":"Manual","ref":"ADJ-OPS-160826","tags":["Adjustment"],"attachments":["memo-koreksi.pdf"],"nominal":450000,"status":"Terbit"},
  {"periodKey":"aug-2026","periode":"15 Agu 2026 10:15","created":"15 Agu 2026 10:20","txDate":"2026-08-15","txDateTime":"2026-08-15T10:15","createdDate":"2026-08-15","no":"JRM-202608-000086","ket":"Adjustment akhir minggu","sumber":"Manual","ref":"ADJ-W33-2026","tags":["Adjustment","Weekly"],"attachments":[],"nominal":275000,"status":"Draft"},
  {"periodKey":"aug-2026","periode":"09 Agu 2026 11:30","created":"09 Agu 2026 11:45","txDate":"2026-08-09","txDateTime":"2026-08-09T11:30","createdDate":"2026-08-09","no":"JRM-202608-000081","ket":"Koreksi salah akun","sumber":"Manual","ref":"ADJ-090826","tags":["Koreksi"],"attachments":["dokumen-koreksi-akun.pdf"],"nominal":900000,"status":"Void"},
  {"periodKey":"jul-2026","periode":"31 Jul 2026 17:00","created":"31 Jul 2026 17:10","txDate":"2026-07-31","txDateTime":"2026-07-31T17:00","createdDate":"2026-07-31","no":"JRM-202607-000079","ket":"Penyesuaian akhir bulan","sumber":"Manual","ref":"ADJ-JUL-CLOSE","tags":["Closing"],"attachments":[],"nominal":1200000,"status":"Terbit"},
  {"periodKey":"jul-2026","periode":"28 Jul 2026 13:15","created":"28 Jul 2026 13:22","txDate":"2026-07-28","txDateTime":"2026-07-28T13:15","createdDate":"2026-07-28","no":"JRM-202607-000077","ket":"Koreksi biaya transfer","sumber":"Manual","ref":"TRF-280726","tags":["Bank"],"attachments":[],"nominal":350000,"status":"Draft"},
  {"periodKey":"jul-2026","periode":"15 Jul 2026 09:00","created":"15 Jul 2026 09:08","txDate":"2026-07-15","txDateTime":"2026-07-15T09:00","createdDate":"2026-07-15","no":"JRM-202607-000071","ket":"Pembatalan adjustment","sumber":"Manual","ref":"VOID-ADJ-150726","tags":["Void"],"attachments":["memo-void.pdf"],"nominal":600000,"status":"Void"}
];
const AUTO_JOURNAL_DATA = [
  {"periode":"18 Agu 2026 14:22","txDate":"2026-08-18","no":"AUTO-202608-000421","ket":"Penjualan INV-2026-0818-0421","sumber":"Otomatis · Penjualan","nominal":2750000,"status":"Terbit"},
  {"periode":"17 Agu 2026 10:05","txDate":"2026-08-17","no":"AUTO-202608-000418","ket":"Pembelian BILL-2026-0817-0112","sumber":"Otomatis · Pembelian","nominal":1325000,"status":"Terbit"}
];
const REPORT_JOURNAL_DATA = [
  {txDate:'2026-08-18',dateLabel:'18 Agu 2026 14:22',no:'AUTO-202608-000421',ref:'INV-2026-0818-0421',desc:'Penjualan marketplace Indomarco',source:'Otomatis · Penjualan',lines:[{account:'112.001 - Bank BCA Operasional',debit:2750000,credit:0},{account:'4101 - Pendapatan Penjualan',debit:0,credit:2750000}]},
  {txDate:'2026-08-18',dateLabel:'18 Agu 2026 09:15',no:'JRM-202608-000088',ref:'SETTLEMENT-QRIS-180826',desc:'Penyesuaian biaya admin bank',source:'Jurnal Manual · Rekonsiliasi',lines:[{account:'6108 - Biaya Administrasi Bank',debit:12500,credit:0},{account:'112.001 - Bank BCA Operasional',debit:0,credit:12500}]},
  {txDate:'2026-08-17',dateLabel:'17 Agu 2026 10:05',no:'AUTO-202608-000418',ref:'BILL-2026-0817-0112',desc:'Pembelian bahan baku CleanPro',source:'Otomatis · Pembelian',lines:[{account:'5101 - Persediaan Bahan Baku',debit:1325000,credit:0},{account:'2110 - Hutang Usaha',debit:0,credit:1325000}]},
  {txDate:'2026-08-16',dateLabel:'16 Agu 2026 16:00',no:'JRM-202608-000087',ref:'ADJ-OPS-160826',desc:'Koreksi beban operasional',source:'Jurnal Manual',lines:[{account:'6101 - Beban Operasional',debit:450000,credit:0},{account:'111.001 - Kas Kecil',debit:0,credit:450000}]},
  {txDate:'2026-08-15',dateLabel:'15 Agu 2026 13:40',no:'AUTO-202608-000409',ref:'EXP-202608-000334',desc:'Pembayaran fee marketplace',source:'Otomatis · Biaya',lines:[{account:'6109 - Biaya Marketplace',debit:35000,credit:0},{account:'112.001 - Bank BCA Operasional',debit:0,credit:35000}]},
  {txDate:'2026-08-12',dateLabel:'12 Agu 2026 11:20',no:'AUTO-202608-000397',ref:'TRF-202608-000075',desc:'Pemindahan dana ke kas operasional',source:'Otomatis · Pemindahan Dana',lines:[{account:'111.002 - Kas Operasional Cabang',debit:2000000,credit:0},{account:'112.001 - Bank BCA Operasional',debit:0,credit:2000000}]},
  {txDate:'2026-08-09',dateLabel:'09 Agu 2026 11:30',no:'JRM-202608-000081-R',ref:'VOID-ADJ-090826',desc:'Jurnal pembalik koreksi salah akun',source:'Jurnal Manual · Void',lines:[{account:'112.001 - Bank BCA Operasional',debit:900000,credit:0},{account:'6101 - Beban Operasional',debit:0,credit:900000}]}
];
const MUTATION_DATA = [
  {"tgl":"18 Agu 2026","desc":"SETTLEMENT QRIS · 102992001/12","debit":0,"credit":2500000,"saldo":82350000,"status":"Belum Terekonsiliasi","reconGroup":"group-01"},
  {"tgl":"16 Agu 2026","desc":"ADMIN FEE · 12002840129/22","debit":0,"credit":6500,"saldo":82343500,"status":"Belum Terekonsiliasi","reconGroup":"group-02"},
  {"tgl":"16 Agu 2026","desc":"BT YUDI IRA · 12002840129/22","debit":0,"credit":7000000,"saldo":75343500,"status":"Belum Terekonsiliasi","reconGroup":"group-03"},
  {"tgl":"15 Agu 2026","desc":"SETOR TUNAI · 202608151450","debit":20000000,"credit":0,"saldo":95343500,"status":"Belum Terekonsiliasi","reconGroup":"group-04"},
  {"tgl":"14 Agu 2026","desc":"BIAYA TRANSFER RTGS · RTGS-140826","debit":25000,"credit":0,"saldo":95318500,"status":"Belum Terekonsiliasi","reconGroup":"group-07"},
  {"tgl":"12 Agu 2026","desc":"SETTLEMENT TOKOPEDIA · TKO-120826","debit":0,"credit":875000,"saldo":94443500,"status":"Belum Terekonsiliasi","reconGroup":"group-08"},
  {"tgl":"17 Agu 2026","desc":"TRANSFER VENDOR CLEANPRO","debit":1200000,"credit":0,"saldo":79862500,"status":"Terekonsiliasi","reconGroup":"existing-cleanpro"},
  {"tgl":"16 Agu 2026","desc":"SETTLEMENT EDC","debit":0,"credit":1750000,"saldo":81062500,"status":"Terekonsiliasi","reconGroup":"existing-edc"}
];
const ACTIVITY_DATA = [
  {"tgl":"18 Agu 2026","jenis":"Penjualan","transactionId":"SLS-202608-001245","desc":"Pembayaran Indomarco · 102992001/12","debit":0,"credit":2500000,"status":"Belum Terekonsiliasi","reconGroup":"group-01"},
  {"tgl":"16 Agu 2026","jenis":"Pemindahan Dana","transactionId":"TRF-202608-000091","desc":"Transfer Ruko · 12002840129/22","debit":0,"credit":7000000,"status":"Belum Terekonsiliasi","reconGroup":"group-03"},
  {"tgl":"15 Agu 2026","jenis":"Penjualan","transactionId":"SLS-202608-001231","desc":"Setor Tunai · 202608151450","debit":20000000,"credit":0,"status":"Belum Terekonsiliasi","reconGroup":"group-04"},
  {"tgl":"11 Agu 2026","jenis":"Pemindahan Dana","transactionId":"TRF-202608-000079","desc":"Kirim Dana - Roby · 10202049912/11","debit":0,"credit":1500000,"status":"Belum Terekonsiliasi","reconGroup":"group-05"},
  {"tgl":"14 Agu 2026","jenis":"Biaya","transactionId":"EXP-202608-000334","desc":"Pembayaran Fee Marketplace · FEE-140826","debit":0,"credit":35000,"status":"Belum Terekonsiliasi","reconGroup":"group-06"},
  {"tgl":"17 Agu 2026","jenis":"Pembelian","transactionId":"PUR-202608-000456","desc":"Pembayaran vendor CleanPro","debit":1200000,"credit":0,"status":"Terekonsiliasi","reconGroup":"existing-cleanpro"},
  {"tgl":"16 Agu 2026","jenis":"Penjualan","transactionId":"SLS-202608-001198","desc":"Settlement EDC","debit":0,"credit":1750000,"status":"Terekonsiliasi","reconGroup":"existing-edc"}
];
const ACCOUNT_DATA = [
  {id:'acc-bca',name:'Bank BCA Operasional',shortName:'BCA Operasional',type:'Bank',number:'BCA - 1234567890',coa:'112.001 - Bank BCA Operasional',balance:78500000,active:true},
  {id:'acc-kas',name:'Kas Kecil Kantor',shortName:'Kas Kecil Kantor',type:'Kas',number:'',coa:'111.001 - Kas Kecil',balance:4200000,active:true},
  {id:'acc-mandiri',name:'Bank Mandiri Payroll',shortName:'Mandiri Payroll',type:'Bank',number:'Mandiri - 9988776655',coa:'112.002 - Bank Mandiri Payroll',balance:52200000,active:true},
  {id:'acc-kas-cabang',name:'Kas Operasional Cabang',shortName:'Kas Operasional Cabang',type:'Kas',number:'',coa:'111.002 - Kas Operasional Cabang',balance:8650000,active:true},
  {id:'acc-bni',name:'Bank BNI Collection',shortName:'BNI Collection',type:'Bank',number:'BNI - 7788990011',coa:'112.003 - Bank BNI Collection',balance:31450000,active:false}
];
const CASH_ACTIVITY_DATA = [
  {tgl:'19 Agu 2026',jenis:'Pembelian',transactionId:'PUR-202608-000462',desc:'Pembelian ATK tunai',debit:350000,credit:0,status:'Belum Terekonsiliasi',reconGroup:'cash-group-01'},
  {tgl:'18 Agu 2026',jenis:'Pemindahan Dana',transactionId:'TRF-202608-000084',desc:'Pengisian kas kecil',debit:0,credit:2000000,status:'Terekonsiliasi',reconGroup:'cash-group-02'},
  {tgl:'17 Agu 2026',jenis:'Biaya',transactionId:'EXP-202608-000319',desc:'Biaya parkir operasional',debit:75000,credit:0,status:'Belum Terekonsiliasi',reconGroup:'cash-group-03'}
];
const PERIODE_SUMMARY = {'aug-2026':{debit:'Rp1.362.500',kredit:'Rp1.362.500',count:'3 jurnal'},'jul-2026':{debit:'Rp1.800.000',kredit:'Rp1.800.000',count:'2 jurnal'}};
const FLOWS = {
  "FLOW_JM_CREATE": [
    "Daftar Jurnal Manual",
    "Tambah Jurnal",
    "Simpan Draft / Terbitkan",
    "Detail sesuai status"
  ],
  "FLOW_JM_VOID": [
    "Jurnal Terbit",
    "Buka Void",
    "Isi Alasan Void",
    "Status Void + Jurnal Pembalik"
  ],
  "FLOW_MUTASI_IMPORT": [
    "Mutasi Bank",
    "Upload File",
    "Preview + Validasi",
    "Konfirmasi Import",
    "Belum Terekonsiliasi"
  ],
  "FLOW_MUTASI_MANAGE": [
    "Daftar Mutasi Bank",
    "Hapus bila belum direkonsiliasi",
    "Export / Buka Rekonsiliasi"
  ],
  "FLOW_REKON": [
    "Workspace Rekonsiliasi",
    "Review Matching Group",
    "Cari / Buat Baru jika belum match",
    "Sesuai",
    "Terekonsiliasi"
  ],
  "FLOW_REKON_BULK": [
    "Filter Match",
    "Sesuaikan Semua yang Cocok",
    "Konfirmasi",
    "Group Match menjadi Terekonsiliasi"
  ],
  "FLOW_REKON_DETAIL_CANCEL": [
    "Aktifitas Rekening",
    "Detail Rekonsiliasi",
    "Batalkan bila periode terbuka",
    "Status kembali Belum Terekonsiliasi"
  ],
  "FLOW_REKON_EMPTY": [
    "Tab Rekonsiliasi",
    "Mutasi Bank belum tersedia",
    "Buka Mutasi Bank",
    "Import lalu kembali"
  ],
  "FLOW_CLOSE_MAIN": [
    "Riwayat Tutup Buku",
    "Pilih Periode",
    "Cek Rekonsiliasi",
    "Periksa Kertas Kerja",
    "Preview",
    "Konfirmasi",
    "Processing",
    "Periode Terkunci"
  ],
  "FLOW_CLOSE_BLOCKED": [
    "Pilih Periode",
    "Cek Rekonsiliasi",
    "Rekonsiliasi belum selesai",
    "Ke Rekonsiliasi",
    "Wizard dibatalkan"
  ],
  "FLOW_CLOSE_FAILURE": [
    "Preview",
    "Konfirmasi Tutup Buku",
    "Processing atomic gagal",
    "Periode belum dikunci",
    "Coba Lagi"
  ],
  "FLOW_JM_VALIDATION_ERRORS": ["Tambah Jurnal", "Validasi Terbit gagal", "Inline errors", "Perbaiki data"],
  "FLOW_JM_VOID_BLOCKED": ["Jurnal Terbit", "Periode sudah ditutup", "Void diblokir"],
  "FLOW_MUTASI_INVALID": ["Upload File", "Preview", "Data invalid / duplikat", "Upload ulang"],
  "FLOW_MUTASI_PROCESS_FAIL": ["Preview valid", "Konfirmasi Import", "Processing gagal", "Tidak ada partial import"],
  "FLOW_REKON_LOCKED": ["Aktifitas Rekening", "Detail Rekonsiliasi", "Periode sudah Tutup Buku", "Read-only"],
  "FLOW_CLOSE_FIRST_TIME": ["Belum ada riwayat", "Proses Tutup Buku", "Tanggal Awal: Dari Awal", "Pilih Tanggal Akhir"],
  "FLOW_CLOSE_RETURN_AFTER_RECON": ["Tutup Buku terblokir", "Ke Rekonsiliasi", "Selesaikan Rekonsiliasi", "Kembali ke Riwayat", "Mulai lagi Step 1"],
  "FLOW_CLOSE_OVERLAP": ["Pilih Periode", "Tanggal Akhir overlap", "Inline error", "Pilih periode valid"]
};
const FLOW_ROUTE = {
  "FLOW_JM_CREATE": "SCR-002",
  "FLOW_JM_VOID": "SCR-006",
  "FLOW_MUTASI_IMPORT": "SCR-010",
  "FLOW_MUTASI_MANAGE": "SCR-009",
  "FLOW_REKON": "SCR-011",
  "FLOW_REKON_BULK": "SCR-011",
  "FLOW_REKON_DETAIL_CANCEL": "SCR-012",
  "FLOW_REKON_EMPTY": "SCR-011",
  "FLOW_CLOSE_MAIN": "SCR-013",
  "FLOW_CLOSE_BLOCKED": "SCR-014",
  "FLOW_CLOSE_FAILURE": "SCR-017",
  "FLOW_JM_VALIDATION_ERRORS": "SCR-003",
  "FLOW_JM_VOID_BLOCKED": "SCR-006",
  "FLOW_MUTASI_INVALID": "SCR-010",
  "FLOW_MUTASI_PROCESS_FAIL": "SCR-010",
  "FLOW_REKON_LOCKED": "SCR-012",
  "FLOW_CLOSE_FIRST_TIME": "SCR-014",
  "FLOW_CLOSE_RETURN_AFTER_RECON": "SCR-013",
  "FLOW_CLOSE_OVERLAP": "SCR-014"
};
const FLOW_STATE = {
  "FLOW_JM_CREATE": "default",
  "FLOW_JM_VOID": "default",
  "FLOW_MUTASI_IMPORT": "default",
  "FLOW_MUTASI_MANAGE": "default",
  "FLOW_REKON": "default",
  "FLOW_REKON_BULK": "default",
  "FLOW_REKON_DETAIL_CANCEL": "default",
  "FLOW_REKON_EMPTY": "empty",
  "FLOW_CLOSE_MAIN": "default",
  "FLOW_CLOSE_BLOCKED": "partial",
  "FLOW_CLOSE_FAILURE": "default",
  "FLOW_JM_VALIDATION_ERRORS": "error",
  "FLOW_JM_VOID_BLOCKED": "error",
  "FLOW_MUTASI_INVALID": "error",
  "FLOW_MUTASI_PROCESS_FAIL": "failure",
  "FLOW_REKON_LOCKED": "partial",
  "FLOW_CLOSE_FIRST_TIME": "empty",
  "FLOW_CLOSE_RETURN_AFTER_RECON": "success",
  "FLOW_CLOSE_OVERLAP": "error"
};
const FLOW_TAB = {};
const STARTUP_SCREEN='SCR-001';
const STARTUP_FLOW='FLOW_JM_CREATE';
