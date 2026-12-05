// ドット絵のデータ。1マス = 1px の SVG パスで描いている
// base: いつも表示 / fa・fb: あしぶみの2コマ(交互に表示)

const tuxedoBody = [
  { fill: '#1e1e1e', d: 'M2 0h3v3H2zM11 0h3v3h-3zM2 2h12v7H2zM3 8h10v5H3zM13 9h3v4h-3z' },
  { fill: '#ffffff', d: 'M6 5h4v3H6zM6 9h4v3H6z' },
  { fill: '#e9d84a', d: 'M4 4h2v2H4zM10 4h2v2h-2z' },
  { fill: '#1e1e1e', d: 'M5 4h1v2H5zM10 4h1v2h-1z' },
  { fill: '#e88a9a', d: 'M3 1h1v1H3zM12 1h1v1h-1zM7 6h2v1H7z' },
]

const grayBody = [
  {
    fill: '#8e8e96',
    d: 'M2 0h3v3H2zM11 0h3v3h-3zM2 2h12v7H2zM1 5h1v3H1zM14 5h1v3h-1zM2 8h12v5H2zM1 10h1v2H1zM14 9h2v4h-2z',
  },
  { fill: '#e9a23b', d: 'M4 4h2v2H4zM10 4h2v2h-2z' },
  { fill: '#33333a', d: 'M5 4h1v2H5zM10 4h1v2h-1z' },
  { fill: '#e88a9a', d: 'M3 1h1v1H3zM12 1h1v1h-1zM7 6h2v1H7z' },
]

const sageBody = (ribbon) => [
  { fill: '#f4da49', d: 'M0 0h1v1H0zM6 2h1v1H6zM21 3h1v1h-1z' },
  { fill: '#8a5a2b', d: 'M3 5h1v26H3z' },
  { fill: '#f4da49', d: 'M2 1h3v3H2zM2 4h3v1H2z' },
  { fill: '#ffffff', d: 'M2 1h1v1H2z' },
  { fill: '#4a3328', d: 'M8 3h8v2H8zM7 5h2v10H7zM15 5h2v10h-2z' },
  { fill: '#f6d3b3', d: 'M9 5h6v6H9zM11 11h2v1h-2z' },
  { fill: '#4a3328', d: 'M9 5h6v1H9z' },
  { fill: '#f4da49', d: 'M8 4h8v1H8z' },
  { fill: ribbon, d: 'M11 4h2v1h-2z' },
  { fill: '#333333', d: 'M10 7h1v2h-1zM13 7h1v2h-1z' },
  { fill: '#f0a0a8', d: 'M9 9h1v1H9zM14 9h1v1h-1z' },
  { fill: '#c9705a', d: 'M11 10h2v1h-2z' },
  { fill: '#9b7fd4', d: 'M8 12h8v4H8zM7 16h10v6H7zM6 22h12v8H6zM4 14h4v3H4zM16 15h3v3h-3z' },
  { fill: '#ffffff', d: 'M10 12h4v1h-4zM11 16h2v13h-2z' },
  { fill: '#7a5fb8', d: 'M6 29h12v1H6z' },
  { fill: '#f6d3b3', d: 'M3 15h2v2H3zM17 21h3v1h-3z' },
  { fill: '#1e1e1e', d: 'M15 16h1v1h-1zM20 16h1v1h-1zM15 17h6v4h-6zM21 18h1v3h-1z' },
  { fill: '#e9d84a', d: 'M16 18h1v1h-1zM19 18h1v1h-1z' },
  { fill: '#ffffff', d: 'M17 19h2v2h-2z' },
  { fill: '#e88a9a', d: 'M17 19h2v1h-2z' },
]

const sageHeadCat = [
  { fill: '#8e8e96', d: 'M9 -4h1v1H9zM14 -4h1v1h-1zM9 -3h6v4H9zM8 0h9v3H8zM17 1h1v4h-1z' },
  { fill: '#33333a', d: 'M10 -2h1v1h-1zM13 -2h1v1h-1z' },
  { fill: '#e88a9a', d: 'M11 -1h2v1h-2z' },
]

