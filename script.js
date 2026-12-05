(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ytImg = (id, q = 'mqdefault') => `https://i.ytimg.com/vi/${id}/${q}.jpg`;
  const secs = (t) => String(t || '3:00').split(':').reduce((m, s) => m * 60 + (+s || 0), 0);
  const clock = (s) => {
    const n = Math.max(0, Math.floor(Number(s) || 0));
    return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
  };
  const esc = (str) => String(str || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, fb = null) => {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; }
  };
  const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const makeSvg = (bg1, bg2, accent, initials) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="200" r="135" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.35"/><circle cx="200" cy="200" r="95" fill="none" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.55"/><text x="200" y="218" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="68" fill="${accent}">${initials}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  const COVERS = {
    ka: makeSvg('#1f180c', '#0b0b0b', '#e5b84b', 'KA'),
    aa: makeSvg('#13294b', '#0b101b', '#f2a65a', 'AA'),
    as: makeSvg('#4b1220', '#120b0d', '#f58a99', 'AS'),
  };


  const BUL = '\u2022';
  const DASH = '\u2014';

  const I = {
    play: '<path d="M4 2.6v10.8L13 8z"/>',
    pause: '<rect x="3" y="2.5" width="3.4" height="11" rx="1"/><rect x="9.6" y="2.5" width="3.4" height="11" rx="1"/>',
    next: '<path d="M2.5 2.8v10.4L10.8 8z"/><rect x="11.3" y="2.8" width="2" height="10.4" rx=".6"/>',
    prev: '<path d="M13.5 2.8v10.4L5.2 8z"/><rect x="2.7" y="2.8" width="2" height="10.4" rx=".6"/>',
    shuffle: '<path d="M1.5 4.2h2.2c1.8 0 2.7.9 3.8 2.8s2 3 4.1 3h1.4M1.5 11.8h2.2c1.2 0 2-.4 2.8-1.2M8.8 5.4c.8-.8 1.7-1.2 2.9-1.2h1.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M12.6 7.9l2.6 2.1-2.6 2.1zM12.6 2.1l2.6 2.1-2.6 2.1z"/>',
    repeat: '<path d="M3 7V6a2 2 0 012-2h7M13 9v1a2 2 0 01-2 2H4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M11 1.5L14.2 4 11 6.5zM5 9.5L1.8 12 5 14.5z"/>',
    like: '<circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 5v6M5 8h6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    liked: '<circle cx="8" cy="8" r="7" fill="#1ed760"/><path d="M4.7 8.2l2.2 2.2 4.4-4.8" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    vol2: '<path d="M1.5 5.8v4.4h2.8L8 13.4V2.6L4.3 5.8z"/><path d="M10.2 5.6a3.2 3.2 0 010 4.8M11.9 3.7a5.8 5.8 0 010 8.6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    vol1: '<path d="M1.5 5.8v4.4h2.8L8 13.4V2.6L4.3 5.8z"/><path d="M10.2 5.6a3.2 3.2 0 010 4.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    mute: '<path d="M1.5 5.8v4.4h2.8L8 13.4V2.6L4.3 5.8z"/><path d="M10.5 6l4 4M14.5 6l-4 4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
  };
  const playSvg = (size = 16) => `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">${I.play}</svg>`;
  const pauseSvg = (size = 16) => `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">${I.pause}</svg>`;

  const BASE_SONGS = [
  
    { id: 'ka-aujla-szn', title: 'Aujla Szn', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Aujla Szn 1', time: '3:38', plays: '164,820,450', ytId: 'gpkYsJighUY', altIds: ['gpkYsJighUY', 'chzBIxZhYpI', 'eISxIm52w9w', 'CTFgXfAyMpM'], coverId: 'gpkYsJighUY', fb: COVERS.ka },
    { id: 'ka-ashke', title: 'Ashke', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Aujla Szn 1', time: '3:05', plays: '142,310,880', ytId: '5FXk-rbMk78', altIds: ['5FXk-rbMk78', 'W0Wj6MvOxg4', 'KmMyp3kmfJo', 'Pd1yGW_g2T8'], coverId: 'Pd1yGW_g2T8', fb: COVERS.ka },
    { id: 'ka-real-badman', title: 'Real Badman', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Aujla Szn 1', time: '2:50', plays: '138,540,210', ytId: 'N6cnt52orLU', altIds: ['N6cnt52orLU', '5VP2Jk_AsqA', 'vYWhu1JQkD4', 'P9acqIy76Uw'], coverId: 'P9acqIy76Uw', fb: COVERS.ka },
    { id: 'ka-straight-up', title: 'Straight Up', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Aujla Szn 1', time: '3:35', plays: '129,670,900', ytId: 'LO7O_FYo9uE', altIds: ['LO7O_FYo9uE', 'h3_h3Ejfawo', 'kmsU16c61o8', 'r9GuLIk5_Zg'], coverId: 'r9GuLIk5_Zg', fb: COVERS.ka },
    { id: 'ka-rap-killa', title: 'Rap Killa (feat. Azaad 4L)', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Aujla Szn 1', time: '4:07', plays: '118,920,340', ytId: 'FJ63j_90BfY', altIds: ['FJ63j_90BfY', 'TRI8kMs2cyA', 'Hlyz2VAxs3k', 'JfavVJczoUo'], coverId: 'FJ63j_90BfY', fb: COVERS.ka },
    { id: 'ka-softly', title: 'Softly', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Making Memories', time: '2:35', plays: '482,910,420', ytId: '-Chif1XK2e8', altIds: ['-Chif1XK2e8', 'etCehdbr-gE', 'q0tXPdgJZfg', 'cWMxCE2HTag'], coverId: 'cWMxCE2HTag', fb: COVERS.ka },
    { id: 'ka-tauba-tauba', title: 'Tauba Tauba', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Bad Newz', time: '3:28', plays: '418,340,115', ytId: '3YQKuAP79Q8', altIds: ['3YQKuAP79Q8', 'sX7ZeVV2hOU', 'G1uzMMSfSEE', 'hZrJxT9mGU4'], coverId: 'LK7-_dgAVQE', fb: COVERS.ka },
    { id: 'ka-admirin-you', title: "Admirin' You (feat. Preston Pablo)", artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Making Memories', time: '3:33', plays: '312,670,890', ytId: 'V44Gq2tdGac', altIds: ['V44Gq2tdGac', '1WGQqkYhO98', '4P4VTDM9O8M', 'ZAPr2fh0TqU'], coverId: 'k85UB5b6pJU', fb: COVERS.ka },
    { id: 'ka-52-bars', title: '52 Bars', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Four You', time: '3:35', plays: '298,412,600', ytId: 'p2JEXEFfdWw', altIds: ['p2JEXEFfdWw', 'KFsvbVVzkYg', 'qothzuRnKBg', 'nt7cIlhKCGo'], coverId: 'p2JEXEFfdWw', fb: COVERS.ka },
    { id: 'ka-winning-speech', title: 'Winning Speech', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Winning Speech', time: '3:47', plays: '276,105,340', ytId: 'iCGdF4YMvFY', altIds: ['iCGdF4YMvFY', 'httG-wbBKJc', 'pIHdgH6ncto', 'fKoDMWQAGVk'], coverId: 'iCGdF4YMvFY', fb: COVERS.ka },
    { id: 'ka-wavy', title: 'Wavy', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Wavy', time: '2:41', plays: '245,890,120', ytId: 'SG9Tm8WX7Eg', altIds: ['SG9Tm8WX7Eg', 'aGqqALb5aZY', 'YQwwye7rJ5k', '7-y_7abBkNQ'], coverId: 'XTp5jaRU3Ws', fb: COVERS.ka },
    { id: 'ka-bachke-bachke', title: 'Bachke Bachke (feat. Yarah)', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'Making Memories', time: '3:31', plays: '192,430,780', ytId: 'k_eYWdgKfIQ', altIds: ['k_eYWdgKfIQ', 't9eK5xRpxEU', '53NmAHUerf4', 'OZH7tPNRkYo'], coverId: 'fRJ03btNsao', fb: COVERS.ka },
    { id: 'ka-on-top', title: 'On Top', artist: 'Karan Aujla', artistId: 'karan-aujla', album: 'On Top', time: '3:04', plays: '184,210,550', ytId: 'ZUraMTzvBPE', altIds: ['ZUraMTzvBPE', '_Qb7INUyY1s', '63raeMqqmmo', 'aFWDOFg7X2A'], coverId: 'aFWDOFg7X2A', fb: COVERS.ka },

    { id: 'aa-tera-hone-laga-hoon', title: 'Tera Hone Laga Hoon', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Ajab Prem Ki Ghazab Kahani', time: '4:59', plays: '512,340,190', ytId: 'OVVZ6lyHV-Y', altIds: ['OVVZ6lyHV-Y', 'JOgoElmFmkY', '35c0cwDebqk', 'dkMNe0pQVcc'], coverId: 'rTuxUAuJRyY', fb: COVERS.aa },
    { id: 'aa-dil-diyan-gallan', title: 'Dil Diyan Gallan', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Tiger Zinda Hai', time: '4:11', plays: '645,112,870', ytId: 'gdfOlOPBJEk', altIds: ['gdfOlOPBJEk', 'POvFEQaK634', '-SK0rHTe_iY', 'InlThY30CgM'], coverId: 'SAcpESN_Fk4', fb: COVERS.aa },
    { id: 'aa-tajdar-e-haram', title: 'Tajdar-e-Haram', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Coke Studio Season 8', time: '10:20', plays: '489,750,320', ytId: 'lpkKA-SC8rE', altIds: ['lpkKA-SC8rE', 'lrvNSIXajPo', 'IUDJS2v0X2g', 'a18py61_F_w'], coverId: 'a18py61_F_w', fb: COVERS.aa },
    { id: 'aa-jeene-laga-hoon', title: 'Jeene Laga Hoon', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Ramaiya Vastavaiya', time: '3:55', plays: '431,890,410', ytId: 'dMOwlHNIGM0', altIds: ['dMOwlHNIGM0', '0IY_AxkDp6E', 'bVnRvQqGjaI', 'dqfPYPu5oGg'], coverId: 'qpIdoaaPa6U', fb: COVERS.aa },
    { id: 'aa-pehli-nazar-mein', title: 'Pehli Nazar Mein', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Race', time: '5:12', plays: '395,210,640', ytId: 'ZZrM0H_OXSQ', altIds: ['ZZrM0H_OXSQ', '3wnTK_oaSrY', 'mvJH_REIt20', '-_Aj15X0K7Y'], coverId: 'BadBAMnPX0I', fb: COVERS.aa },
    { id: 'aa-tu-jaane-na', title: 'Tu Jaane Na', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Ajab Prem Ki Ghazab Kahani', time: '5:41', plays: '462,180,990', ytId: '_d2Yux449ds', altIds: ['_d2Yux449ds', 'HIpKX62eIqw', 'jQlI3F0o80Q', '3gg7EgMYTVA'], coverId: 'P8PWN1OmZOA', fb: COVERS.aa },
    { id: 'aa-aadat', title: 'Aadat', artist: 'Atif Aslam', artistId: 'atif-aslam', album: 'Jal Pari', time: '4:26', plays: '298,640,120', ytId: 'AKUk1v3rBvc', altIds: ['AKUk1v3rBvc', 'gRneFt8Hhks', 'VHgr02Ud3xE', 'mjd-rPQAYkA'], coverId: 'AKUk1v3rBvc', fb: COVERS.aa },

    { id: 'as-tum-hi-ho', title: 'Tum Hi Ho', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Aashiqui 2', time: '4:22', plays: '785,430,910', ytId: '10iV-krF-6g', altIds: ['10iV-krF-6g', '6q6d4waAGmI', 'Cz8PQVSWoxY', 'D4VTe_ajEbM'], coverId: 'Umqb9KENgmk', fb: COVERS.as },
    { id: 'as-kesariya', title: 'Kesariya', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Brahmastra', time: '4:28', plays: '692,150,480', ytId: 'W1S9AbHpWFY', altIds: ['W1S9AbHpWFY', '-go39_YwZfw', 'TGqGHnezuP4', 'NJAv_7lHUIU'], coverId: 'NJAv_7lHUIU', fb: COVERS.as },
    { id: 'as-channa-mereya', title: 'Channa Mereya', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Ae Dil Hai Mushkil', time: '4:50', plays: '584,920,330', ytId: 'YwLAu9dEQac', altIds: ['YwLAu9dEQac', 'S7tYeUBgGHU', 'xsdAtqD1lWw', 'qZX_AylI9VQ'], coverId: '284Ov7ysmfA', fb: COVERS.as },
    { id: 'as-apna-bana-le', title: 'Apna Bana Le', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Bhediya', time: '4:21', plays: '541,680,750', ytId: 'PYLxgPKtzZE', altIds: ['PYLxgPKtzZE', 'JyHRE4mHK14', 'K-RZIG5yLE4', 'kwNxSn3s5sY'], coverId: 'ElZfdU54Cp8', fb: COVERS.as },
    { id: 'as-agar-tum-saath-ho', title: 'Agar Tum Saath Ho', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Tamasha', time: '5:41', plays: '618,240,110', ytId: 'dhY8jRNELUc', altIds: ['dhY8jRNELUc', 'a_MD4442CTE', 'l4RAJGLY55Q', 'ZMwwn9rB1aY'], coverId: 'sK7riqg2mr4', fb: COVERS.as },
    { id: 'as-chaleya', title: 'Chaleya', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Jawan', time: '3:21', plays: '519,830,270', ytId: '6hjH1-2Dy1M', altIds: ['6hjH1-2Dy1M', '5fhVrAV6uG4', 'pPl3iQR90w4', 'Bi7sSC046dk'], coverId: 'VAdGW7QDJiU', fb: COVERS.as },
    { id: 'as-heeriye', title: 'Heeriye', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Heeriye', time: '3:15', plays: '476,510,890', ytId: 'ObiCEWmYH5Y', altIds: ['ObiCEWmYH5Y', 'oLSz2k817lo', 'yDUICtA2LqU', 'RLzC55ai0eo'], coverId: 'RLzC55ai0eo', fb: COVERS.as },
    { id: 'as-tujhe-kitna', title: 'Tujhe Kitna Chahne Lage', artist: 'Arijit Singh', artistId: 'arijit-singh', album: 'Kabir Singh', time: '4:45', plays: '495,120,640', ytId: 'RiQI0O6zQPQ', altIds: ['RiQI0O6zQPQ', 'xroMi3fFjys', 'kbh5jqPEjj0', 'TibNza6XWE0'], coverId: 'AgX2II9si7w', fb: COVERS.as },
  ].map((s) => ({ ...s, img: ytImg(s.coverId || s.ytId) }));

  const customSongs = load('spc_custom_songs_v1', []);
  const SONGS = [...BASE_SONGS, ...customSongs];
  const songById = (id) => SONGS.find((s) => s.id === id);

  const ARTISTS = [
    {
      id: 'karan-aujla',
      name: 'Karan Aujla',
      listeners: '22,840,510 monthly listeners',
      banner: ytImg('cWMxCE2HTag', 'maxresdefault'),
      avatar: ytImg('cWMxCE2HTag'),
      fb: COVERS.ka,
      accent: '#7c5c26',
      bio: 'Karan Aujla is a global Punjabi singer, lyricist, and hitmaker known for chart-topping tracks including Aujla Szn 1, Softly, Tauba Tauba, 52 Bars, Winning Speech, and Making Memories.',
      discography: [
        { title: 'Aujla Szn 1', year: '2026', type: 'EP', ytId: 'gpkYsJighUY' },
        { title: 'Making Memories', year: '2023', type: 'Album', ytId: 'cWMxCE2HTag' },
        { title: 'Four You', year: '2023', type: 'EP', ytId: 'p2JEXEFfdWw' },
        { title: 'Tauba Tauba', year: '2024', type: 'Single', ytId: 'LK7-_dgAVQE' },
      ],
      fansAlsoLike: ['atif-aslam', 'arijit-singh'],
    },
    {
      id: 'atif-aslam',
      name: 'Atif Aslam',
      listeners: '27,450,310 monthly listeners',
      banner: ytImg('SAcpESN_Fk4', 'maxresdefault'),
      avatar: ytImg('SAcpESN_Fk4'),
      fb: COVERS.aa,
      accent: '#284b7e',
      bio: 'Atif Aslam is one of South Asia\u2019s most iconic vocalists, celebrated for his unmistakable voice across Bollywood romances, Coke Studio Sufi qawwalis like Tajdar-e-Haram, and pop-rock classics.',
      discography: [
        { title: 'Tiger Zinda Hai (Dil Diyan Gallan)', year: '2017', type: 'Single', ytId: 'SAcpESN_Fk4' },
        { title: 'Coke Studio: Tajdar-e-Haram', year: '2015', type: 'Single', ytId: 'a18py61_F_w' },
        { title: 'Ajab Prem Ki Ghazab Kahani', year: '2009', type: 'Album', ytId: 'rTuxUAuJRyY' },
        { title: 'Jal Pari', year: '2004', type: 'Album', ytId: 'AKUk1v3rBvc' },
      ],
      fansAlsoLike: ['arijit-singh', 'karan-aujla'],
    },
    {
      id: 'arijit-singh',
      name: 'Arijit Singh',
      listeners: '44,920,680 monthly listeners',
      banner: ytImg('Umqb9KENgmk', 'maxresdefault'),
      avatar: ytImg('Umqb9KENgmk'),
      fb: COVERS.as,
      accent: '#7a283b',
      bio: 'Arijit Singh is the most-streamed Indian playback vocalist of the modern era, renowned for timeless emotional anthems including Tum Hi Ho, Channa Mereya, Kesariya, and Apna Bana Le.',
      discography: [
        { title: 'Aashiqui 2', year: '2013', type: 'Album', ytId: 'Umqb9KENgmk' },
        { title: 'Brahmastra', year: '2022', type: 'Album', ytId: 'NJAv_7lHUIU' },
        { title: 'Ae Dil Hai Mushkil', year: '2016', type: 'Album', ytId: '284Ov7ysmfA' },
        { title: 'Jawan (Chaleya)', year: '2023', type: 'Single', ytId: 'VAdGW7QDJiU' },
      ],
      fansAlsoLike: ['atif-aslam', 'karan-aujla'],
    },
  ];

  const PLAYLISTS = [
    {
      id: 'this-is-karan-aujla',
      title: 'This Is Karan Aujla',
      subtitle: `Playlist ${BUL} Spotify`,
      desc: `Aujla Szn 1 & essential hits from Karan Aujla ${DASH} Aujla Szn, Ashke, Real Badman, Softly & Tauba Tauba.`,
      owner: 'Spotify',
      img: ytImg('cWMxCE2HTag'),
      fb: COVERS.ka,
      accent: '#7c5c26',
      artistId: 'karan-aujla',
      songIds: [
        'ka-aujla-szn', 'ka-ashke', 'ka-real-badman', 'ka-straight-up', 'ka-rap-killa',
        'ka-softly', 'ka-tauba-tauba', 'ka-admirin-you', 'ka-52-bars',
        'ka-winning-speech', 'ka-wavy', 'ka-bachke-bachke', 'ka-on-top',
      ],
    },
    {
      id: 'this-is-atif-aslam',
      title: 'This Is Atif Aslam',
      subtitle: `Playlist ${BUL} Spotify`,
      desc: `Timeless Sufi, rock & romantic hits by Atif Aslam ${DASH} Dil Diyan Gallan, Tera Hone Laga Hoon & Tajdar-e-Haram.`,
      owner: 'Spotify',
      img: ytImg('SAcpESN_Fk4'),
      fb: COVERS.aa,
      accent: '#284b7e',
      artistId: 'atif-aslam',
      songIds: [
        'aa-tera-hone-laga-hoon', 'aa-dil-diyan-gallan', 'aa-tajdar-e-haram',
        'aa-jeene-laga-hoon', 'aa-pehli-nazar-mein', 'aa-tu-jaane-na', 'aa-aadat',
      ],
    },
    {
      id: 'this-is-arijit-singh',
      title: 'This Is Arijit Singh',
      subtitle: `Playlist ${BUL} Spotify`,
      desc: `The biggest soulful ballads & chartbusters from Arijit Singh ${DASH} Tum Hi Ho, Kesariya & Channa Mereya.`,
      owner: 'Spotify',
      img: ytImg('Umqb9KENgmk'),
      fb: COVERS.as,
      accent: '#7a283b',
      artistId: 'arijit-singh',
      songIds: [
        'as-tum-hi-ho', 'as-kesariya', 'as-channa-mereya', 'as-apna-bana-le',
        'as-agar-tum-saath-ho', 'as-chaleya', 'as-heeriye', 'as-tujhe-kitna',
      ],
    },
    {
      id: 'desi-trio-mix',
      title: 'Desi Trio Essentials',
      subtitle: `Playlist ${BUL} Muzammil`,
      desc: `Karan Aujla, Atif Aslam, and Arijit Singh ${DASH} every iconic hit in one curated mix.`,
      owner: 'Muzammil',
      img: COVERS.ka,
      fb: COVERS.ka,
      accent: '#1f5f3a',
      isCollage: true,
      songIds: [
        'ka-aujla-szn', 'aa-tera-hone-laga-hoon', 'as-tum-hi-ho', 'ka-softly',
        'ka-ashke', 'aa-dil-diyan-gallan', 'as-kesariya', 'ka-tauba-tauba',
        'aa-tajdar-e-haram', 'as-channa-mereya',
      ],
    },
    {
      id: 'liked-songs',
      title: 'Liked Songs',
      subtitle: `Playlist ${BUL} Your favorites`,
      desc: 'Songs you have saved across Karan Aujla, Atif Aslam, Arijit Singh, and custom YouTube URLs.',
      owner: 'Muzammil',
      img: COVERS.as,
      fb: COVERS.as,
      accent: '#4a2f7a',
      isLiked: true,
      songIds: [],
    },
  ];

  let toastEl, toastTimer;
  const toast = (msg) => {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.append(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  const parseYouTubeId = (input) => {
    const t = String(input || '').trim();
    if (!t) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(t)) return t;
    try {
      const u = new URL(t.startsWith('http') ? t : `https://${t}`);
      if (u.hostname.includes('youtu.be')) {
        const id = u.pathname.replace(/^\//, '').split('/')[0];
        return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
      }
      if (u.hostname.includes('youtube.com')) {
        const v = u.searchParams.get('v');
        if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
        const m = u.pathname.match(/\/(shorts|embed|live)\/([a-zA-Z0-9_-]{11})/);
        if (m) return m[2];
      }
    } catch {}
    return null;
  };

  const likedArr = load('spc_liked_v1', ['ka-softly', 'aa-tera-hone-laga-hoon', 'as-tum-hi-ho', 'ka-tauba-tauba']);
  const likedSet = new Set(likedArr);
  const followedSet = new Set(load('spc_followed_v1', ['karan-aujla']));
  const plAdditions = load('spc_pl_add_v1', {});

  const getPlaylistTracks = (pl) => {
    if (!pl) return [];
    if (pl.isLiked) return SONGS.filter((s) => likedSet.has(s.id));
    const ids = [...pl.songIds, ...(plAdditions[pl.id] || [])];
    return ids.map(songById).filter(Boolean);
  };

  const renderArtworkHtml = (pl) => {
    if (pl.isLiked) {
      return `<div class="liked-art"><svg viewBox="0 0 24 24" width="42%" height="42%" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></div>`;
    }
    if (pl.isCollage) {
      const imgs = [ytImg('gpkYsJighUY'), ytImg('rTuxUAuJRyY'), ytImg('Umqb9KENgmk'), ytImg('cWMxCE2HTag')];
      return `<div class="collage">${imgs.map((src, i) => `<img src="${src}" alt="${esc(pl.title)} ${i + 1}" onerror="this.src='${COVERS.ka}'">`).join('')}</div>`;
    }
    return `<img src="${esc(pl.img)}" alt="${esc(pl.title)}" onerror="this.src='${pl.fb}'">`;
  };

  const state = Object.assign(
    { song: SONGS[0], pos: 0, playing: false, shuffle: false, repeat: false, volume: 75, loaded: true },
    load('spc_player_static_v1', {})
  );
  const liveMatch = state.song?.id ? songById(state.song.id) : null;
  state.song = liveMatch ? { ...liveMatch, time: state.song.time || liveMatch.time } : SONGS[0];

  let queue = SONGS.slice(0, 13);
  let drag = null, dragPct = 0, lastSave = 0, lastVol = 75;
  const baseTitle = document.title;
  const duration = () => (state.song && secs(state.song.time || '3:00')) || 1;
  const savePlayer = () => { saveJson('spc_player_static_v1', state); lastSave = Date.now(); };
  window.addEventListener('pagehide', savePlayer);

  let yt = null, ytReady = false, ytLoading = false, pending = null, watch = null, errStreak = 0;
  let triedIds = new Set(state.song?.ytId ? [state.song.ytId] : []);

  const getNextFallbackId = (song) => {
    if (!song) return null;
    const candidates = [song.ytId, ...(song.altIds || [])].filter(Boolean);
    for (const id of candidates) {
      if (!triedIds.has(id)) return id;
    }
    return null;
  };

  const applyIframeAttrs = () => {
    try {
      const iframe = yt?.getIframe?.();
      if (iframe) {
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.setAttribute('allow', 'autoplay; encrypted-media');
      }
    } catch {}
  };

  const initYT = () => {
    if (yt || ytLoading) return;
    ytLoading = true;
    const holder = document.createElement('div');
    holder.id = 'yt-holder';
    holder.style.cssText = 'position:fixed;left:-9999px;top:0;width:200px;height:200px;pointer-events:none;opacity:0;';
    holder.innerHTML = '<div id="yt-player"></div>';
    document.body.append(holder);
    const make = () => {
      yt = new window.YT.Player('yt-player', {
        width: 200,
        height: 200,
        playerVars: Object.assign(
          { enablejsapi: 1, playsinline: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3 },
          location.protocol.startsWith('http') ? { origin: location.origin } : {}
        ),
        events: { onReady: onYTReady, onStateChange: onYTState, onError: onYTError },
      });
      applyIframeAttrs();
    };
    if (window.YT && window.YT.Player) return make();
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); make(); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { ytLoading = false; toast('Could not load YouTube audio player'); };
    document.head.append(s);
  };

  const onYTReady = () => {
    ytReady = true;
    applyIframeAttrs();
    yt.setVolume(state.volume);
    if (pending) {
      const p = pending;
      pending = null;
      startVideo(p.autoplay, p.start);
    }
  };

  const onYTState = (e) => {
    const S = window.YT.PlayerState;
    if (e.data === S.PLAYING) {
      errStreak = 0;
      clearTimeout(watch);
      state.playing = true;
      const d = yt.getDuration();
      if (d > 0 && state.song) state.song.time = clock(d);
      commit();
    } else if (e.data === S.PAUSED) {
      state.playing = false;
      commit();
    } else if (e.data === S.ENDED) {
      if (state.repeat) { yt.seekTo(0, true); yt.playVideo(); } else next();
    }
  };

  const onYTError = (e) => {
    clearTimeout(watch);
    const code = e?.data;
    if (code === 153) {
      errStreak = 0;
      state.playing = false;
      commit();
      toast('YouTube embed blocked (Error 153) - open via Live Server / http://localhost');
      return;
    }
    const altId = getNextFallbackId(state.song);
    if (altId && ytReady && yt) {
      triedIds.add(altId);
      yt.loadVideoById({ videoId: altId, startSeconds: 0 });
      return;
    }
    errStreak++;
    if (errStreak > Math.min(queue.length, 4)) {
      errStreak = 0;
      state.playing = false;
      commit();
      toast('YouTube embeds blocked here - try opening via local server');
      return;
    }
    toast('Track unavailable to embed, skipping...');
    setTimeout(next, 700);
  };

  const startVideo = (autoplay, start = 0) => {
    if (!state.song?.ytId) return;
    if (!ytReady) { pending = { autoplay, start }; initYT(); return; }
    const arg = { videoId: state.song.ytId, startSeconds: start };
    clearTimeout(watch);
    if (autoplay) {
      yt.loadVideoById(arg);
      watch = setTimeout(() => {
        if (yt && yt.getPlayerState && state.playing && yt.getPlayerState() !== 1 && yt.getPlayerState() !== 3) {
          state.playing = false;
          commit();
          toast('Press play to start audio');
        }
      }, 6000);
    } else {
      yt.cueVideoById(arg);
    }
  };

  const playSong = (song, newQueue) => {
    if (!song) return;
    if (Array.isArray(newQueue) && newQueue.length) queue = newQueue;
    triedIds = new Set(song.ytId ? [song.ytId] : []);
    Object.assign(state, { song: { ...song }, pos: 0, playing: true, loaded: true });
    startVideo(true, 0);
    commit();
  };

  const toggle = () => {
    if (!state.loaded || !state.song) return;
    const want = !state.playing;
    state.playing = want;
    if (ytReady) { want ? yt.playVideo() : yt.pauseVideo(); }
    else { pending = { autoplay: want, start: state.pos }; initYT(); }
    commit();
  };

  const seekTo = (sec) => {
    state.pos = Math.max(0, Math.min(sec, duration()));
    if (ytReady) { yt.seekTo(state.pos, true); if (!state.playing) yt.pauseVideo(); }
    else if (pending) pending.start = state.pos;
    commit();
  };

  const setVolume = (v) => {
    state.volume = Math.round(Math.max(0, Math.min(100, v)));
    if (state.volume > 0) lastVol = state.volume;
    if (ytReady) yt.setVolume(state.volume);
    savePlayer();
    renderPlayer();
  };

  const index = () => queue.findIndex((s) => s.id === state.song?.id || s.title === state.song?.title);
  const next = () => {
    if (!queue.length) return;
    let i = index();
    if (state.shuffle && queue.length > 1) {
      let pick = i;
      while (pick === i) pick = Math.floor(Math.random() * queue.length);
      i = pick;
    } else {
      i = (i + 1) % queue.length;
    }
    playSong(queue[i]);
  };
  const prev = () => (state.pos > 3 ? seekTo(0) : playSong(queue[(index() - 1 + queue.length) % queue.length]));

  setInterval(() => {
    if (!state.loaded || !state.playing || !ytReady || !yt.getCurrentTime) return;
    const d = yt.getDuration() || 0;
    if (d > 0 && state.song && Math.abs(duration() - d) > 1) state.song.time = clock(d);
    if (!drag) state.pos = yt.getCurrentTime() || 0;
    renderPlayer();
    if (Date.now() - lastSave > 1500) savePlayer();
  }, 500);

  const iconBtn = (act, label, icon, cls = '') =>
    `<button type="button" class="icon-btn ${cls}" data-act="${act}" aria-label="${label}"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">${icon}</svg></button>`;

  const buildPlayer = () => {
    const app = $('.app');
    if (!app) return;
    const el = document.createElement('footer');
    el.className = 'player';
    el.innerHTML = `
      <div class="np">
        <div class="thumb"><img src="" alt=""></div>
        <div class="np-text"><div class="np-title"></div><div class="np-artist"></div></div>
        ${iconBtn('like', 'Add to Liked Songs', I.like, 'heart')}
      </div>
      <div class="controls">
        <div class="ctrl-row">
          ${iconBtn('shuffle', 'Shuffle', I.shuffle)}
          ${iconBtn('prev', 'Previous', I.prev)}
          <button type="button" class="pp" data-act="toggle" aria-label="Play">${playSvg(16)}</button>
          ${iconBtn('next', 'Next', I.next)}
          ${iconBtn('repeat', 'Repeat', I.repeat)}
        </div>
        <div class="progress"><span class="t-now">0:00</span><div class="bar seek"><i></i></div><span class="t-total">0:00</span></div>
      </div>
      <div class="volume">
        <button type="button" class="btn btn-outline btn-small" data-act="ytmodal" style="padding:4px 10px;font-size:11px;margin-right:6px;">+ YouTube URL</button>
        ${iconBtn('mute', 'Mute', I.vol2, 'vol-btn')}
        <div class="bar vol"><i></i></div>
      </div>`;
    const old = $('.player', app);
    old ? old.replaceWith(el) : app.append(el);
  };

  function renderPlayer() {
    document.documentElement.classList.toggle('has-song', !!state.loaded);
    document.documentElement.classList.toggle('is-playing', !!state.playing);
    const { song, pos, playing } = state;
    document.title = state.loaded && song && playing ? `${song.title} ${BUL} ${song.artist}` : baseTitle;
    const p = $('.player');
    if (p && song && state.loaded) {
      const cover = $('.thumb img', p);
      if (cover) {
        if (cover.getAttribute('src') !== song.img) cover.src = song.img;
        cover.alt = song.title;
        cover.onerror = () => { cover.src = song.fb || COVERS.ka; };
      }
      $('.np-title', p).textContent = song.title;
      $('.np-artist', p).textContent = song.artist;
      const liked = likedSet.has(song.id);
      const heart = $('.heart', p);
      heart.classList.toggle('on', liked);
      $('svg', heart).innerHTML = liked ? I.liked : I.like;
      if (!drag) {
        $('.t-now', p).textContent = clock(pos);
        $('.seek i', p).style.width = `${Math.min(100, (pos / duration()) * 100)}%`;
      }
      $('.t-total', p).textContent = song.time;
      $('.pp', p).innerHTML = playing ? pauseSvg(16) : playSvg(16);
      $('.pp', p).setAttribute('aria-label', playing ? 'Pause' : 'Play');
      $('[data-act="shuffle"]', p).classList.toggle('on', state.shuffle);
      $('[data-act="repeat"]', p).classList.toggle('on', state.repeat);
      $('.vol i', p).style.width = `${state.volume}%`;
      $('.vol-btn svg', p).innerHTML = state.volume === 0 ? I.mute : state.volume < 50 ? I.vol1 : I.vol2;
    }
    const big = $('.big-play');
    if (big) {
      big.innerHTML = playing ? pauseSvg(22) : playSvg(22);
      big.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    }
    $$('.tracks tbody tr').forEach((tr) => {
      tr.classList.toggle('playing', !!state.loaded && !!song && tr.dataset.songId === song.id);
    });
  }

  function commit() { savePlayer(); renderPlayer(); }

  const toggleLike = (songId) => {
    if (!songId) return;
    const on = !likedSet.has(songId);
    on ? likedSet.add(songId) : likedSet.delete(songId);
    saveJson('spc_liked_v1', [...likedSet]);
    toast(on ? 'Added to Liked Songs' : 'Removed from Liked Songs');
    $$(`[data-like-id="${songId}"]`).forEach((b) => {
      b.classList.toggle('on', on);
      b.innerHTML = `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">${on ? I.liked : I.like}</svg>`;
    });
    const likedCountEl = $('#likedCountMeta');
    if (likedCountEl) likedCountEl.textContent = `Playlist ${BUL} ${likedSet.size} songs`;
    renderPlayer();
  };

  const populateSidebar = () => {
    const list = $('#sidebarLib');
    if (!list) return;
    const currentId = new URLSearchParams(location.search).get('id');
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    list.innerHTML = [
      ...PLAYLISTS.map((pl) => {
        const countText = pl.isLiked ? `Playlist ${BUL} ${likedSet.size} songs` : pl.subtitle;
        const active = page === 'playlist.html' && (currentId || 'this-is-karan-aujla') === pl.id ? ' active' : '';
        return `<li><a href="playlist.html?id=${pl.id}" class="lib-item${active}">
          <div class="thumb">${renderArtworkHtml(pl)}</div>
          <div style="min-width:0"><strong>${esc(pl.title)}</strong><span${pl.isLiked ? ' id="likedCountMeta"' : ''}>${esc(countText)}</span></div>
        </a></li>`;
      }),
      ...ARTISTS.map((ar) => {
        const active = page === 'artist.html' && (currentId || 'karan-aujla') === ar.id ? ' active' : '';
        return `<li><a href="artist.html?id=${ar.id}" class="lib-item${active}">
          <div class="thumb round"><img src="${esc(ar.avatar)}" alt="${esc(ar.name)}" onerror="this.src='${ar.fb}'"></div>
          <div style="min-width:0"><strong>${esc(ar.name)}</strong><span>Artist</span></div>
        </a></li>`;
      }),
    ].join('');
  };

  const renderTrackRows = (songs, showPlays = false) =>
    songs
      .map((s, i) => {
        const liked = likedSet.has(s.id);
        const playing = state.loaded && state.song?.id === s.id;
        return `<tr data-song-id="${esc(s.id)}" class="${playing ? 'playing' : ''}">
          <td class="num"><span class="n">${i + 1}</span><span class="hover-play">${playSvg(14)}</span></td>
          <td>
            <div class="song">
              <div class="mini"><img src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy" onerror="this.src='${s.fb || COVERS.ka}'"></div>
              <div style="min-width:0">
                <strong>${esc(s.title)}</strong>
                <span>${s.artistId ? `<a href="artist.html?id=${esc(s.artistId)}" class="artist-link" onclick="event.stopPropagation()">${esc(s.artist)}</a>` : esc(s.artist)}</span>
              </div>
            </div>
          </td>
          <td class="album">${esc(showPlays ? (s.plays || s.album) : s.album)}</td>
          <td class="like-cell">
            <button type="button" class="row-like ${liked ? 'on' : ''}" data-like-id="${esc(s.id)}" aria-label="Save track">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">${liked ? I.liked : I.like}</svg>
            </button>
          </td>
          <td class="time">${esc(s.time)}</td>
        </tr>`;
      })
      .join('');

  const openYtModal = () => {
    let modal = $('#ytModalBackdrop');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ytModalBackdrop';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="ytModalTitle">
          <div class="modal-head">
            <h2 id="ytModalTitle">Play Audio from YouTube URL</h2>
            <button type="button" class="modal-close" id="ytModalClose" aria-label="Close">X</button>
          </div>
          <p>Paste any YouTube video or music URL below to play audio-only and optionally save it to a playlist.</p>
          <form id="ytModalForm">
            <input type="url" id="ytUrlInput" placeholder="https://www.youtube.com/watch?v=..." required autocomplete="off">
            <select id="ytTargetPlaylist">
              <option value="">Play now without saving to playlist</option>
              ${PLAYLISTS.filter((p) => !p.isLiked).map((p) => `<option value="${p.id}">Add to: ${esc(p.title)}</option>`).join('')}
            </select>
            <div class="modal-err hidden" id="ytModalErr"></div>
            <div class="modal-actions">
              <button type="button" class="btn btn-ghost btn-small" id="ytModalCancel">Cancel</button>
              <button type="submit" class="btn btn-green btn-small">Play Audio</button>
            </div>
          </form>
        </div>`;
      document.body.append(modal);
      const close = () => modal.classList.add('hidden');
      $('#ytModalClose', modal).addEventListener('click', close);
      $('#ytModalCancel', modal).addEventListener('click', close);
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
      $('#ytModalForm', modal).addEventListener('submit', async (e) => {
        e.preventDefault();
        const url = $('#ytUrlInput', modal).value.trim();
        const err = $('#ytModalErr', modal);
        const vid = parseYouTubeId(url);
        if (!vid) {
          err.textContent = 'Please enter a valid YouTube link (e.g. youtube.com/watch?v=... or youtu.be/...).';
          err.classList.remove('hidden');
          return;
        }
        err.classList.add('hidden');
        let title = `YouTube Audio (${vid})`;
        let artist = 'YouTube Stream';
        try {
          const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${vid}`)}&format=json`);
          if (r.ok) {
            const j = await r.json();
            if (j.title) title = j.title;
            if (j.author_name) artist = j.author_name;
          }
        } catch {}
        const newSong = {
          id: `yt-${vid}-${Date.now()}`,
          title,
          artist,
          album: 'YouTube Audio',
          time: '3:30',
          ytId: vid,
          img: ytImg(vid),
          fb: COVERS.ka,
        };
        SONGS.push(newSong);
        customSongs.push(newSong);
        saveJson('spc_custom_songs_v1', customSongs);
        const targetPl = $('#ytTargetPlaylist', modal).value;
        if (targetPl) {
          plAdditions[targetPl] = [...(plAdditions[targetPl] || []), newSong.id];
          saveJson('spc_pl_add_v1', plAdditions);
        }
        close();
        playSong(newSong, [newSong, ...SONGS]);
        toast(`Playing audio: ${title}`);
        if ($('#playlistBody')) renderPlaylistPage();
      });
    }
    $('#ytUrlInput', modal).value = '';
    $('#ytModalErr', modal).classList.add('hidden');
    modal.classList.remove('hidden');
    $('#ytUrlInput', modal).focus();
  };

  function renderHomePage() {
    const tilesEl = $('#homeTiles');
    const playlistsEl = $('#homePlaylists');
    const popularEl = $('#homePopular');
    const artistsEl = $('#homeArtists');
    if (!tilesEl) return;

    const tiles = [
      PLAYLISTS[4], // Liked Songs
      PLAYLISTS[0], // This Is Karan Aujla
      PLAYLISTS[1], // This Is Atif Aslam
      PLAYLISTS[2], // This Is Arijit Singh
      PLAYLISTS[3], // Desi Trio Essentials
    ];
    tilesEl.innerHTML = tiles
      .map((pl) => `<li><a href="playlist.html?id=${pl.id}" class="tile">
        <div class="thumb">${renderArtworkHtml(pl)}</div>
        <span class="tile-title">${esc(pl.title)}</span>
        <button type="button" class="play" data-play-pl="${pl.id}" aria-label="Play ${esc(pl.title)}">${playSvg(16)}</button>
      </a></li>`)
      .join('');

    playlistsEl.innerHTML = PLAYLISTS.slice(0, 4)
      .map((pl) => `<li><a href="playlist.html?id=${pl.id}" class="card">
        <div class="art">${renderArtworkHtml(pl)}<button type="button" class="play" data-play-pl="${pl.id}" aria-label="Play ${esc(pl.title)}">${playSvg(18)}</button></div>
        <h3>${esc(pl.title)}</h3>
        <p>${esc(pl.desc)}</p>
      </a></li>`)
      .join('');

    const featuredSongs = ['ka-aujla-szn', 'ka-ashke', 'ka-softly', 'aa-tera-hone-laga-hoon', 'as-tum-hi-ho', 'ka-tauba-tauba', 'aa-dil-diyan-gallan', 'as-kesariya']
      .map(songById)
      .filter(Boolean);
    popularEl.innerHTML = featuredSongs
      .map((s) => `<li><div class="card" data-play-song="${esc(s.id)}">
        <div class="art"><img src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy" onerror="this.src='${s.fb}'"><button type="button" class="play" data-play-song="${esc(s.id)}" aria-label="Play ${esc(s.title)}">${playSvg(18)}</button></div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.artist)} ${BUL} ${esc(s.album)}</p>
      </div></li>`)
      .join('');

    artistsEl.innerHTML = ARTISTS
      .map((ar) => `<li><a href="artist.html?id=${ar.id}" class="card round">
        <div class="art"><img src="${esc(ar.avatar)}" alt="${esc(ar.name)}" loading="lazy" onerror="this.src='${ar.fb}'"><button type="button" class="play" data-play-artist="${ar.id}" aria-label="Play ${esc(ar.name)}">${playSvg(18)}</button></div>
        <h3>${esc(ar.name)}</h3>
        <p>${esc(ar.listeners)}</p>
      </a></li>`)
      .join('');
  }

  function renderPlaylistPage() {
    const body = $('#playlistBody');
    if (!body) return;
    const pid = new URLSearchParams(location.search).get('id') || 'this-is-karan-aujla';
    const pl = PLAYLISTS.find((p) => p.id === pid) || PLAYLISTS[0];
    const tracks = getPlaylistTracks(pl);
    queue = tracks.length ? tracks : SONGS;

    const mainEl = $('main.main');
    if (mainEl) mainEl.style.background = `linear-gradient(180deg, ${pl.accent}77 0px, #121212 310px)`;

    const tabsEl = $('#playlistTabs');
    if (tabsEl) {
      tabsEl.innerHTML = PLAYLISTS.map((p) => `<a href="playlist.html?id=${p.id}" class="pl-tab${p.id === pl.id ? ' active' : ''}">${esc(p.title)}</a>`).join('');
    }

    const totalSec = tracks.reduce((sum, t) => sum + secs(t.time), 0);
    const mins = Math.max(1, Math.round(totalSec / 60));
    $('#plCover').innerHTML = renderArtworkHtml(pl);
    $('#plTitle').textContent = pl.title;
    $('#plDesc').textContent = pl.desc;
    $('#plMeta').innerHTML = `<b>${esc(pl.owner)}</b> ${BUL} ${tracks.length} ${tracks.length === 1 ? 'song' : 'songs'}, about ${mins} min`;
    body.innerHTML = tracks.length
      ? renderTrackRows(tracks, false)
      : `<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--muted);">No songs in this playlist yet. Click + on any track to save it here.</td></tr>`;
    renderPlayer();
  }

  function renderArtistPage() {
    const popBody = $('#artistPopularBody');
    if (!popBody) return;
    const aid = new URLSearchParams(location.search).get('id') || 'karan-aujla';
    const ar = ARTISTS.find((a) => a.id === aid) || ARTISTS[0];
    const tracks = SONGS.filter((s) => s.artistId === ar.id);
    queue = tracks;

    const mainEl = $('main.main');
    if (mainEl) mainEl.style.background = `linear-gradient(180deg, ${ar.accent}88 0px, #121212 340px)`;

    const hero = $('#artistHero');
    hero.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,.8)), url('${ar.banner}')`;
    $('#artistName').textContent = ar.name;
    $('#artistListeners').textContent = ar.listeners;

    const followBtn = $('.follow-btn');
    if (followBtn) {
      const following = followedSet.has(ar.id);
      followBtn.classList.toggle('following', following);
      followBtn.textContent = following ? 'Following' : 'Follow';
      followBtn.dataset.artistId = ar.id;
    }

    popBody.innerHTML = renderTrackRows(tracks, true);

    $('#artistDisco').innerHTML = ar.discography
      .map((d) => `<li><div class="card" data-play-yt="${esc(d.ytId)}" data-title="${esc(d.title)}" data-artist="${esc(ar.name)}">
        <div class="art"><img src="${esc(ytImg(d.ytId))}" alt="${esc(d.title)}" loading="lazy" onerror="this.src='${ar.fb}'"><button type="button" class="play" aria-label="Play ${esc(d.title)}">${playSvg(18)}</button></div>
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.year)} ${BUL} ${esc(d.type)}</p>
      </div></li>`)
      .join('');

    $('#artistFans').innerHTML = ar.fansAlsoLike
      .map((id) => ARTISTS.find((a) => a.id === id))
      .filter(Boolean)
      .map((other) => `<li><a href="artist.html?id=${other.id}" class="card round">
        <div class="art"><img src="${esc(other.avatar)}" alt="${esc(other.name)}" loading="lazy" onerror="this.src='${other.fb}'"><span class="play">${playSvg(18)}</span></div>
        <h3>${esc(other.name)}</h3>
        <p>${esc(other.listeners)}</p>
      </a></li>`)
      .join('');

    $('#artistAboutImg').src = ar.avatar;
    $('#artistAboutImg').onerror = () => { $('#artistAboutImg').src = ar.fb; };
    $('#artistAboutName').textContent = ar.name;
    $('#artistAboutBio').textContent = ar.bio;
    renderPlayer();
  }

  function initSearchPage() {
    const input = $('#searchInput');
    if (!input) return;
    const browse = $('#browse'), results = $('#results'), body = $('#resultRows'), count = $('#resultCount'), empty = $('#noResults'), table = $('#resultTable');
    const run = () => {
      const raw = input.value.trim();
      const q = raw.toLowerCase();
      browse.classList.toggle('hidden', !!q);
      results.classList.toggle('hidden', !q);
      if (!q) return;
      const vid = parseYouTubeId(raw);
      const found = SONGS.filter((s) =>
        [s.title, s.artist, s.album].some((v) => v.toLowerCase().includes(q)) || (vid && s.ytId === vid)
      );
      queue = found.length ? found : SONGS;
      body.innerHTML = renderTrackRows(found, false);
      table.classList.toggle('hidden', !found.length);
      empty.classList.toggle('hidden', !!found.length);
      const eq = $('#emptyQuery');
      if (eq) eq.textContent = raw;
      count.textContent = `${found.length} ${found.length === 1 ? 'song' : 'songs'} found`;
      renderPlayer();
    };
    input.addEventListener('input', run);
    const paramQ = new URLSearchParams(location.search).get('q');
    if (paramQ) input.value = paramQ;
    run();
  }

  function initAuthPage() {
    const form = $('#authForm');
    if (!form) return;
    const tabs = $$('.auth-tab'), title = $('#authTitle'), submit = $('#authSubmit'), foot = $('#authFoot');
    let mode = location.hash === '#signup' ? 'signup' : 'login';
    const setMode = (m) => {
      mode = m;
      const signup = m === 'signup';
      tabs.forEach((t) => t.classList.toggle('active', t.dataset.mode === m));
      $$('.signup-only').forEach((el) => el.classList.toggle('hidden', !signup));
      if (title) title.textContent = signup ? 'Sign up for free' : 'Log in to Spotify';
      if (submit) submit.textContent = signup ? 'Create account' : 'Log in';
      if (foot) foot.innerHTML = signup ? 'Already have an account? <a href="#" data-mode="login">Log in here</a>.' : 'Don\'t have an account? <a href="#" data-mode="signup">Sign up for free</a>.';
      $$('.field').forEach((f) => { f.classList.remove('bad'); const msg = $('.msg', f); if (msg) msg.textContent = ''; });
    };
    tabs.forEach((t) => t.addEventListener('click', () => setMode(t.dataset.mode)));
    if (foot) foot.addEventListener('click', (e) => { const a = e.target.closest('a[data-mode]'); if (a) { e.preventDefault(); setMode(a.dataset.mode); } });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#name')?.value.trim() || '';
      const email = $('#email')?.value.trim() || '';
      const pass = $('#password')?.value || '';
      const errors = [
        [mode === 'signup' && name.length < 2, 'name', 'Please enter your name (at least 2 letters).'],
        [!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'email', 'Enter a valid email address.'],
        [pass.length < 6, 'password', 'Password must be at least 6 characters.'],
      ].filter(([bad]) => bad);
      $$('.field').forEach((f) => { f.classList.remove('bad'); const m = $('.msg', f); if (m) m.textContent = ''; });
      errors.forEach(([, id, msg]) => {
        const f = $(`#${id}`)?.closest('.field');
        if (f) { f.classList.add('bad'); const m = $('.msg', f); if (m) m.textContent = msg; }
      });
      if (errors.length) return;

      const users = load('spc_accounts_v1', {});
      const key = email.toLowerCase();
      if (mode === 'signup') {
        users[key] = { name, email, pass };
        saveJson('spc_accounts_v1', users);
        saveJson('spc_user_v1', { name, email });
        toast(`Welcome, ${name}!`);
        setTimeout(() => { location.href = 'index.html'; }, 700);
      } else {
        const stored = users[key];
        if (stored && stored.pass !== pass) {
          const f = $('#password')?.closest('.field');
          if (f) { f.classList.add('bad'); $('.msg', f).textContent = 'Incorrect password.'; }
          return;
        }
        const display = stored?.name || email.split('@')[0];
        saveJson('spc_user_v1', { name: display, email });
        toast(`Welcome back, ${display}!`);
        setTimeout(() => { location.href = 'index.html'; }, 700);
      }
    });
    setMode(mode);
  }

  const showUser = (name, email) => {
    const shown = name || email.split('@')[0];
    const letter = (shown[0] || 'U').toUpperCase();
    $$('.top-actions, .site-nav .right').forEach((box) => {
      $$('a[href^="login.html"]', box).forEach((a) => a.remove());
      let menu = $('.user-menu', box);
      if (!menu) {
        menu = document.createElement('div');
        menu.className = 'user-menu';
        menu.innerHTML = '<button type="button" class="avatar" aria-label="Account menu"></button><div class="user-dropdown"><div class="u-name"></div><div class="u-mail"></div><button type="button" class="logout-btn">Log out</button></div>';
        box.append(menu);
      }
      $('.avatar', menu).textContent = letter;
      $('.u-name', menu).textContent = shown;
      $('.u-mail', menu).textContent = email;
    });
  };

  const pctOf = (bar, e) => { const r = bar.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const dragMove = (e) => {
    if (!drag) return;
    const pct = pctOf(drag, e);
    $('i', drag).style.width = `${pct * 100}%`;
    if (drag.classList.contains('vol')) setVolume(pct * 100);
    else { dragPct = pct; const t = $('.t-now'); if (t) t.textContent = clock(pct * duration()); }
  };
  const dragEnd = () => {
    if (!drag) return;
    const bar = drag;
    drag = null;
    bar.classList.remove('dragging');
    if (bar.classList.contains('seek')) seekTo(dragPct * duration());
  };
  document.addEventListener('pointerdown', (e) => {
    const bar = e.target.closest('.player .bar');
    if (!bar || !state.loaded) return;
    drag = bar;
    bar.classList.add('dragging');
    if (bar.setPointerCapture) bar.setPointerCapture(e.pointerId);
    dragMove(e);
  });
  document.addEventListener('pointermove', dragMove);
  document.addEventListener('pointerup', dragEnd);
  document.addEventListener('pointercancel', dragEnd);

  const playerActs = {
    toggle, next, prev,
    shuffle: () => { state.shuffle = !state.shuffle; toast(state.shuffle ? 'Shuffle on' : 'Shuffle off'); commit(); },
    repeat: () => { state.repeat = !state.repeat; toast(state.repeat ? 'Repeat on' : 'Repeat off'); commit(); },
    mute: () => setVolume(state.volume > 0 ? 0 : (lastVol || 75)),
    like: () => toggleLike(state.song?.id),
    ytmodal: openYtModal,
  };

  document.addEventListener('click', (e) => {
    const menu = e.target.closest('.user-menu');
    $$('.user-menu.open').forEach((m) => { if (m !== menu) m.classList.remove('open'); });
    if (menu) {
      if (e.target.closest('.avatar')) { menu.classList.toggle('open'); return; }
      if (e.target.closest('.logout-btn')) {
        try { localStorage.removeItem('spc_user_v1'); } catch {}
        location.href = 'login.html';
        return;
      }
    }

    const pAct = e.target.closest('.player [data-act]');
    if (pAct) { playerActs[pAct.dataset.act]?.(); return; }

    const rowLike = e.target.closest('[data-like-id]');
    if (rowLike) { e.stopPropagation(); toggleLike(rowLike.dataset.likeId); return; }

    const openYt = e.target.closest('[data-open-yt-modal]');
    if (openYt) { e.preventDefault(); openYtModal(); return; }

    const playPlBtn = e.target.closest('[data-play-pl]');
    if (playPlBtn) {
      e.preventDefault();
      e.stopPropagation();
      const pl = PLAYLISTS.find((p) => p.id === playPlBtn.dataset.playPl);
      const tracks = getPlaylistTracks(pl);
      if (!tracks.length) { toast('No songs in this playlist yet'); return; }
      playSong(tracks[0], tracks);
      toast(`Playing ${pl.title}`);
      return;
    }

    const playArtistBtn = e.target.closest('[data-play-artist]');
    if (playArtistBtn) {
      e.preventDefault();
      e.stopPropagation();
      const tracks = SONGS.filter((s) => s.artistId === playArtistBtn.dataset.playArtist);
      if (tracks.length) playSong(tracks[0], tracks);
      return;
    }

    const songCard = e.target.closest('[data-play-song]');
    if (songCard) {
      e.preventDefault();
      const s = songById(songCard.dataset.playSong);
      if (s) playSong(s, SONGS);
      return;
    }

    const ytCard = e.target.closest('[data-play-yt]');
    if (ytCard) {
      e.preventDefault();
      const vid = ytCard.dataset.playYt;
      const match = SONGS.find(
        (s) => s.ytId === vid || (s.altIds && s.altIds.includes(vid)) || s.coverId === vid
      ) || {
        id: `rel-${vid}`,
        title: ytCard.dataset.title || 'Release',
        artist: ytCard.dataset.artist || 'Artist',
        time: '3:15',
        ytId: vid,
        img: ytImg(vid),
        fb: COVERS.ka,
      };
      playSong(match, SONGS);
      return;
    }

    const tr = e.target.closest('.tracks tbody tr[data-song-id]');
    if (tr) {
      const s = songById(tr.dataset.songId);
      if (s) playSong(s);
      return;
    }

    const bigPlay = e.target.closest('.big-play');
    if (bigPlay) {
      e.preventDefault();
      if (queue.some((s) => s.id === state.song?.id)) toggle();
      else if (queue.length) playSong(queue[0], queue);
      return;
    }

    const followBtn = e.target.closest('.follow-btn');
    if (followBtn) {
      e.preventDefault();
      const aid = followBtn.dataset.artistId || 'karan-aujla';
      const on = !followedSet.has(aid);
      on ? followedSet.add(aid) : followedSet.delete(aid);
      saveJson('spc_followed_v1', [...followedSet]);
      followBtn.classList.toggle('following', on);
      followBtn.textContent = on ? 'Following' : 'Follow';
      toast(on ? 'Following artist' : 'Unfollowed artist');
      return;
    }

    const cat = e.target.closest('.cat');
    if (cat) {
      e.preventDefault();
      const inp = $('#searchInput');
      if (inp) { inp.value = cat.dataset.q || ''; inp.dispatchEvent(new Event('input')); inp.focus(); }
      return;
    }

    const arrow = e.target.closest('.arrow');
    if (arrow) {
      arrow.dataset.dir === 'back' ? history.back() : history.forward();
      return;
    }

    const actBtn = e.target.closest('[data-pl-action]');
    if (actBtn) {
      const kind = actBtn.dataset.plAction;
      if (kind === 'shuffle') playerActs.shuffle();
      else if (kind === 'yt') openYtModal();
      else if (kind === 'save') {
        const on = actBtn.classList.toggle('on');
        toast(on ? 'Saved to Your Library' : 'Removed from Your Library');
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'BUTTON', 'A', 'SUMMARY', 'SELECT'].includes(e.target.tagName)) {
      e.preventDefault();
      toggle();
    }
  });

  const g = $('.greeting');
  if (g) {
    const h = new Date().getHours();
    const user = load('spc_user_v1');
    g.textContent = `${h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}${user?.name ? `, ${user.name}` : ''}`;
  }

  const savedUser = load('spc_user_v1');
  if (savedUser?.email) showUser(savedUser.name, savedUser.email);

  const app = $('.app');
  if (app) {
    buildPlayer();
    const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    app.insertAdjacentHTML(
      'beforeend',
      `<nav class="bottom-nav" aria-label="Main">${[
        ['index.html', 'Home'],
        ['search.html', 'Search'],
        ['playlist.html', 'Library'],
        ['premium.html', 'Premium'],
      ]
        .map(([href, label]) => `<a href="${href}"${href === here ? ' class="active" aria-current="page"' : ''}>${label}</a>`)
        .join('')}</nav>`
    );
  }

  populateSidebar();
  renderHomePage();
  renderPlaylistPage();
  renderArtistPage();
  initSearchPage();
  initAuthPage();

  if (state.loaded) state.playing = false;
  if (state.loaded && state.song && $('.app')) startVideo(false, state.pos);
  renderPlayer();
})();