export const sprites = {
  // タキシードの黒ねこ
  tuxedo: {
    viewBox: '0 0 16 16',
    base: tuxedoBody,
    fa: [
      { fill: '#1e1e1e', d: 'M3 13h4v1H3zM8 13h5v1H8z' },
      { fill: '#ffffff', d: 'M3 14h2v1H3zM8 14h2v1H8z' },
    ],
    fb: [
      { fill: '#1e1e1e', d: 'M3 13h4v1H3zM8 13h5v1H8z' },
      { fill: '#ffffff', d: 'M5 14h2v1H5zM11 14h2v1h-2z' },
    ],
  },
  // グレーのもふもふねこ
  gray: {
    viewBox: '0 0 16 16',
    base: grayBody,
    fa: [{ fill: '#8e8e96', d: 'M3 13h2v2H3zM9 13h2v2H9zM5 13h2v1H5zM11 13h2v1h-2z' }],
    fb: [{ fill: '#8e8e96', d: 'M5 13h2v2H5zM11 13h2v2h-2zM3 13h2v1H3zM9 13h2v1H9z' }],
  },
  // 杖と黒ねこを持ち、頭にグレーのねこをのせた賢者
  sage: {
    viewBox: '0 -5 24 37',
    base: sageBody('#4a9fc8'),
    fa: [{ fill: '#4a3328', d: 'M8 30h3v1H8zM13 29h3v1h-3z' }],
    fb: [{ fill: '#4a3328', d: 'M8 29h3v1H8zM13 30h3v1h-3z' }],
    after: sageHeadCat,
  },
  sageLight: {
    viewBox: '0 -5 24 37',
    base: sageBody('#78bfe3'),
    fa: [{ fill: '#4a3328', d: 'M8 30h3v1H8zM13 29h3v1h-3z' }],
    fb: [{ fill: '#4a3328', d: 'M8 29h3v1H8zM13 30h3v1h-3z' }],
    after: sageHeadCat,
  },
  handheld: {
    viewBox: '0 0 16 16',
    base: [
      { fill: '#ab67e8', d: 'M1 4h3v1H1zM0 5h4v6H0zM1 11h3v1H1z' },
      { fill: '#ea8456', d: 'M12 4h3v1h-3zM12 5h4v6h-4zM12 11h3v1h-3z' },
      { fill: '#333333', d: 'M4 4h8v8H4z' },
      { fill: '#d9eef3', d: 'M5 5h6v6H5z' },
      {
        fill: '#333333',
        d: 'M1 5h2v2H1zM2 8h1v1H2zM1 9h1v1H1zM14 5h1v1h-1zM13 6h1v1h-1zM13 8h2v2h-2z',
      },
    ],
  },
  controller: {
    viewBox: '0 0 16 16',
    base: [
      { fill: '#333333', d: 'M2 3h12v5H2zM0 5h6v7H0zM10 5h6v7h-6zM5 7h6v3H5z' },
      { fill: '#d4d4da', d: 'M3 4h10v3H3zM1 6h4v5H1zM11 6h4v5h-4zM6 7h4v2H6z' },
      { fill: '#333333', d: 'M2 7h1v3H2zM1 8h3v1H1zM7 5h2v1H7zM6 8h1v1H6zM9 8h1v1H9z' },
      { fill: '#78bfe3', d: 'M12 7h1v1h-1z' },
      { fill: '#e88a9a', d: 'M11 8h1v1h-1z' },
      { fill: '#ab67e8', d: 'M13 8h1v1h-1z' },
      { fill: '#ea8456', d: 'M12 9h1v1h-1z' },
    ],
  },
  cloud: {
    viewBox: '0 0 16 8',
    base: [
      { fill: '#ffffff', d: 'M5 0h5v1H5zM3 1h9v1H3zM2 2h12v1H2zM1 3h14v2H1zM0 5h16v2H0z' },
      { fill: '#cfe7f3', d: 'M0 7h16v1H0z' },
    ],
  },
  hill: {
    viewBox: '0 0 16 8',
    base: [{ fill: '#ea8456', d: 'M6 0h4v1H6zM3 1h10v1H3zM2 2h12v1H2zM1 3h14v2H1zM0 5h16v3H0z' }],
  },
}

// 単色の小さいアイコン(8×8)。color で色を変えられる
export const icons = {
  star: { viewBox: '0 0 8 8', d: 'M3 0h2v2H3zM0 3h8v2H0zM2 2h4v4H2zM1 6h2v2H1zM5 6h2v2H5z' },
  arrowRight: { viewBox: '0 0 8 8', d: 'M0 3h5v2H0zM4 1h1v6H4zM5 2h1v4H5zM6 3h1v2H6z' },
  arrowDown: { viewBox: '0 0 8 8', d: 'M3 0h2v5H3zM1 4h6v1H1zM2 5h4v1H2zM3 6h2v1H3z' },
  download: { viewBox: '0 0 8 8', d: 'M3 0h2v3H3zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3zM0 7h8v1H0z' },
  plus: { viewBox: '0 0 8 8', d: 'M3 0h2v8H3zM0 3h8v2H0z' },
  close: {
    viewBox: '0 0 8 8',
    d: 'M1 1h1v1H1zM2 2h1v1H2zM3 3h2v2H3zM5 5h1v1H5zM6 6h1v1H6zM6 1h1v1H6zM5 2h1v1H5zM2 5h1v1H2zM1 6h1v1H1z',
  },
  menu: { viewBox: '0 0 7 7', d: 'M1 1h5v1H1zM1 3h5v1H1zM1 5h5v1H1z' },
  cursor: { viewBox: '0 0 8 8', d: 'M1 0h2v8H1zM3 1h1v6H3zM4 2h1v4H4zM5 3h1v2H5z' },
}
