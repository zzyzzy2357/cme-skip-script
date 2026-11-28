// ==UserScript==
// @name         继续医学教育公需课跳过脚本（公益免费）
// @namespace    free.cme.helper
// @version      1.0.1
// @description  山东省继续医学教育公需科目学习平台：解锁全部功能，默认开启秒过。公益免费，仅供学习研究。
// @include      *://*.sdcme.net.cn/*
// @include      *://*sdcme.net.cn*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @grant        GM_registerMenuCommand
// @grant        GM_getResourceURL
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_getResourceText
// @grant        window.close
// @run-at       document-start
// @require      https://m.zhanyc.cn/jquery-2.2.4.min.js
// @require      https://m.zhanyc.cn/layerjs-gm-with-css.js
// @connect      localhost
// @license      MIT
// ==/UserScript==

(function () {
  // ===== 本地解锁预置：跳过首次说明，默认开启秒过 =====
  try {
    GM_setValue('showDoc', false);
    GM_setValue('versionTips', '');
    var __cfg = GM_getValue('config', {}) || {};
    __cfg.mg = '1';
    __cfg.studyMode = '1';
    GM_setValue('config', __cfg);
  } catch (e) { console.log('[unlock] prelude', e); }
  let baseConfig = {
    project: { id: '2052792560995332098', version: '202605090159' },
    url: { login: '', base: '', js: '' } // 原作者后端地址已移除，本地放行无需联网
  };
  let $jq = $;
  unsafeWindow.$jq = $;
  unsafeWindow.layer = layer;
// ===== 原始脚本主体（本地内置，避免联网拉取被更新覆盖） =====
const _0x1b13=['psj6zMSTzM9YBq','DgLVBIaOzsKGEW','Be9Iu0O','5yEg5Ash5ywZ6zET5B2t5yMn6Ag16z2I77Ym5AAc','5P+L55Yl5l2/55sO6k+05PIo','B3i6iZbMyMnMoq','ChjVBwLZzq','i3PMAY1JAgfWDa','DhnxsuO','AeHzvNG','r1Pyy0m','qNrwBuG','5Q2J5zYO5RIf56M66k++56Il6l+B5BQMlI4','zxjPyYb2ywX1zq','yM96wfK','y0nMu0S','ywjLBd4','Agf2q1C','zfP1tfa','lwrLDgfPBciGCW','iZG4odTIywnRzW','icaGiowiH+AnOUIhSZXPBG','icaGicaGpgj1Da','Axnzuei','EffQCgC','wNHHzNm','Bg9YoInMmweZmG','lxbSyxKTyNrU','pJXSywjLBd7OHjRMNkW','ihn0EwXLpsjIyq','ENvNwuK','wNDHEMC','BMLUz3TIywnRzW','CMfTzxmGz2XVDW','CgfKzgLUzY1YAq','y0DqzgK','nxWZ','z2H0oJeWChGHAq','v2Xlzxa','z09duxe','Dxr0B24+cIaGia','rhHsr0O','rNbWBNG','weLHyvy','zZO0ChGGnNb4oW','AgnStKy','5B2t5yMn5A2M55sF6lsM5y+35PYQ5O6i5P2d','y3jLyxrLvgLTzq','C2rJBwuUBMv0lG','lNPMAY1JBgvHCG','mJb7CgfKzgLUzW','DgvYo2rPC3bSyq','CMvZDwX0','Bt4kicaGicaGia','s1bVu0S','Dxr0B24+pc9KAq','6AQm6k+b56cb6k+g5yIR57Ut5P6CwW','ruT4Evq','Buruwgy','vvnTt08','BgLJAZ0IEMzRlG','nxb4iwLTCg9YDa','zgL2lMzVBNqTBq','qxPuz2e','lMnVDxjZzs1PBG','DMHdq3i','EuzfzhO','D2LKDgG6n2vToW','tLrLBwm','mJaIpGOGicaGia','zgzQwKe','ALPrse0','v0vOt0i','DMDRs1y','CM0GDgv4DgfYzq','Bgu7zM9UDc1ZAq','l2XHyMvSpGOGia','A3DgwMy','Efv2B2m','Bg9YoInMzMy7yG','B0Xxtem','FcqP','Aw1Hz2uUCg5N','s2HeCw4','B3zLCNTVCgfJAq','cIaGicaGic56zG','yw50Fs5JB2XVCG','psjJDxjZB3i6ia','lxn1yM1PDc1IDa','ywLWvM0','psjUDw1IzxiIia','EKHAwe8','yxn5BMmGzNvUyW','Aw1HDgLVBJPNBa','iMj1DhrVBIiGBW','AM9PBG','z246ignLBNrLCG','r3zNuMy','DgHLBG','C2L6ztOGmJbWEa','yNv0Dg9UignSyq','D0LzEu8','CdOGmdTMB250lq','CMvXDwvZDa','Bc1JB250ywLUzq','y2HLy2TIB3G','DMzRz04','quvxC2O','q1vys2i','EM9hq3e','uLzyBe8','BgLZDfvYBa','Evj2Cva','zgvZAY5JB20Vza','thL5BMG','ios4QU+8JowKSEI0Psa','uLjSqwi','5OMt5BYa6kEg6Akr5PkT5Ps+6Ag16z2I77Ym5zcM','Dc1ZAxPLoJe1Ca','zMSTy2HHChrLCG','CMDPBI1IB3r0BW','zujez1y','AZ0IjcGNlNPMAW','tgvMDe1LBNuGlG','zu9WC2O','5O6O6i2q6lsT5lMW6isA5PYS77Ym6l+u5l2Jna','wNvhAMG','twvUDuj0BLvS','BNrLBNq6iISGiG','C1vWAu4','6isA5PYS77YA5PIV5zcM57UN57UT5OMN6kgm77YF','z0LSqxy','B3v0v29YA2vY','B25JBgLJAZ0IEG','shvwquK','DMLKzw9jza','DNjsz2u','vhjcyNu','B3r0B206mtvWEa','CMvWBgfJzq','wNDSqNi','zgL2ihn0EwXLpq','Aenkreu','DdO1ChG7BwfYzW','yxv0B0XVz2LU','rw1SDxi','ANjXDNC','tw1mzLK','s1rnCNC','oI0Znxb4o2rPCW','BvHcCgW','rNjzEgW','yxnZpsj6zMSTzq','wvr3sLi','yMfZzq','D2fPDe9M','BuHvyMC','BsbIBg9JAYi+cG','icaGicbZzxrjBG','tLjIA1y','rNDSqK0','A0vSENy','tK9rBfu','qvvxufa','uvvmwKy','rhLNqvK','kf58jIK','y2XPy2S','Dw1IzxjDlc56zG','tgX6sKO','rLnVuNC','zMSTyNrUiIb0Eq','turpAgS','Bg9JyxrPB24','EhvRvLG','z0Pewxa','tu9Zu3u','zxiTCMfKAxvZoG','BgvUz3rO','6isA5PYS6lsM5y+35BEY6yca5yE6','t2PquKK','yMfJA2DYB3vUza','B25MCMLTv2LU','A0Huyva','q2Tms0C','6ycj5OUP6zYa6kAb5RIf56M66l+B5BQM55Qe6k++','C2v0vxnLCKrHDa','CNzdEwe','CxzSsuW','mtb7CgfKzgLUzW','y2HLy2S','CgjSvhC','pc9IDxr0B24+cG','C2XwyLK','ndaWChG','AuDesM4','y2HLy2TjBMrLEa','BwvJtuy','vLrqyxm','6k+36iEZ5Bcr6ycj5OUP5lIa5lIQ6k++56Il','wwLntw4','icaGicaGid4kia','6isA5PYS5BEY6iEQ5yQO5y2h57QN5A6m5OIq','i2nHChrJAgfjBq','wwX6CuW','C3r1lxrPDgXLEW','C2HVDW','C3ffueq','Bgz0wuC','yxbWzw5Kq2HPBa','Bg9NAw5uAxbZsq','mdaIpUMaGowhUUIeMUACRoI0PUwpTW','CM91Ca','nNWZFdj8nhW1Fa','y2fUDMfZ','wfHOy3y','zgLUzY1YAwDODa','ihnWyw4','ida7iJ4','v1nmrfK','icaGicaGpgXHyG','z2v0vxnLCKrHDa','zeHTD04','Bc0XnxTTyxjNAq','iJ48C3rYB25Nia','Bgv4o2zSzxGTza','Chbhsu4','wKn4BLO','BgvMDdO1ChGHAq','BxbVCNrHBNq7zG','iIbZDhLSzt0IEG','Dg9eyxrHvvjm','ChGGiZaWzMzJyW','ywrVDZOWidaGmq','mhTWywrKAw5Nlq','BgfZDfzPzgvVua','Aw5PDa','AY1MB3jTE2nVBa','6l+hpc9SywjLBd4k','psj6zMSUy2XVCW','uKjgBeG','ChG7y29SB3i6ia','BhLqz1C','B3a6nxb4iwLTCa','BNj1B0C','tvfhD2i','yKTwEgi','Dc0XmhTTyxjNAq','Chris0C','BKLXB00','rM1Jvey','o2zVBNqTC2L6zq','iIbJB2XVCJOGCG','y1LpvNC','z2v0rxHJzwXsBW','5lIa6lw3lEwKJEwiTI3NSPJOTltLIldKUiS','Bujtrhi','mtvWEcfPBxbVCG','uMPntgW','z2v0','v2DtB1m','zt0IyNv0Dg9UiG','twTQBfi','ug9Irg4','D0HSsK8','AxPLoJeZChG7iG','idrWEcaWidaHAq','EK1PBxG','jwmGCgfNzv92Aq','rvvTrfi','CI0WE3bHzgrPBG','6k+36igu57o75A6I5PYn5O6i5P2d','Agj3v3a','iZi4ytC0nq','AhjLzG','CejwqKG','BMXPBMuTyMXVyW','z2v0rNvSBfLLyq','zfrIEwu','nsfPBxbVCNrHBG','lM5LDc5JBI9HCa','ic5ZDhvcB3GGlG','ChTWB3nPDgLVBG','tLblzvm','EMzRlxrHyMXLia','v0jdq0y','icaGicaGicaG5l+D','mtfbrxfUB1C','6lsM5y+35PI156EW77YApc9Sywi','6i635y+w56UG6iQc5yIx6kgO5AsX6lsL','o3zLCNrPy2fSlq','AgjwtNq','u1Lxr28','uMjAzuO','zMP0teC','rMTWCfO','BNq7BwfYz2LUlq','zdT3Awr0AdOXzq','C2HVBhy','suHHy3m','BtOXmhb4Fs56zG','rxjYB3i','BgPLuei','lNPMAY1MB3jT','zvvcveS','BMzViJ4kicaGia','EhPTC0C','EuLUzM8','zgPYzLi','zhf4Ava','sKLWt3y','zwXYCMm','CgfKzgLUzY1Szq','Dg9mB2DPBG','DufADxa','icmZmZK5zMySma','CJOJzwe2ndrHFq','AuvjquG','wvHszwm','Bhf1zMi','rhL1CgG','5yIh5O2I5lIl5lIa5lIQ6lsM5y+355M75B2v','5OIr5BEY6zIf6k+75BM25zcm5Osp5lUL5lIk5y2p','5O2I5yIW5lIl5lIa5lIQ5A2M5zgycIaG','wLb5A1m','rM5ctwq','zZPJB250zw50lq','svf4vuC','C3r1zhLnB2rL','CgfNzurHDge','yxKVAw5KzxGUAa','yNnZB0G','E3bHzgrPBMC6ma','AgztwxC','5lIa5Q2L5Pon5l2C','r1rLs28','Bt5SywjLBdPMAq','iIbZDhLSzt0ICa','zg1oBvK','Cxnpy20','A0XLzNrnzw51ia','icaGioI/M+w6PU+8MJaV','t3vIqKe','icaGicaGica8CW','zMXHDa','zKjgs1e','vLv6sgC','Dw50','zgvYlxjHzgL1CW','icaGDhLWzt0IyG','BIiGDhLWzt0IyG','Bhjgu0e','zLbTELi','cIa8l2rPDJ4','CgfNzv90B3a','yxv0BW','BJOGy2vUDgvYoW','y291CNnLAwq','t3jKzxjFtNvTyG','BLnhB0q','icaGica','CejIs3u','l29JCI9MAwXL','vMz6Dxa','AvLPz0u','DJ4kicaGicaGia','ndmXztDHm2y2nq','qwvKt2m','C2v0qwnJqwrK','v0vZDuC','C3m9iNPMAY1JBa','q25QC2K','tuD5qKK','CMT4zxe','r2Xby2u','BNrHAw5LCIaUEG','vu9WvNK','Cen1Chy','zJTWywrKAw5NoG','AgnJEK0','zgf0zuzVCM1HDa','B2PVzMu','vujIDuy','rgHAs2y','ihWG5OIq5yQF77YAmcb8ia','t3btD0q','z3fbvwi','C3n7yMfJA2DYBW','nxTTyxjNAw4TyG','AfjrueS','EwrOwMK','Aw5LCNTMB250lq','DxnLCK5HBwvjBG','DwvZDa','uvP6vw0','DhjHBNnMB3jT','Dxn4vM0','t1r3Dui','u1DPAeO','jwmGCgfNzv95Aa','DxjZB3i6Cg9PBG','y2HHCKnVzgvbDa','oYi+cIaGicaGia','pt09','vM1bEhK','uNDqwee','rtyLoeuLqtC','AgXAvwS','EcaXmhb4oYi+','icaGpgXHyMvSpG','rgHHDvq','wxbSr3O','C3bHBG','CKvIyLe','DdPIB2XKoYi+5QAc','o3bHzgrPBMC6ia','Cej6Bvq','quvMEg0','B24+cIaGicaGia','z2DWyvi','y2SIpGOGicaGia','B2LLC1q','Aw49iJeIig1HEa','Dhrnuwe','Aw4TyM90Dg9ToG','ywnJ','C29OsNu','zwz0twvUDvn0zq','icaGicaGidWVza','uLbMu0W','AwPRD08','zfzTuKq','qwH1q3e','v0zLz20','zwLNAhq6mZuWCa','BKfSzxj0','rgHqr3q','Dd11DgyTocZVU78','BfjKq0K','iIb0ExbLpsjIDq','wK9wsxC','CMvZCg9UC2u','uefSyve','zNreCxO','zejfA0m','zZO2ChH9i3PMAW','sxLqvwO','tufPtxi','Chv0iGOGicaGia','z2vYiGOGicaGia','r0vu','6kEg6Akr57Ut5P2F77Ym5PIV5zcM6zYa6kAb6lEZ','yxznzgy','rwvmwu8','lNPMA0XLzNrnzq','zwz0oJeWChG7iG','A1juDvi','rMHrEfO','5yI26l2V5lU277Yi6zYa6kAb5y2p5yQP5OMn5lIl','5l+D5A2y5OIq5yQF','r3jzDLm','ufz4rNO','nhb4o2XPBMuTAa','tvbhq3i','y2TNCM91BMq6iW','rKPzyuW','zwqNlcbMywXZzq','tMnhDeO','Dh0UBs1SltiWEW','zxj2y2O','rwXjy3u','D2rhuMG','Cvb5Cwu','y29SB3i6iZm4yG','5OIr55+L6ygt5lQg','BJP2AxnPyMXL','wwLXBNq','txPLyMW','sKvcAvq','D0DhAxm','rNnvz3G','Aw5NoJaHAw1WBW','wgLSAM4','ig9Uy2XPy2S9iG','Ahniu3q','C2L6ztOXnNb4oW','sMDIB3C','yMTgBKq','Dg46DMLZAwjSzq','uuz0Bhu','Chv0w3r5Cgu9Da','mcv9lNPMAY1MBW','BLjNs0e','D0Pire0','BejcAw0','zxi7zM9UDc1ZAq','C2L6Aw5NoMjVCG','BMLoEwG','C0rUC3O','lMj1Euf1DgHgDq','CgHpD0i','rfzfu2m','A2DYB3vUzdOJzG','tvLWyMW','zxjgzg4','uwTcyuG','Dgv4Da','yNv5qxv0Aez1BG','verfrLy','z21bDxrOrg93BG','5A6I5PYn5B6U5l+H77YAEhH4','z2v0q29UDgv4Da','uhjVzhvJDcbezq','BLHptwC','ANf1zxj5','5yI35PAW6Ag16z2I5zco5O6i5P2d55sF5Pwipa','AhHgBLK','ihWG5AsX6lsL77YA','tuLHr1C','BxfgBMq','lwnSzwfYlwnVDq','EKX3s04','zMnhBxy','B3vUzcbMB3iGDa','rM1ut0u','44cc5OMN6kgm6l+h56Il5PYj6zsz6k+V5l+H5OgV','CNrHBNr9lNaTma','zgL2pGOGicaGia','y2T9i3PMA0XLzG','BLjcBey','idXKAxyGy2XHCW','AwDuAxbZtwfYAW','B206nxb4iwLTCa','vKrqBxm','z2v0q3vYqwnJ','nMzMnJy7FtGWjq','qvzuuhy','lNPMAY1ZDhuTAq','EgTgDxm','nJzJyYWWidaGmW','C2HVD0rVyW','CeLQqxm','6l+h54Mi5PYS55sF5Pwi77Yj','zeHKDuS','suHAuNC','EMD2suy','phnWyw4Gy2XHCW','z2v0q3vYvgLTzq','AxbdB250ywLUzq','xEs4JEwmUEMfJE+8JowiH+AnOUMhJEIVLsG','C2v0qwnJrxjYBW','zLneruK','mwXUtxzztq','mhWX','C1fiEu4','oMjYzwfRlxDVCG','wgPTzM0','55M75B2vl+AZQowgJf3MJiNPKQ7LSiBLIy0','5RIf56M65A6m5OIq77YA5OIq5yQFia','56gU6k6K6kAb5RIf56M657Ut5P6C5PwW5O2U5zcx','5RIf56M66k++56Il6l+B5BQM','zuvlAhq','rvziCMW','Fs5WltiWE3bHza','zwz0oIaXmhb4oW','w14GxsSPkYKRwW','rNHgCw8','iMT2iIbZDhLSzq','B3bLBKXQvgLWCW','C3bSAwnL','sKv2AeS','Fs5IB2XKE2zVBG','CMvZAxPL','AwDUB3jLqxjY','BvvlsfO','ignSyxnZpsj6zG','CgvHCMfUy2u6yq','l2rPDJ4kicaGia','sNngB2O','Bwf4q29TBwvUDa','swvACgq','yNDtDM0','q2LVvgm','C0jnDu8','CgfYzw50','B3GTC2L6Aw5NoG','tvLdDvO','DhPJEeS','zMSUC2f2zunVBG','ChDK','tKvWzNu','Aw4TCMLNAhq6ma','t3jKzxiGtNvTyG','Bg9JA3m','zwrPDw0','uLfwuxu','z2v0rwXcEvrLEa','lwjVDhrVBtO2Ca','Ahr0Chm6lY9TlG','r0fkq3u','lNPMAY1IDg4TyW','psjMB250lxDLAq','ndyWChG','zdSkiJ48C3bHBG','icaGidXKAxyGyW','56gU6k6K5RIf56M6','BNDlwu0','y2nLC3mUAhrTBa','vuz4teO','AejOC3m','lZ4Gphn0CM9UzW','Fs5Wltb7CgfKza','w2rPC2fIBgvKxq','jwmGCgfNzv9JBW','Bwu9iM1NiIb2yq','Axy+','qwLiqMC','rMvdwhK','su1Juhe','B206mJbWEcfPBq','Fs5IzY1Kyw5Nzq','B2XVCJOJmZHIma','y2TNCM91BMq6CG','ieHioM1T','oNzPC2LIBgu','swjRvvG','vfHOA1u','lNPMAY1IDg4UAq','nxb4icnMzJy2yW','EwvZ','mhb4oYi+cIaGia','CwTeC1q','reTXtge','zt0InsiGC3r5Ba','Eu1cA0e','nJaLE2jVEc1ZAa','BNr9lNaTyI01EW','6z2I6yEn6k+v','5PU05PAW6isA5PYS','B2qVChjVz3jLCW','6k+35OMl5yQO5yMn5B6a5yIx6kgO6Ag16z2I77Ym','5B2vl+AZQowgJf3POBxPNAi','44cq5PYQ55M75B2v44cr6isA5PYS6zYa6kAb5lUy','idX0zxH0yxjLyq','z2DQzxa','qM9nDuG','wMTJB3e','ywfSze8','vKT5quS','D1bntwW','Aw1Hz2u','z29mB2DPBLbHzW','EMTIyKu','t09WC1y','A1PPAfu','oNjNyIGYntuSma','EMGTq04SEMG7Cq','v1bRv3G','BKn6uwC','pJWVzgL2pG','C3vJy2vZCW','zt0ImIiGlZ7KUi3NP5i','uevstfq','C2v0DgLUzW','z2v0vgLTzq','ywrKq3rYBenHCG','C1DmvvG','BgfZCZ0IDgLWEa','BvrSEfC','ic56zMTmzwz0tq','BgLUA0z4','icaGicaGidXKAq','ica8zgL2ihn0Eq','quLZuLK','psjWywrKAw5NoG','BePsuhe','6l2S5yIW6k++56Il6k+M5Oof6Ag177YF','psjTzYiGDMfSDq','BMqTy29SB3i6iW','ugTyquy','BIbJBgfZCZ0IEG','CNbxq3u','A0PPuM8','C2HHzg93oJaGma','yI0XnxTWywrKAq','Dg9Rzw4','CM0TAxrLBxTTyq','5QgJ77Ym6k+35zYO5OYh5A6A55Qe44cq5zcV5yQO','DNbTEum','idXIDxr0B24GyW','Exrqvhq','Dg9tDhjPBMC','EMTJtKG','y2XVC2vxywL0qW','vuXOr2K','Fsn6zMTjCduXqW','Awr0AdPTyxGTyW','zgLUzY1Szwz0oG','Dw50iIb0ExbLpq','AY1MB3jTlwL0zq','CNT6lwLUzgv4oG','B3jKzxi6BM9Uzq','oJvWEcfPBxbVCG','C3r5Bgu9iMzVBG','u1r3uwS','yNPxC3O','qNrUvwX7zgLZCa','DMvYic56zMTmzq','BuzTCeG','Aw1N54Q25Ocb','Be5AufC','uLLIwe4','vhj1v3K','ANHvsvu','AurVs1a','vg9Rzw7LPlhMLyG','qxvIBui','DgnnAw8','AMD6uxu','y2jwu0G','zvbmyMe','ywDLvxjS','Bw5IuNe','DgfPBMvYic56zG','B3zLCMzSB3CTEq','tenLEeC','r250C1u','vefkuwG','5y2v5lIT5yIh5O2I5lI655Yl6kEg6Akr5QIH5BYp','ugHVENK','zJTMB250lxnPEG','44cq5BEM5l6N6isA5PYS6i+C5y2v44cr5lIT55Qe','qLvjDuq','ywnJtgLZDa','y24V','D2f6AMC','BMfTzte','D29lweG','DgG6yxv0B30JEG','sMX4vu4','u2TYyMO','seX4ugm','zd0IEMzRlwnSzq','tu1tquy','Bgu9iMzVBNqTCW','rKL1qLa','z2nIsxy','BMv4Da','zw1ZoMnLBNrLCG','6AQm6k+b56cb6k+g5yIR5AsX6lsL','quTPuhq','zwLNAhq6mJbWEa','EMjHr0W','DuTmtwO','mdaWFsn6zMTmzq','Bd48l2XHyMvSpG','Dg9WoJiWChGHAq','i2yYzJjMmN0UEG','5zcR56Es6l+h5yQF6io977Ym6zYa6kAb6lsT5lMW','zgrPBMC6ohb4oW','DhrWCZOVl2rVyW','5Pwi6iYd5zU0','yMvSpJXPBNb1Da','rKXOAfi','DxPoBgi','DuT1Eu8','BgfZCZ0IBs10lq','44crioIeMUACRoI0PUwpT+AyTEENSo+8MUoaKa','oNjPz2H0o21HCG','BNnLoW','ytjJnJq1yta2na','ANv4CMG','lNPOyw55yY5JBG','ENzlEfu','l2nVBNrHy3qTBq','Awjer3a','qLDKBxa','zgzxwKy','zLnbvfK','A3vywwG','BgLZDa','6k++56Il77Ym5AAc5P6C5RkH5PYj5OMt5BYa56Qx','se1rAgm','B2z6DKG','rxzAyKu','D093D0m','id7LNkJMRAtLPitNSPJOTlrfEgm','veTetwu','CgfKu3rHCNq','yJm0mgi1owi1za','yunotwi','5A2M5zgycIaGicaGica','5P+L55Yl6isA5PYS6k+05PIo5PAh5QgJ','EwvYu3u','wc1by2nLC3mTva','yxv0AeXPC3rUzq','yNjTseO','o3bHzgrPBMC6nG','6i635y+w6k++56Il5yIx6kgO5AsX6lsL','iMjVBgqGC3r1lq','z2v0rNHjBMzV','q3HtCxa','5yQF6io955sO5lQo6iEQ5yQO5OM56yEp55M75B2v','u0n6EeW','ufn0sxC','zxi9iUI+K+wfPEwVHUEGGsjD','t2jzC2e','tgvMDe1LBNvdBW','DgLWC01ZzZi','5lMG5AsN6yEp6lsM5y+355Qe5A6I5OI35l2/55sO','DhuTDgL0BguIpG','AgvPz2H0oIaYma','Aw5NoJvWEcfPBq','q093Cw0','s2niqxq','mhWYFdn8nhWX','yNv0Dg9U','ug9PuNu','v3PyB2W','44crioIeMUACRoI0PUwpT++8MUoaKa','zg93BMXVywrfEa','5lIn5OMN6kgm5A2M5lMG5Pon5l2C44cc5AAc6zYa','56Es6l+h5OMP5Bgv5OMn5y+V5l2/55sO44cc5OUL','DMXWCve','tvPgBvm','idiWChGGi2zMzG','AxnPyMXL','jwmGDMLKzw8GCG','iJ7LHAJPGiK8l2j1Dhq','CMfKAw8','mYvfnYu5nYu4nq','uwPLrKq','BNr9lM0TCI0Xma','vKzHq1y','y29YAuW','As9YzxDHDgnO','qLvOswK','ru9TtMO','DhrjC0u','rujuyw4','yMrNwuK','ELbeDu0','Dujnqwi','BwvZC2fNzq','B1f1ALC','v0jzCK4','icaGicdLHBpPL60kica','6lkm5lY85y2H5l2p5lQg77Ymm+ENKUwqJUwiTW','ndGIlcaItM90lW','ChG7yM9YzgvYoG','t3bLCMf0Aw9Uia','iNPMAY1ZDhuTAq','ugHnt3y','EefYCG','yu9UBgLUzq','uwDqAwG','C0jjug0','Devet0e','5Qoa5Rwl5yIW55M75B2v6zsz6k+V77Ym5yEg5Ash','y29YCW','qK1Yr00','y0ztA2G','v1P2uuq','ihr5Cgu9iMj1Da','zguTEt5KAxy','tMzVu2u','suHcuNC','DgGTy2HPBgqOmG','CNfVD1y','lxn1y2nLC3n7yW','nxTTyxjNAw4TDa','uLDYq24','t1vQCKG','rNfyuNC','Aw5PDej1Euf1Da','AhrTBa','wgXsDva','BKPKrgG','zvrnwK8','y3rVCJOG','yNv0Dg9UpGOGia','mcfPBxbVCNrHBG','yM5rrLq','v3fQzLC','BNr9lNrPChmTyG','vefIzfa','tvvzr1G','C3bmy0i','ywz0zxi','jwmGD2fPDe9M','vLPIzwm','C3vIC3rY','u0TJEeq','r0zbwNa','EfrMEhy','DxjZzxDHCMvZlW','Be1Su1C','lNPMAY1MB3jToG','nhb4ideYChG7yG','mxWYFdz8mhWZFa','s2v6CeO','zxj0AwnHBc1HBa','tujYAuy','Bs1Sltv7BwfYzW','rwjorfm','pgXPigLKpsj6zG','z2H0oMjVBgq7iG','B3a6mcfPBxbVCG','iKnOCM9TAxvTiG','ywrKu3r5Bgu','5P6C5lIn5OoZ5ywZ6zET6k+354k55yE75lIl6z2I','CvfkC0e','EdTMB250lxDLAq','tNHnC0m','mhW2FdD8m3WYFa','zw50','ywjZ','5PYS6isA5PYS5yw35PYj56Es6l+h5yQF6io977Ym','BI1Szwz0oJaHAq','AMrWvfC','qxPLrg4','DxrBDhLWzt1Wyq','reXTr0K','ExH2Exq','AvnrAei','Dw5KlwnVBg9YoG','sNHrBxm','pJXZCgfUpUoaKa','EdTOzwLNAhq6mG','yxbWzw5Kvg8','lwnSB3nLlwj0BG','otK5otK7iJ4kia','u2jKtgm','EhqTEgWGy29SBW','B2nYwvPn','ihr5Cgu9iMnOzq','AhzfAhi','m3W0','Cc1Iltb7CgfKza','DKvVCK4','z2v0q29UzMLNmG','iZy1nJu2ntSGDW','Ahvrq2e','DMLKzw9gAw5PCW','zeHxyLu','AgvHzgvYCW','zunVBMzPzYGPiG','Dg4Iihn0EwXLpq','z2rNq20','u2DJuhC','yw50Fs5IzY13yq','5RIf55cg57Yt5A2y','5B6aw+IeMUACRoI0PUwpT13NMOrB55M7','q1HJDwq','tLDnD0u','AhjnwK0','u2nVCMu','CMrLCI1YywrPDq','yvLxA1i','C3rLBMvY','BMfTzti','z0rXB3e','5P+L55Yl5O6i5P2d5l+H5OgV','CM5PBMD7yMfJAW','lxbYB2DYzxnZlq','svHIrge','DcGPiIbZDhLSzq','DgH7Dgv4Dc1HBa','EKTVrvq','qKDAvKG','vM5kvLC','DgGV','C3rVCfbYB3bHzW','iNDPzhrOoIaZzq','zxi9iUs9V+EuQoEuQoAiT+wqJs8','icaGica8zgL2ia','zgrPBMCTCMLNAa','B3H7CgfKzgLUzW','ELLZu3q','5P+L55Yl5O6i5P2d6k+05PIo','C2v0r01eyxrH','o319i3PMA0XLzG','o2rPC3bSyxK6zG','uK9gzNm','6isA5PYSsutVVjO8l2XHyG','ALv5Bg0','CLnNqwe','t3jKzxiGvgLTzq','uKTAALq','zNG9msy','jwmGCgfNzv9SBW','AvbPDuC','y2fSBfjLz2LZDa','y2HLy2TmB2DVBG','yM9YzgvYlxrVCa','ufnmzg0','y2XVC2vmsLrt','Bgu9iM1HCMDPBG','C2v0vxnLCK5HBq','yuPtELm','suPmDMi','wK13r0u','EMzdseC','y2XLyxjdB3vYCW','i3PMA1nRAxboDq','CMLeCwG','CvLRvxC','zwz0twvUDunVBG','t0PWqMy','DwPny24','psj6zMSTyNrUiG','tuvPDM4','pgrPDJ4','z2v0tw9UDgG','zfzTsuu','r0PJzLK','77YjcIaGicaGicaG','AwDODdOGmJbWEa','EwX3CxK','i2rJmZu0nq','shjluee','Cgf1C2u','sLLPrhK','vxrMAvy','mowiHJdNP5i','rKPLDhu','pc9ODg1SpG','CMLNAhq6mtbWEa','iZaWzMzJyZTHBG','wKHItNi','DuDjz2y','AY10ywjSzxTIBW','oJaHAw1WB3j0yq','whjHBLO','CJOJzMzMo2jVCG','A1vVs1G','i2zMzG','C2L6ztOYmhb4oW','wfLlwfy','5lIl5PA55OYj6zkU5P+L55Yl5l2/55sO6k+05PIo','zM9YBwf0lIbfEa','Exfewfu','Ahq6yM9SzdSIpG','vMP4suu','mh0kicaGicaG','pc9SAt4','qMLivfu','l3bSyxKVAw5Kzq','pc9KAxy+','zwe2ndrHiwLTCa','sLPvzei','CMvKo2zVBNqTDW','nhb4o3bHzgrPBG','B246ihjLBgf0Aq','yNP2weK','DMLKzw9jC1bSyq','icaGicaGAwq9iG','uMjzELe','AxLpueC','mdnMiwLTCg9YDa','DvnkzeC','jYXMywXZzsKIpG','5y+344cr44cq5A+g56cb44cr5lIK5yIx77Yjpa','uxrbANu','icaGiowiH+AnOUwiSos4IUs4Gos4QG','iJ7PLjNOR6/LIjFOOAGGpgj1','5RIf55cg5A6m5OIq','nZaWiJ7KUiVOVB3OV5ZNQiVMJQC','CcGN','5PU05PAW5yAf5A65','AMTqsxG','Cg1rwhu','zwHgC0q','6isA5PYS5l+H5OgV','icaGicaGpc9KAq','AfLku28','ALnQywC','EuP4svm','lwXLzNq6mtvWEa','EKLPrgK','AxnIz1u','EMPesvu','5PYS6lsM5y+377Yb','vMj1ru4','zM8GlNrPDgXL','i3PMA0XLzNrnzq','zw51qNrUvwWGBa','CMrtDhLSzq','lMnVBxbSzxrPBW','yxnZAwDU','Axy+cIaGica','i2nVDxjZzuDYAq','yxT3Awr0AdOXma','ufDXr3O','BgfIzwW+pgLUCa','AxrSBLq','yMm5y30UEMzRlq','yxLHCgKVDM9KlW','ruzyyue','vxHUzwC','icaGicaGia','yM9YzgvYlwjVDa','Eujgvuq','rfzPENq','uu9xuKy','t0HWDfi','6k6444cr5OIw6icf5zYO5Rwp6kEi5zMO6k6+572U','idXKAxyGC3r5Ba','zhPOBey','zgLUzY10B3a6ma','A0HbBM8','o3y9iJe0ociSia','uNzgAhe','sg5TDgy','jwmGyMvNAw5nyq','Cg9PBNrLCJTTyq','zgvYlwjVEh0UEG','Cg9YDgfUDh0UCa','seDWs00','Dg9mB3DLCKnHCW','BMrjzd09pt09','qvHlrMi','zfD5zvy','zwXLBwvUDa','C3rYAw5NAwz5','svzctMC','uKfqq1a','DxnLCM5HBwu','uMPrugm','C1H1sue','icnLzwu7iJ4kia','BfjHDgLV','zMSTzM9YBsi+ia','Aw5SAw5LlwjSBW','tKn4Bxa','D09gEgq','vNzKDhm','z2H0oIaYmhb4oW','zgLZCgXHEq','C254uuy','B3DUBg9Hzc5ODa','DgvZDa','mtzWEdTMB250lq','v1vmsvG','r2XmwMG','tgXlBLa','Bu1MsNq','Ew5mzNO','qLnAquy','r1HpqLO','q3jir1O','A2DYB3vUzdOJmW','mJbWEdTMB250lq','Dxr0B24Iig9UyW','ldaPo2nVBg9YoG','6z2I5BcX6kgm44cc5Qch6Aky6kgm5lI644cq6lsM','CvPfCuu','tw1fq0u','y29SB3i6i2vHnG','z2v0twLUDxrLCW','zMLUAxnOq291CG','qsLcCMfUzci7DG','Bg9Rv2m','vuvHrge','Bd4kicaGicaGia','y2fUy1a','ywXLCNrnC2C','lM5LDc5JBI8','yKz4z2C','tw93Dvy','Ec5ODg1S','6k+35Rgc5A6m5OIq','CMPpuMO','t21YALu','CgXHEq','ChG7CgfKzgLUzW','tvbRyKe','ugj2tuS','CJOJzJjMmMyYoW','wLr5A0O','wNPzv1K','ig5HBwu9iMv4yW','CNvUqNLvCMW','Dt0XlcbP','C05ZDLO','BtTKAxnWBgf5oG','rxD1Dfa','BNPcDem','mNW0Fdb8nxWZFa','B3DbBMLTyxrPBW','DgHYzwfKq291BG','BNvdB21Tyw5K','qMHsCNa','q0nQuKu','CereALO','ztOXlJjLBx0UzG','BKTAruy','Bw1ZCW','wKfcEw4','rgP5ywy','zejnCuC','Agrpu2e','Dhf1Dxa','sMPRq2u','sxfnEeO','EMu6mtzWEdSIpG','Ewj2wva','mtaWChG','zwz0twvUDtPOBW','werVrLm','5B2t5yMn5PIV55Yl6kEg6Akr5QIH5BYp77Ym5lIn','su9nsKK','Fs5WlwWTmJb7Ca','wMHruLG','y1vwDgi','BwPQyNC','EgTxrgG','t2fkwhG','C0rUvvu','tw9iyMm','tgrZA2O','ywjVCNq','55cglI4Upc9ZCgfU','EMXpAKS','z0HLrum','tu5du2q','Aw5NoMjVCMrLCG','z21zDNa','vwnLvKW','r1DhDM0','icaGicaGihr5Ca','DhvWzeu','AMnxDeG','CMDPBJOGmdSkiG','DMvUDcWN','idaGmZvWEcaJnG','B2TLBG','y29Tzq','Dxr0B24IcIaGia','C3r5Bgu9iMnVBa','zvbYB2DYzxnZ','5PYS77YA6lEZ6l+h6k++56Il77Yi5lIn5A2M77Yj','lMj0BI1UzxH0','CwfYBwe','CfHqqve','BfDUEKC','BgvMDdOWo3rVCa','5B2t5yMn6k++56Il5BEY57Up5A6m5OIq77Ym5yEg','BMC6ohb4o2jHyW','psi5osi','lNPMAY1IDg46Aa','idXZCgfUihn0Eq','rg5wr2q','BhvLpsiXiIaVpG','z2r6BK0','BM1JyNu','BNvcDg5vBcbSAq','y2fSBa','ksi+5y+w5RAi5ywO6ycjpc9I','CMvTB3zLq2HPBa','DgLWC3TMB250lq','AxrLigfSDgvYBG','DMfSDwu9iJiIia','rwjsu0q','wuzNDue','i2rJzgzLnJTIBW','uLjQDM0','s3HAy0O','lNaTDc0WE3bHza','whfytMq','icdNOA7LRPOkicaGica','rgHZwMy','BI1Szwz0oJe1Ca','AxyGy2XHC3m9iG','iLDPBMrVD3mI','quHQuMm','jNq9','CZ0IEMzRlwzVCG','6isA5PYSsutVVjRJGja','wMDXAMS','EvftzKi','BwfW','l2LTzY9SANrZlG','wKDgDMe','5Q2J5zYO5PI+56s66k++56Il5yIx6kgOlI4','CM9Tzsi7DJ0Imq','E21HCMDPBI1YAq','ywLUzxiGCc0Yma','ywXOB3n0oJmWma','DIi+pgXHyMvSpG','txbRDMi','DKfsvKC','q3rYCxq','z3jVDw5KlwnVBa','AM5rvgG','B1rzDwu','5zco5yAn5OQL5zcn','l3LOl3bYAwnLlW','qLnYBMS','B0HYt2C','we1mshr0CfjLCq','D2HPAgu','CgXHEtPIBg9JAW','uNrcz3u','z21hzxq','CNrPy2fSlwfSAq','yLPADuO','icaGicaGicaG','BMHWzNO','vuvXsgG','CNnLlwnIjYKUCa','CgfUignSyxnZpq','CMfUzg9T','zMLYC3q','D2fPDe9Msw5Kzq','t3nbv28','C2v0q29UzMLN','A19Uyw1L','DMzSt2q','yI0XmhTTyxjNAq','DMfYigrHDgeGpq','zMnJldaGmcaYma','6k6P6isA5PYS6iEQ5yQO5lUo5yIx6kgO6Ag16z2I','6AAw5QYH5l2/55sO77YF','B2XVCJOJzMzMnW','zwLNAhq6igjVBa','ndyWnZfUtMz2s1q','DKPLCNi','txrTDuS','rKXhDxu','pgXHyMvSpJWVBa','y2XLyxjszxn1Ba','DhHYA2y','nhb4o2zVBNqTCW','BejjELe','zgLUzZOYmhb4iq','EvbJA0m','zMSTyNrUlNDHCG','q2r2tfu','sfvyBLa','DvjWAwu','vhr5BuG','icaGica8zgL2pG','z2v0sg91CNm','o2nVBg9YoInMzG','lNaTCI01E3bHza','rwDltgG','jwmGAw5PDa','idWVzgL2pGOGia','r1HHqNi','E2XPC3qTC3r5Ba','ihbVAw50zxi7yG','qNjkELC','zcGPiJ4kicaGia','EffwAue','lNbSyxLFDgL0Ba','DZOWidaGmtbWEa','DxnLCM5HBwu9','5l+H5OgVpc9IDxr0B24','pMXHyMvSoMzPCG','oMjLzM9YzxTJBW','C2v0sxrLBq','ldaGmcaZmhb4ia','y0DryxC','icaGih0','DMvdB25MAwCOkq','DhrVBtOXmhb4oW','mdTJB2XVCJPYzq','5l2/55sO6k+05PIo','u3HTsui','5Asn5yI25OIq5yQF','44cr56UG6iQc5yIx6kgO5AsX6lsL77YA','y2mZmYWWidaGmG','BwLU','mtbWEci+','uhrdqMe','zNHtA0m','A0HXweK','lMnZDG','ALfItKO','6isA5PYS6i+C5y2v','y3jLyxrLv29YAW','ze5eDMy','r1biAu8','reXhsgq','lxjPz2H0oJeWCa','w3bSywnLAg9Sza','s255CK8','nhWZFdv8mxWYFa','pGOGica','B3jKzxiTyM94oW','y2HLy2TLza','BNr9lMnVBg9Ylq','vM5YCeK','BuXNwwi','m1nwAhzHwa','Fs5TlxqTmtv7Bq','DLrcwva','juu5jtK4juiYjq','r2HnEum','BI9QC29U','zwnJrum','BxzdzKG','DwjWq3K','iIWIChjVz3jLCW','ztTMB250lxnPEG','ywrKAw5NlwXLzG','rLvRB1O','AwXvCMW','q0n2zfm','rMPfrgK','BMr5tuq','AK1RsMq','psj6zMSTy3rYBa','BM9Muwu','icaGicaGig9UyW','CwvMvui','oImZndK4zgi7DW','i3vZzxiTBwvUDq','77Ym5RoO5Osp5P+L55Yl','icaGicaGphvSia','zd5H','sKn2C00','mcaWideWChGGiW','CgfNzv9SAxn0','ldaGmcaYmhb4ia','CMvHE2jVCMrLCG','pgLUChv0igLKpq','yxrovum','s1b5uw8','5BEY5A6m5OIqcG','ENruEgq','t2zjB2y','DvLTEuq','lxbSyxKTyNrUoG','wuLWDKC','twnduxu','wwPiwfe','mhb4iwLTCg9YDa','yxjNAw46mcaTnG','ENzgvfq','yxbWBhK','BgLNBJPTAwrKBa','zw5KC1DPDgG','pc9ZCgfUpGOGia','5PIV5zcM56Es6l+hpc9SywjL','A3Huy2m','psjTyxjNAw4TBa','BKzeC04','yNPVsuG','svzvB3C','z2vmrxi','5A2x5yAz5A2x5Pwz5A2M562w55wL','6isA5PYS5zcV5yQO5AsX6lsL','uKP0ueG','EgnXtem','vhDOy00','CgDgruq','ELLrBfu','tK9qC3m','zwq7zM9UDc13zq','l2rPDJ4','zefNt3G','v3neC1m','icbJBgfZCZ0IEG','CgDNqxq','zgLUzZOYChGGoa','ywPHEa','CI1KzwzHDwX0EW','ANbNiI8+cIaGia','vuHJBw4','Aw5LoMf1Dg8Giq','yxjswfO','tKDbCe4','B3bLBG','tKn3EeC','CNrHBNr9lNaTnq','oYiGAhjLzJ0NAa','zLjNB08','BLn2q1O','z2v0rgf0zq','DgL0AwXLiJ7OJ5ZLJzu','qMHWwNa','teX5zvq','AM1tEfK','zg93BKvYCM9Y','DMrZqui','DgvYo3bHzgrPBG','AxntzwXM','iMn1CNnVCJOGCa','z2v0r01eyxrH','zMzXsuq','Exfuzxi','ztOXnhb4o2nVBa','Cg9PBNrLCJTIyq','BIaOksb7cIaGia','DIbJBgfZCZ0IDa','txzPwwy','Cc10lte1E3bHza','y3rvuKW','DMvYC2LVBLrPCa','mZaWChG','tgnJtwi','B29XyK4','Ew5Jigz1BMn0Aq','55M7iow9Lq','oMnOzwnRzwq','zvPgDeq','quDmvvu','l2XHyMvScIaGia','ywjVCNrxywL0tW','s21Nrxe','Dvvsuem','6yoO6zEO5y+r5BId5PAW55Qe6icd5yQH5l+H5OgV','CLLrufC','zMLUzeLUzgv4','AKzzAeS','oJe7Bwf4lwHLAq','BMDLCNTIywnRzW','vNHlv3q','u0HeuNe','yxr0CG','icaGDgHPCY5WBW','ksi+5P+L6k+Ipc9IDxq','DgLTzq','Cc1SlteWE3bHza','uurbDhe','jYX0CNvLksi+6isA','lxDLAwDODdO3ma','Dw5KzwzPBMvK','Chv0w3r5Cgu9BG','CgvJDgvKig51Bq','zgvSr01eyxrH','lNPMAY1LCNjmAq','ChjVz3jLC3m','qNniEvG','q1j0rMK','y2fUy2vSBgvK','yxbWzw5K','oIb0B3aGBgvMDa','sK1LwKO','6lEZ6l2S5PwW5A2x5PEG5Pwi77Ym6lAf5yE65PYj','Cg9YDgfUDh0UBa','qvfezvy','ExvjC2u','BK5zC0W','jtG3jtHejuu3jq','DerZzfi','psjTyxjNAw46nq','lwjVEci+5A+85ywL5QIH5P2/','Ae1qC0e','A3jeC2G','BwTsCLG','ufjYq2m','AuXbtu4','DhrVBtO1ChGHAq','icaGicaGid4','DLnKy28','l3nWyw4kicaGia','BguIpUIVToAyJJhVVjO8lW','DgfUDh0UBs10lq','Avfxu3u','s0THDuO','C2HVD0vYCG','lxK6yxv0BZSIpG','BwfYz2LUoJaHAq','ChH6BKm','rfrrwgW','iZm4yJaZzN0UEG','DhLSzt0IBwfYzW','y2fUy2vSrMXHzW','Fs5Wltv7CgfKza','lxrVCdOXmhb4oW','EMzRlNnLDenSAq','Dg9UpGOGicaGia','psj0zxH0lwnLBG','te1pAuq','5PYj5OMP5Bgv5O6i5P2d5zco77Ym5BYa5zcV56Es','mJeZmZaWzMHZr05T','sMjQBue','oYi+5ywZ6zETpc9IDxq','q3vTzeW','iZG4oh0UEMzRlq','AvHyyxu','DuHLz0S','z3zRDMq','zxi7yM9YzgvYoG','uKnMr0W','zhvYyxrPB24','zND5tey','DMvYC2LVBG','DK1Ishq','icaGicaGicaGia','idXKAxyGAwq9iG','pt09pEACIwnVBw1H','ze9lAMe','yxrLo31aA2v5zG','yNrU','BwfYz2LUlwXLzG','DhrVBIiGB25JBa','yxK6BM9UzsfPBq','psiYmciGDMfSDq','zxi6mxb4ihnVBa','5Q2L5Pon5l2C','AuDKELe','qMnZy2q','zMzJyZT9mJaLEW','zg93BLn1y2nLCW','s1rIqwG','zgzLnJTIB3jKzq','DdO3mdb9lNrLEa','vxfkC3G','6kEi5PwW5O2U77YApc9KAxy+','qKuYrureo2nVBa','cIaGica8zgL2ia','s2vgDwi','z1n2ywm','ihnVBgLKicnKza','AgLKzxTKAxnWBa','DMfS','lcjKDxjHDgLVBG','C2L6ztOXlJjLBq','Dg9Y','z2H0oJmWChG7yG','ndrHiwLTCg9YDa','AejNs0m','zwfYrxjYtgLZDa','CMrLCI1IB3G7DG','Bhret2q','DfjtBxG','zsi+5lIk5lIa5lIQ5A2M5zgy77YApa','vvjm','6z2I5zco6isA5PYS6iEQ5yQO5OMN6kgm44cr','DMu7zgLZCgXHEq','s21Wrei','yKP4EwO','uxDetgm','B2LUDgvYo2jHyW','BxrqDxq','6l+h5PYa5AsN6yEn6k+v5QYH5PwW','DgfUDh0UBs1Ylq','BMDtsMe','DgfUDh0UCc1Ilq','y3H3zNm','icaGicaGica8za','EwrZt0e','ywrPBYiGBMfTzq','i3PMAY1JBgvHCG','ywjLBd4kicaGia','uNfWyu4','Bwznuhi','DdOZmhb4o2jVEa','BwD3wvC','y2XVC2vdB25MAq','ndq5nuu7y29SBW','y2XVC2vuAxbZsq','pGOGicaGicaGia','BLH1B2G','ywXS','DxjZzxm','Bg9N','zt0Iy3vYC29YoG','BNvSBcKkicaGia','u01dDgG','zt0IC3r1zhLnBW','t2LZuwO','qwToB3O','C1vZzxjoyw1L','BNb1DcbPzd0IEG','l3LOl2jHC2uVyW','z2fttxu','DerqswG','C2vHCMnO','Dgv4Dc1HBgLNBG','ywnRz3jVDw5KoG','r2jAt24','m2yHAw1WB3j0yq','CxrZExq','i3PMA1nLyxjJAa','u3PrvLG','t1bruLnuvvzxwa','DM9SDw1L','CejNDK4','ChG7BgvMDdOXma','EfnoAKO','twPesey','zgXjv2e','ExbPvwW','zwfYlwnVDxjZzq','zs1IBg9JAZT9','vNzWsMC','Bg9JAZT3Awr0Aa','EgDosfm','zMTtzwfYy2HjBG','Evroq3G','lwzVCM0GlNPMAW','Awr0AdOGmtaWCa','swjUtgG','uunhD3a','Aw5JBhvKzxm','z29xveq','D1LODg0','wfjKv3y','zgm3mwyXoda1yW','zuzbC3O','rfbOAe8','BMzVE2jHy2TNCG','wu9mzKu','vMTvELK','icaGicaGDgHPCW','44cc5AAc6zYa5RIf56M66k++56Il6l+B5BQM77Ym','yxjNzxq9iL9IBa','pgrPDIbJBgfZCW','BxLjBMzVsw5Kzq','BgLNBJPYAwDODa','zMLhq2u','BgfZCZ0IEMzRlq','uuL0D1i','zKjVDfa','ptaUoq','zwDlruG','tunTtfK','rfb6ChO','zg93BG','psjTyxjNAw46na','CMv0DxjUic8Iia','mhb4o2zVBNqTCW','sevzBuS','CMzgz20','icaGicb9lca','A1Dlvhq','icaGpgrPDIbPza','D2vSy29Tzq','Aw4TBgvMDdO1Ca','C3n3B3jKxsWUEG','y2XHC3m9iMjVBa','BNnMB3jTlw9YAq','CMfJzq','phnWyw4+6isA5PYS5O6N5yI2','6kEg6Akr5PkT5Ps+5Oc757Ut','y3znBMW','zgrPBMCTDg9WoG','yM9KEtP2AxnPyG','ywXPz246BwLKza','CgPkENm','v0jOz0O','C3m9iNPMAY1IDa','o2jVCMrLCI1Yyq','Dg9gAxHLza','DuncsLu','E2jVEc1ZAgfKBW','ywrKrxzLBNrmAq','s0vMr3O','lwnIiIb2ywX1zq','jwmGCgfNzv9MAq','BvvOBNG','vhD0swq','z0DMvfi','s2LWuMm','C2v0sg9VAW','ueXWB00','zwPNrxa','Bg9HDdPUB25LFq','yNrUiIbVBMnSAq','vM5ttMi','6Ag16z2I5Qch6k+g5y+y5PU077Ym5y+w5RAi5ywZ','DuvLCxy','lwjHy2TKCM9Wia','Aw5MBYiGig9UyW','zgX6DLm','CvjbEuq','rfPhr00','5O2I5lI65RIf56M66l+B5BQM5QIH5BYp44cc','y3vzDM8','DgLWC0fUzenSBW','5yIh5O2I6AQm6k+b56cb5zU+54Mh77Ym562j5B6f','uNDTvxm','5P+L55Yl5BIU5yQP','6i635y+w6k++56Il5yIx6kgO5AsX6lsL77YA','D2LUzg93','D1jcEvi','mcaZmhb4icmWma','sxPpuKe','svjbu3y','suzMvu4','ywrKtwvUDq','qKPMtgG','sKjKtKe','whzywg8','zhjHD0LTywDL','DgfUDh0UCc1Ylq','A3yIihn0EwXLpq','BKT3t2C','uvvItMK','lNbYAxnTlwjPzW','jtKZjuu0jujdjq','zNvSBefUC3DLCG','6isA5PYSpc9KAxy+','oJfWEcbZB2XPza','moAxTJdLIiy','B3GTC2HHzg93oG','zwz0o3rVCdOXma','B2zMC2v0','EgvHvNe','mhTTyxjNAw4TDa','quHtz3m','CZO0ChG7CgfKza','wu5ywgK','DfH3qKG','u2vJB25KCYi6','EMzRlwzVCM0TAq','CgfNzv9MAwXS','o2XPBMuTAgvPzW','y29UC3rYDwn0BW','C1nLy29UzhmIoG','DejfBLK','zMTmzwz0twvUDq','rgzYsvy','DMLKzw9uAw1LCW','Dg1S','zvn5yxO','sLmGC2nVCguGzG','y3fwChq','Ahr0Chm6lY9JBW','idXSywjLBd48Aq','zNvUy3rPB24','B3r0B206ohb4oW','DgLWC01ZzW','svv5q0K','zgrPBMC6mtvWEa','Bvzvue8','yM94o2zVBNqTCW','BMfTzt0Iy291CG','Dg1Sp3zPzd0','5BYa5AEl6k+g5yIR6AQm6k+b56cb','sLfnDhy','ywnJsw5KzxG','rK1vvhG','s3LYAK0','A3v4qK0','pSoxpc9ZCgfUpJW','i2XVz291Dc1IDa','r0vUt1u','ChG7zM9UDc1ZAq','icaG','C2v0u2TPCej0BG','55Qephn0CM9UzZ4','mcv7yM94lxnOyq','wxbpENq','Ahq6mZbWEdTIBW','oJqWjtTJB2XVCG','i2zMy2u5mYi+cG','z21bDxrOug9ZDa','A2rmsxu','wwjPwvO','u29xtgC','ufrjCwi','rNP3BLu','wNLKDhy','qw5PBwf0Aw9UEW','Dh0UCc0XnxTWyq','5PEG5Pwi55Qe6lEZ6l2S5PwW5A2x','zwnWCeC','r3jsAw4','iZK5otSIpUETIEw+HEwKHa','vfvdAwK','5B2t5yMn5A2M5zgy77YApc9ZCge','veDIrwy','wMfrv2u','CNfJyxu','Aw5NlwjVDhrVBq','Bg9JAYi+cIaGia','qMjhrKm','A2jbrMC','uxHftuu','ALrdA1K','CI1YywrPDxm6ma','5PAW6Ag16z2I','wenPyu4','B3vYC2u','y291CNnLq291BG','mta1mte0nJi2','Dg9RweW','AZ0ID2LUzg93lG','BM9Uzq','rff2t1u','oMf1Dg87yM9Yza','6isA5PYS6zYa5Ps26ls55O6i5P2d5l2/55sO','sxHoy3O','cIaGicaGicaGia','De1LBNvcDg4TDa','jwmGEMzRig5Via','Dhj6DKq','tujPzhe','z2LUq3rYBci+cG','lteWChGGlteWCa','Ahr0CdOVl2rVyW','AwfVrfi','tMrfANq','EMHHBNLJlMnU','pc9IDxr0B24+pa','yM94lxnOywrVDW','77Yi8j+rJEAoQoInKo+8ItWVyNv0','vvfJqLq','Cg9W','CZ0InIiGC3r5Ba','y2XVBMu','icaGicaGpgzVCG','tuntr20','BLzXsgi','r3Hczgq','mEwaJEMaN+AfOUAuVG','z2uOBNvSBcKkia','iNjHzgLViIbUyq','EtPPBMXPBMuTyG','6AQm6k+b56cb6k+g5yIR5AsX6lsL77Ym5BEY6lAf','rMLIyuS','iNbHzgrPBMCTBa','Aw5JBhvKzq','5lIQ55U45lY86Aky55UUkoI/MEMhJowpR+AlLG','pgrPDIbZDhLSzq','svP5vfm','C1vStee','DuzJwxq','6lsM5y+35yIx6kgO5lI656M6','lZ7MUixNQBROV5VLUQy8l2XH','De1LBNvdB250yq','oMzPEgvKo3rYyq','qNPVBLG','EuPyD00','tevNEhe','EgLHENC','iZaWzMzJyYWWia','pgLTzYbZCMm9iG','te1Qs24','s3DJBwi','C3mUAhrTBd95Aa','DM5pyNO','DgLWC0XVz2LU','zcb0CMfUC3bHCG','swXMD3K','Cgu9iMj1DhrVBG','Eejeqxy','DMvYDgLJywWTyq','vNP1wMC','EMnhC1C','DMfSDwu','EhqTywXPz246yW','BgP0C0LUzgv4qq','tfHrwMm','u2HtuvC','z2v0u2vJB25KCW','uKzmwxe','yvDcAeC','zNvSBfrPDgXL','wxr5tMe','vMfnDuG','5A2M5lMG5A6m5OIqlowjJEw+GowiL+IHQoMHTq','mhb4o3bHzgrPBG','zgvV','yNrVyq','AY1JB250ywLUzq','q1jit2S','5BYa5zcV56Es6l+h','mc40ktTIB3jKzq','veLqAfe','zNLvsg8','z2H0oJe1ChGHAq','se1KuNm','C25ZENK','C2L6ztOXn3b4oW','CKjWugG','C3vIC3rYAw5N','BMzV','zMLSDgvY','r0zQAgK','5BU66k6UFN5+5Bcp5A2M6k+T5PAh6k+g','o3DVCMqTD3jHCa','CIaUC3r1qM94EW','Bgu9iMnVBg9YoG','v1zkDxu','6zsz6k+V5PwW5O2U','A2v5CW','DfrpANi','AeThCwi','Bs1Ylte1E21HCG','CePuvu0','6Ag16z2I44cr5yI35PAW6Ag16z2I5zco5zcV5yQO','EefMtwy','jwmGy2HLy2TmBW','DMPPsMy','DIiGC3r5Bgu9iG','ChjVz3jLC3ntzq','BgLUA0f1DgHVCG','sfzzwwW','pGOGicaGidWVza','BMD4Cfa','AMPACgW','jwmGBg9NAw5tDq','lwj0BG','zMLSzu5HBwu','EhH0Ee4','A2v5','Fs5WlxqTnxTWyq','zM14DKq','l3LOl3vZzxiVBq','iNPMAY1JBgvHCG','Aw5WDxq','zvfwsvO','z2LU','iNPMAY5SB2DVDq','wLnoAfO','55M75B2vl+AZQowgJa','Dw1ithC','pgjYpUETLoAHIo+8MG','y29UzMLYBvj1BG','y2XVC2uTyNrU','C2HHCMvK','CZOVl3D3DY50BW','sNbZAhG','5y+J77Ym6k+35Qoa5P+L5Rwp6kEi5zMO5zYW5z2a','icaGicaGicaG5yIh','E2nVBg9YoImWma','zxH0xsWUEMzRlq','6AQm6k+b56cb6k+g5yIR5BYc5BI4oG','icaGicaGidXWia','pc9KAxy+cIaGcG','sg52BNO','BxvVrwS','tufMCfK','CJOJzwe2ndrHiq','twfW','qKnMsw8','BMnmA1y','BIGPiIbZDhLSzq','B1v4DKK','zt0IzMXLEdOXoW','BMT4tLe','icaGidWVDwW+cG','5zgy77YApc9ZCgfUcIa','v2fQD1m','CuHOq1m','idWVzgL2pIaGia','ufbpwg4','uxHNB0C','yM90Dg9ToJfWEa','A2XTBM9WCxjZDa','BNvdB250ywLUzq','zMv0y2G','z246BwLKzgXLFq','AM9TAxq','o30UEMzRlwn0CG','ChGGmdSIpJXSyq','Ahr0Ca','v3z1vfK','zgL2pGOGicaGpa','q25mCuC','zxLvrKW','EeL2uey','A255u28','ywDLx2zPBgWOkq','Cxzowhi','CNDABwC','iKDVB2DSzsbdAa','vMfZwgq','ztOXnNb4o2zVBG','CuDzvfC','BLzAtM4','C1veBeW','Eg5utum','rNPZueq','reLTBeO','zNvUmG','Aw9UoMzPEgvKoW','D1fPz1e','Dh0UBs1Iltv7Bq','y2TIB3GIignSyq','lwn0CMWTy29UDa','Bwf0y2G','qMvQD2e','sgzmsg8','AufyC1C','y0zwD2e','EMzR','rxrmseq','Acb0AguGC2vSzq','l3bHz2vZl3nKCW','vNPoswu','AxnbCNjHEq','uNDiELu','BtTOzwLNAhq6mG','DgvYDMfSkgfZEq','Bgf5oM5VBMu7Bq','AfLYEfO','psj6zMSTyNrUia','t01rrvG','EePcuMq','CZ0ICc0Xmcb6zG','qtaLrtyLouyLoq','yxL1As1SyxLLCG','EMu6mtnWEdSIia','B3j0yw50Fs56zG','kI8Q','u1fqD3O','y0LHr3u','zgf0yvr5Cgu','tLL0qNO','B3bLBKrVyW','BMrLEa','DdOXmhb4iwLTCa','y29Uzhm','mZbWEdT0zxH0lq','zvbYB2DYzxnZxW','zs1IBg9JAZTWyq','CezTsuS','o2jVEc1ZAxPPBG','z2v0vMLKzw8','CNrHBNr9lNrLEa','ica8BgfIzwW+5Pon','z2v0q2HHChrLCG','mJyXmZC3y3jiy0j2','v3LfuLa','AgfZsKK','C2nVCgu','oImWm2i4y2z9lG','C1ftAK4','y1vrDwq','y2HLy2TmB2DPBG','DxqGDhLWzt0ICG','Dg9WoJeWChGHAq','6k+35Rgc5AsX6lsL','q29UDgfPBMvYiG','Aw5LCIaUEMzRta','EePkENK','zxiT','Aw1Nvg9cyxnLnG','Ahr0Chm6lY9QCW','y29UzMLNmG','wfHcEM8','ywrKAw5NoJeWCa','CMrQChe','l3bHz2vZl2f1Da','6lkm5lY85y2H5Q275lQg77Ym5yMn5B6a5yIx6kgO','AgvPz2H0oJmWCa','6l2977Yjpc9IDxr0B24','tMDXBfe','ugHctM0','uMTtqMm','Cg9YDgfUDh0UBq','vg1vCu0','B3jTlw9YAwDPBG','vffzB2y','B24GkcKGEWOGia','icm2nMzMnJySma','u0LhBuG','EYj2AwrLB0LKiG','CNjmAxn0iJ48lW','sMTWALe','Dw5RBgK','mYWWidaGmZbWEa','i3nWBgL0iW','r2DQALG','refjCwK','rhrmseS','Aurry1O','CMLSwfe','zw50o3DOAxrLlq','Cwj6sLi','ww1tt1m','ieHioM1ToNnZ','rgrJzKC','o21HCMDPBI1YAq','Bu53vxi','yMv0D2vLBJSIpG','CMvTB3zL','D2XpB2S','B3vUzdOGiZm4yq','BIbVBMnSAwnRpq','C3rPzNKTy29UDa','BeLRuuC','zLDjuwq','q0rrEvm','zNfstuK','uw5pr00','DuHeEvy','AY1IDg57yMfJAW','CMvHpGOGicaGia','6lQR5lU96k+b5y+355M75B2viL06DG','ihnVBgLKicnKyW','DxjZzurPDIaUyW','BgLUzs1OzwLNAa','ExL5Es1nts1Kza','cIaGicaGicaGpa','CKjNvwW','ywrKAw5NoJjWEa','qK9HCLm','u25jAwi','DhK6lJH9lNPMAW','lNjVBgWTy2fSBa','B3vUzc1JB2XVCG','t1jNv08','Dxz3EhL6qujdra','C3nKCe0','lwj0BI5ZDwnJzq','BurAD1G','sw5WDxq','EejgB2S','AeDmC3y','zMLLBgrbCNi','sMjOvLe','oInMzMy7yM94lq','icaGpgj1DhrVBG','qNrlAhi','5AsX6lsL77Yb5PYS5QYH6icd6k+v5OQL5zcn5lQ6','twDNrhC','rgjWrg8','D3DXCfe','Ae9zy0m','AwqGCMvKo2jHyW','s3Pou3K','mcaXmhb4icnMzG','tfrkDu8','ica8l2rPDJ4kia','B3j0yw50Fs5Tlq','zgfstwm','rxflvMu','q2jLCwO','lMjNlwrLzMf1Ba','zJmXyJyYzgu1mW','De9hDw4','5PwW6yEppc9SywjLBd4','rwv0Aeu','zguIihzHBhvLpq','Bg9NAw4','zMHlq2y','DxbKyxrLvgL0Ba','BgLNBJPSzwz0iq','o2HLAwDODdOZma','Bw15Exm','zt0Iy29SB3i6','icaGica8BgfIzq','ufrxvwO','BtOXmhb4iwLTCa','y29TCgXLDgu','5PYQ5OM+5yIW5A+55BQu5PwW5O2U','tNbcru0','Cfrmq0C','lNrLEhqTy3T0zq','nIWWidaGmJvWEa','Ahr0CdOVl2XVyW','5RkH5PYj6i635y+w5yIW5lU75l2v56UG6iQc5l+H','CvDSwLy','C2vYAwfSAxPLqq','CuXWEfq','wLnsAum','ChGHAw1WB3j0yq','icaGicaGica8Aq','mte4nvvJtKDUCa','zg93BMXVywq','mhb4icnMzMnJmW','6kEg6Akr5y2Z5Bcg57Ut5P2F77Ym562j5B6f5lIl','y2XPy2S9iNPMAW','y2nfu0S','Awr0AdOGmtaWjq','icaGicdKV53LRzGkica','zwLNAhq6idi0Ca','AxnWBgf5oMzSzq','vKDnALK','CejRq2y','CJOXChGGC29SAq','EKfetMK','rw95thC','tLvMquy','C2XcqK8','zhfZu2m','AvH6Bvi','D3jACeG','5PIV5zcM6zYa6kAb5BYa5zcV77YF77Yi5lUf56Es','ALvdB0S','CgfKzgLUzY1IBW','5yEg5Ash5yIh5O2I5lIl5lIa5lIQ6lsM5y+3','iNrLEhqTywXPzW','EKjmt0G','C3rVCfDVCMTLCG','tfv4vvq','wLjltNe','5A2M5lMG5A6m5OIq','FsWG','mdaHAw1WB3j0yq','CMnMCLa','jYKIihn0EwXLpq','yNvPtgu','igzVDw5KihDPDa','AfPTBha','v01nrwy','A2DKDhm','zNvUmq','lxrPDgXLE2zVBG','zNq6mcfPBxbVCG','iZaWotm0otTJBW','u3HdsLa','D0T1Auq','u3fNC1G','ELfIDgu','5BEY57Up5yIW5PYa5zco5lIa5lIQ5A2M55sF5lQg','zgf0ytP0zxH0lW','wvrOzvG','qLb1v2O','wKfnvu8','5ywb6k64pc9WpGOGica','AfvJsK0','zM9UDc13zwLNAa','idXIDxr0B24GAq','yM9YzgvYlwjVEa','zwfJAa','suPzB3C','vuPovgq','BKrPq2W','5PwW5BEY57Up5lIk6zMq77Ym6k+35B6f6icd5Qc4','CMDJqwC','EezrC0S','tMjxvum','wfLoBvO','mti3mde0n3vpv2rhrG','icaGicaGihnLDa','oMf1Dg87B3v0Ba','AY1MB3jTigLUCa','Cu5RveC','tMDRyMW','Cg9ZDa','vgLTzw91Da','D2vLv0G','Dg9UiIbJBgfZCW','zg9Asxq','tuzPC1e','uKjhyxG','uKjlEK4','r3vAu3q','B3rgBxK','AwDUoM1PzgrSzq','77YApgeGC3r5Bgu9','yMn2zK8','zNvSBfvYBa','nJCYm2i3oguWmq','DgvTigLUChv0EW','uwv1B2S','zNrnzw51qNrUlq','zZO1ChG7yM94lq','icaGica8l2zVCG','xIHBxIbDkYGGkW','BMnSAwnRpsj6zG','wKLUzgv4','reDkyMi','pGOGicaGica8za','EdSIpG','oIbMBgv4oYbQDq','l2GZpGOGicaGia','iJ4kcIaGicaGpa','twnVsvq','y052ChG','yw5Nzxj7y29SBW','l2XVz2LU','vLjxCxe','wNPOA3K','B250zw50o3rVCa','Aw1WB3j0yw50Fq','CxDfAKy','mtDWEh0UEMzRlq','BgDiEKe','lNbVC3rnzxnZyq','6l+h5yQF6io95BM25yI35PAW5lIl5Rwp6kEi5zMO','tK1WExG','i2nHChrJAge','uw5Ywgy','oM1ToNnZjY4','ue9tva','qNzlv2O','nxb4icm2nMzMnG','DxrVicfPBxbVCG','Ee9Kq20','ugfNzq','5A2M5lMG77Ym6k+35zYO5BEM5l6N6isA5PYS6i+C','vMrjt2O','5AsX6lsL77Ym6k+35OYj6isA5PYS6k+05PIo5PAh','uuHQz1a','uhL3u0S','icakicaGicaGpa','zgLUzY10B3a6mq','DgfIBguGDgqSlG','DfzQz0u','zxHJzwXtDhi','lMnVBMzPCM0TyG','pgj1DhrVBIbVBG','wNbouNi','zuzdswu','werVzNi','EeXNuKC','yMvNAw4','AxrLBs5IBg9JAW','ANvMuum','Bg9JAZTIB3jKzq','mJaYnJa5mtuXnG','Ec1ZAxPPBMC6yG','w25HBwu9iG','CI1YywrPDxm6na','mtbWEdSIpUAhKUw+L+wgMq','C2vnzhG','qKvzyum','wNjeuNG','psj0zxH0lwfSAq','mZK5zMySmcaWia','C3bHBJ7MOiFLH4BNIyJMNkZKUi0','zgL2pGOGiaOGia','BxbVCNrHBNq7yW','q3rHqwS','tNfHwKy','yxrPB24','y291CNnLtMfTzq','D2fPDe9MxW','wgPArNq','CuPjsKO','mJbWEcfPBxbVCG','EwjTse4','D2fYBMLUz3TJBW','5BEY57Up5lI65OkO5OMt5BYa55M75B2v6Ag16z2I','pGOGicaGica8lW','y2vS','uNzVB1K','BLjkEeO','6ls55zco5OMn5y+V5l2/55sO44cc54k55yE7wW','5PYQ5BYa5zcV56Es6l+h44cc5AAc5P6C5OkO5zco','BKrvtvq','Duj0BLvSigXPoG','te1itLG','AwDODdOXmhb4oW','t211sg0','CLfhy2G','y291CNnLtgLZDa','E3bHzgrPBMC6nq','otK1mZmYmdK4','wwjlufi','DvjVDuq','C2HVD1zLCNnPBW','BNb1Dcb0ExbLpq','CxvLCNLdDxjbyW','Dg9ToJfWEcbKBW','Dg1REgC','u0vtCgK','D2fPDfrPBwvVDq','qNjqv3m','rgjYDhG','ChGGi2zMzMiWma','55Qe5Osj5B+R77Yb44cq5yI35PAW6Ag16z2I5zco','icaGcIaGicaGia','AvzbDKe','sw52ywXPzcb0Aq','DMLKzw8','yNbAAha','y29UzMLYBu1ZzW','tvzoC2e','ywnRiJ7WN5gj54k55yE76l+z6yEm','Eh0UzM9UDc1SEW','rNPKBfu','sevrr0i','5zgy5BEL5AEt5zcn','y29VA2LL','iIbJAgvJA2vKia','t3LOuwq','t0f3A3C','whH4zum','DhTIywnRz3jVDq','qxDUwfm','BK5WyLe','z2H0oJeWChG7Aa','uuPrAfK','tuXTvu4','uKXwCNe','uej3Bg4','BNrHAw5LCIi+cG','Bgu9iNbVC2L0Aq','vvDwz2m','6igu57o75A6I5PYn5O6i5P2d','rKrQuMO','BMrLEcGPiJ4kia','6l+h5Rwp6kEi5zMO5BEM5l6N55Qew+IeMUACRa','EM5tDKG','tM8GzwXLBwvUDa','zgDntgm','oJeWChG7yM9Yza','lteWihPMAY1JBW','lwL0zw0GBgfIzq','sKzUu0C','EMLsu0O','pgXHyMvSpJXPBG','zgfUz2vYiIbVBG','EhfkwNe','Aw5NoJjWEca4Ca','yNjOtwq','zw1WDhK','B3bLBK1Nq29UzG','y1f3wvO','CM91BMqTy29SBW','6AQm6k+b56cb6k+g5yIR57Ut5P6C77YA','Dc13zwLNAhq6nW','iM51BwjLCIiGBq','uhjVzhvJDf9ezq','Bg9YoInMzMyWzG','AwvbzKq','CMvZzxrdAgfWDa','C3m9iNn0DujVEa','5RIf55cg57Yt5A2y5yQF6io95zco5yI35PAW6Ag1','pgXHyMvSihn0Eq','wePODMy','y0XvueC','Bs1PDgvTlxrPDa','sfj4DuK','5lIT6k6+572U5PYS572r56Uz44cq5BY55yE65BYp','y291CNnLvgL0Ba','DIbJBgfZCZ0IEG','qM51qvK','CgfNzv92AwrLBW','twTttu4','icaGicaGica8lW','562j5B6f6AQm6k+b56cb5zU+54Mh5yQG6l295A6m','z2v0vxnLCK5HBq','r2PArMm','5yEg5Ash55M75B2v5A2M5zgy44cq','DxfPs3m','svzqwxa','yxjNAw4TDg9WoG','D3jlywm','A01LBNvcDg5F','A2jbr0u','Fs5TlwiTmJb7Bq','iNbHzgrPBMC6mq','EdTIB3jKzxi6ia','Dsi+cIaGicaGia','sM1Oy3G','AhzOtNq','Aw4TCMLNAhq6nq','rxPPBxO','5l2C5QIH5BYppc9SywjLBa','zK9fu1q','A0nXqui','zgL1CZO0ChG7yW','AxvsvhK','Ahr0Chm6lY9KBW','6k++56Il55Qe5OMa5PYj56UG6iQc6l+B5BQM77YF','z29U','Axy+cIa8l2rPDG','o2nVBg9YoNjLza','yNrUmW','6isA5PYS6iEQ5yQO5OMN6kgm44cr','ANnVBG','oMnLBNrLCJT2zq','mxWZFdj8nhW1Fa','6k+35lIn6kAb5zYO6kEg6Akr6Ag16z2I5Pon5l2C','Dg9UignSyxnZpq','A2PPy3C','DxnLCMrHDge','5Bcp5A2M6k+T5PAh6k+g5A2x5yAz5A2x5Pwz5A2M','zuHxvLa','q29UDgfPBMvYia','CNzHBfDVCMTLCG','y2TNCM91BMqTyW','wfLuzeu','AgLuuK8','EdTHBgLNBI1PDa','DgL0BguIpUw9K+wjJEwTPG','zZOXmhb4iwLTCa','zhzJD2q','C1jHugK','5OMN6kgm5RIf56M66k++56Il6l+B5BQM5Pon5l2C','AfDrtue','BvfxC1C','y29SB3i6iZaWma','qMDkCLG','B2DJteO','icaGica8l2rPDG','id4kicaGicaGia','uhjVzhvJDa','pc9ZDhjVBMC+pa','v1rZv3u','CMvSB2fK','Cunzs08','zwvbALu','DMDiAfi','BMDQzhe','B3j0yw50Fs5IzW','DhrVBIi+cIaGia','v3zLvu8','lwjVEh0JEMzRta','Dxr0B24kicaGia','mdaIpUIhQUwkQEI0REs5SoAoIoADGW','qxfoAva','C3r5Bgu','DKLktve','AwnVBG','Bg9NAw5vCMW','zMXTAxi','57UT6zYa6kAb5l2/55sO56Es6l+h77Ym5y+V6ycA','BNqTD2vPz2H0oG','qvbpzuK','Chv0ihn0EwXLpq','qw9by1a','A29UqMy','44crpc9ZCgfUpJWV','Bt4kicaGidWVza','CMvNAxn0zxjnzq','zdTTyxjNAw46ia','zxnZiIbZDhLSzq','vvrwt3i','DgPQBa','yxjoC3O','vhbxEeO','AMvAuey','qxPnC1C','l3LOlwf1DgG/Aq','C29Tzq','r01osg0','C2v0q3rYBeH0Bq','tvDxuwW','6i+C5y2vxEwiH+AnOU+8GEoaKowiT+AwSoMHTq','B3bLBIGNAhr0Ca','AfLZwNi','zNDqv2S','jwmGCgfNzv9SAq','DwvoA2G','Chf3Avi','Bs1PDgvTigjSBW','rgjPAe8','CufgBfO','EKPzt0K','uNrfEwq','tgvMDe1LBNvcDa','ChjVAMvJDa','v2D5vK8','DKHiq1K','BwWNksiGC3r5Ba','lYOQkIO','zYGPiGOGicaGia','D2LKDgG6nMvToW','B3j0yw50Fs5Wlq','ksGP','y2fUy2vS','Dh0UBs1SlteWEW','lwnVBg9YoImXyq','quvQq0W','DgL0AwXLE3DPza','qw9gAfG','iwLTCg9YDgfUDa','yvfhqMm','mtbWEcfPBxbVCG','idaGmJbWEcaJmW','AgLKzq','44cc6z2E5B+f6Ag75l2/55sO55Qe5yQF6io944cc','odiLqJKLrtGLoa','iowfS+MxRqOGicaGica','ica8yNv0Dg9UcG','yLfZzvK','AfjfEu4','lZ4G','wNrSDwC','icaGidXIDxr0BW','zwqNlcb0CNvLkq','B2vYEvO','tK9Kr0m','DhbwEg8','C3rnzxnZywDLka','B2fkDfi','55sF5Pwipc9KAxy+cIa','zw50lcC','6lsM5y+377YApc9SywjLBa','zM9UDc1ZAxPLoG','yxa7DxnLCI1Zzq','CgfNzv95AhDLBa','BI1ZDw1Tyxj5lq','vuTABva','Bg9NAw5dDhjS','ExL5Eu1nzgrisa','q2DyCNG','C2LTCc9IDxmUAa','u1nmDNm','u3vOvha','nJaWChG','nJiWChG','AxLJy0m','icaGicaG55M75B2v5B2t5yMn','wxjiDMu','B3DzChK','CMvKo2jHy2TNCG','y3jLyxrLsw50zq','r3HSu2C','BgvJDdPUB25LoW','DgfUDh0UCc1Slq','B3jTlwL0zw0GyG','B3i6i2zMzIaHAq','z2jHkdaSmcWWla','Aw5KzxG','5zYO77Ym6k+35Qoa5P+L5A+85ywL5QIH5P2/77YA','Dg9vC2vYtMfTzq','rg5IwwK','B3nLq3rYBenHCG','Axb4lwjVEci+5Q2K','DgfIBguGDhi6BG','ruzhseLks0XntG','wMHqq0e','zuPiCxy','BxbVCNrHBNr9lG','tw5Nzei','ELfSvvG','r0HjBKW','A2DYB3vUzc1JBW','C3rYAw5N','yw5K','otL9lNPMAY1JBW','vwTHsNO','6igu57o75l2C6icf','zwzWrem','Aw1Hz2uVCg5N','6k+36igu57o75A6I5PYn5O6i5P2d44cc','z2H0oIbIB2XKoW','thz6z3K','Cc1IlteWE3bHza','zY1YAwDODdOWiq','iIaVpGOGicaGia','5lIl5zU+5OMa56s677YApc9WpGO','q0HkA3q','zg9JDw1LBNq','uu1pv0C','CZ0IBs10lteWiG','tfDQDMq','y291CNnLlW','pgH0BwW+','lwzVCM0TAxrLBq','zMSTDgfIBguGDa','icaGicaGicbJBa','CNjKqLi','s1LKvgy','D2Pmuvq','iJ4kicaGicaGia','icaGidXZCgfUia','wgjsvvm','y2XVC2vbBgW','CI0WE21HCMDPBG','zwW+pgLUChv0ia','5AEl5A2M5lMGiL0','C2vnyxjR','rLPlqLa','zMzJztKZiJ4kia','ywXLCNq','CMHZCw0','DdTTyxjNAw4TCG','ywLUzxiGlNPMAW','6k+36yEn5PAW6l+B5ywL6k+L6k++5lU26l+B6kgm','tvPAsK0','wMLRB2q','BNuGlNPMA0XLzG','BMfyBLu','u2HgDLK','qKnNsvi','zh0UyM9SzhTMBW','y29Kzq','r3PJALu','Ahv1tM8','zgu0otiZywyWmG','zMXVB3i','zM9wqLi','B3bLBKXQDhm','BgfIzwW+5A2M5lMG6k++56Il','q1fevxu','u09cwKy','y3LqzMW','CNjHEq','CNn6r3K','Be5pwLG','A3juuw0','A1nyELu','t0fTy3q','yLfIBhO','wwfZELm','zxjYtgLZDa','uMXjD0m','suvbs0O','z3jVDw5KoInMzG','u1voqM4','zgf0yq','C2v0u2TPCcHLDG','yw50Fs5TlwiTmq','l2zPBgvZl+AjUEMhJ+EzUW','5B2v5QIH5P2/lNHSCYCGDa','AwDODdOGyM9Sza','CM9bDfO','lwL0zw0GyMXVyW','zxbhAum','Bs1Iltb7BwfYzW','Axndrva','whLxz1a','zxz6Auy','mdb9lNPMAY1MBW','yuL6swe','z2v0sxrLBq','ALzlA3m','icaGicaGica8yG','DhjPBq','BxHtsMm','ywrKtg9NAw5dyq','vfHeBfu','tMX3r20','BGOGicaGicaGia','vMLlvMO','y3vYCMvUDfrPBq','wKPZCM4','BvzysNm','CeDUDMO','DgLhv1e','AxjLy3rPB246yW','B2XVCJOGi2zMzG','BsbJBgfZCZ0IEG','zg93oJaGmcaXma','rwrqA3e','yNrUiIb0ExbLpq','qvDLEu8','Avbhvxe','B25MAwD7CgfKza','ktTJB2XVCJOJzG','mJbWEdSIpG','oNjPz2H0o2rPCW','CJOJzJfHmZi1Fq','vff5B0W','AY5Zzxrby2ntDq','zhjVuvu','icaGidWVC3bHBG','oMfIC29SDxrLoW','Dc1SE3rLEhqTyq','5RkH5PYj6i635y+w5yIW5lU75l2v6k++56Il','yY56AgfUEwmUyW','5l2/55sO6isA5PYS5yMn6k+35ywi55M75B2v6isA','s0Devg8','DMLZAwjSzq','BI9WywDLCY9HDq','nwy1zJu7yM9Yza','DhLSzt0IzMXLEa','A1r3AvK','tfz4Dgi','sfz3BM4','Dg4Iig9Uy2XPyW','6AQm6k+b56cb5y+y5PU0','tM8Gqw5NDwXHCG','DhLWzt0ICMfKAq','vxnct0S','zxjYB3i','lNPMAY1JDhjSlq','B2HZAgy','zvLtEuG','CMfKAw8Iig5HBq','wNbdC04','t09nsg0','BI1IB3r0B206mq','ANL6rui','l2nVDxjZzs8','ywjZB2X1Dgu7CG','lxnPEMLUzZPIBW','zMLUza','DxfZCgm','v2LpsKW','CNTWB3nPDgLVBG','ChnLoMnVBgXHCa','ywrTu0m','wejSBNO','zcbZDhuTDgL0Ba','Dg9UpG','yMXLihrOzwfKEW','mtGWChG','pUIVVUEOI+AvSoAnRU+8MJWVzgK','zsi+5lIl5lIa5lIQ5A2M5zgy77YApa','ywjJzgvMz2HPAG','uhDbrgG','uvL2C2y','Chv0ihr5Cgu9iG','mtG4n21rDgXeCG','lwjVDhrVBtOYma','i2n1CNjLBNrdBW','Awr0AdOXmdaLoW','zfvHu3G','CMjYAMK','p3LO','DxjZzs8','BNr9lNaTBc0WEW','z2LUoIb0B3aGBa','qLfIwui','AwDtquy','DNfItu4','tvjJAvG','zgDpy3G','DhrVBIbJBgfZCW','zgLUzY1IB3r0BW','ChjVEhK','ChjVCa','AhvyqNe','5AsX6lsL77YAmaOGicaGia','Dxr0B24+','iIbZDhLSzt0IyG','DMLKzw9cyxnLnG','rwnVr2i','DxjS','Bg9dCgy','z2jABeC','veDnEKu','Cvzqufu','t2HxqvK','BxLjBMzV','iJeIic8+55Yl6kEg6Akrpa','uxzsqw4','vxngvLe','EgTSrKS','BNrHAw5LCIaQEW','C2TPCeXPC3q','wurOzuS','uwX4seG','revzC0W','ihjLCY5YzxnWBW','tuT2D1q','wNHcuKK','nda2zJHInMyZzG','CgXHAw47y2HHCG','5O+q56s677Ym6k+36ycj5OUP44cq5Rc45lMf5ywb','icaGicaGica8Ca','Dg9W','5AAc5P6C57Ut5P6C5PYj6k+V77Ym6k+35l2/55sO','sw5KzxG','DgvYBwLUyxrL','ihWG5OIq5yQF77YA','zMzMyJaWldaGma','zMSTyNrUigrHBG','5Pon5l2C5OIq5yQF','Cg1ICgG','s3DKBKm','DhPPzNa','i2zMnJzJyYWWia','BhTTyxjNAw46ma','CgfUpGOGicaGia','DxjZzs5ZzgnTzq','tK5trMG','BhfhCuC','B2X1Bw47iJ4kia','Dh0UCc1Ylte1EW','y29TBwfUzeLK','zMy7FteWmcv7yG','y3jLyxrLrwXLBq','tMnlBfK','l3bSyxLHCgKVDG','vxr4DeG','otK5otTWB3nPDa','yw50Fs5WlxqTmG','y29UzMLN','r0TPCee','ze1puxG','vKDKr2S','AgfZt3DUuhjVCa','BgvMDa','vuH3Evy','AY1IDg4GC3vJyW','Bu5pA3K','zhvYyxrPB25tzq','B3i6iZyWnJi2nG','icaGicaGica+','vKnzCMG','iNPMAY5ZA2LWsq','57Up6l6+5yIW5BEM5l6N6isA5PYS6i+C5y2v5lIT','Dg92A28','D2LKDgG','wvDfuhi','CwvvELi','yw50Fs5WlxqTmq','yxnZpsj6zMTmzq','Bg9NAw5tDwnJzq','ztPUB25Lo2nVBa','y2T6CuW','ihn0EwXLpsjOzq','BMC6mNb4idHWEa','DfvlC0W','AvvmEey','56Es5zco6iEQ5yQO5ywZ6zET5PYS5O+q56s6Fq','wfrZt28','CgfNzv9SB2DPBG','rKXRre4','AezADKO','sKTuA2O','iM0TDc0Xmcb6zG','mxW0Fdu','oYi+pc90zxH0yq','v2vMt3i','CwLJv1u','AxPLoJe1ChG7iG','CJPOB3zLCNTIyq','5y676lsT5lMW5O6i5P2d','zurLDgfPBa','mJvWEh0Uy29SBW','Chv0E2rPC3bSyq','Cfrezuq','De1xAxy','vu1bDLq','q29UDgvUDc1uEq','AY1ZDhuTAw5MBW','CuLhDKy','BM9bDxrOsw5Kzq','B3bLBKnVBMzPzW','ChjVz3jLC3mTBW','77Ym6k+355wz5Osp5Rwp6kEi5zMO56Qx5y+J','A2HVuue','wKjst1K','zMSTzM9YBsbPBG','DuHADfy','y2XHC3m9iMT2iG','CNnVCJPWB2LUDa','C2nHBguO','CwfmAxn0','Ae1jtvC','B216sg8','uNvUAfO','q2fjzg4','AwqGi2rKzdTWyq','AwnRpsj6zMSUCa','AwfTEMHHBMT1BW','ChG7yM9YzgvYlq','nZaWFs5MB250lq','vgD3sLe','v1bmt0G','mxb4ihnVBgLKia','z2LUlxrVCdOXma','oYiGlZ4kicaGia','B3i6iZaWmh0UEG','nNWWFdf8mNW0Fa','shjOr3K','B3zLCNzPzxC','D3r0ALK','CMLNAhq','cIaGicaGidXKAq','rw50rvO','zgviBxa','AgvAAwi','yZT9ndaLE2jVEa','5lIl6l295A+85ywL5QIH5P2/pc9HpG','DIbJBgfZCZ0IAW','rg5Qzvy','BLvSiJ4kicaGia','yM9KEq','z2LUlxjPz2H0oG','A0Hsww4','DdOYmhb4iwLTCa','yxnZpsj6zMSTyG','wLbtAxO','B24+ia','DgvYihPMAY1ZAW','vuniAgK','BgLAtwu','q1zQv3i','EgHNqu4','CM91CcaUzgL2Aq','DgfUDdT9lNPMAW','5OgT5zAC5A6m5OIq5ywO6yoO5A2M5lMG77Yb','zgvVugfYzw50','s3ntwLu','yvT0AxrSzt0I5BYa','Chv2qLC','seXMvNe','uvLMrgW','z2v0rM9YBvzHBa','o2DHCdOXmhb4oW','uhfcqxi','zt0IyM9YzgvYoG','AhHOCeS','lNnLDfnRAxaOzq','rw9nCxu','6zET56Qx5y+J','C2j2z08','DePdEMW','qKLztfi','rgPYDKi','BxnN','6isA5PYS5O6i5P2d5O+q56s6','Aw1WB3j0yw50oW','r2XWsgm','y29UDgfPBMvY','qxDhshe','wfnODuC','mcaYnxb4icnMzG','CKLUzgv4','AxnewKTgtw9Kzq','CI1WCM9NCMvZCW','Bxfuu08','yM9YzgvYlxjHza','EhDorw8','Bgvfvxy','Fs56zMSTy3rYBa','C3m9iMjVBgqGCW','Aw5KzxHpzG','5Qcp5BEM5y+Z5lIK5l6N5PIV5zcM5PYj5OUM5OIQ','vxDruhy','5B2t5yMn5PIV5RIf56M66l+B5BQM5QIH5BYp77Ym','vgLTzw91DcHHCW','B3vUzdOGi2zMzG','B3i6CMvKoYi+5AAc','lxnOywrVDZOWia','icaGB25JBgLJAW','lwLUzgv4oJK5oq','icaGia','Dvz1tuG','zw50oNnWywnLlq','whLTrxC','CNrHBNr9lNaTmG','6i635y+w6k++56Il44cq','D0Txv2i','C2vdB3vUDciGlW','AgvPz2H0','iJ48l3nWyw4+','yxv0Afn1y2nLCW','z1LYD24','Dg9UiIbVBMnSAq','s29bv3O','EMzRu2TPCe51Bq','yMvSpGOGicaGia','C3qTy2HPBgr7Da','C3rHCNrZv2L0Aa','ica8l2j1DhrVBG','zgL2ignSyxnZpq','mJi2s3vIthnr','BMmGzNvUy3rPBW','DeH2t0e','C2v0rM9YBvzHBa','tMDhzNm','ywrvq3G','yxiTy2XVC2uTyG','C2fTzs1VCMLNAq','sgH3wuK','BhTMB250lxnPEG','icaGpGOGicaGia','psj6zMSTy2XLyq','y2TSuKS','5RIf56M65A6m5OIq','kYb0AgLZicSGiG','psjTyxjNAw4TyG','B3i6Cg9PBNrLCG','yNrYywn0kcKIpG','t3jKzxjFvgLTzq','DNDgr0m','r1vtvMG','77YApc9ZCgfUpGOG','vNPLsM0','tg9TA2q','sLDTvMG','z2v0q291CNnLCW','6k+35zYO5BEM5l6N6isA5PYS6i+C5y2v5lIT5yIh','EMzRtgvMDe1LBG','56Qx5y+J5zkm6yEn5A6A5zcr44cr6k6+572U5lI6','lxDLyMTPDc1HCa','tvviwMi','kcKIpUA4HEEPUUMuMEIVR+wiL+IHQa','nhW3Fdu','qKv4D3e','ExHLze4','zgLZCgXHEtOGAq','s3L2Dva','B3i6i2yXytmYnq','AgvJA1zLCNnPBW','vuXNDMK','C2v0pxv0zI04la','B3DYtM8','AY5Zzxrby2nbza','nxTWywrKAw5Nlq','rNr6zLe','Axy+cIaGicaGia','zKD0zxi','pgrPDIbPzd0IEG','77Ym5BEY5A6m5OIq55Qe6k++56Il5PwW6yEp5BEY','5RIf55cgv2fPDe9M77YA','vxbMCuu','ChvZAa','lM5LDc5JBI9JBW','AujAu3G','DxjZzurLDgfPBa','swfYBuq','z21qB3n0','CIaUEMzRtgvMDa','ywXPz246y2vUDa','r1ziq3i','BIaZCYbPBMzPBG','BNvTyMvY','zeXyqvK','zwZLHOxLRRNVViJOV57LKiZMOiFPOPJOOyW','psHBxIzDkIKOjG','sMj1A3C','sMfJBMi','r3Pgu2W','Aw5WDxqGDhLWzq','zwz0twvUDsaUEG','zuL3ENu','56Es6l+hpc9SywjLBd4','6isA5PYS77YA5y+w5RAi6lEZ6l+hpc9I','DuDys2m','u05Yu1m','y291CNnLrgv0yq','ywDIzKu','5yEg5Ash54k55yE755M75B2v5OYj6zkU','zKv5qwy','y2S9iNPMAY5Zyq','qLbVCvG','y3jLyxrLt2jQzq','icbZDhLSzt0IDW','BfvICxG','zdSIpG','BgLUAW','y2HHCKf0','whvrENG','DwLYuMq','icaGpgrPDIbJBa','txflrhG','CgvJDgvKicDOAa','Bs1Yltv7BwfYzW','ChGGmcaYmhb4oW','wwLUBxa','iJ7MMk/LKkBNOA7ORQtMUixNQBRPGiNKUk0','BNr9lNaTmtb7Ca','rKLyrMS','AY1IDg4Ty2XVCW','EMzRlwnSzwfYlq','qKXZr08','ideWChGGiZaWzG','tgHOvMu','rKy2qJGXo2nVBa','BNPiEwy','zKzovwq','zxHLyW','EMu6mtzWEdTMBW','CgfNzv9JB3vYCW','5yIz5PEG5Rov5A6m5OIq6iEQ5yQO5O2I6k++','icaGidWVyNv0Da','B250lxHSE2zVBG','EKj1BLm','5yEg5Ash5yMn5B6a5yIx6kgO6Ag16z2I','6k+356gU6k6K','z2v0vg90ywXuAq','mdTSAw5LlwHLAq','pt09pt3LROZMIjdKUOy9pq','CMrLCI1JB2XSyq','CgXHEtPPBMXPBG','zg93BLLAtq','CfDWAe8','EMzRlwj0BI5Kyq','y3n2o2nOyxjZzq','BNzVrha','wKrutgK','tKvtqKu','BI10B3a6mtbWEa','mtbWEdTTyxGTAa','Dxm6nhb4o3bHza','D2DXshu','z2vdCfq','s3ncwKm','Cw1pr2i','CMLNAhq6mJbWEa','AwDODdOGmdT0BW','rNfqs2m','DwTlrwO','t1n2B2i','DK5bsKK','lMnSyxnZlwnHCG','AM5quwO','lwWTmhTTyxjNAq','nxb4ideWChG7za','qKToq0q','rxLmu1K','we52CK4','yxjNAw4TyM90Da','mci+54k56l+z6yEm5Asn5yI25lUL5lIk','ic0G','ELvWtuK','tNbXBwu','D0n1y2i','55M75B2v5AsX6lsL77YA','EdTVDMvYzMXVDW','ica8zgL2ignSyq','tffUAMe','yMTerKq','CwfmAxn0x2LK','5A2ycIaGicaGicaG','CxHpz28','zwfODvm','v3juqNq','r1PoBxK','icaGicaGidWVyG','5A2M55sF6lsM5y+3566H55cg','yxH0wxm','CZ0IyM9Szcb0zq','B0vJCw0','rKvNBNa','B25TzxnZywDL','Bw5Iz0S','DxrKwhO','mJK1odGXzLvAB2XU','o2jVCMrLCJOWoW','CI1YzwqIihn0Eq','D0nsqxO','yNLKB0G','mNWXFdb8nNW1Fa','C2v0qxr0CMLIDq','B3jKzxiTCMfKAq','EhH4','BLHnCNK','5Q2J5zYO6i635y+w56UG6iQc5yIx6kgOlI4','ANnSsg8','Dc1YE3rLEhqTyq','BLrPChm','y2S9iNPMAY5JBa','thzHyxO','uNv6v0u','DhrRvgG','y05zBLe','yM54Egi','yxnZpsj6zMSTzG','zgj5D3u','6Aky5BQt5PcC57sI5yIW','sNruyM4','BwuGC3rYAw5Nia','C3bSAxq','BwvUDuj0BKLUza','mtjWEdTWywrKAq','EdTIB3jKzxi6ma','idXZCgfUignSyq','Bwzgr1u','vgfuzwm','zNvUmW','idXOmYbZDhLSzq','zgLZCgf0y2HfDG','v05VueK','6k+3562j5B6f4OcM4OcMpc9KAxy','5Q2J5zYO6i635y+w6k++56Il5yIx6kgOlI4','Cc1YltiWE3bHza','B3i6i2zMzJTIBW','icaGicaGFq','zt0ID2LKDgG6nW','oIbJzw50zxi7yW','sLfRuuC','zt0ICgfKzgLUzW','tfrdELq','mIvbmcvfosu4mq','6isA5PYS5O+q56s6','EfrctMi','icnMzMnJmZm7Fq','mtbWEci+6isA5PYS5zcV5yQO','qvzzEei','kqOGicaGicaGia','mZe1CgfoyLno','CKH6CK4','Eg9Zuu4','z2H0oJmYmhb4oW','B3i6CMvKFs56zG','DLHUC3K','CIiGC3r5Bgu9iG','pc9KAxy+cIaGia','77YjcIaGicaGidWV','zMSTzM9YBs1SBW','vhPVEuy','oJe1ChGHAw1WBW','ywnRz3jVDw5Klq','CenZz3C','Ewzuyxm','CNn0lwnOAwXKEW','lxrOCMvHzc1JBW','iJ7WN5Id5O6i5P2d6lsT5lMW5OIq5yQF77Ym','zMSTzM9YBs1PDa','AxvZoJrWEdSIpG','mtv7CgfKzgLUzW','lxjPz2H0oJaHAq','zKzRue0','ChbZzLy','Ag92zxi','A1f5reC','zwLNAhq6mZbWEa','Axy+cIaGicaGpa','B1j4r3q','pc9ZCgfUpG','qKHfsvO','mZbWEcaJmZm5oq','D2LsELu','wMDTy08','BgfZDeLUzgv4tW','Aujcyxq','uMvZ','DvrgufK','z2r2B1a','pc9KAxy+pc9KAq','BMfTzq','EurVANK','ChH9i3PMA0XLzG','y29UDgvUDa','C0TosuS','y091v00','5BEY57Up5PIV56YS5lIa5lIQ5A2M55sF5lQg','AgjLu1C','r0n6y0e','AxnqBgf5rMLUAq','vw5ouMW','zM9YBsb0zxH0yq','CejsAxK','C2vHCMnOqwnJka','icaGicaGicaGpa','AgLTt2G','mJa1mJC5mJu2ma','yJaWldaGmcaZma','lNn1yMPLy3qTzW','pUw3SUE7J+s4UUs9OoAjK+w8Gos4I+s4GoMxQa','BgLRzq','l2XHyMvSpJWVza','CZO0ChG7yMfJAW','o2zVBNqTD2vPzW','BYiGBMfTzt0ICW','yuz3Ceu','BMv4DfzPzgvV','CxvLCNLtzwXLyW','wePxEKS','AxPLoJe0ChG7Aa','u2HeBMy','5l+D5A2y5OIq5yQF77Ym5ywX5PYj5A2M55sF5lQ6','yM9VBgvHBG','wgLAteS','BM93','CKDZsLy','5lQgFJWVzgL2pG','zMLYC3rsDw4','pgj1DhrVBIbJBa','DhvKEu1VzguIia','tKHQtxq','EgHXtNy','DIbJBgfZCZ0ICa','BIL7yMfJA2DYBW','ntyWChG','i3PMA01LBNvcDa','5OIr55Qe5l+H5OgV','6lsM5y+35l2/55sO77Ym6ycc5zci6zYa6kAb5A2M','vKzlq2W','BgvMDdTKAxnWBa','AxzqD0y','sLP5tKC','u2fyswu','z1D4D20','s0z5zwC','Dc1ZAxPLoJqWCa','lwnVBNrHAw5LCG','yNrUmG','otK5o3rYyw5ZzG','Dfjbr20','Aw5NoJeWChH9','ugXTyKe','ELrXwwu','uMH2vvK','zxj0Eq','r1bHtvO','Dh0Uy29SB3iTza','icaGid4','oJe2ChG7zM9UDa','ELfyzuK','lteWE3bHzgrPBG','lNPMAY1ZA2LWqW','s1vAAMq','AfHWCNG','y2PMsum','yKX1rhq','ntaWChG','zNrnzw51q29UDa','DNruwKu','vxzsuKK','z2vLqu0','AhLHu3y','mtuWChG','sKrpzgq','DgL0Bgu','zwLNAhq6mtaWjq','54Mi5PYS5y+377YA','Cg9ZAxrPB246ia','CIi+pgj1DhrVBG','odLIn2yWn2fMzG','AwDUB3jLvgv4Da','qu9Nwxi','qNDRDNa','tMzIqMq','ANH5Ec8','mwzMo2zVBNqTDW','EhjNALC','mJa1ndK1odqYnG','C0XyB2C','q1HQCeq','B0jnEw0','CgfKzgLUzZOGmq','z2DXvKy','vKPmChK','z053zMy','CvLRC3q','t1zitvK','ChGGmJrWEdTJDq','CNTIywnRz3jVDq','Fs56zMSTzM9YBq','zwXtDhiIihjVDW','z3HRs1y','BMPAA0S','icaGicaGpgrPDG','zM9YrwfJAa','iIbVBMnSAwnRpq','ChG7yM94lxnPEG','CKLtzvC','DxfWBge','DuLez2m','BwLjyuC','Dg9Uig9Uy2XPyW','D0Tbtei','r1fYzM8','ywLJuvO','zMzMo2jHy2TNCG','rxnMwhm','icm4odG7yM9Yza','yxK6yMXVy2S7DW','rgDXr0S','Dw5PCxvLx2XVyW','s1PAt0K','CZ0IC3r1qM94iG','zwWkicaGicaGia','mJb7BwfYz2LUlq','C3bHy2u6BM93CG','s2TNtuq','6k+L5yQF6io977Yb','pUw5TUwpKEE6V+EOI+AvSo+8MJWVBa','zgv2AwnLugL4zq','z0jdwhi','wwP4r0e','lM5LDc5JBI9WBa','qwTfBwG','zxH0lwfSAwDUoG','pc9ZDhjVBMC+5lIQ','zxjnzw51q29TBq','C2v9lNPMAY10yq','iM1HCMDPBI1IBW','lxn1y2nLC3n7yG','zciGC3r5Bgu9iG','lwnVDxjZzs1JyG','thbMrLC','twfWu3rY','vvnpvvu','EcfPBxbVCNrHBG','rMfXAxK','6k6+572U55Qe44cq5A2M5lMG6k++56Il5PwW6yEp','BeHNr28','zMLNmIGPiIb0Eq','C3zuCxi','y2XHC3m9iNPMAW','BwfYz2LUoIaXma','B3LAA0S','yxbWBgLJyxrPBW','6k+L6kEg6Akr6l+B5BQM6yEn572U5OIq5yQF77Ym','z2nnDMy','qKDmB1G','iNbHzgrPBMC6nG','u2DnAM0','Fs50AxbZE2nVBa','Bg9Zzun0CMXdyq','C2HHzgu','uurArM0','vun2tue','5Ash5yMn5B6a5lIl5lIa5lIQ6k++56Il','zuzcBfq','6l+B5BQM77YA','y2XVC2u','wwjcswu','zwz0twvUDxTIyq','sNDOBM4','ica8l2rPDJ4','uwPYt3q','sun0rxO','zwW+phnWyw4+44cq','AYi+cIaGicaGia','DhnUsu8','q1DvrNK','6isA5PYS77YAm+ENKUwqJUAjP+IHJos4I+s4Ga','B250ywLUzxi','t3jgt1q','y1DUrKy','z09utMG','6igu57o75A6I5PYn','yxjLyq','DMvYDMLLDYiGCW','zeP3uha','BNvcDg5vBa','jNrPDgXLpsvfoq','6AAw5QYH5l2/55sO5PYS6isA5PYSp+EcUEwhUW','BM8Ty2fJAgu','zM1nq3e','idrWEca0ChGGma','tMn1ELq','nNWX','q09YDvq','wu1zDhy','EwG9','AKHyzMu','oYi+cIaGicaGpa','D3DKs0u','tvDuAwi','phnWyw4GC3r5Ba','swnSt2C','6kEg6Akr6Ag16z2I5A6A5PE25zMO5yE66zsz','Dg4GzgfUz2vYiG','svLxy1a','y2XVC2vcDg4','BgzwwLm','zw50zxiHAw1WBW','xIbDFq','m+ENKUwqJUAjP+IHJos4I+s4GoATPq','vvPSrhm','z2v0q29UzMLN','5lUL5lIl5B+f6Ag755Qe5Qch6Aky5yIx5lIn5A2y','AxyGC3r5Bgu9iG','DhLWzq','AguGzwXLBwvUDa','oJrWEdTWywrKAq','AwDUoMnLBNrLCG','AxrPBgv7y3vYCW','Eg1iCMm','BeX6CMy','56Es6l+h5BYa5zcV5OIq5yQF77Ym56wD5OkO546P','oYikicaGicaGia','lNPMAY1JB250yq','y2HLy2TwzxjZAq','CgfYC2u','AtPOB3zLCNTIyq','5y+w5RAi5OMN6kgm','C2vbCNi','yM9YzgvYoJfWEa','BM46DMLZAwjSzq','iNPMAY1IDg4Iia','AZTJDxjZB3i6ia','mtrWEdSIpG','ica8C3bHBIbJBa','DvvbChG','mhTWywrKAw5NoG','oJiWChGHAw1WBW','zfDUDNa','uNrSBMy','ze5gAK8','uhnisvG','CM9WkcDJAgvJAW','44cq5y+w5RAi5OMN6kgm44cr5OYj6zkU','oJeWChGIpGOGia','oJaGmcaXnxb4ia','zKL0s3C','D2fPDfrPBwu','DgfPBa','BMCTyM90Dg9ToG','qLfYve0','lNPMAY1MB3jTlq','vLnOsMO','oNjNyIGWldaSma','DhrLzcbNCMv5oW','zgv4','zw0GyMXVy2SIpG','q3rMAMC','zun0CMXdyxjKiG'];
const _0x482211=function(){
const _0x351b1f={};
_0x351b1f["r-radius:4"]="snxQF";
_0x351b1f["yyyyMMddHH"]=function(_0x34f80b,_0x40fc40){
return _0x34f80b!==_0x40fc40;};
_0x351b1f["top:20px!i"]="krTQm";
const _0xbeacba=_0x351b1f;
let _0x1f2a8c=!![];
return function(_0x120fd2,_0x242596){
const _0x4dc5ce=_0x1f2a8c?function(){
const _0x222c6b={};
_0x222c6b["n/json"]=_0xbeacba["r-radius:4"];
const _0x3c9fb5=_0x222c6b;
if(_0x242596){
if(_0xbeacba["yyyyMMddHH"](_0xbeacba["top:20px!i"],"krTQm")){
_0x3ae6ae["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x3c9fb5["n/json"],_0x4e3046["XCiaN"]);}
else{
const _0x415d9a=_0x242596["}.p-l-20{p"](_0x120fd2,arguments);
_0x242596=null;
return _0x415d9a;}}}
:function(){};
_0x1f2a8c=![];
return _0x4dc5ce;};}
();
const _0x5362f7=_0x482211(this,function(){
const _0x45c089={
'qWlZV':"v class=\"t"+"\"1\" />看视频<"+'/','hUcJM':"261377crHcBv"+_0x50f906(-0x549,-0x3,0x260,-0x5f8)+"wiRzU",'OmuHm':function(_0x382706){
return _0x382706();}};
function _0x50f906(_0x52254c,_0x3a585b,_0x1e0083,_0x25a0fd){
return _0x2db9(_0x3a585b- -0x259,_0x52254c);}
const _0x3717bb=function(){
const _0x183b08=_0x3717bb["uHegK"+'r'](_0x45c089["{color:#00"])()["uHegK"+'r'](_0x45c089["iAXsW"]);
return!_0x183b08["x;font-wei"](_0x5362f7);};
return _0x45c089["xBFok"](_0x3717bb);});
_0x5362f7();
let _0xdb5a94="iBZSx"+":#fff;box-";
const _0x22bba9={};
_0x22bba9['id']="right:20px"+"mgwYW";
_0x22bba9["秒后自动关闭本提示}"]="Fppnx";
const _0x3da765={};
_0x3da765['id']="DjrvB";
_0x3da765["秒后自动关闭本提示}"]=" .stuBox .";
let _0x1cf6f4=[_0x22bba9,_0x3da765];
let _0x46407a='';
let _0xc9a424='';
let _0x3f92d7="sUserName"+"dHduK"+"FzwnU"+"geCpT";
let _0x27ea34=!![];
let _0x51110d=![];
let _0x174f0a=!![];
_0x51110d=!![];
_0x174f0a=![];
function _0x2db9(_0x58ac93,_0x129253){
_0x2db9=function(_0x3891d5,_0x46923a){
_0x3891d5=_0x3891d5-0x106;
let _0x2bc801=_0x1b13[_0x3891d5];
if(_0x2db9['IzRcOc']===undefined){
var _0x364151=function(_0xf6f69e){
const _0x48c212='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';
let _0x7dace2='';
let _0x2dab69='';
for(let _0x1ec496=0x0,_0x52f4ff,_0x44fd7d,_0x574442=0x0;
_0x44fd7d=_0xf6f69e['charAt'](_0x574442++);
~_0x44fd7d&&(_0x52f4ff=_0x1ec496%0x4?_0x52f4ff*0x40+_0x44fd7d:_0x44fd7d,_0x1ec496++%0x4)?_0x7dace2+=String['fromCharCode'](0xff&_0x52f4ff>>(-0x2*_0x1ec496&0x6)):0x0){
_0x44fd7d=_0x48c212['indexOf'](_0x44fd7d);}
for(let _0x43447d=0x0,_0x4b6a04=_0x7dace2['length'];
_0x43447d<_0x4b6a04;
_0x43447d++){
_0x2dab69+='%'+('00'+_0x7dace2['charCodeAt'](_0x43447d)['toString'](0x10))['slice'](-0x2);}
return decodeURIComponent(_0x2dab69);};
_0x2db9['jKjEFN']=_0x364151;
_0x58ac93=arguments;
_0x2db9['IzRcOc']=!![];}
const _0x1b1355=_0x1b13[0x0];
const _0x2db989=_0x3891d5+_0x1b1355;
const _0x9a8a1f=_0x58ac93[_0x2db989];
if(!_0x9a8a1f){
const _0x574fca=function(_0x732f01){
this['aeWJuQ']=_0x732f01;
this['PCQiSx']=[0x1,0x0,0x0];
this['cCJOPr']=function(){
return'newState';};
this['llFyIp']='\x5cw+\x20*\x5c(\x5c)\x20*{\x5cw+\x20*';
this['uHmnAh']='[\x27|\x22].+[\x27|\x22];?\x20*}';};
_0x574fca['prototype']['cPLLAv']=function(){
const _0x294aea=new RegExp(this['llFyIp']+this['uHmnAh']);
const _0x48e470=_0x294aea['test'](this['cCJOPr']['toString']())?--this['PCQiSx'][0x1]:--this['PCQiSx'][0x0];
return this['HNxuda'](_0x48e470);};
_0x574fca['prototype']['HNxuda']=function(_0x52e4b9){
if(!Boolean(~_0x52e4b9)){
return _0x52e4b9;}
return this['RwmapF'](this['aeWJuQ']);};
_0x574fca['prototype']['RwmapF']=function(_0x4bace4){
for(let _0x1f4cfc=0x0,_0x127cbf=this['PCQiSx']['length'];
_0x1f4cfc<_0x127cbf;
_0x1f4cfc++){
this['PCQiSx']['push'](Math['round'](Math['random']()));
_0x127cbf=this['PCQiSx']['length'];}
return _0x4bace4(this['PCQiSx'][0x0]);};
new _0x574fca(_0x2db9)['cPLLAv']();
_0x2bc801=_0x2db9['jKjEFN'](_0x2bc801);
_0x58ac93[_0x2db989]=_0x2bc801;}
else{
_0x2bc801=_0x9a8a1f;}
return _0x2bc801;};
return _0x2db9(_0x58ac93,_0x129253);}
_0x27ea34=![];
const _0x832a67={};
_0x832a67["setItem"]="mNwUr"+'31';
_0x832a67["m class=\"z"]="lock;width"+"g:6px}#zfk"+"ound: #38a"+"uGXKc";
const _0x12b541={};
_0x12b541["失败，请按脚本说明文"]="\"padding:6"+'0%';
_0x12b541["setItem"]=_0x832a67;
const _0x3f17c6={};
_0x3f17c6["n\" type=\"b"]=0x64;
const _0x396371={};
_0x396371["fSDEI"]=null;
const _0x213b16={};
_0x213b16["XxxeC"]=null;
_0x213b16["i:hover{ba"]=null;
const _0x1a9977={};
_0x1a9977["#zfkLeftMe"+":visible"]=[];
_0x1a9977["AUWPP"+"tudyMode\" "]=null;
_0x1a9977["le=\"color:"]=['账号','密码'];
_0x1a9977["rea{border"+"ourse"]=null;
_0x1a9977["promise"+"nRgKA"]='';
_0x1a9977["BJfLh"+"DnbYi"]=null;
_0x1a9977["BJfLh"+"hasJI"]=0x13109ea;
_0x1a9977["保存成功，共有学生人"]=0x0;
_0x1a9977["XxxeC"]=_0x396371;
_0x1a9977[".bg-defaul"]=_0x213b16;
const _0x581c91={};
_0x581c91["AubmB"]={};
const _0x25f02c={};
_0x25f02c["AubmB"]={};
const _0x43c228={};
_0x43c228["NqaZF"]=![];
function _0x10e5a7(_0x16f1a1,_0x43bc31,_0x5b1a26,_0x50d4a7){
return _0x2db9(_0x5b1a26-0x29c,_0x50d4a7);}
const _0x2ff7bc={};
_0x2ff7bc["lBIzQ"]=!![];
const _0x442f3d={};
_0x442f3d["lBIzQ"]=!![];
const _0x4d4e72={};
_0x4d4e72["lBIzQ"]=!![];
let _0x3a7ccd=Object["BMrGM"](baseConfig,{
'setting':_0x12b541,'config':_0x3f17c6,'pageData':_0x1a9977,async 'init'(){
function _0x22778f(_0x2b361b,_0x4aaec7,_0x22df69,_0x5f120c){
return _0x10e5a7(_0x2b361b-0x18c,_0x4aaec7-0x61,_0x22df69- -0x2f5,_0x5f120c);}
const _0x26c264={
'eJHqv':"题库搜索到",'bQseY':"-box\">导入模板",'MAfpY':function(_0x1208c0,_0x47690a){
return _0x1208c0(_0x47690a);}
,'OhWAY':function(_0x537456,_0x2b5850){
return _0x537456==_0x2b5850;}
,'vflOd':"hKGqb"+"RwHzU"+"正在显示课程列表.."+"700\">下载远程控",'cFVwa':function(_0x196b6f,_0x599d28){
return _0x196b6f===_0x599d28;}
,'fwPWk':"edium",'WEsuG':"HGpKM",'fcGmv':"getConfig"+"firstRun"+"vIJMQ"+'ff','nVqHb':"LMOiD",'bcvfO':"s=\"bold te"+".completio",'Hnmtf':"XvXXo",'ueNkh':"seMark"+"YOLfE"+'=','mgwYW':"dlzvS"+"f;padding:"+" 关闭\n      ",'KyrjM':"getConfig"+"sohJu"+"und-color:"+"LeftMenuCo",'fEyAf':"utton\" onc"};
console["ztTxd"](_0x26c264["ZwlBr"],_0x26c264["RbZeJ"]);
var _0x5c6dd1;
_0x3a7ccd["put[type=n"]&&_0x3a7ccd["put[type=n"]();
if(navigator&&navigator["iYigE"]&&navigator["iYigE"]["erMenuComm"]){
if(_0x26c264["kdLIu"](_0x26c264["OPQRSTUVWX"],_0x26c264["OPQRSTUVWX"])){
const _0x5574be=new Promise(_0x5cfd4b=>{
if(_0x26c264["ntainer\">\n"]==="题库搜索到"){
_0x5c6dd1=_0x5cfd4b;}
else{
_0x327ada["hclNF"]=_0x54e2ac["ite altern"]("qeUzR"+"ZTykJ",'/');}});
navigator["iYigE"]["erMenuComm"](_0x26c264["eProgress_"],{
'mode':_0x26c264["nt}.tips-b"]}
,()=>{
return _0x5574be;});}
else{
_0x311eb3[": center;c"](_0x3c68a6);
_0x49fbbf["3|4"](_0x26c264["未开启秒过。如果您后"]+_0x3ef5d0["me=\"mg\" va"]);
return;}}
_0x3a7ccd["n class=\"z"]();
let _0x5c6bd4=unsafeWindow["MkSMN"];
unsafeWindow["MkSMN"]=function(_0x33363e){
if(_0x26c264["simp/bus.h"](_0x33363e,_0x26c264["assign"])){
if(_0x26c264["kdLIu"]("edium",_0x26c264["xLgRG"])){
layer["MkSMN"](_0x33363e);}
else{
return _0x26c264["ox-shadow:"](_0x454262,!![]);}}
else{
_0x5c6bd4(_0x33363e);}};
if(location["hclNF"]["admSC"](_0x26c264["item.block"])!=-0x1){
console["ztTxd"](_0x26c264["0 0 10px #"],_0x26c264["dfe6;borde"]);
_0x3a7ccd["tmkxg"+"OJpBf"]();}
let _0x5f2a9f=!![];
if(_0x51110d){
if(_0x26c264["loginSucce"]==="貌似卡死了，前往列表"){
_0x1c7866["MkSMN"]("Res"+"t{backgrou"+_0x4695ae[">并发线程数：</l"]('、'));
return null;}
else{
_0x5f2a9f=await _0x3a7ccd["GCzcA"+'on']();}}
await _0x3a7ccd["失败！本次考试报名人"+"container"](![]);
if(_0x5f2a9f)_0x3a7ccd["SNrSS"]();}
,async 'showVersionTips'(_0xe7dde3=!![]){
function _0x1f9847(_0x5799c8,_0x5c36b6,_0x437806,_0x15ec7d){
return _0x3b78b4(_0x5799c8-0x150,_0x5799c8,_0x437806-0xcd,_0x437806- -0x2f);}
function _0x3a800d(_0x5e161e,_0x5178c0,_0x130e2f,_0x578999){
return _0x3b78b4(_0x5e161e-0xaa,_0x130e2f,_0x130e2f-0x1b3,_0x578999- -0x4d8);}
const _0x53ee5c={
'DPhhO':function(_0x2142c2,_0x39070f){
return _0x2142c2===_0x39070f;}
,'OHptR':function(_0x32421d,_0x315184){
return _0x32421d*_0x315184;}
,'djrfR':function(_0xf5bc3e,_0x3cfe0c){
return _0xf5bc3e+_0x3cfe0c;}
,'oEcqm':function(_0x4f95c9,_0x305339){
return _0x4f95c9!==_0x305339;}
,'eFAsz':"kJiRo",'BSrnk':function(_0x4eafd9,_0x41a157){
return _0x4eafd9!==_0x41a157;}
,'MUHZb':"EdPkq",'QjeFD':_0x3a800d(0x592,-0x14a,-0x1a2,-0x3),'GrYvS':function(_0x2dce40,_0x5c2bca){
return _0x2dce40(_0x5c2bca);}
,'VkUzY':"DhsZf"+'s','UZlDs':function(_0x583174,_0x219446){
return _0x583174!=_0x219446;}
,'CWUFy':function(_0x4c5239,_0x47ed73){
return _0x4c5239||_0x47ed73;}
,'hFZvJ':"k;cursor: ",'YOLfE':"账号使用，适合需要学",'UJNTd':"MQGwb",'seMdx':"initBuyAut"};
return new Promise(async(_0x1b5551,_0x3fd9c0)=>{
function _0x28f192(_0x4b39c9,_0x1eefc,_0x406d9d,_0x53d805){
return _0x3a800d(_0x4b39c9-0x1eb,_0x1eefc-0x17e,_0x406d9d,_0x1eefc-0xed);}
function _0x435fef(_0x20155c,_0x2c17ec,_0x5907ae,_0x26d617){
return _0x1f9847(_0x5907ae,_0x2c17ec-0x99,_0x26d617- -0x396,_0x26d617-0x82);}
const _0xf6216d={
'IQxUG':function(_0x54aa39){
return _0x54aa39();}};
if(_0x53ee5c["HLfVq"](_0x53ee5c["NCwxG"],"kJiRo")){
return _0xf6216d["then"](_0x28a7cc);}
else{
if(_0x3a7ccd["/course/"]()||_0x53ee5c["rtant}.p-5"](!top,window)){
if(_0x53ee5c["更新内容"](_0x53ee5c["top"],_0x53ee5c["460px"])){
return _0x53ee5c["toDataURL"](_0x1b5551,!![]);}
else{
_0x1eb5ec=_0x441a26;
_0x22e629["createElem"](_0x13dc38);}}
await _0x3a7ccd["nuBtnUl"](_0x3a5947=>$("m class=\"z")["^ ]}"]>0x0);
let _0x98d9=_0x3a7ccd["ite altern"](_0x53ee5c["nSvCZ"],'');
if(_0xe7dde3||_0x53ee5c["lastIndexO"](_0x98d9,_0x46407a)){
await _0x3a7ccd["nuBtnUl"](_0x145bb3=>$("部门发布新的考务信息"+'le')["^ ]}"]>0x0);
_0x3a7ccd["tOGun"](_0x46407a,{
'icon':0x3,'title':_0x53ee5c[")\n        "](_0xc9a424,_0x53ee5c["naXnU"]),'btn':[_0x53ee5c["fRgoO"],_0x53ee5c["VzNIe"]],'fun1'(_0x10b274){
_0x3a7ccd["XCiaN"]();
layer[": center;c"](_0x10b274);
_0x3a7ccd["eight:20px"]("DhsZf"+'s',_0x46407a);}
,'fun2'(){
_0x3a7ccd["eight:20px"]("DhsZf"+'s',_0x46407a);
return _0x1b5551(!![]);}});}
else{
if(_0x53ee5c["rtant}.p-5"](_0x53ee5c["n onclick="],"IHZRw")){
if(_0x53ee5c["rtant}.p-5"](arguments["^ ]}"],0x2)){
return _0x24662b["Jmhcx"](_0x5591cb+_0x53ee5c["XlRuP"](_0x48863b["VbuEN"](),_0x53ee5c["lor:#fff;b"](_0x4a9c04,0x1)-_0x4221c0));}
else{
return null;}}
else{
return _0x53ee5c["toDataURL"](_0x1b5551,!![]);}}}});}
,async 'runByUrl'(_0x451685){
const _0x162e0c={
'zLwKN':"trim"+"UvRRI",'NdEjt':function(_0x2bff7c,_0x110c8a){
return _0x2bff7c(_0x110c8a);}
,'AwGHq':"WzXol"+"#656565; w",'DZGGM':"qAFlZ",'sDnsz':function(_0x40ac52,_0x4600bc){
return _0x40ac52==_0x4600bc;}};
const _0x4048da=_0x162e0c["SYWGo"]["ss=\"bold s"]('|');
let _0x2c9c9a=0x0;
while(!![]){
switch(_0x4048da[_0x2c9c9a++]){
case'0':_0x3a7ccd["button cla"][".bg-defaul"]["XxxeC"]=null;
continue;
case'1':_0x162e0c["/yh/base/c"](clearTimeout,_0x3a7ccd["button cla"][".bg-defaul"]["i:hover{ba"]);
continue;
case'2':_0x3a7ccd["button cla"][".bg-defaul"]["i:hover{ba"]=null;
continue;
case'3':if(_0x451685["UHcmn"](_0x162e0c["ZpCsN"]["VZbec"+'e']())){
_0x3a7ccd["buiLe"]();}
else if(_0x451685["UHcmn"]("iner .zfkL"["VZbec"+'e']())){
_0x3a7ccd["Zikod"]();}
else if(_0x451685["cUVtb"](("AOgYr"+"QkBaH")["VZbec"+'e']())){
_0x3a7ccd["uzNlb"]();
await _0x3a7ccd["nse;"+'e']();
_0x3a7ccd["e:1.2em}.f"]();}
else if(_0x451685["UHcmn"](_0x162e0c["portant}.l"]["VZbec"+'e']())){
_0x3a7ccd["noAuthInde"+"openLjts"]();}
continue;
case'4':_0x451685=_0x451685["VZbec"+'e']();
continue;
case'5':if(_0x162e0c["EUmDR"](top,window)){
_0x3a7ccd["推荐购买脚本，返佣4"]();}
continue;
case'6':_0x162e0c["/yh/base/c"](clearInterval,_0x3a7ccd["button cla"][".bg-defaul"]["XxxeC"]);
continue;}
break;}}
,async 'checkLogon'(){
const _0x2c3d62={
'Emlur':"PLpoM"+"rgcAg",'JFnSG':"getConfig"+"firstRun"+"vIJMQ"+'ff','VKyAK':"ass=\"zfkLe",'iAXsW':function(_0x40b298,_0x2158da){
return _0x40b298(_0x2158da);}
,'SqgsX':"tzcxK"};
console["ztTxd"](_0x2c3d62["CWUFy"],_0x2c3d62["ccESK"]);
let _0x1a3ed2=_0x3a7ccd["nfo\">\n    "]();
if(!_0x1a3ed2)return;
await _0x3a7ccd["nuBtnUl"](_0x3fef34=>_0x3a7ccd["AedOc"+'t']($("tzcxK"),'登录')!=null);
await _0x3a7ccd["BJfLh"](_0x2c3d62["ggpaR"]);
_0x3a7ccd["AedOc"+'t'](_0x2c3d62["gmAuthPost"]($,_0x2c3d62["ion:fixed;"]),'登录')[";\">\n     <"]();}
,async 'openMgConfigTips'(_0xa36d9c=0x0){
function _0x212b14(_0x5bd07f,_0x5c0ae1,_0x28637f,_0x525990){
return _0x10e5a7(_0x5bd07f-0x4b,_0x5c0ae1-0x1d3,_0x5c0ae1- -0x529,_0x5bd07f);}
function _0x19ba84(_0x205fe9,_0x5228ba,_0x1c5abd,_0x17e38b){
return _0x3b78b4(_0x205fe9-0x12c,_0x17e38b,_0x1c5abd-0xc2,_0x1c5abd- -0xee);}
const _0xcb9e8f={
'brmHJ':"zADNi"+_0x212b14(0x639,-0x59,0xa8,0x5b4),'tmkxg':function(_0x305f4d){
return _0x305f4d();}
,'CXjpD':"vpmyC"+"fetch"+"toLogin",'jkPIx':"ssword],.z",'IUyCI':"pBgvN",'PPOXn':function(_0xb42848){
return _0xb42848();}};
return new Promise(async(_0x1462bf,_0xaad7bb)=>{
function _0x36b1fe(_0x505293,_0x59e087,_0x230509,_0x489eba){
return _0x19ba84(_0x505293-0x1e2,_0x59e087-0x11,_0x59e087- -0x373,_0x489eba);}
let _0x5e13e7=0x1;
function _0x2de1b1(_0xce51fd,_0xdfb2d0,_0xabe694,_0x53c529){
return _0x212b14(_0xce51fd,_0xabe694- -0xb6,_0xabe694-0xd2,_0x53c529-0x19e);}
let _0x4822e6=_0x3a7ccd["iBBat"]();
if(_0x4822e6['mg']=='1'){
_0x3a7ccd["eight:20px"](_0xcb9e8f[_0x2de1b1(-0x206,0xbe,-0x6,0x3c5)],_0x5e13e7);
return _0xcb9e8f["hOYcC"](_0x1462bf);}
let _0x4ffd64=_0x3a7ccd["ite altern"]("zADNi"+"ljePB",0x0);
if(_0x4ffd64!=_0x5e13e7){
if("IyPUj"!==";vertical-"){
await _0x3a7ccd["KzNSy"+'t'](_0xa36d9c);
_0x3a7ccd["tOGun"](_0xcb9e8f["FqPKc"],{
'btn':[_0xcb9e8f["zPDuM"],_0xcb9e8f["tton\" oncl"]],'fun1'(_0x505fa9){
_0x4822e6['mg']='1';
_0x3a7ccd["rdStyle"](_0x4822e6);
_0x3a7ccd["3|4"]("cOuWM"+"ortant}.m-"+"1270147uOWdGF");
_0x3a7ccd["eight:20px"]("zADNi"+"ljePB",_0x5e13e7);
layer[": center;c"](_0x505fa9);}
,'fun2'(_0x463f17){
_0x4822e6['mg']='2';
_0x3a7ccd["rdStyle"](_0x4822e6);
_0x3a7ccd["3|4"]("uvwxyzABCD"+"NMpyx"+"px!importa"+"ZpNRr"+"ubpCy");
_0x3a7ccd["eight:20px"]("zADNi"+"ljePB",_0x5e13e7);
layer[": center;c"](_0x463f17);}});
return _0xcb9e8f["sSeconds\":"](_0xaad7bb);}
else{
const _0x3bd6d7=_0xc49b5c["}.p-l-20{p"](_0x5eb465,arguments);
_0x42f5d0=null;
return _0x3bd6d7;}}
return _0xcb9e8f["sSeconds\":"](_0x1462bf);});}
,'page_top'(){
const _0x57046a={
'GXaBr':function(_0x1f2088,_0x1ab756,_0x16db9b){
return _0x1f2088(_0x1ab756,_0x16db9b);}};
function _0x2812ce(_0xcb2c33,_0x51d219,_0x272ecf,_0x567866){
return _0x10e5a7(_0xcb2c33-0xbd,_0x51d219-0xab,_0x567866- -0x570,_0x272ecf);}
_0x57046a["ndId====="](GM_addValueChangeListener,"in-right:5",function(_0x1dda8d,_0x592988,_0x13841a,_0x2f18e7){
_0x3a7ccd["qsOcm"]();});}
,async 'firstRun'(){
const _0x5198c9={
'wttjY':"elrrc",'mfFGU':function(_0x51dd54,_0x1220de){
return _0x51dd54(_0x1220de);}
,'eFBlT':"m-b-0{marg",'dBEkC':function(_0x219eb8,_0x412b77){
return _0x219eb8===_0x412b77;}
,'gGfTR':"YWEPr",'IFfUN':":15px!impo"+"tu-title\">",'YjHXQ':"label><inp"};
if(_0x3a7ccd["/course/"]()||_0x3a7ccd["}.bold{fon"]()){
_0x3a7ccd["YmSOS"](_0x5198c9["      }"]);
return;}
await _0x3a7ccd["nuBtnUl"](_0x26ee0e=>$("m class=\"z")["^ ]}"]>0x0);
function _0xa81984(_0x14aa29,_0x565bd5,_0xebbf1,_0x253b74){
return _0x10e5a7(_0x14aa29-0x71,_0x565bd5-0x14f,_0x14aa29- -0x256,_0x565bd5);}
function _0x488bd2(_0x46e63a,_0x45b8aa,_0x1e2c85,_0x17f5f0){
return _0x3b78b4(_0x46e63a-0x1ad,_0x17f5f0,_0x1e2c85-0x1cb,_0x45b8aa- -0x4e4);}
if(_0x5198c9[_0x488bd2(-0x4c1,-0x57,0x4e3,-0x37c)](top,window)&&_0x3a7ccd["ite altern"](_0x5198c9["TXDlU"],!![])){
if(_0x5198c9["-weight:70"]===_0x5198c9["-weight:70"]){
_0x3a7ccd["tOGun"](_0x5198c9["ttom:5px!i"],{
'icon':0x3,'title':_0x5198c9["eftMenu:ho"],'btn':["账号使用，适合需要学",'取消'],'fun1'(_0x3838d8){
_0x3a7ccd["XCiaN"]();
layer[": center;c"](_0x3838d8);
_0x3a7ccd["eight:20px"](_0x5198c9["TXDlU"],![]);
_0x3a7ccd["YmSOS"]("m-b-0{marg");}
,'fun2'(){
function _0x53c93b(_0x5e82e9,_0xf849bc,_0xe8bc01,_0x485bcf){
return _0x488bd2(_0x5e82e9-0x1c8,_0xe8bc01- -0x177,_0xe8bc01-0x184,_0xf849bc);}
_0x3a7ccd["eight:20px"](_0x53c93b(0x2eb,-0x87c,-0x16e,0x240),![]);
_0x3a7ccd["YmSOS"]("m-b-0{marg");}});}
else{
let _0x1e02a0=_0x376ddb[_0x478ce6]["ss=\"bold s"]('=');
_0x49fac6[_0x5198c9["Timeout(as"](_0x5977ca,_0x1e02a0[0x0])]=_0x5198c9["Timeout(as"](_0x568e8b,_0x1e02a0[0x1]||'');}}
else{}
_0x3a7ccd["YmSOS"]("m-b-0{marg");}
,async 'begin'(_0xebdda0){
const _0x4c2b4a={};
_0x4c2b4a["hXprx"]="m-b-0{marg";
function _0x7eceaf(_0x450918,_0x4a8934,_0x700f86,_0x2e72ea){
return _0x3b78b4(_0x450918-0x135,_0x4a8934,_0x700f86-0x4a,_0x700f86- -0x4a5);}
_0x4c2b4a["请求失败"]=function(_0x53e4f2,_0x482990){
return _0x53e4f2===_0x482990;};
const _0x4da25e=_0x4c2b4a;
if(_0xebdda0!=_0x4da25e["hXprx"]){
return;}
_0x3a7ccd["DhPGt"+'d']();
if(_0x4da25e["请求失败"](unsafeWindow["在，请检查导入模板："],unsafeWindow)){
_0x3a7ccd["       >"]();
_0x3a7ccd["xOdCm"+"查看授权信息"]();}
_0x3a7ccd["CXcud"](location[_0x7eceaf(-0x101,-0xf8,-0xc2,0x1f9)]);}
,async 'sendProgress'(){
const _0x37e52a={
'GvgRf':function(_0x263eba,_0x131cb1){
return _0x263eba>=_0x131cb1;}
,'jxUIU':function(_0x366339,_0x9e93c2,_0x46a524){
return _0x366339(_0x9e93c2,_0x46a524);}
,'liZMe':"====有comma"+"string"+"setAttribu"+"rqowV"+"rtical-ali",'TKDMe':"kbAFg",'gSvac':"x;border:0"+"请求完成",'uFcYt':"ackground-",'fxSkC':"NWMwE",'ervcj':"0px;\">\n   ",'GzcjU':"url"+'n','zfCHG':"PhBNm",'qmOGb':"e-block;}",'nKZEF':"huQCa",'MngdB':"rsor:point"+"xukVX"};
let _0x1a61d2=0xc98;
let _0x210edf="orm-item b"+"open"+"pFmIK"+'02';
time+=0x3c;
function _0x4e9595(_0x9da757,_0x4075ee,_0x1e4e98,_0x5429fb){
return _0x10e5a7(_0x9da757-0x110,_0x4075ee-0x10c,_0x1e4e98- -0x598,_0x5429fb);}
let _0x34d5e5=![];
if(_0x37e52a["gBCXr"](time,_0x1a61d2)){
_0x34d5e5=!![];
time=_0x1a61d2;}
let _0x1e8fd=await _0x37e52a["hsHSt"](fetch,_0x37e52a[":right;dis"],{
'headers':{
'accept':_0x37e52a["清空完成：成功 "],'accept-language':_0x4e9595(-0x57,-0x356,-0x4b,-0x62c)+"getGMData",'cache-control':"ackground-",'content-type':_0x37e52a["KnyrO"],'pragma':_0x37e52a["yTNCx"],'priority':_0x37e52a["ynLfz"],'sec-ch-ua':"PkXAF"+"bnQFT"+"开始识别验证码"+"      id=\""+"om:20px!im"+"SbdLc"+"HrKPA",'sec-ch-ua-mobile':'?0','sec-ch-ua-platform':"</li>",'sec-fetch-dest':"r:1px soli",'sec-fetch-mode':_0x37e52a["RBFlH"],'sec-fetch-site':_0x37e52a["\"padding:1"]}
,'referrer':"====有comma"+"string"+"setAttribu"+_0x4e9595(-0x171,-0x224,-0x191,-0x22)+"iGdzQ"+_0x210edf+("TzoyF"+"k_name"+"RvooY"+"authSucces"+"pxznC"+"rqcau"+"=\"font-wei"+"MowuV"+"er-radius:"),'body':"tMenuConta"+':\x22'+_0x210edf+("px;padding"+"gvkvd")+time+("checked"+";\">关闭</but")+_0x1a61d2+'}','method':_0x37e52a["zvKxU"],'mode':_0x37e52a["RBFlH"],'credentials':_0x37e52a[";\" />\n    "]});
let _0x4aad96=await _0x1e8fd["       set"]();
console["ztTxd"](_0x37e52a["th{text-al"]);
if(_0x4aad96["efpDC"]){
console["ztTxd"]("veConfig()"+"substr");}
if(_0x34d5e5){
console["ztTxd"](_0x37e52a["UWVgc"]);}}
,'setHook'(){
function _0x1aaf41(_0x268c5a,_0x3652ae,_0x17dbf2,_0x21617){
return _0x3b78b4(_0x268c5a-0x7e,_0x21617,_0x17dbf2-0x183,_0x268c5a- -0x462);}
function _0x36ff0c(_0x23512c,_0x59b1dc,_0x443906,_0x4fad2f){
return _0x10e5a7(_0x23512c-0x139,_0x59b1dc-0xbb,_0x443906- -0x45d,_0x23512c);}
const _0x3d81be={
'uYmyD':function(_0x361f24,_0x110be6){
return _0x361f24(_0x110be6);}
,'QFtlu':"lokWc",'eYSyH':"qeUzR"+"ZTykJ",'mNOky':function(_0x32ede1,_0xe7b8eb){
return _0x32ede1+_0xe7b8eb;}
,'BGLoX':"JFnSG",'txrkf':function(_0x19d469,_0x455e69){
return _0x19d469==_0x455e69;}
,'xhgAN':"px #00ffcc",'AHjRc':function(_0xcb0218,_0xb25448){
return _0xcb0218===_0xb25448;}
,'ecppG':"Lvzgy"+"DhauT"+'s','ZzYWY':"vjiJf",'MPGCr':_0x36ff0c(-0x450,0x590,-0xa8,0x5c),'nXMry':function(_0x22896b,_0x4775ac){
return _0x22896b!==_0x4775ac;}
,'KcHAt':"-btn"+"清空课程进度"+"NESBE"+'65','mQWsW':"appendChil",'ShFvY':".net.cn/co",'nSvCZ':function(_0x8023ff,_0x13471a){
return _0x8023ff===_0x13471a;}
,'hrMZM':"ZJsrn",'tMWiv':"dHmwN"+"MAiMr"};
const _0x311abb=unsafeWindow["tml"];
unsafeWindow["tml"]=async function(_0x8e0b39,_0x2aae9c){
function _0x3a02df(_0x5cafc3,_0x2b4a3a,_0x183269,_0x476c02){
return _0x1aaf41(_0x183269- -0x1f8,_0x2b4a3a-0x1e4,_0x183269-0x166,_0x2b4a3a);}
const _0x5f5d9b={
'BPuWj':function(_0x29000d,_0x28a4a5){
return _0x3d81be["DVizt"](_0x29000d,_0x28a4a5);}
,'jdpTW':"过浏览器左侧的[脚本"};
if(_0x3a02df(-0x449,0x302,-0x1bc,-0x53a)!==_0x3d81be["TQyoL"]){
_0x31df94=0x1;}
else{
let _0x15cb5=_0x3d81be["BiHTU"](typeof _0x8e0b39,"过浏览器左侧的[脚本")?_0x8e0b39:_0x8e0b39["n-summary-"];
const _0xea86ba=_0x3a7ccd["iBBat"]();
if(_0x15cb5&&_0x15cb5["UHcmn"](_0x3d81be["ve;display"])){
if(_0x3d81be["清理缓存"]!==_0x3d81be[_0x3a02df(0x1c2,-0x10a,-0x1ba,-0x86)]){
if(_0x2aae9c&&_0x2aae9c["m class=\"z"]){
try{
let _0x362d40=JSON["isPlayFini"](_0x2aae9c["m class=\"z"]);
if(_0xea86ba['mg']==='1'){
if(_0x3d81be["msg"]("iPiuG",_0x3a02df(0x366,0x16b,-0xfd,0x1c6))){
await _0x3a7ccd[_0x3a02df(0x562,-0xc2,-0x18c,-0x5b7)+"TAJQh"](_0x3d81be[_0x3a02df(0x14f,-0x139,-0x5b,0x211)]);
_0x362d40["btn\" oncli"+"105114626"]=_0x362d40["fk-table t"+"105114626"];
_0x2aae9c={
..._0x2aae9c,'body':JSON["ursewares/"](_0x362d40)};}
else{
_0x3d81be["IqMxJ"](_0x313b6c,_0x2f82bd)["oaJtR"](_0x3d81be["WgSoS"],!![]);}}}
catch(_0x1bf626){}}
const _0x195be7=await _0x311abb["#00ffcc;an"](this,_0x8e0b39,_0x2aae9c);
const _0x1642fc=_0x195be7["qtsyt"]();
let _0x3a9490=await _0x1642fc[_0x3a02df(0x58e,0x10e,-0x18f,-0x84d)]();
try{
if(_0x3d81be["msg"](_0x3d81be["Qeuok"],_0x3d81be["wrKac"])){
let _0x1f8e15=JSON["isPlayFini"](_0x3a9490);
if(_0x1f8e15["btn\" oncli"+"105114626"]&&_0x1f8e15["fk-table t"+"105114626"]&&_0x1f8e15["btn\" oncli"+"105114626"]>=_0x1f8e15["fk-table t"+"105114626"]){
if(_0xea86ba['mg']==='1'){
location[_0x3a02df(-0x8f5,0x139,-0x277,-0x16c)]=_0x3a7ccd["ite altern"](_0x3d81be["fwPWk"],'/');}
else{
if(_0x3d81be[".zfk-btn:h"]("isArray",_0x3d81be["GntsU"])){
_0x5cfabb[": center;c"](_0x456a50);}
else{
if(location[_0x3a02df(0x266,-0x11e,-0x277,-0x2a1)]!=_0x3a7ccd[_0x3a02df(-0x1ef,-0xfd,-0x240,-0x2f8)][_0x3a02df(-0x727,-0x999,-0x29e,-0x8ea)+_0x3a02df(0x500,-0x3ed,-0xb8,0x2b6)]){
_0x3a7ccd[_0x3a02df(0x268,-0x97,-0x240,0x4bc)][_0x3a02df(0x183,-0x596,-0x29e,-0x720)+"nRgKA"]=location[_0x3a02df(-0x6a9,-0x5f3,-0x277,-0x56)];
_0x3a7ccd["BJfLh"](_0x3d81be["cyPfl"])["YjxGA"](()=>{
function _0x950dc9(_0x41d770,_0x1de538,_0x3d5205,_0x42b38b){
return _0x3a02df(_0x41d770-0x19d,_0x1de538,_0x3d5205-0x81,_0x42b38b-0xb6);}
location[_0x950dc9(-0x840,-0x914,-0x1f6,0x3cc)]=_0x3a7ccd["ite altern"](_0x3d81be["fwPWk"],'/');});}}}}}
else{
if(_0x1ad399["}.bold{fon"]()){
_0x25821a["3|4"](_0x3d81be["-form-item"](_0x3d81be["TaTec"],_0x52941d["}.bold{fon"]()["秒后自动关闭本提示}"]));
return;}
_0x34d23a["lWnzG"]("nDiCl"+"m>\n    </d"+"UTVOr"+"d=\"zfk-cle");
return![];}}
catch(_0x2c24ef){}
return _0x195be7;}
else{
if(_0x5f5d9b["match"](typeof _0x2675e2,_0x5f5d9b["ytPTt"]))_0x22eeb=_0x27d29a["isPlayFini"](_0x1b45a2);}}
return _0x311abb["#00ffcc;an"](this,_0x8e0b39,_0x2aae9c);}};}
,'setHook_old'(){
function _0x2069f6(_0x392fb5,_0x1b987b,_0x119ddd,_0x4951a2){
return _0x3b78b4(_0x392fb5-0x1,_0x119ddd,_0x119ddd-0x146,_0x4951a2- -0x30);}
const _0x408de8={
'kuxBM':function(_0x4576c5,_0x12bc0a){
return _0x4576c5!==_0x12bc0a;}
,'tEDOA':"Lvzgy"+"DhauT"+'s','lLzrf':function(_0x3abf19,_0x5b4d6c){
return _0x3abf19==_0x5b4d6c;}
,'ggpaR':"-btn"+"清空课程进度"+"NESBE"+'65','sXuIA':"MCmLY",'EbRSD':function(_0x37a763,_0x118097){
return _0x37a763===_0x118097;}
,'IVBNg':"qeUzR"+"ZTykJ",'DdcfG':function(_0x30c363,_0x4dd27b){
return _0x30c363===_0x4dd27b;}
,'OUjrH':"PStIw",'OrFOT':"setGMData",'BOarS':"清理缓存功能后刷新页",'eFCIe':"dHmwN"+"MAiMr",'RRlAb':function(_0x1a2ed7,_0x44f525){
return _0x1a2ed7(_0x44f525);}
,'kJiRo':"lokWc"};
function _0x31a0dd(_0x41c58c,_0x9464c0,_0x2b4918,_0x531552){
return _0x10e5a7(_0x41c58c-0x1e5,_0x9464c0-0x1de,_0x2b4918- -0x55b,_0x41c58c);}
try{
ah["stMessage("]({
'onRequest':async(_0x43f8a7,_0x4a11fb)=>{
let _0x15107c=_0x43f8a7["n-summary-"];
function _0x51e5a4(_0x5ce3dd,_0x5c2353,_0xda22a2,_0x1ee091){
return _0x31a0dd(_0xda22a2,_0x5c2353-0x86,_0x5ce3dd- -0xef,_0x1ee091-0x119);}
try{
if(_0x408de8["t:700}.tex"]("arget=\"_bl","arget=\"_bl")){
_0x457e7d++;
_0x5eb229=_0x502599["error"]||'失败';}
else{
if(_0x15107c["UHcmn"](_0x408de8["5px #ff66c"])){
let _0x141d44=_0x3a7ccd["iBBat"]();
let _0x7487fd=_0x3a7ccd[_0x51e5a4(-0x244,0x13a,-0x13,0x392)]["fwyLF"];
if(_0x408de8["sKNIK"](_0x141d44['mg'],'1')){
await _0x3a7ccd[".net.cn/ap"+"TAJQh"](_0x408de8[_0x51e5a4(-0x1ea,-0x89,0x20e,0x140)]);
let _0x44d0d1=JSON["isPlayFini"](_0x43f8a7["m class=\"z"]);
_0x44d0d1["btn\" oncli"+"105114626"]=_0x44d0d1["fk-table t"+"105114626"];
_0x43f8a7["m class=\"z"]=JSON["ursewares/"](_0x44d0d1);}}}}
catch(_0x2bcc6e){}
finally{
_0x4a11fb["MIaGW"](_0x43f8a7);}}
,'onError':(_0x6461fd,_0x3b3ccc)=>{
if(_0x408de8["t:700}.tex"](_0x408de8["KezpJ"],"us:4px;pad")){
console["ztTxd"](_0x6461fd["gdvoP"]);
_0x3b3ccc["MIaGW"](_0x6461fd);}
else{
return _0x399ab5(_0x934add);}}
,'onResponse':(_0x46113f,_0xcbc287)=>{
const _0x2fcbb9={
'jSjag':function(_0x42a46c,_0x1f0a08){
return _0x408de8["r:#fff;bor"](_0x42a46c,_0x1f0a08);}
,'lUbqx':"GzcjU",'YaszS':_0x408de8["lMlSW"]};
function _0x3cf54a(_0x4d0578,_0x45c7f5,_0xa8e249,_0x42208c){
return _0x31a0dd(_0x42208c,_0x45c7f5-0x2e,_0x45c7f5-0x1b4,_0x42208c-0xe1);}
if(_0x408de8["pe=\"button"](_0x408de8[" <textarea"],_0x408de8[" <textarea"])){
try{
let _0x5625cd=_0x46113f["下图所示：</p>\n"]["n-summary-"];
if(_0x5625cd["UHcmn"]("Lvzgy"+"DhauT"+'s')){
debugger;
let _0xb0b1e3=JSON["isPlayFini"](_0x46113f["roup"]);
_0x174f0a&&console["ztTxd"](_0x5625cd,_0x46113f["roup"]);
if(_0xb0b1e3["btn\" oncli"+"105114626"]>=_0xb0b1e3["fk-table t"+"105114626"]){
if(_0x408de8["t:700}.tex"](_0x408de8["xosQN"],_0x408de8["xosQN"])){
_0x227e1f=_0x4bf3e1["color:#000"]();
if(_0x1aea25["UHcmn"]('*')){
_0x9e80a9=_0xf252b6["  </div>"](/\*/g,'');}
if(_0x19422b)return _0x2b982d;}
else{
let _0x2dacea=_0x3a7ccd["iBBat"]();
if(_0x2dacea['mg']=='1'){
if(_0x408de8["fyUHo"]!=="IFfUN"){
location["hclNF"]=_0x3a7ccd["ite altern"](_0x408de8["lMlSW"],'/');}
else{
_0x22f077++;
_0x65e48c='成功';
_0xf19d5d=!![];}}
else{
_0x3a7ccd["BJfLh"](_0x408de8["rilXQ"])["YjxGA"](_0xfc63df=>{
function _0x73c7f1(_0x17aed0,_0xdd106e,_0x55dc4a,_0xc6727c){
return _0x3cf54a(_0x17aed0-0x72,_0x17aed0- -0x1e7,_0x55dc4a-0x129,_0xc6727c);}
if(_0x2fcbb9["貌似卡住了，3秒后刷"]("GzcjU",_0x2fcbb9["tUKsL"])){
location[_0x73c7f1(-0x1bf,-0x15e,0x322,-0x617)]=_0x3a7ccd["ite altern"](_0x2fcbb9["btn3"],'/');}
else{
_0x3b876e["3|4"](_0xcab7fe["}.bold{fon"]()["秒后自动关闭本提示}"]);
return;}});}}}}}
finally{
_0xcbc287["MIaGW"](_0x46113f);}}
else{
_0x791f75["button cla"]["NdEjt"+"BExwq"]=![];
return _0x559a54();}}}
,unsafeWindow["hMPsA"]);}
catch(_0x303137){
if(_0x408de8["pe=\"button"](":0 0 15px ",":0 0 15px ")){
console["菜单]切换！【刷新页"](_0x303137);}
else{
_0x408de8["fig2()\" ty"](_0x2d318f,_0x2e97b7)["oaJtR"](_0x408de8["EeLYO"],!![]);}}}
,'openConfig2'(){
const _0x4ba69a={
'hvEhr':"zYsSt",'droQU':"Invalid ti",'QgPih':"rGsJV"+"BrPWs",'deHmp':"脚本自动执行】",'EtLHD':function(_0x4113a4,_0x10a643){
return _0x4113a4(_0x10a643);}};
let _0x49d947="n\n        "+"ck=\"zfk.sa"+"视频即将结束，等待下"+"http://loc"+"#zfkSearch"+"tton\">\n   "+"ar-close-b"+"OisQj"+"PAlaQ"+"KxZcJ"+"QJQhY"+"ignoreArr"+"d;\">"+"IeZpd"+"cel"+"NgGfs"+"ntainer .z"+"lRdCI"+"var data ="+"30px;text-"+_0x10932f(0x5dd,-0x91,0x3ab,-0x3a5)+"tupdE"+"Container "+"ng:8px;bac"+"igTipsMark"+"dHduK"+"小学语文识字写字教学"+"eHWVP"+"BhpZp"+"EethE"+"pGnvj"+"NgGfs"+"hFZvJ"+"mqTSO"+"\" checked "+"tant}.p-b-"+"BQrTM"+"onmessage"+"登录/注册]按钮将前"+"UHwyV"+_0x10932f(-0x528,-0x8e,-0x3c8,0x221)+"JxQms"+"VFaCV"+"yQSfB"+"TGMzE"+"t:bold;\">概"+"往[脚本账号]的[登"+"argin-bott"+"3f!importa"+"tyle=\"flex"+"aIzIa"+"TruWy"+"n()\" style"+"code"+"学习完成,前往列表页"+"toLowerCas"+"zUpMI"+"VUzHg"+"ElIcu"+"首次使用本脚本?点击"+"cGQaw"+"border-bot"+"，注意查看"+"GPaMZ"+"Ngkbl"+"himOh"+"eFBlT"+"nSGoD"+"JtTbn"+"<div class"+"<label sty"+"oUxvI"+"hZmlp"+"goLoginPag"+"mQWsW"+"Zzhky"+"ieAfD"+"AWeyO"+"iv>\n     <"+"log"+"abcdefghij"+_0x10932f(0x25d,-0x9e,-0x240,-0x6f7)+"tcMio"+"log"+_0x10932f(-0x3dd,-0x30,-0x680,0x4ae)+"ujMcn"+"\"zfk-btn\" "+"cGQaw"+"nRJxJ"+"progress-o"+"10{padding"+"linkAuthor"+"getChapter"+"xrgjW"+"-shadow:0 "+"MGyBI"+"ziRSJ"+"BUhIi"+"NOdGC"+"课程，如果没有打开窗"+("yMBkA"+"BQbYB"+"AwGHq"+"vTBYP"+"如果结果有误，请使用"+"tDPIh"+"checkLogin"+"hFZvJ"+"area"+":fixed;tra"+"ottom:8px;"+"der-radius");
const _0x3a6ced={};
_0x3a6ced["gdvoP"]='1';
_0x3a6ced["pWphO"]='设置';
_0x3a6ced["zfk.setCli"]=_0x4ba69a["ver .zfkLe"];
_0x3a6ced["set=utf-8,"]=_0x49d947;
_0x3a6ced["使用说明"]=![];
_0x3a6ced["r\" style=\""]=[_0x4ba69a["APOeI"],_0x4ba69a["APOeI"]];
function _0xade4ab(_0x4855d5,_0x2a4d42,_0x1f6535,_0x4af922){
return _0x10e5a7(_0x4855d5-0xd3,_0x2a4d42-0x1c9,_0x1f6535- -0x41b,_0x4855d5);}
layer["lWnzG"](_0x3a6ced);
let _0x55aa16=_0x3a7ccd["RYbXN"]();
_0x3a7ccd["utton>"](_0x4ba69a["TXhkU"],_0x55aa16);
let _0x5c380f=_0x3a7ccd["ite altern"](_0x4ba69a["currentTim"],[]);
let _0x764469='';
_0x5c380f["Npqme"](_0x4c99da=>{
_0x764469+="ofzvH"+_0x4c99da+"】 脚本账号：【";});
function _0x10932f(_0x159290,_0x2bc94d,_0x3ced99,_0x294ace){
return _0x10e5a7(_0x159290-0x8f,_0x2bc94d-0x2d,_0x2bc94d- -0x44a,_0x3ced99);}
_0x4ba69a["SoWLg"]($,"gmGet"+'st')["Zkcoq"](_0x764469);}
,'saveConfig2'(){
const _0x4865ba={};
_0x4865ba["stopWorker"]="qeUzR"+"ZTykJ";
_0x4865ba["od/progres"]="rGsJV"+"BrPWs";
_0x4865ba["17px}.zfk-"]=function(_0x2c974a,_0x115c3f){
return _0x2c974a!==_0x115c3f;};
_0x4865ba["JZyNG"]="AzMsW";
_0x4865ba[" #3399ff,0"]=function(_0xb85dd3,_0x4c4332){
return _0xb85dd3==_0x4c4332;};
function _0x17f8f9(_0x492f40,_0x2f5c2f,_0x3dfeb6,_0x2ef5e4){
return _0x3b78b4(_0x492f40-0x15e,_0x3dfeb6,_0x3dfeb6-0x8d,_0x2ef5e4- -0x48d);}
_0x4865ba["r{backgrou"]="name=\"cour";
_0x4865ba["MWTib"]="xiazw";
const _0x3b2ef2=_0x4865ba;
var _0xb52787=_0x3a7ccd["visible"](_0x3b2ef2["od/progres"]);
console["ztTxd"](_0xb52787);
if(_0xb52787["GgjjX"]){
if(_0x3b2ef2["17px}.zfk-"]("AzMsW",_0x3b2ef2["JZyNG"])){
_0x44d015+=(_0x311b8c?'?':'&')+(_0xd9b9ba+'='+_0x22c721[_0x98f7ff]);
_0x278c1b=![];}
else{
let _0x958795=_0x3a7ccd["Zxafs"+'ws'](_0xb52787["GgjjX"]);
if(_0x3b2ef2[" #3399ff,0"](_0x958795,null))return;
_0xb52787["erFdn"]=_0x958795;}}
else{
_0xb52787["erFdn"]=[];}
if(_0xb52787["n-top:10px"]){
if("name=\"cour"===_0x3b2ef2["r{backgrou"]){
let _0x3e012d=_0xb52787["n-top:10px"];
_0x3e012d=_0x3e012d["  </div>"](/[\s]/g,_0x3b2ef2["MWTib"]);
_0x3e012d=_0x3e012d["  </div>"](/[#split#]+/,_0x3b2ef2["MWTib"]);
_0xb52787["flat"]=_0x3e012d["ss=\"bold s"]("xiazw");}
else{
_0x1b28bf[_0x17f8f9(0x1ae,-0x5f8,0x19f,-0xaa)]=_0x41d205["ite altern"](_0x3b2ef2["stopWorker"],'/');}}
GM_setValue("MCSGm",_0xb52787);
layer["error"]("input type"+'数：'+_0xb52787["erFdn"]["^ ]}"]);
_0x3a7ccd["DhPGt"+'d']();}
,'getConfig2'(){
const _0x3c0225={
'ojofe':function(_0x2bd04a,_0x2f0dd9,_0x3adef4){
return _0x2bd04a(_0x2f0dd9,_0x3adef4);}
,'snxQF':"MCSGm"};
let _0x3b49e7=_0x3c0225["ass=\"zfk-e"](GM_getValue,_0x3c0225["果不想关闭请点击下面"],{});
const _0x5253b9={};
_0x5253b9["tsnIO"]='0';
_0x5253b9["erFdn"]=[];
let _0x50ea39=_0x5253b9;
_0x3b49e7=Object["BMrGM"](_0x50ea39,_0x3b49e7);
return _0x3b49e7;}
,'getExcelRows'(_0x21bd7d){
const _0x276f38={
'ZGFva':"kRTuR",'EKxyT':"3秒后执行下一步",'vgHhR':function(_0x4e940e,_0x59ddc5){
return _0x4e940e!==_0x59ddc5;}
,'KoAWz':"\n </div>",'uSJdG':"ownload.ht",'VzNIe':function(_0x2fa4b0,_0x4bd1c3){
return _0x2fa4b0==_0x4bd1c3;}
,'pjJzs':"x;border:0"+"请求完成",'vpmyC':"       set",'iULxF':function(_0x2e683b,_0x39e5f8){
return _0x2e683b(_0x39e5f8);}
,'GlAce':function(_0x4066e0,_0x5ae17e){
return _0x4066e0===_0x5ae17e;}
,'QUbNi':function(_0xaa2222,_0x202329){
return _0xaa2222==_0x202329;}
,'PtCBa':function(_0x318803,_0x39abf7){
return _0x318803==_0x39abf7;}
,'JIpOv':"xiazw",'JKTkj':function(_0x4b628f,_0x487c9e){
return _0x4b628f>_0x487c9e;}};
_0x21bd7d=_0x21bd7d["  </div>"](/[\r\n]/g,_0x276f38[_0x50bd56(0x5f4,-0xdd,-0x5d,-0x503)]);
_0x21bd7d=_0x21bd7d["  </div>"](/#split#/g,'\x0a');
_0x21bd7d=_0x21bd7d["  </div>"](/[\n]+/g,'\x0a');
function _0x1753c7(_0x99e72,_0x4c87fc,_0x1afa5d,_0x7405c){
return _0x3b78b4(_0x99e72-0x183,_0x4c87fc,_0x1afa5d-0x151,_0x7405c- -0x53a);}
let _0x5e3e7b=_0x21bd7d["ss=\"bold s"]('\x0a')["4px;paddin"](_0x5ae1be=>_0x5ae1be["color:#000"]());
let _0x55fc66=_0x5e3e7b[0x0];
let _0x4847e2=_0x55fc66["ss=\"bold s"](/[\s]+/);
function _0x50bd56(_0x46a22c,_0x2a0630,_0x62b698,_0x15dcca){
return _0x10e5a7(_0x46a22c-0xae,_0x2a0630-0x18c,_0x62b698- -0x450,_0x15dcca);};
let _0x4eb95d=[];
let _0x50298d=[];
_0x4847e2=_0x4847e2["4px;paddin"](_0x3e863e=>{
_0x3e863e=_0x3e863e["color:#000"]();
if(_0x3e863e["UHcmn"]('*')){
_0x3e863e=_0x3e863e["  </div>"](/\*/g,'');}
if(_0x3e863e)return _0x3e863e;});
_0x3a7ccd[_0x50bd56(-0x641,0x629,-0x4a,-0x3f4)]["le=\"color:"]["Npqme"](_0x84350e=>{
if(_0x276f38["\">\n\n     <"](_0x276f38["igSAF"],_0x276f38["igSAF"])){
_0x84b482["MIaGW"](_0x181bd9);}
else{
if(!_0x4847e2["UHcmn"](_0x84350e)){
if(_0x276f38["QjeFD"]==="ownload.ht"){
_0x4eb95d["createElem"](_0x84350e);}
else{
_0x1edf23["RtBgu"](_0x276f38["bzvXI"]);
_0x5200f4["RtBgu"]("}.m-b-20{m");
_0x5da34c["error"](_0x276f38["oBMym"]);}}}});
if(_0x276f38["ShFvY"](_0x4eb95d["^ ]}"],0x0)){
layer["MkSMN"]("Res"+"t{backgrou"+_0x4eb95d[">并发线程数：</l"]('、'));
return null;}
_0x5e3e7b["Npqme"]((_0x53225a,_0x32ae4b)=>{
const _0x18bdac={
'LXQZc':function(_0x434e78,_0x24ce03){
return _0x276f38["Zydtv"](_0x434e78,_0x24ce03);}
,'lfVZS':_0x276f38["findIndex"],'YIpvG':"PhBNm",'VdIOj':_0x276f38["保存成功"],'xosQN':function(_0x251ef3,_0x3af225){
return _0x276f38["ainer .zfk"](_0x251ef3,_0x3af225);}
,'geeAM':function(_0x568a55,_0x23b814){
return _0x276f38["Emlur"](_0x568a55,_0x23b814);}};
if(_0x276f38["-y:auto;\">"](_0x32ae4b,0x0))return;
function _0xcab090(_0x328fec,_0xf26942,_0x2be4a1,_0xb236e){
return _0x50bd56(_0x328fec-0x1bf,_0xf26942-0x44,_0x2be4a1-0x426,_0xf26942);}
if(_0x276f38["mMfJt"](_0x53225a["color:#000"](),''))return;
let _0x3aa708={};
let _0x429b8f=_0x53225a["ss=\"bold s"](/[\s]+/);;
_0x4847e2["Npqme"]((_0x1dd50c,_0x743885)=>{
const _0x5571b5={
'nJdDh':function(_0x137c1e,_0x1397b){
return _0x18bdac["egKEH"](_0x137c1e,_0x1397b);}
,'MYpbl':_0x18bdac["BHEIZ"],'ePLba':_0x18bdac["ybvYP"],'KFyeg':_0x18bdac[" #66ff66,0"],'hKGqb':function(_0x3a5764,_0x368c5e){
return _0x18bdac["div class="](_0x3a5764,_0x368c5e);}};
function _0x14e2bb(_0x3c0fe3,_0x111a46,_0x46bcbe,_0x25aa09){
return _0xcab090(_0x3c0fe3-0x9,_0x25aa09,_0x3c0fe3- -0x60a,_0x25aa09-0xbc);}
function _0x318671(_0x427a0f,_0x20ff74,_0x550a3d,_0x223aef){
return _0xcab090(_0x427a0f-0xa7,_0x550a3d,_0x20ff74- -0x56e,_0x223aef-0x1af);}
if(_0x18bdac["=====完成了=="](_0x318671(0x2e8,-0x121,-0x7ba,0x3bd),_0x14e2bb(-0x1bd,0x357,-0x5ac,0x21f))){
_0x3aa708[_0x1dd50c]=_0x429b8f[_0x743885];}
else{
const _0x2dee10={
'NbWUC':function(_0x1cfdfb,_0x316d36){
return _0x1cfdfb(_0x316d36);}
,'NOQlU':function(_0x5c0e38,_0x53679a){
return _0x5571b5["mUhnx"](_0x5c0e38,_0x53679a);}};
return new _0x1fef7c(async(_0x1e84b2,_0x392fd8)=>{
function _0x1e39eb(_0x58eed6,_0x123e93,_0x12e8d8,_0xfa4805){
return _0x14e2bb(_0xfa4805-0x7d,_0x123e93-0x100,_0x12e8d8-0x1e2,_0x123e93);}
function _0x1f1e33(_0x1a2177,_0x41b1cf,_0x2f2c55,_0x181dc2){
return _0x318671(_0x1a2177-0xec,_0x1a2177-0x6b4,_0x181dc2,_0x181dc2-0x154);}
if(_0x5571b5["VKyAK"](_0x2119a8,_0x5571b5["href"]))_0x47cd9b=_0x417625["ursewares/"](_0x19c528);
_0x5aa1bb["utton\"\n   "]({
'url':_0x31ad3d,'async':!![],'method':_0x5571b5[_0x1e39eb(0x271,0xef,-0x5a2,-0x2a)],'headers':_0x264b55["AubmB"]||{}
,'data':_0x1a5851,'contentType':_0x4155c2,'dataType':_0x114a5a["r-radius:0"]||_0x5571b5["pected 'hh"],'success':function(_0x28bb43){
return _0x2dee10["lay:none;m"](_0x1e84b2,_0x28bb43);}
,'error':function(_0x248044){
return _0x2dee10["6|1"](_0x392fd8,_0x248044);}});});}});
_0x50298d["createElem"](_0x3aa708);});
return _0x50298d;}
,async 'setAccError'(_0x122c1e){
const _0x5d8fc3={};
_0x5d8fc3["pBkCf"]="脚本自动执行】";
const _0x399299=_0x5d8fc3;
let _0x3048fd=_0x3a7ccd[_0x516912(-0x5d,-0x68c,-0x72b,-0xa8)]();
let _0xd54bd3=_0x3a7ccd["ite altern"]("脚本自动执行】",[]);
function _0x516912(_0x54d0fe,_0x36147c,_0x4e8de3,_0x133ba2){
return _0x10e5a7(_0x54d0fe-0x9c,_0x36147c-0x14f,_0x54d0fe- -0x530,_0x36147c);}
_0xd54bd3["createElem"](_0x3048fd['账号']+'（'+_0x3048fd['密码']+'）：'+_0x122c1e+"body"+_0x3a7ccd["FrYxl"](new Date(),"CRHOk"+"Ilfwy"));
_0x3a7ccd["eight:20px"](_0x399299["pBkCf"],_0xd54bd3);}
,async 'page_login'(){
const _0x5dfb82={};
_0x5dfb82["}.zfk-form"]=function(_0x8bb7a2,_0x119335){
return _0x8bb7a2>=_0x119335;};
_0x5dfb82["YbKPR"]=function(_0x5ab3fb,_0x2bec22){
return _0x5ab3fb+_0x2bec22;};
_0x5dfb82["XShuG"]="效范围"+"wRByR";
_0x5dfb82["。非必须使用的功能。"]="getConfig"+_0x5a2afb(-0x3f,0x2cb,-0x43f,0x6c3)+"und-color:"+"LeftMenuCo";
_0x5dfb82[";display:f"]=function(_0x5461b4,_0x2505fb){
return _0x5461b4===_0x2505fb;};
function _0x5a2afb(_0xdd70a7,_0x1ece41,_0x4c4b01,_0x1f24e1){
return _0x10e5a7(_0xdd70a7-0x139,_0x1ece41-0x114,_0xdd70a7- -0x58b,_0x1ece41);}
_0x5dfb82["x!importan"]=_0x5a2afb(-0x1c,0x538,-0x455,-0x3a4);
const _0x14b1bc=_0x5dfb82;
console["ztTxd"](_0x14b1bc["XShuG"],_0x14b1bc["。非必须使用的功能。"]);
await _0x3a7ccd["nuBtnUl"](_0x212e29=>$("MmECE"+"FIuBP"+"0px;paddin"+"-bottom:6p")["^ ]}"]>0x0);
_0x3a7ccd["eight:20px"](".postMessa",location[_0x5a2afb(-0x1bc,0x8b,-0x63f,-0x5c7)]);
let _0x107f76=_0x3a7ccd["nfo\">\n    "]();
if(!_0x107f76){
if(_0x14b1bc[";display:f"](_0x5a2afb(-0x1c,0x594,-0x659,-0x3b),_0x14b1bc["x!importan"])){
return;}
else{
if(_0x6ce84c["脚本需收费授权使用"]()){
if(_0x14b1bc["}.zfk-form"](_0x413419,0x0)){
_0x5c0cfc["脚本需收费授权使用"]()["WTsWu"+'e']=_0x42354a;}
else{
_0x4fbfc7["脚本需收费授权使用"]()["WTsWu"+'e']=_0x14b1bc["YbKPR"](_0x222d20["脚本需收费授权使用"]()[">label:fir"],_0x2f87d4);}}}}
_0x3a7ccd["#888}.zfk-"]();}
,async 'page_fill'(_0x4b8dee=0xbb8){
const _0x193b8d={
'DImlJ':function(_0x5e8d23,_0x1fe3dd){
return _0x5e8d23(_0x1fe3dd);}
,'Yiqnt':function(_0x500df5,_0x3e76cc){
return _0x500df5(_0x3e76cc);}
,'Cbeqj':"height:30p",'WgyVO':"获取课程列表失败：",'LCexG':function(_0x2d93b3,_0x39aa45){
return _0x2d93b3(_0x39aa45);}
,'KYdTf':"&t="};
console["ztTxd"]("p-l-10{pad"+'ll',"getConfig"+_0x485671(-0x3d0,-0xd9,-0x280,-0x582)+"und-color:"+"LeftMenuCo");
let _0x3db0a0=_0x3a7ccd["nfo\">\n    "]();
function _0x485671(_0x3b0352,_0x5cb261,_0x40a8ff,_0x219aeb){
return _0x3b78b4(_0x3b0352-0xd5,_0x3b0352,_0x40a8ff-0x166,_0x5cb261- -0x639);}
if(!_0x3db0a0){
return;}
_0x3a7ccd[_0x485671(-0x6b4,-0x40,-0x6dc,0x140)]("WMMEf"+'成');
function _0x1e7b33(_0x61aa0b,_0x2f2e3c,_0x1e295b,_0x294c64){
return _0x10e5a7(_0x61aa0b-0x19d,_0x2f2e3c-0x1f4,_0x1e295b- -0x422,_0x61aa0b);}
await _0x3a7ccd["nuBtnUl"](_0x28c637=>$("14px;\">"+'g')["XbRUS"]()>0x32);
_0x3a7ccd["BJfLh"]("-title{fon"+_0x3db0a0['账号']+'】',_0x4b8dee)["YjxGA"](async _0xdedfb6=>{
_0x193b8d["GEnOU"]($,"MmECE"+"FIuBP"+"0px;paddin"+"-bottom:6p")["order-box;"](_0x3db0a0['账号'])[_0x2de4ac(-0x131,-0x73a,-0x4ac,0x234)](0x0)["   onclick"+"rm-item{ma"](new Event("获取课程列表失败："));
function _0x2de4ac(_0x583276,_0x18acc3,_0x500431,_0x18167c){
return _0x485671(_0x18acc3,_0x583276-0x134,_0x500431-0x56,_0x18167c-0x115);}
_0x193b8d["GEnOU"]($,"MmECE"+"pearance:a"+"transform")["order-box;"](_0x3db0a0['密码'])["zugYI"](0x0)["   onclick"+"rm-item{ma"](new Event("获取课程列表失败："));
_0x3a7ccd["maxComment"]("Bcscd");
let _0x119606=await _0x3a7ccd["bzWsz"]($("14px;\">"+'g'),$("14px;\">"+'g'),/^[a-zA-Z0-9]{4}$/,!![]);
_0x3a7ccd["maxComment"]("slBBO"+_0x119606);
_0x193b8d[_0x2de4ac(-0x58,0x17d,-0x1cf,-0x196)]($,_0x193b8d["jjZpl"])["order-box;"](_0x119606)[_0x2de4ac(-0x131,-0x62d,-0x73b,0xbb)](0x0)["   onclick"+"rm-item{ma"](new Event(_0x193b8d["BEYaC"]));
await _0x3a7ccd["KzNSy"+'t'](0x1f4);
_0x3a7ccd["AedOc"+'t'](_0x193b8d["sizing:bor"]($,"tzcxK"),_0x193b8d["ss=\"stuBox"])[";\">\n     <"]();
_0x3a7ccd["NdEjt"+"WEhOB"]();});}
,async 'checkLoginError'(){
const _0x38fb35={
'hRQPK':function(_0x1149f1,_0x52907f){
return _0x1149f1(_0x52907f);}
,'mqTSO':"ass=\"zfk-b",'xBDAv':"tton class",'BHEIZ':"yes"+_0x48e225(-0x296,-0x1ea,-0x838,0x47)};
await _0x3a7ccd["nuBtnUl"](_0x262434=>_0x3a7ccd["AedOc"+'t']($('p'),"ass=\"zfk-b","tton class")!=null);
let _0x5eb032=_0x3a7ccd[_0x48e225(0xf4,-0xd7,-0x6b1,-0xcc)+'t'](_0x38fb35[_0x48e225(0x4ea,-0x1a6,-0x884,-0x6b3)]($,'p'),_0x38fb35["-sizing:bo"],_0x38fb35["myInfoInde"])[_0x48e225(-0x3a,-0x131,-0x54a,0x48)]();
_0x3a7ccd[_0x48e225(0x2f7,-0x105,-0x1d9,-0x826)+'r'](_0x5eb032);
await _0x3a7ccd["BJfLh"](_0x38fb35["zfkLeftMen"]);
function _0x48e225(_0x216c9a,_0x53a488,_0x565dfe,_0x314a1e){
return _0x10e5a7(_0x216c9a-0x39,_0x53a488-0x148,_0x53a488- -0x5e8,_0x565dfe);}
_0x3a7ccd["replace"]();
location["x;\">"]();}
,async 'ocrYZM'(_0x256526,_0x9ac36c,_0x44e103,_0x5bba40=![]){
const _0x39e854={
'KPyQo':function(_0x51f99d,_0x24d4d2){
return _0x51f99d+_0x24d4d2;}
,'RuzWE':"RjQPc",'pCupv':"4px 12px;b",'AzTga':"lokWc",'bwSvm':function(_0x2e2227,_0x25a5b4){
return _0x2e2227!==_0x25a5b4;}
,'LQnja':"WgyVO",'PobDn':function(_0x8ccc0f,_0x2f1bb9){
return _0x8ccc0f(_0x2f1bb9);}
,'Zzhky':function(_0x305a70,_0x52d537){
return _0x305a70(_0x52d537);}
,'ZSRiC':"fff;backgr",'eZFtD':"fun1",'znSvH':"ze:13px;\" ",'COwqm':function(_0x17f97a,_0x164491){
return _0x17f97a+_0x164491;}
,'DfrIV':"urseDiv .c",'tDsdR':"zYsSt",'EVHrl':function(_0x3d8704,_0xc18188){
return _0x3d8704<_0xc18188;}
,'OTwuB':"5{padding-",'gaSMu':"downSucces",'JjkCe':function(_0x299808,_0xd0ab30){
return _0x299808<_0xd0ab30;}
,'IVUow':function(_0x49f6b2,_0xb6f4b4){
return _0x49f6b2===_0xb6f4b4;}
,'aCNMb':"right",'yJXwM':"oiesT",'zADNi':"eftMenu .z",'pqwiR':"p('"+"hMIMW",'hYJSo':function(_0x2f8ada,_0x2151eb){
return _0x2f8ada!==_0x2151eb;}
,'UHwyV':"mVUPO",'PbvMK':"k.setAccAd",'dzhlF':"%93%E4%BC%",'oRxGt':function(_0x12f637,_0x153dc1){
return _0x12f637>_0x153dc1;}
,'eeAjU':_0x35aa35(0x4b2,0x4f,-0x186,0x285),'tupdE':function(_0x14b9ac,_0x19461a){
return _0x14b9ac*_0x19461a;}
,'SUNBn':function(_0x531c46,_0x439c3d){
return _0x531c46<_0x439c3d;}
,'GlpHc':function(_0x84a42a,_0x46d7e2){
return _0x84a42a===_0x46d7e2;}
,'xeaVq':"ing:5px!im",'eBDgV':_0x35aa35(0x620,-0x4c2,-0x6f,-0x58),'fwyLF':"-clear-cou"};
let _0x2a3cc9=_0x256526;
if(_0x2a3cc9[_0x35aa35(-0x736,0x54,-0x132,-0x464)]){
_0x2a3cc9=_0x2a3cc9["zugYI"](0x0);}
let _0x308fc1=0xa;
for(let _0x555e87=0x0;
_0x39e854["er=\"使用用户名/"](_0x555e87,_0x308fc1);
_0x555e87++){
try{
if(_0x39e854["abort"](_0x39e854[_0x35aa35(-0x4d2,-0x90,-0x1e,0x46d)],_0x39e854[_0x35aa35(-0x53b,0x57e,-0x1e,-0x292)])){
await _0x3a7ccd["KzNSy"+'t'](0x3e8);
let _0xaf2254=await new Promise((_0x42d9f7,_0x2aaee8)=>{
const _0xbd78d2={};
_0xbd78d2["SMCth"]=_0x39e854["OVHMY"];
const _0x17cc64=_0xbd78d2;
if(_0x39e854["fPmzR"](_0x39e854["ter zfk-sk"],_0x39e854["ter zfk-sk"])){
_0x3f1a46&&_0x3207aa["margin-lef"](_0x39e854["dBMqG"](_0x39e854["0 25px #ff"],_0x23a8a3));
_0x1ab0c5["eight:20px"](_0x39e854["KTMrw"],_0x1875e6);
return!![];}
else{
try{
let _0x2b1db2=_0x3a7ccd["clone"+'4'](_0x2a3cc9);
let _0x458504=_0x2b1db2["ss=\"bold s"](',');
let _0xb6fd63=_0x458504[0x0]["ht:30px;bo"](/:(.*?);/)[0x1];
let _0x5d8cb1=_0x39e854["padding-ri"](atob,_0x458504[0x1]);
let _0x5f28c8=_0x5d8cb1["^ ]}"];
let _0x22bb29=new Uint8Array(_0x5f28c8);
while(_0x5f28c8--){
_0x22bb29[_0x5f28c8]=_0x5d8cb1["MDOhk"](_0x5f28c8);}
const _0x53af61={};
_0x53af61["gdvoP"]=_0xb6fd63;
_0x39e854["er-"](_0x42d9f7,new File([_0x22bb29],_0x39e854["       <p "],_0x53af61));}
catch(_0x212edc){
if("phOwB"===_0x39e854["脚本ID：【"]){
if(_0xb8b93a["UHcmn"](_0x59beff(_0x4f2c79)["order-box;"]())){
_0x2781ba(_0x2b2862)["oaJtR"](_0x17cc64["SMCth"],!![]);}}
else{
_0x2aaee8(_0x212edc);}}}});
let _0x3e6a38=new FormData();
_0x3e6a38["UEqHh"](_0x39e854["goWTD"],_0xaf2254,_0x39e854["       <p "]);
let _0x265f23=_0x3a7ccd["n-summary-"]["dJwPp"]+_0x35aa35(-0x793,0x211,-0x1ca,-0x3a7);
let _0x5e00a4=await new Promise((_0x362279,_0x22b8c4)=>{
const _0x18c8a9={
'SYWGo':function(_0x3f5aca,_0x4c35f4){
return _0x39e854["er-"](_0x3f5aca,_0x4c35f4);}};
function _0x327371(_0x3ca310,_0x19e7cd,_0x58142f,_0xc9032c){
return _0x35aa35(_0xc9032c,_0x19e7cd-0x10c,_0x3ca310-0x45b,_0xc9032c-0x72);}
GM_xmlhttpRequest({
'method':_0x39e854["        <i"],'url':_0x265f23,'data':_0x3e6a38,'onload':function(_0x4e04e9){
_0x18c8a9["AzTga"](_0x362279,_0x4e04e9["roup"]);}
,'onerror':function(_0x3c090e){
function _0x59252f(_0x53ccbe,_0x412935,_0x44153e,_0x128e29){
return _0x327371(_0x412935- -0x487,_0x412935-0xe1,_0x44153e-0x1d,_0x128e29);}
_0x18c8a9[_0x59252f(-0x87c,-0x23c,0x2bc,-0x1e2)](_0x22b8c4,_0x3c090e);}});});
if(!_0x44e103||_0x44e103["x;font-wei"](_0x5e00a4)){
if(typeof isSelf!==_0x39e854["qHhCS"]||!isSelf){
await _0x3a7ccd["ght:30px;b"](_0x39e854["jufQC"],{});}
if(_0x5bba40){
if(_0x39e854["     关闭\n  "](_0x39e854["course/"],_0x39e854["course/"])){
_0x5d7b9e["button cla"][_0x39e854["parent"](_0x39e854["duration"],_0x382c06)]=[];}
else{
layer["error"](_0x5e00a4);}}
return _0x5e00a4;}
console["ztTxd"]("CXjpD"+_0x5e00a4+"Dyuph"+(_0x555e87+0x1)+'/'+_0x308fc1+')');}
else{
const _0xb14e43={};
_0xb14e43["zfk.setCli"]=_0x39e854["vflOd"];
_0xb14e43["oTYue"]=_0x44ebbe;
_0xb14e43["lgHzA"]=0x0;
_0x4818d3["error"](_0x5d75a0,_0xb14e43);}}
catch(_0x4cd960){
if(_0x39e854["gdgCm"]===_0x39e854["gdgCm"]){
console["ztTxd"](_0x39e854["ctor: "],_0x4cd960);}
else{
return null;}}
let _0x5680ec=_0x3a7ccd["clone"+'4'](_0x2a3cc9);
_0x3a7ccd["maxComment"]("%87%8D%E7%"+"some");
if(_0x9ac36c&&_0x39e854["getCourses"](_0x9ac36c["^ ]}"],0x0)){
if("OTwuB"===_0x39e854["/h3>\n     "]){
_0x7f72ea=_0x144fd5[_0x35aa35(-0x3e,-0xf,-0x231,-0x676)](0x0);}
else{
_0x9ac36c[";\">\n     <"]();}}
let _0x36a11b=_0x39e854["zfCHG"](0x3c,0x3e8),_0x333c86=0x3e8,_0x1b3793=0x0;
while(_0x39e854["请不要在视频页面操作"](_0x1b3793,_0x36a11b)){
if(_0x39e854["eYSyH"](_0x39e854["ton>\n     "],"d transpar")){
let _0x9f46f6=_0xa52fac["ite altern"]("downSucces",0x0);
_0x9f46f6--;
let _0x2c5dd7=_0x198f22["RYbXN"]();
if(_0x2c5dd7[_0x35aa35(0x48e,-0x337,-0x57,0x645)]["^ ]}"]<=_0x9f46f6||_0x39e854[_0x35aa35(0x1fe,0x5c,-0x102,-0x181)](_0x9f46f6,0x0)){
_0x32a4b6["MkSMN"](_0x39e854[_0x35aa35(0x41e,-0x6d1,-0x1a7,0x362)]);
return null;}
_0x44c987["eight:20px"](_0x39e854["apply"],_0x9f46f6);
_0x2dfb50[".confirm-b"+'l']();}
else{
await _0x3a7ccd["KzNSy"+'t'](_0x333c86);
_0x1b3793+=_0x333c86;
console["ztTxd"](_0x39e854["applicatio"],_0x2a3cc9["<br>答案："]);
if(!_0x2a3cc9["<br>答案："])continue;
let _0x248e18=_0x3a7ccd["clone"+'4'](_0x2a3cc9);
if(_0x248e18!==_0x5680ec){
console["ztTxd"](_0x248e18);
break;}}}}
_0x3a7ccd["3|4"]("dlIWa"+"FjEDi");
function _0x35aa35(_0x10cddb,_0x4fbb6f,_0xd053a6,_0xc55240){
return _0x3b78b4(_0x10cddb-0x1f0,_0x10cddb,_0xd053a6-0x112,_0xd053a6- -0x605);}
throw new Error(_0x39e854[":before{co"]);}
,'imgToBase64'(_0x1226a8){
if(_0x1226a8["WBCCF"]){
_0x1226a8=_0x1226a8["zugYI"](0x0);}
const _0x4fade=unsafeWindow["openMgConf"]["请联系客服授权。"+"rm-item{ma"](":10px\">\n  ");
const _0x50d486=_0x4fade["p{position"]('2d');
_0x4fade["XbRUS"]=_0x1226a8["XbRUS"];
_0x4fade["?yh"]=_0x1226a8["?yh"];
_0x50d486["tant}.m-t-"](_0x1226a8,0x0,0x0,_0x1226a8["XbRUS"],_0x1226a8["?yh"]);
return _0x4fade["lObSJ"]("-item labe");}
,'base64ToFile'(_0x46f61f,_0xc0c921){
const _0x52d35a={
'TDEFV':function(_0x3f925e,_0x28b8c7){
return _0x3f925e(_0x28b8c7);}};
var _0x15f882=_0x46f61f["ss=\"bold s"](','),_0x467db9=_0x15f882[0x0]["ht:30px;bo"](/:(.*?);/)[0x1],_0x534973=_0x52d35a["5!importan"](atob,_0x15f882[0x1]),_0x592176=_0x534973["^ ]}"],_0x154a53=new Uint8Array(_0x592176);
while(_0x592176--){
_0x154a53[_0x592176]=_0x534973["MDOhk"](_0x592176);}
const _0xcfc0d1={};
_0xcfc0d1["gdvoP"]=_0x467db9;
return new File([_0x154a53],_0xc0c921,_0xcfc0d1);}
,'getCurAcc'(){
const _0x3959d1={};
_0x3959d1["5f5f5;bord"]=function(_0x27cdb1,_0x37ff35){
return _0x27cdb1<=_0x37ff35;};
const _0x2411e0=_0x3959d1;
let _0x6ce8f3=_0x3a7ccd["ite altern"]("downSucces",0x0);
let _0x11309e=_0x3a7ccd["RYbXN"]();
if(_0x2411e0["5f5f5;bord"](_0x11309e["erFdn"]["^ ]}"],_0x6ce8f3)){
return null;}
return _0x11309e["erFdn"][_0x6ce8f3];}
,'addLoginCardStyle'(){
const _0x7a9bf1={
'wYhtm':function(_0x41ed40,_0x3ceea3){
return _0x41ed40(_0x3ceea3);}};
_0x7a9bf1["arRXZ"](GM_addStyle,"hbeSW"+"NOQlU"+"dding-top:"+"ftMenuBtn-"+"cqVpt"+"se}.zfk-ta"+"vHHCY"+"QCGwp"+"eZFtD"+"hREyN"+"-top:10px;"+"RJtPH"+"}.bg-dange"+"aIzIa"+"RhvUY"+"NUfAF"+"SgcPw"+"ftMenuBtn-"+"cqVpt"+"se}.zfk-ta"+"uCBJU"+"OUjrH"+"wwqpQ"+"<button cl"+"r{position"+"px 0 20px;"+"result"+"uUApx"+"div>\n  \n  "+"</span>\n  "+"loginUrl"+"qaList"+"ed;font-we");}
,async 'clearErrList'(){
const _0x3a1a1d={};
_0x3a1a1d[" HH:mm"]="脚本自动执行】";
const _0x2cdfa5=_0x3a1a1d;
_0x3a7ccd["RtBgu"](_0x2cdfa5[" HH:mm"]);
_0x3a7ccd["margin-lef"]("EOmNj");
layer["m-item-tit"]();
await _0x3a7ccd["KzNSy"+'t'](0x1f4);
_0x3a7ccd["OAmct"+'2']();}
,async 'searchAcc'(){
const _0x55d082={
'zlOjK':function(_0x53e1ad,_0x5e55a9){
return _0x53e1ad+_0x5e55a9;}
,'RbYzQ':function(_0x5ea4aa,_0x3ac06a){
return _0x5ea4aa(_0x3ac06a);}
,'fBFKQ':function(_0x2d9762,_0x5b88d1){
return _0x2d9762!==_0x5b88d1;}
,'FrYxl':"        </",'uBMAb':function(_0x26cc51,_0x418cd5){
return _0x26cc51(_0x418cd5);}
,'Zxafs':"bzoIH"+"建议~~~小学语文识",'FxFqo':function(_0x23000f,_0x2ff60f){
return _0x23000f==_0x2ff60f;}
,'YrHve':"xJJzy",'dNFjO':"confirmRun",'nXuoh':"downSucces"};
let _0x74555a=_0x55d082["%c page_co"]($,_0x55d082[":16px;font"])["order-box;"]();
let _0x3d9173=_0x3a7ccd["RYbXN"]();
if(_0x55d082["\" style=\"p"](_0x3d9173["erFdn"]["^ ]}"],0x0)){
if(_0x55d082["MVNsa"]===_0x55d082["MVNsa"]){
_0x3a7ccd["margin-lef"]("-form .zfk");
return;}
else{
var _0x2664c8=new _0x1c7746([_0x55d082["border-top"]('(',_0x3e08fd)+"CtaAk"]);
var _0x2033fc=_0x10098e["mvCfH"][" style=\"he"+"  确定\n     "](_0x2664c8);
var _0x12c162=new _0x39f433(_0x2033fc);
return _0x12c162;}}
let _0x291204=_0x3d9173["erFdn"]["{margin-ri"](_0xd4b12d=>{
function _0x473996(_0x301d0d,_0x5a0e41,_0x4b9082,_0x27bb91){
return _0x3725e0(_0x301d0d-0x1eb,_0x4b9082- -0x48a,_0x5a0e41,_0x27bb91-0x8a);}
const _0x5e0fc5={
'ooqbN':function(_0x1636f7,_0x365ba6){
return _0x55d082["\">全选</butt"](_0x1636f7,_0x365ba6);}};
let _0x28d3ad=![];
let _0x40d16b=![];
_0x3a7ccd[_0x473996(-0x3f5,-0x1a3,-0x151,0x19d)]["le=\"color:"]["tVjgE"]((_0x472746,_0x1ba737)=>{
if(_0xd4b12d[_0x3a7ccd["button cla"]["le=\"color:"][_0x1ba737]]){
_0x28d3ad=_0xd4b12d[_0x3a7ccd["button cla"]["le=\"color:"][_0x1ba737]]["UHcmn"](_0x74555a);}
return _0x28d3ad;});
if(_0x28d3ad){
if(_0x55d082[_0x473996(0x265,-0x5aa,-0x141,-0xed)](_0x55d082["联系客服"],_0x55d082["联系客服"])){
_0x50c61b["createElem"](_0x5e0fc5["\"Windows\""](_0x583a6a,_0x59db89));}
else{
_0x40d16b=!![];}}
return _0x40d16b;});
if(_0x55d082["\" style=\"p"](_0x291204,-0x1)){
_0x3a7ccd["margin-lef"](_0x55d082["o\" name=\"s"]);
return;}
function _0x3725e0(_0x515615,_0x367000,_0x549664,_0x31d828){
return _0x10e5a7(_0x515615-0x8d,_0x367000-0x1d7,_0x367000- -0xcd,_0x549664);}
_0x3a7ccd["eight:20px"](_0x55d082["atNUC"],_0x291204);
_0x3a7ccd[".confirm-b"+'l']();}
,async 'addCtrlCard'(){
function _0x5bd105(_0x5d78f4,_0x24f34c,_0x418b66,_0x337c7f){
return _0x10e5a7(_0x5d78f4-0xa4,_0x24f34c-0x1a6,_0x24f34c- -0x173,_0x337c7f);}
const _0x2b6565={
'eEKht':function(_0x40f7a2,_0x4c5c60){
return _0x40f7a2(_0x4c5c60);}
,'XxxeC':function(_0x411e49,_0x529ea6){
return _0x411e49===_0x529ea6;}
,'FtzfQ':"b340b59b5d",'TwhcM':function(_0x3c02c3,_0x206a4b){
return _0x3c02c3/_0x206a4b;}
,'iEIAH':"open('http"+"radio\" nam",'wKuiD':"elrrc",'rGsJV':"m-b-0{marg",'tDPIh':":15px!impo"+"tu-title\">",'MggDw':"label><inp",'zkcNH':"账号使用，适合需要学",'McoIT':"         切"+'息','vJerr':function(_0x39e282,_0x404998){
return _0x39e282(_0x404998);}
,'RYbXN':function(_0x1c6fc6,_0x42f017){
return _0x1c6fc6!==_0x42f017;}
,'Zwazg':"el><span>【",'OOpsV':function(_0x22902e,_0x181382){
return _0x22902e==_0x181382;}
,'Vfzup':"的愉快！【刷新页面后"+"version",'IHacs':function(_0x3b04e8,_0x4f4776){
return _0x3b04e8!==_0x4f4776;}
,'HfLHo':"zfk-clear-",'Dyuph':"   <div cl",'aipVm':"terminate",'zBLOH':function(_0xedb493,_0x1d94fb){
return _0xedb493===_0x1d94fb;}
,'pBVBH':"window",'mTlxW':"m class=\"z",'ZOVIw':"        <s",'COruT':function(_0x2ba6b7,_0x2d91f5){
return _0x2ba6b7(_0x2d91f5);}
,'mXBpl':"Cnjsi"+"WNoPI"+'rd'};
function _0x45db18(){
function _0x770101(_0x944e14,_0x578ed4,_0x5e1cec,_0x5f229c){
return _0x1fd878(_0x944e14-0x5c,_0x5f229c- -0x463,_0x5e1cec,_0x5f229c-0x10);}
if(_0x2b6565["     <labe"](_0x2b6565["urse.sdcme"],_0x2b6565["urse.sdcme"])){
const _0x554202=_0x2b6565["gmYvp"](0x1,window["wCRAz"+"MBriF"]);
document["=([^&]*)(&"+"VnrpI"](_0x2b6565[_0x770101(-0x100,-0x1a8,-0x405,-0x76)])["qwEjF"]["(^|&)"]="setSkip(ev"+_0x554202+')';}
else{
if(_0x3fe778["button cla"]){
if(!_0x27c4d6["button cla"][".csv"+'s']){
_0x40298b["button cla"][".csv"+'s']=[];}
_0x5832a7["button cla"][".csv"+'s']["createElem"](_0x3ce898);
_0x2e153e[_0x770101(-0x629,-0x46a,-0x674,-0x6a)][".csv"+"0px!import"]=_0x140046;}
_0x2b6565["{padding:0"](_0x283ea9,!![]);}}
await _0x3a7ccd["nuBtnUl"](_0x281a04=>$("m class=\"z")["^ ]}"]>0x0);
_0x3a7ccd["ogcLJ"+"检测到登录错误，准备"]();
_0x2b6565["EFXaA"]($,_0x2b6565["-submit-bt"])["zcGsW"]();
let _0xfbbda6=_0x3a7ccd["RYbXN"]();
if(_0x2b6565["in-bottom:"](_0xfbbda6["erFdn"]["^ ]}"],0x0))return;
if(location["hclNF"]["UHcmn"](_0x2b6565["HuVAI"])){
if(_0x2b6565["dfjZA"](_0x2b6565["#ffce93\">\n"],_0x2b6565["#ffce93\">\n"])){
_0x63cfbd["tOGun"](_0x2b6565["lign:middl"],{
'icon':0x3,'title':_0x2b6565["m-r-15{mar"],'btn':[_0x2b6565["MPGCr"],'取消'],'fun1'(_0x4c6bda){
_0x1a62ac["XCiaN"]();
_0x1f327e[": center;c"](_0x4c6bda);
_0x2395f5["eight:20px"](_0x2b6565["fun2"],![]);
_0x561697["YmSOS"](_0x2b6565["脚本：取消跳过</b"]);}
,'fun2'(){
_0xca6c52["eight:20px"](_0x2b6565["fun2"],![]);
_0x51ee33["YmSOS"]("m-b-0{marg");}});}
else{
return;}}
if(!location["hclNF"]["UHcmn"]("iner .zfkL")){
if(_0x2b6565["dfjZA"](_0x2b6565["zHZXO"],_0x2b6565["s=\"stuBox\""])){
let _0x9b0a1e=_0x3a7ccd["ite altern"]("downSucces",0x0);
let _0x44e2e3=_0xfbbda6["erFdn"][_0x9b0a1e];
_0x2b6565["EFXaA"]($,"m class=\"z")["UEqHh"]("LLyeT"+"sNsvZ"+"px 0 20px;"+"tion (e) {"+"PwADh"+"\">是否确认清空选中"+"IZyTS"+"rse-cb').p"+"-right:0!i"+"proxy"+"ckground:r"+"/label>\n  "+"on> "+"准备切换下一个账号"+"font-size:"+"是否秒过</labe"+"tor"+"Lyynh"+"本账号！"+"JEvhK"+"ign:middle"+"zfk-form-i"+"vJerr"+(_0x9b0a1e+0x1)+'、'+_0x44e2e3['账号']+'（'+_0x44e2e3['密码']+("adUCx"+"sholv"+"constructo"+"eOpsj"));}
else{
_0x5dbb50["3|4"](_0x2b6565["top:10px!i"]);
return;}}
else{
if(_0x2b6565["http"](_0x2b6565["当前学生账号未授权"],"Operation ")){
_0x3602b4["=([^&]*)(&"+"VnrpI"](".bg-defaul")["查看脚本说明文档"]();}
else{
$(_0x2b6565["\" type=\"bu"])["UEqHh"]("-right:10p"+"split"+"YpOzt"+"iyOPG"+"tion (e) {"+"PwADh"+":5px!impor"+"on> "+"div style="+"ght:10px;h"+"ck=\"zfk.cl"+"nvoDp"+"zJYOI"+"6|0|1|2|4|"+"</strong>个"+".net.cn/pl"+"setUserDat"+"class=\"kv\""+"\"Chromium\""+"CioTc"+"正在清空课程进度.."+"秒过扩展才可使用。拥"+"bc9c}.zfk-"+"GlAce"+"VUzHg"+"去购买授权"+"v class=\"p"+"alert"+"padStart"+"setUserDat"+"class=\"kv\""+"\"Chromium\""+"fffb00,0 0"+"createTime"+"2052792560"+"MUYGX"+"#zfkSkipNu"+"UqJsx"+"der-radius"+"Error"+"puvBW"+"STwQk"+".setSkip(e"+"没有获取到任何章节信"+"MZFmS"+"\",\"progres"+"cUQud"+"LXQZc"+"1887mQtlDr"+"VzuZg"+"log"+"/label\n   "+"QlxHH"+"Lyynh"+"kground-co"+"Hnvnz"+"argin:0 -6"+"  class=\"z"+"WSLDY"+"cGQaw"+"ng:2px 8px"+"ajax"+"k-form-ite"+"adow:0 0 1"+"e=\"flex:1;"+"YTheX"+"aIzIa"+"x}.font-l{"+"180px"+"jVKks"+"push"+"AkEmh"+":1;max-hei"+"eBDgV"+"iSQhB"+"VJLpy"+"UpfqE"+"jnQTh"+".p-r-5{pad"+"put style="+"uEeqv"+"JWmVh"+"proxy"+"BCgIR"+"lNOZX"+"ut type=\"r"+"der-radius"+"Error"+"round-colo"+"<input id="+"GrYvS"+"ter;paddin"+"utton\n    "+"该功能！"+"WyERP"+"nt-weight:"+"xklFK"+"log"+"i/rewatch"+"EVHrl"+("ding-botto"+"<input id="+"GrYvS"+"ter;paddin"+"utton\n    "+"该功能！"+"WyERP"+"l{margin:0"+"stringify"+"nKwOg"+"\"button\" o"+"deoParent"+"JDOdd"+"linkAuthor"+"ntainer .z"+".zfk-stu-i"+"njZkK"+"erty"+":mm:ss'."+"le=\"font-s"+"无效的跳转数字"+"adow:0 0 1"+"e=\"flex:1;"+"YTheX"+"aIzIa"+"x}.font-l{"+"180px"+"已经是第一个学生了"+"%c video r"+"vqbMN"+"ing:2px 8p"+"ight:10px;"+"视频结束，是否需要跳"+"IclOg"+"<div class"+"wCucb"+"wjLQT"+"ZSRiC"+"cGQaw"+"yqDXU"+"progress-o"+"10{padding"+"keys"+"VUzHg"+"<html>"+"学习，请在左侧脚本菜"+"sDnUU"+"GTeKo"+"loginTipsI"+"复制成功"+"epGiC"+"box;font-s"+"<label sty"+"confirmMsg"+"EVHrl"+"ding-botto"+"uEeqv"+"xFQsK"+"finishCour"));
_0x3a7ccd[".confirm-b"+'l']();}}
_0x45db18();
unsafeWindow["   this.po"+"f;font-siz"](_0x2b6565["00\">退出脚本账号"],_0x45db18);
function _0x1fd878(_0x3a85bb,_0x1a374b,_0x1edaf0,_0x26b302){
return _0x10e5a7(_0x3a85bb-0x171,_0x1a374b-0xe0,_0x1a374b- -0xd,_0x1edaf0);}
_0x2b6565["\">😃授权购买成功，"]($,_0x2b6565["gOTNh"])[";\">\n     <"](function(){
function _0x3472e6(_0x4658e1,_0x21f309,_0x2dff1b,_0x5e8530){
return _0x1fd878(_0x4658e1-0x1a1,_0x5e8530- -0x622,_0x21f309,_0x5e8530-0x9d);}
const _0x168919={
'mvCfH':function(_0x18a937,_0x34ea0a){
return _0x2b6565["EFXaA"](_0x18a937,_0x34ea0a);}};
if(_0x2b6565["Xiljn"](_0x2b6565["cjfIC"],_0x2b6565["cjfIC"])){
_0xa9200e=_0x168919["OmrjU"](_0x2978ef,_0x2e1487);
return![];}
else{
_0x2b6565["EFXaA"]($,_0x2b6565[_0x3472e6(0x136,0x28,-0x1e0,-0x235)])["zcGsW"]();}});}
,'setCtrlHtml'(){
const _0x2e0ee2={
'MWTib':"downSucces",'GhMyC':function(_0x2a3ecc,_0x4dd641){
return _0x2a3ecc==_0x4dd641;}
,'BJfLh':function(_0x339006,_0x1a9493){
return _0x339006>_0x1a9493;}
,'RvFhq':function(_0x2efa6f,_0x40b21f){
return _0x2efa6f-_0x40b21f;}
,'BgJrX':function(_0x93f825,_0x3182d4){
return _0x93f825+_0x3182d4;}
,'OsAWo':function(_0x57de64,_0x5d1baf){
return _0x57de64+_0x5d1baf;}
,'mBSDr':function(_0x22aa90,_0x420973){
return _0x22aa90(_0x420973);}
,'agbfE':"djrfR"+"pjJzs"};
let _0x253fb8='';
let _0x1c9e01=_0x3a7ccd["ite altern"](_0x2e0ee2["ppsfV"],0x0);
let _0x123ada=_0x3a7ccd["RYbXN"]();
if(_0x2e0ee2["x.html"](_0x123ada["erFdn"]["^ ]}"],0x0))return;
if(_0x2e0ee2["vSdco"](_0x1c9e01,0x0)){
let _0x452622=_0x123ada["erFdn"][_0x2e0ee2["WqjfW"](_0x1c9e01,0x1)];
_0x253fb8+="log"+"Error"+"FEgnp"+"<input id="+"XJhvf"+":checked"+"width:6em;"+"eccEC"+"FLGuu"+"rrdBR"+_0x1c9e01+'、'+_0x452622['账号']+'（'+_0x452622['密码']+("TKDMe"+"linkAuthor"+"-left:15px");}
let _0xa4a914=_0x123ada["erFdn"][_0x1c9e01];
_0x253fb8+="log"+"Error"+"FEgnp"+"KUZjd"+"lastVideoP"+"page_video"+"cGQaw"+"当前是清空进度模式，"+"pse:collap"+"bwSvm"+"ointer;bac"+"Product"+"nzHyf"+(_0x1c9e01+0x1)+'、'+_0xa4a914['账号']+'（'+_0xa4a914['密码']+("TKDMe"+"linkAuthor"+"-left:15px");
if(_0x123ada["erFdn"]["^ ]}"]>_0x2e0ee2["g:5px;box-"](_0x1c9e01,0x1)){
let _0x3ce4aa=_0x123ada["erFdn"][_0x2e0ee2["enuBtnUl l"](_0x1c9e01,0x1)];
_0x253fb8+="log"+"Error"+"FEgnp"+"<input id="+"XJhvf"+":checked"+"width:6em;"+"-color:#1a"+"FLGuu"+"rrdBR"+_0x2e0ee2["enuBtnUl l"](_0x1c9e01,0x2)+'、'+_0x3ce4aa['账号']+'（'+_0x3ce4aa['密码']+("TKDMe"+"linkAuthor"+"-left:15px");}
_0x2e0ee2["-play-btn"]($,_0x2e0ee2["ant}.p-t-1"])["Zkcoq"](_0x253fb8);}
,async 'setAccSubtract'(){
const _0x4e23c7={};
_0x4e23c7["khoQA"]=function(_0xd49762,_0x428360){
return _0xd49762==_0x428360;};
_0x4e23c7["c.zhanyc.c"]="hasOwnProp";
_0x4e23c7["border-box"]=function(_0x5b3c3f,_0x1ddbe2){
return _0x5b3c3f!=_0x1ddbe2;};
_0x4e23c7["允许</p>\n   "]=function(_0x111902,_0x4bca3d){
return _0x111902+_0x4bca3d;};
_0x4e23c7["ndex"]=function(_0x185c6e,_0x8b214b){
return _0x185c6e+_0x8b214b;};
_0x4e23c7["onfrimWin"]="KEfGz";
_0x4e23c7["IHBRw"]=function(_0x1d0c79,_0x2b5fb0){
return _0x1d0c79<=_0x2b5fb0;};
_0x4e23c7["48\", \"Not/"]=function(_0x3bd10b,_0x1de0a5){
return _0x3bd10b<_0x1de0a5;};
_0x4e23c7["ypiUl"]="4px;font-s";
_0x4e23c7["jnPQj"]="AzeDn";
_0x4e23c7["omzHo"]="5{padding-";
const _0x417286=_0x4e23c7;
let _0x3c99fb=_0x3a7ccd["ite altern"]("downSucces",0x0);
_0x3c99fb--;
let _0x269cde=_0x3a7ccd[_0x23f171(-0x1b,0x461,0x1b0,-0x164)]();
if(_0x417286["IHBRw"](_0x269cde["erFdn"]["^ ]}"],_0x3c99fb)||_0x417286["48\", \"Not/"](_0x3c99fb,0x0)){
if(_0x417286["ypiUl"]!==_0x417286["jnPQj"]){
layer["MkSMN"](_0x417286["omzHo"]);
return null;}
else{
try{
let _0x10ec35=_0x28e3ab[_0x3afe57];
if(_0x417286["khoQA"](typeof _0x10ec35,_0x417286["c.zhanyc.c"]))_0x10ec35+='';
if(!_0x10ec35&&_0x417286["border-box"](_0x10ec35,'0'))_0x10ec35='';
if(_0x10ec35&&(_0x10ec35["UHcmn"](',')||_0x10ec35["UHcmn"]('\x0a'))){
_0x10ec35='\x22'+_0x10ec35["  </div>"](/"/g,'\x22\x22')+'\x22';}
_0xa815b4+=_0x417286["允许</p>\n   "](_0x10ec35,'\x09')+',';}
catch(_0x3b070f){
_0x1ae5e2+=_0x417286["ndex"](_0x417286["onfrimWin"],'\x09,');}}}
function _0x23f171(_0x4d5c59,_0x10e53f,_0x4400c8,_0x3e8b0a){
return _0x10e5a7(_0x4d5c59-0x7f,_0x10e53f-0xe8,_0x4d5c59- -0x684,_0x4400c8);}
_0x3a7ccd["eight:20px"]("downSucces",_0x3c99fb);
_0x3a7ccd[".confirm-b"+'l']();}
,async 'skipIndex'(){
const _0x56a659={
'qAFlZ':function(_0x17ba58,_0x57e9dc){
return _0x17ba58(_0x57e9dc);}
,'qsOcm':"ibDGp"+'m','USOUU':"面后脚本自动执行】",'jrqvw':function(_0x1052b0,_0x2e5ffd){
return _0x1052b0<=_0x2e5ffd;}
,'QHjgP':function(_0x129804,_0x274a93){
return _0x129804===_0x274a93;}
,'uKuyO':"续需要使用秒过，可通",'NOdGC':"random"+"om:5px!imp",'pBzmT':"downSucces"};
let _0x2f86f0=_0x56a659["x-sizing:b"](Number,_0x56a659["x-sizing:b"]($,_0x56a659["RVXlO"])["order-box;"]());
if(_0x56a659["x-sizing:b"](isNaN,_0x2f86f0)){
layer["MkSMN"](_0x56a659["cNYnQ"]);
return;}
_0x2f86f0--;
let _0x521c86=_0x3a7ccd["RYbXN"]();
if(_0x56a659["脚本：3秒后执行下一"](_0x521c86["erFdn"]["^ ]}"],_0x2f86f0)||_0x2f86f0<0x0){
if(_0x56a659["{\"videoId\""](_0x56a659["AVTPv"],"续需要使用秒过，可通")){
layer["MkSMN"](_0x56a659["courseList"]);
return null;}
else{
_0x1fd2a2["      this"]();}}
_0x3a7ccd["eight:20px"](_0x56a659["rvCya"],_0x2f86f0);
_0x3a7ccd[".confirm-b"+'l']();}
,'setAccAdd'(){
const _0x3aa228={};
_0x3aa228["qxOgo"]=function(_0x28bbb5,_0x26366c){
return _0x28bbb5<=_0x26366c;};
_0x3aa228["stopPropag"]=function(_0xe94db7,_0x4020be){
return _0xe94db7<_0x4020be;};
_0x3aa228["hCJDE"]="t}.m-b-5{m";
_0x3aa228["oRxGt"]="脚本自动执行】";
_0x3aa228["title"]="     </for";
_0x3aa228["UsBOK"]="oken";
_0x3aa228["GuZSt"]="nt;margin-"+"threadCoun";
_0x3aa228["ng-bottom:"]="downSucces";
const _0x3cd044=_0x3aa228;
let _0x23a077=_0x3a7ccd["ite altern"]("downSucces",0x0);
_0x23a077++;
let _0x3ff2aa=_0x3a7ccd["RYbXN"]();
if(_0x3cd044["qxOgo"](_0x3ff2aa["erFdn"]["^ ]}"],_0x23a077)||_0x3cd044["stopPropag"](_0x23a077,0x0)){
let _0xd70daf=_0x3cd044["hCJDE"];
if(_0x3a7ccd["ite altern"](_0x3cd044["oRxGt"],[])["^ ]}"]>0x0){
if(_0x3cd044["title"]===_0x3cd044["UsBOK"]){
_0x30ed31[this["or:#f1a325"]]["createElem"](this["QItwR"]);}
else{
_0xd70daf+=_0x3cd044["GuZSt"];}}
_0x3a7ccd["OAmct"+'2']();
layer["MkSMN"](_0xd70daf);
throw new Error("t}.m-b-5{m");
return![];}
_0x3a7ccd["eight:20px"](_0x3cd044["ng-bottom:"],_0x23a077);
_0x3a7ccd[".confirm-b"+'l']();
return!![];}
,'setSkip'(_0x31d402,_0x428dc1,_0x79ce3c){
const _0xe78a8={};
_0xe78a8["BnuAY"]="page_cours"+"rHzrN";
_0xe78a8["ngxpP"]="YrHve";
_0xe78a8["jkPIx"]=function(_0x287ff3,_0x44c470){
return _0x287ff3!==_0x44c470;};
_0xe78a8["tHvOA"]="uqspc";
_0xe78a8["kwFZf"]="ZhPCA";
const _0x445b5a=_0xe78a8;
_0x31d402["MMSAF"+"身份证号登录\"]:v"]();
function _0x4b8a36(_0x1c40f1,_0x4d3279,_0x34bd47,_0x39c107){
return _0x3b78b4(_0x1c40f1-0x59,_0x1c40f1,_0x34bd47-0xa2,_0x4d3279- -0x63b);}
$(_0x445b5a["BnuAY"])["zcGsW"]();
var _0x10cc74=_0x3a7ccd["ite altern"](_0x445b5a["ngxpP"],[]);
if(_0x79ce3c){
_0x10cc74["createElem"](_0x428dc1);
_0x3a7ccd["eight:20px"](_0x445b5a["ngxpP"],_0x10cc74);}
else{
if(_0x445b5a["jkPIx"]("00}.zfk-fo",_0x445b5a["tHvOA"])){
_0x3a7ccd["eight:20px"]("YrHve",_0x10cc74["WBhgJ"](_0x6e93d3=>_0x6e93d3!=_0x428dc1));}
else{
for(_0x5ad3cd in _0x3b1e5c){
_0x21e840+='&'+_0x1fe172+'='+_0x292094[_0x3296a9];}}}
layer["error"](_0x445b5a[_0x4b8a36(-0x707,-0x238,-0x210,-0x12d)]);
_0x3a7ccd["gSvac"]();}
,'setSkipBtn'(){
function _0x43ed4f(_0x141693,_0x4be213,_0x27e5b,_0xc6a343){
return _0x3b78b4(_0x141693-0x19e,_0x141693,_0x27e5b-0x57,_0x4be213- -0xfa);}
const _0x4e9616={
'CHJkt':"   type=\"b",'lqGqG':function(_0x5be5fb,_0x100ba9){
return _0x5be5fb(_0x100ba9);}
,'nIqoM':_0x1ac442(-0x42c,0x619,-0xee,-0x5f7),'goWTD':"20{margin-",'ggqVF':"YrHve",'PWqGz':function(_0x3b613d,_0x87a4b7){
return _0x3b613d(_0x87a4b7);}
,'vqbMN':"page_cours"+"rHzrN",'dJwPp':" 0 20px #3"+"btoa"+"mfMPr"};
var _0x231e3f=_0x3a7ccd["ite altern"](_0x4e9616["vNAJI"],[]);
function _0x1ac442(_0x475d89,_0x2d85eb,_0x14d3be,_0x5417c7){
return _0x10e5a7(_0x475d89-0x46,_0x2d85eb-0x14a,_0x14d3be- -0x510,_0x5417c7);}
_0x4e9616["de-y>div"]($,_0x4e9616["    <butto"])["zcGsW"]();
$(_0x4e9616["）\n      </"])["h the sele"]((_0x1bdf30,_0x31acf7)=>{
function _0x18f274(_0x428188,_0xa32476,_0x42f91e,_0x61801c){
return _0x1ac442(_0x428188-0xf9,_0xa32476-0x8d,_0x42f91e-0x537,_0x61801c);}
if(_0x4e9616["empty"]===_0x4e9616["empty"]){
let _0x1c44d4=_0x4e9616["99}.zfk-co"]($,_0x31acf7)["Ctrqt"](_0x4e9616["#888;backg"]);
let _0x5a35cb=_0x4e9616["99}.zfk-co"]($,_0x31acf7);
if(_0x231e3f["UHcmn"](_0x1c44d4)){
_0x5a35cb["></div>"]("LLyeT"+"EgKLh"+");color:#f"+"lqufb"+"ZDTLi"+"yMBkA"+"SQPwz"+"TUCii"+": top left"+"VJLpy"+"kjicw"+"showVersio"+_0x1c44d4+("nt}.m-r-10"+"tovko"+"sLXog"+'v>'));}
else{
if("20{margin-"!==_0x4e9616["ine:auto !"]){
var _0x16ea0c=_0x5788e5["20px;font-"+'er']("space:nowr"+"560px"+"log"+"OMQEX"+"ble thead{"+"AHjRc"+"uFcYt"+"cGQaw"+"getDate"+"rdjpq"+"px;left:10"+"cGQaw"+"versionTip"+_0x3ef501+("st-child{t"+"rtant}.p-2"));
_0x16ea0c["getFormVal"]=function(){
_0x39da79();
_0x3baa86["WvuTY"](_0x16ea0c);};
return _0x16ea0c;}
else{
_0x5a35cb["></div>"]("LLyeT"+"EgKLh"+");color:#f"+"lqufb"+"ZDTLi"+"yMBkA"+"SQPwz"+"TUCii"+"eight: 24p"+"BCfIo"+"LVxtb"+"riDqh"+_0x1c44d4+("BSrnk"+"<div>"+"tDPIh"+"jcWtH"));}}}
else{
return{};}});}
,async 'page_list'(){
const _0x496bae={
'arRXZ':function(_0x2001b2,_0x12a895){
return _0x2001b2+_0x12a895;}
,'tBEnY':"tzcxK",'wrKac':_0x46d172(0x5f8,0x4f7,-0x38,0x21b)+'议','oiesT':"v class=\"t"+"\"1\" />看视频<"+'/','zUpMI':"261377crHcBv"+_0x519109(-0x187,-0x4da,0x2b0,0x2d6)+"wiRzU",'GVHCr':function(_0x12efcd,_0x5cbfff){
return _0x12efcd(_0x5cbfff);}
,'sQHyN':_0x519109(-0x2aa,0x3b5,0xd8,-0x5f8),'xAfMf':function(_0x2d11dc,_0x27377e){
return _0x2d11dc!==_0x27377e;}
,'uHDyV':"1px solid ",'rqcau':"GFjhi",'owYpy':function(_0x59e645,_0x475416){
return _0x59e645<_0x475416;}
,'ShDnf':_0x519109(-0x171,0x29e,-0x4bf,-0x596),'jmSxY':"begin"+'st','xrgjW':"getConfig"+"firstRun"+"vIJMQ"+'ff','OmrjU':";line-heig",'lBBim':":break-wor",'vfkgN':"ton>"+_0x519109(-0x87,-0x5e7,0x489,0x103)+"on () {\n  "+_0x519109(-0xe4,-0x25c,0x58d,0x382)+'。','EntEZ':"pIjAs"+"u\">\n      "+_0x519109(-0x24e,0x2d6,0x96,-0x1db)+'f6','mxSJc':"USOUU",'omzHo':function(_0x4e3951,_0x1318ff){
return _0x4e3951(_0x1318ff);}
,'BKNCD':function(_0x31941c,_0x234287){
return _0x31941c==_0x234287;}
,'eTMZO':function(_0x1f7bda,_0x23a70d){
return _0x1f7bda!==_0x23a70d;}
,'uzNlb':function(_0x3265c6,_0x6b6eb5){
return _0x3265c6==_0x6b6eb5;}
,'GEnOU':"ZgmcO"};
console["ztTxd"](_0x496bae["nmcbu"],_0x496bae["qmOGb"]);
let _0x33d389=_0x3a7ccd["iBBat"]();
if(_0x33d389[_0x519109(-0x274,-0x58a,0x3e1,-0xd3)]!='1'){
if(_0x496bae["dHWbU"]!==_0x496bae["ize:13px;\""]){
_0x3a7ccd["maxComment"](_0x496bae["-success{b"]);
return;}
else{
_0x5d071b=_0x496bae["qarma"]('0时',_0x240074);}}
_0x3a7ccd["nuBtnUl"](_0x577ad0=>_0x3a7ccd["AedOc"+'t']($("tzcxK"),_0x46d172(0x6cc,-0x41c,-0x38,-0x109)+'议')!=null)["YjxGA"](_0x5754fb=>{
_0x3a7ccd["AedOc"+'t']($(_0x496bae["er;border:"]),_0x496bae["wKuiD"])[";\">\n     <"]();});
function _0x46d172(_0x46afec,_0x2c0aba,_0x54249b,_0x35cabd){
return _0x3b78b4(_0x46afec-0x1c6,_0x46afec,_0x54249b-0xd0,_0x54249b- -0x44b);}
await _0x3a7ccd[".net.cn/ap"+"TAJQh"](_0x496bae["ViKVj"]);
_0x3a7ccd["map"+'f']();
await _0x3a7ccd["nuBtnUl"](_0x127189=>$("WZvQD"+"BhRrp")["^ ]}"]>0x0);
_0x3a7ccd["eight:20px"](_0x496bae["BgJrX"],location[_0x46d172(0x5f7,-0x504,-0x68,0x459)]);
await _0x3a7ccd["KzNSy"+'t'](0x3e8);
let _0x3b972f=null;
let _0x3a0b73=_0x496bae["录模板.xls' t"](Number,_0x33d389["t:30px;box"+'t']);
let _0x202dc9=await _0x3a7ccd[".zfk-form-"+'a']();
let _0x4ec68a=![];
_0x496bae["录模板.xls' t"]($,"WZvQD"+"BhRrp")["h the sele"]((_0x417a48,_0x427dfa)=>{
const _0x10c74c={
'FJYaL':_0x496bae["</button>\n"],'igSAF':_0x496bae["gin-right:"],'ieAfD':function(_0x4ac709){
return _0x4ac709();}};
function _0xd008ad(_0x5d93dc,_0x37c20d,_0x1b5179,_0x238857){
return _0x519109(_0x37c20d-0x225,_0x37c20d-0x15b,_0x1b5179-0x1f0,_0x1b5179);}
let _0x5b9704=_0x496bae["dMOQx"]($,_0x427dfa)["Ctrqt"](_0x496bae["FnBMd"])["ss=\"bold s"]('/')["GbZOn"]();
if(!_0x202dc9["99999;\">\n "+"pBRiy"]["UHcmn"](_0x5b9704)){
if(_0x496bae["setHook"](_0x496bae["YtyNa"],_0x496bae["tant}.m-r-"])){
if(_0x496bae["ack\">👉点击这里"](_0x417a48,_0x3a0b73)){
_0x3b972f=$(_0x427dfa);
return![];}
else{
if(_0x496bae["setHook"]("or:#606266",_0x496bae["GzFSl"])){
_0x4ec68a=!![];
return![];}
else{
_0x571cef=_0x5b2d4b["脚本需收费授权使用"]()[">label:fir"];}}}
else{
const _0x24b85c={};
_0x24b85c["padding-le"]=gckLSd["init"];
_0x24b85c["page_yhwel"]=gckLSd["Ztlug"];
const _0x436b36=_0x24b85c;
const _0x5b30ee=function(){
const _0x4d3729=_0x5b30ee["uHegK"+'r'](_0x436b36["padding-le"])()["uHegK"+'r'](_0x436b36["page_yhwel"]);
return!_0x4d3729["x;font-wei"](_0x2ee2ae);};
return gckLSd["jUCoK"](_0x5b30ee);}}});
if(_0x496bae["c;}40%{box"](_0x3b972f,null)){
if(_0x496bae[_0x519109(-0x4e,0x647,0x44b,-0x4e9)]("EbRSD","EbRSD")){
_0x119c36+='&'+_0x57a3a2+'='+_0x479088[_0x439d36];}
else{
let _0x225a50=_0x3a7ccd["nfo\">\n    "]();
let _0x31d4b7='';
if(_0x4ec68a){
if("roAtZ"==="#zfkMenuBt"){
_0x292a4f["createElem"](_0x2f6ac5(_0x50283e));}
else{
_0x31d4b7="t}.p-r-15{"+"\">\n       "+"dbywu"+'】';}}
if(_0x496bae["6ff66;}80%"](_0x225a50,null)){
_0x3a7ccd["3|4"]("eyUFL"+_0x31d4b7+("toUserName"+_0x519109(-0xe1,-0x260,0x643,-0x1fc)+"\"text-alig"+_0x519109(-0x13f,-0x7d9,-0x30d,-0x6a4)));
return;}
await _0x3a7ccd["BJfLh"](";}.zfk-ctr");
_0x3a7ccd[_0x519109(-0x24c,-0xb6,-0x3fb,-0x820)]();
_0x3a7ccd["in=\"1\" max"+'e']();
return;}}
await _0x3a7ccd["BJfLh"](_0x496bae["BE2EDD;col"],0xbb8);
_0x3a7ccd["qsOcm"]();
function _0x519109(_0x3107e3,_0x437937,_0x3f0d68,_0x5417ef){
return _0x3b78b4(_0x3107e3-0x44,_0x5417ef,_0x3f0d68-0x13b,_0x3107e3- -0x68d);}
_0x3b972f[0x0][";\">\n     <"]();}
,async 'goLoginPage'(){
const _0x338688={};
_0x338688["pop"]="stener"+"-thread-co";
_0x338688["hrMZM"]="览数据：</div>"+'n';
const _0x1efac0=_0x338688;
const _0x46e24d=_0x1efac0["pop"]["ss=\"bold s"]('|');
let _0x3409cf=0x0;
while(!![]){
switch(_0x46e24d[_0x3409cf++]){
case'0':await _0x3a7ccd["KzNSy"+'t'](0x1f4);
continue;
case'1':$("DAIqi"+'tn')[";\">\n     <"]();
continue;
case'2':$("owAnimatio"+"qRAyD")[";\">\n     <"]();
continue;
case'3':await _0x3a7ccd["nuBtnUl"](_0x5c7b22=>$("DAIqi"+"get")["^ ]}"]>0x0);
continue;
case'4':await _0x3a7ccd["nuBtnUl"](_0x56758b=>$("览数据：</div>"+"bKVxb")["^ ]}"]>0x0);
continue;
case'5':$(_0x1efac0["hrMZM"])[";\">\n     <"]();
continue;
case'6':await _0x3a7ccd["KzNSy"+'t'](0x1f4);
continue;}
break;}}
,async 'page_list_nextPage'(){
const _0x622713={
'aaldO':"sUserName"+"dHduK"+"ge(null)\n "+'h/','jcWtH':function(_0x5a0a58,_0x51c1a1){
return _0x5a0a58(_0x51c1a1);}
,'QlxHH':"\n      <di"+'d','evziF':function(_0x161334,_0x75223c){
return _0x161334(_0x75223c);}
,'VCYrh':_0x4607c3(-0x6,-0x2cc,0x5bb,0x706),'RkSBc':function(_0x72912f,_0x2ab1e6){
return _0x72912f===_0x2ab1e6;}
,'HLfVq':"25px}.colo",'epGiC':function(_0x4fde79,_0x2d0807){
return _0x4fde79!==_0x2d0807;}
,'SSLvs':"zh-CN,zh;q",'wRByR':"员：</span\n "};
let _0x59093d=_0x622713["clearCours"]($,_0x622713["red;backgr"])[_0x4607c3(-0x70,-0x792,-0xfa,-0x315)]()["color:#000"]();
function _0x4607c3(_0x2dc240,_0x44e6c1,_0x4971ab,_0x144154){
return _0x10e5a7(_0x2dc240-0x47,_0x44e6c1-0x94,_0x2dc240- -0x527,_0x44e6c1);}
if(!_0x622713["g:10px!imp"]($,"getMonth")['is'](_0x622713["KYdTf"])){
if(_0x622713["include"](_0x622713["使用脚本前请先登录脚"],_0x4607c3(-0x16d,0x19d,-0xc4,-0xc7))){
_0x4132c1["createElem"](this["or:#f1a325"]);
_0xccd35[this["or:#f1a325"]]=this["QItwR"];}
else{
_0x622713["g:10px!imp"]($,"getMonth")[";\">\n     <"]();
await _0x3a7ccd["nuBtnUl"](_0x1ba003=>$("\n      <di"+'d')[_0x4607c3(-0x70,0x15d,0x2db,-0x39d)]()["color:#000"]()!=_0x59093d);
await _0x3a7ccd["KzNSy"+'t'](0x1f4);
_0x3a7ccd["e:1.2em}.f"]();}}
else{
if(_0x622713["XYTdE"](_0x622713["   \n      "],_0x622713["krDsh"])){
_0x3a7ccd["3|4"]("eyUFL");}
else{
if(_0x1313e0["}.bold{fon"]()){
_0x5975b6["3|4"](_0x5d58e2["}.bold{fon"]()["秒后自动关闭本提示}"]);
return;}
if(_0x569583){
_0x4e6291["lWnzG"](_0x4cbdc6);}
else{
_0x71516f["lWnzG"](_0x622713["on>\n      "]);}}}}
,'toListPage'(_0x1d3685=!![],_0x503826=![]){
const _0x3ad06c={
'pJTUM':"Jgbow",'buiLe':function(_0x106474,_0x56b395){
return _0x106474(_0x56b395);}
,'GUSVh':function(_0x32fbe0,_0x50448d){
return _0x32fbe0!==_0x50448d;}
,'NcGtJ':"le\">说明1：</",'WqjfW':"USOUU",'JtTbn':function(_0x3b65d4,_0x109a6e){
return _0x3b65d4==_0x109a6e;}
,'sWLUX':function(_0x2c40be,_0x1012ec){
return _0x2c40be===_0x1012ec;}
,'ZRKNq':"k-btn-clos",'RbZeJ':"ylwqy"+"or:#fff;bo"};
let _0x5385b1=0xbb8;
if(!_0x1d3685)_0x5385b1=0x0;
let _0x4c62a3=location;
function _0x2b0822(_0x11bfa7,_0x3f470b,_0xc23d1,_0x59077f){
return _0x10e5a7(_0x11bfa7-0x1e6,_0x3f470b-0x1af,_0x3f470b- -0x5d0,_0x11bfa7);}
if(_0x503826)_0x4c62a3=_0x503826["tn danger\""];
_0x3a7ccd["BJfLh"](_0x3ad06c[".course-in"],_0x5385b1)["YjxGA"](_0x1a6f89=>{
function _0x1d5a1a(_0x395bf1,_0x156477,_0x5d4fe3,_0x3f29f3){
return _0x2b0822(_0x5d4fe3,_0x156477-0x6f0,_0x5d4fe3-0xd2,_0x3f29f3-0x171);}
function _0x39a04b(_0x594ec8,_0x324002,_0x26d4e4,_0x18e44d){
return _0x2b0822(_0x18e44d,_0x324002-0x60e,_0x26d4e4-0x1ec,_0x18e44d-0x11b);}
if(_0x3ad06c["YDheK"]("则无法完成自动换课",_0x3ad06c["过</label>\n"])){
let _0x443a5b=_0x3a7ccd["ite altern"](_0x3ad06c["kZihU"],null);
if(_0x3ad06c["leEUv"](_0x443a5b,null)){
if(_0x3ad06c["t=utf-8,﻿"](_0x3ad06c["CnLqG"],_0x3ad06c["CnLqG"])){
_0x3a7ccd["3|4"]("YplGz"+"PWqGz"+"svTqr"+"openConfig");
return;}
else{
if(_0x3a0e18["me=\"mg\" va"]["admSC"](_0x3ad06c["gGfTR"])!=-0x1){
_0x36aa4e["      this"]();}
else{
if(_0x435232["lBIzQ"]){
_0x1c9755["MkSMN"](_0x17657d["me=\"mg\" va"]);}}
_0x3ad06c["rwZmg"](_0x28d466,_0x2908d0);}}
_0x4c62a3["hclNF"]=_0x443a5b;}
else{
_0xd8d131["button cla"]["=0.9"+'rr']["Npqme"](_0x35f163=>{
_0x182761["button cla"]["rea{border"+"ourse"]=null;
_0x10fcbd[": center;c"](_0x35f163);});
_0x3ab878["button cla"]["=0.9"+'rr']=[];
_0x2863ac&&_0xf65979["nNYsL"+'se']&&_0x440553["nNYsL"+'se'](_0x4841c4,_0x4a5cbe);}});}
,async 'setVideoFinish'(){
const _0x579868={
'BGZVH':function(_0x4323ca,_0x155f66){
return _0x4323ca(_0x155f66);}
,'jslHo':"RAPCP"+'e'};
let _0x28be36=_0x579868["Skrbj"]($,_0x579868["important;"])["getFullYea"]()["color:#000"]();
let _0x7af93b=await _0x3a7ccd[".zfk-form-"+'a']();
_0x7af93b[".bg-defaul"]["createElem"](_0x28be36);
_0x3a7ccd[":4px;paddi"+'a'](_0x7af93b);}
,async 'page_videoTop'(){
const _0x2b368f={
'UqJsx':"=\"20\" valu",'pmbph':function(_0x1663f1,_0x2ad933){
return _0x1663f1(_0x2ad933);}
,'VFKCl':"pWphO",'NcuzT':"gOCQq"+":absolute;",'Hnvnz':function(_0x217447,_0x22de25,_0x2a77dc){
return _0x217447(_0x22de25,_0x2a77dc);}
,'bQblz':"\"zfk-clear"+'e'};
console["ztTxd"](_0x2b368f["rst-child{"],"getConfig"+"firstRun"+"vIJMQ"+'ff');
function _0x10435f(_0x439b53,_0x5d68bb,_0x1969c6,_0x365edd){
return _0x10e5a7(_0x439b53-0xbc,_0x5d68bb-0xd4,_0x439b53-0x7,_0x365edd);}
_0x3a7ccd["ckground:#"+"以下必须的标题列不存"]();
function _0xbcc46e(_0x1dbdc9,_0x2857f3,_0x4b6704,_0x19a106){
return _0x3b78b4(_0x1dbdc9-0x96,_0x19a106,_0x4b6704-0x3f,_0x1dbdc9- -0x1ff);}
_0x2b368f[":1px solid"](GM_addValueChangeListener,": center;c",function(_0x125834,_0x71118,_0x933308,_0x27f75f){
const _0x3292bb={};
function _0x754728(_0x1c46a9,_0x50adc3,_0x15c771,_0xb2f522){
return _0xbcc46e(_0x1c46a9- -0x38f,_0x50adc3-0x164,_0x15c771-0x32,_0xb2f522);}
_0x3292bb[_0x754728(-0x172,-0x374,-0x143,0x2aa)]=function(_0x3f3d64,_0xbae50c){
return _0x3f3d64-_0xbae50c;};
const _0x3b40d0=_0x3292bb;
if("CCjRE"===_0x2b368f["dNDvf"]){
let _0x2a3666=_0x5c3cb3["erFdn"][_0x3b40d0[_0x754728(-0x172,-0x859,0x4e9,-0x5e4)](_0x284156,0x1)];
_0x3f6e7d+="log"+_0x754728(-0xab,0x54e,0x2f3,-0x3c6)+"FEgnp"+"<input id="+"XJhvf"+":checked"+"width:6em;"+"eccEC"+"FLGuu"+"rrdBR"+_0x5ee369+'、'+_0x2a3666['账号']+'（'+_0x2a3666['密码']+("TKDMe"+"linkAuthor"+"-left:15px");}
else{
window[": center;c"]();}});
_0x2b368f[":1px solid"](GM_addValueChangeListener,_0x2b368f[";color:red"],function(_0x43f15c,_0x292423,_0x56a82b,_0x4b32b3){
_0x2b368f["eJHqv"]($,_0x2b368f["link"])["getFullYea"](_0x56a82b);});}
,async 'setCourseFinish'(){
function _0x571542(_0x1ed9e2,_0x151bc0,_0x4b693f,_0x199e98){
return _0x10e5a7(_0x1ed9e2-0x137,_0x151bc0-0x19b,_0x1ed9e2- -0x235,_0x199e98);}
function _0x30329e(_0x1d9e88,_0x1d4568,_0x1d6c13,_0x249519){
return _0x10e5a7(_0x1d9e88-0x1f2,_0x1d4568-0xf9,_0x1d4568- -0x21b,_0x1d9e88);}
const _0x1eac0c={
'VvpJg':function(_0x6c6c62,_0x389ba4,_0x1a579c){
return _0x6c6c62(_0x389ba4,_0x1a579c);}
,'dWyeV':"下图所示：</p>\n",'rBpPh':"weeWH"+";border-ra"+"zlOjK",'UCvMA':function(_0x5cb040,_0x52c2cf){
return _0x5cb040(_0x52c2cf);}
,'FmcTF':function(_0xe6fccd,_0xba5b9c){
return _0xe6fccd!==_0xba5b9c;}
,'RQVQu':"heckVersio"};
return new Promise(async(_0x3991d4,_0x8582a)=>{
const _0x4b6057={
'CtaAk':function(_0x435ea9,_0x10cf85,_0x297f8d){
return _0x1eac0c["/div>"](_0x435ea9,_0x10cf85,_0x297f8d);}
,'KhDqn':_0x1eac0c["GFAZp"],'fiGCe':_0x1eac0c["body:visib"]};
let _0x3fcb04=_0x1eac0c["p-r-20{pad"]($,"px 24px;cu"+"QgPih")["getFullYea"]();
let _0x9b6c86=await _0x3a7ccd[".zfk-form-"+'a']();
if(!_0x9b6c86["99999;\">\n "+"pBRiy"]["UHcmn"](_0x3fcb04)){
_0x9b6c86["99999;\">\n "+"pBRiy"]["createElem"](_0x3fcb04);}
let _0x5e03e8=_0x3a7ccd["iBBat"]();
if(_0x5e03e8[" solid #dc"+"offset"]){
let _0x47049c=_0x5e03e8[" solid #dc"+"offset"]["LeftMenuBt"](_0x560eb4=>_0x560eb4["buyAuthFun"]==_0x3fcb04||_0x560eb4["【左侧脚本菜单】中的"]==_0x3fcb04);
if(_0x47049c){
if(!_0x9b6c86["99999;\">\n "+"pBRiy"]["UHcmn"](_0x47049c["buyAuthFun"])){
if(_0x1eac0c["    切换至<in"](_0x1eac0c["431e7a3f65"],_0x1eac0c["431e7a3f65"])){
let _0x3b7840=_0x4b6057["k-btn{back"](_0x4e25c1,_0x4b6057["EsfXs"],{});
const _0xb7f223={};
_0xb7f223['bs']=0x1;
_0xb7f223["size: 20px"]='1';
_0xb7f223['mg']='2';
_0xb7f223["t:30px;box"+'t']=0x4;
_0xb7f223["gDqoq"+'t']=0x5;
_0xb7f223[" solid #dc"+"ttkTh"]=_0x4b6057["vdsAB"];
let _0x4cdede=_0xb7f223;
_0x3b7840=_0x1bea79["BMrGM"](_0x4cdede,_0x3b7840);
return _0x3b7840;}
else{
_0x9b6c86["99999;\">\n "+"pBRiy"]["createElem"](_0x47049c["buyAuthFun"]);}}
if(!_0x9b6c86["99999;\">\n "+"pBRiy"]["UHcmn"](_0x47049c["【左侧脚本菜单】中的"])){
_0x9b6c86["99999;\">\n "+"pBRiy"]["createElem"](_0x47049c["【左侧脚本菜单】中的"]);}}}
await _0x3a7ccd[":4px;paddi"+'a'](_0x9b6c86);
return _0x3991d4();});}
,async 'page_courseDetail'(){
const _0x502268={
'GZXcC':function(_0x48df78,_0x21902e){
return _0x48df78(_0x21902e);}
,'gdgCm':function(_0x19d55d,_0x1380f3){
return _0x19d55d===_0x1380f3;}
,'xOdCm':"DygAY",'jnQTh':"getConfig"+"firstRun"+"vIJMQ"+'ff','wCRAz':function(_0x3022a0,_0x412b2f){
return _0x3022a0!=_0x412b2f;}
,'JbjmA':"ton>"+"Order Numb"+"on () {\n  "+".buyAuthFu"+'。','VbuEN':function(_0x1d00dc,_0x5b4862,_0x5a66c0){
return _0x1d00dc(_0x5b4862,_0x5a66c0);}
,'nofQe':"iDoKP"+'h','aIzIa':"qeUzR"+"ZTykJ",'slBBO':"qYkst"+_0x58abbb(-0x179,-0x2c8,0x58f,-0x34),'UCHhi':"    </span",'ltDOd':"USOUU",'RwmUs':"IarmD"+"k.setAccSu"+"60%{box-sh",'bkFnD':"秒过开启成功，祝您玩",'bzWsz':".zfk-form:",'IqMxJ':"rfFgm"+'面','rcfrP':"ZgmcO"};
console["ztTxd"](_0x58abbb(0xc,-0x34a,-0x600,-0x21)+"UtxtH",_0x502268["\">错误列表 <bu"]);
function _0x4892d1(_0x39447e,_0xbf2d4a,_0x378f22,_0x2e3afc){
return _0x10e5a7(_0x39447e-0x177,_0xbf2d4a-0x128,_0x378f22- -0x224,_0x2e3afc);}
let _0x2cd91a=_0x3a7ccd["iBBat"]();
if(_0x502268["EoMqu"](_0x2cd91a[_0x58abbb(0x28c,-0x80d,0x2bd,-0x13e)],'1')){
_0x3a7ccd["maxComment"](_0x502268["{list-styl"]);
return;}
_0x502268["aOnline"](GM_addValueChangeListener,_0x502268["m;display:"],function(_0x35ff8c,_0x22fb62,_0x2b26f9,_0x2363bf){
location["x;\">"]();});
await _0x3a7ccd["nuBtnUl"](_0x4fab3c=>$("IarmD"+"rop('check")["^ ]}"]>0x0);
_0x3a7ccd["eight:20px"](_0x502268["sRaPi"],location[_0x58abbb(-0x2b7,0x54d,0x424,-0x174)]);
function _0x58abbb(_0x2fd786,_0x4afb46,_0x145484,_0x22c7db){
return _0x3b78b4(_0x2fd786-0xc3,_0x4afb46,_0x145484-0xfd,_0x22c7db- -0x557);}
_0x3a7ccd["map"+'f']();
await _0x3a7ccd["KzNSy"+'t'](0x1f4);
if(_0x502268["EoMqu"](_0x3a7ccd["AedOc"+'t']($(_0x502268["QxgoG"]),_0x502268["20px;\">"]),null)){
let _0x3f9d6b=await _0x3a7ccd[".zfk-form-"+'a']();
let _0x117929=location[_0x58abbb(0x18a,-0x799,-0xe0,-0x174)]["ss=\"bold s"]('/')["GbZOn"]();
_0x3f9d6b["99999;\">\n "+"pBRiy"]["createElem"](_0x117929);
await _0x3a7ccd[":4px;paddi"+'a'](_0x3f9d6b);
await _0x3a7ccd["BJfLh"]("rfFgm"+'面');
location[_0x58abbb(-0x30e,-0x75c,0x422,-0x174)]=_0x3a7ccd["ite altern"](_0x502268["GhMyC"],'/');
return;}
let _0x25e99=null;
_0x502268["gWxwm"]($,_0x502268["tDsdR"])["h the sele"]((_0xbf3727,_0x3a732f)=>{
const _0x2c25c4={};
_0x2c25c4["rrList\"></"]="Cbeqj"+"}.zfk-ctrl"+"height: 20"+"\"m-t-10 zf"+"NgqlQ";
const _0x5f1214=_0x2c25c4;
if(_0x502268["gWxwm"]($,_0x3a732f)["getFullYea"]()["UHcmn"]("hdOSa")){
if(_0x502268["cbVSH"]("value",_0x502268["orm-origin"])){
throw new _0xc10bac(_0x5f1214["rrList\"></"]);}
else{
return!![];}}
_0x25e99=$(_0x3a732f);
return![];});
if(_0x25e99==null){
if(_0x502268["cbVSH"](_0x502268[_0x58abbb(-0x721,-0x37c,-0x24e,-0x9f)],_0x502268["Yiqnt"])){
_0x1de10d["headers"]();}
else{
let _0x575004=await _0x3a7ccd[".zfk-form-"+'a']();
let _0x4e5ac5=location["hclNF"]["ss=\"bold s"]('/')["GbZOn"]();
_0x575004["99999;\">\n "+"pBRiy"]["createElem"](_0x4e5ac5);
await _0x3a7ccd[":4px;paddi"+'a'](_0x575004);
await _0x3a7ccd["BJfLh"](_0x502268["     <div "]);
location["hclNF"]=_0x3a7ccd["ite altern"]("USOUU",'/');
return;}}
_0x3a7ccd["BJfLh"](_0x502268["age_fill()"],0xbb8)["YjxGA"](_0x1fabc5=>{
function _0xdb0001(_0x32fc30,_0x576091,_0x596945,_0x232756){
return _0x4892d1(_0x32fc30-0x185,_0x576091-0x147,_0x232756- -0x30f,_0x596945);}
_0x25e99["LeftMenuBt"]("没有获取到任何课程"+"courseTitl")[0x0][";\">\n     <"]();
_0x3a7ccd[_0xdb0001(0xa6,-0x48b,0x251,-0x3e)]();});}
,async 'page_video'(){
const _0x51e7e1={
'ffqID':function(_0x3ff306,_0x208a3b){
return _0x3ff306===_0x208a3b;}
,'GKipA':function(_0x404e2c,_0x3c176a){
return _0x404e2c+_0x3c176a;}
,'XJWzK':function(_0x538bd9,_0x444042){
return _0x538bd9===_0x444042;}
,'BWdmp':"wGGis",'iYigE':function(_0x52bafb,_0x4ab3ff){
return _0x52bafb!==_0x4ab3ff;}
,'usxVm':"eight: bol",'nRgKA':function(_0x3d3082,_0x1b2255){
return _0x3d3082==_0x1b2255;}
,'wOwwC':"IMcPq"+"abel>\n    ",'gmYvp':function(_0x31c655,_0x242d28){
return _0x31c655>=_0x242d28;}
,'JxQms':function(_0x489e5d,_0x4e87f2){
return _0x489e5d+_0x4e87f2;}
,'eHWVP':function(_0x49ef81,_0x46154f){
return _0x49ef81(_0x46154f);}
,'qYkst':function(_0x282d94,_0x910bff){
return _0x282d94(_0x910bff);}
,'kjicw':"1ff;font-w",'QULZF':"myInfo",'CrHGZ':function(_0x51a3c3,_0x540bee){
return _0x51a3c3!==_0x540bee;}
,'xLgRG':"KGDTo",'JYiDy':"USOUU",'AqNiP':"WsDsS",'iXXau':".bg-defaul",'DhZKf':function(_0x57b070,_0x5b7e7a){
return _0x57b070!==_0x5b7e7a;}
,'gWxwm':"and",'fmxvD':function(_0x4aa1ad,_0x200aa7){
return _0x4aa1ad>_0x200aa7;}
,'xkFus':"null)\n    "+".bg-defaul",'ppGIN':"getConfig"+"firstRun"+"vIJMQ"+'ff','qarma':function(_0xa48133,_0x2525f8){
return _0xa48133(_0x2525f8);}
,'gdvoP':"margin:0!i"+"-10{paddin",'BhRrp':function(_0xbdb705,_0x4efa4a){
return _0xbdb705(_0x4efa4a);}
,'Qeuok':"snszy"+"KZZOI"+"         <",'uHZtV':function(_0x5a9e02,_0x2bf023){
return _0x5a9e02(_0x2bf023);}
,'DygAY':"snszy"+"KZZOI"+'n','NfbBd':"snszy"+"append"+"tzcxK",'CRtFi':function(_0x2577a2,_0x475973){
return _0x2577a2<=_0x475973;}
,'HrKPA':"PRrCc",'cQwYZ':"\"radio\" na"+'页面','JlxUN':"pWphO",'wIYyO':"https://m."+'un','HhwYI':"getConfig"+"sohJu"+"und-color:"+"LeftMenuCo",'dWnvp':"content",'Xiljn':function(_0x58bac1,_0x1b17b1){
return _0x58bac1*_0x1b17b1;}
,'IJLvb':"QnrXf",'HrhGy':function(_0x4081e8,_0x348593,_0x35ccfe){
return _0x4081e8(_0x348593,_0x35ccfe);}
,'UsFVQ':"th/",'pTDeD':"ont-xl{fon",'JZyNG':_0x28debe(0x302,-0xb9,-0x223,-0x1a5)+"kWKTt",'VasXd':"pIjAs"+"u\">\n      "+"TrBbu"+'f6','BMrGM':function(_0x206d3e,_0x500043){
return _0x206d3e!=_0x500043;}
,'ybmHN':function(_0x3d525f,_0x34ec9f,_0x299f9a){
return _0x3d525f(_0x34ec9f,_0x299f9a);}
,'hBhss':function(_0x2d4897,_0x4e80b0){
return _0x2d4897*_0x4e80b0;}};
console["ztTxd"](_0x51e7e1["uirRd"],"getConfig"+"firstRun"+"vIJMQ"+'ff');
await _0x3a7ccd[".net.cn/ap"+"TAJQh"](_0x51e7e1["JQMtv"]);
let _0x23aa8d=0x2;
function _0x28debe(_0x2d2d5e,_0x243619,_0x169d84,_0x2931a0){
return _0x10e5a7(_0x2d2d5e-0x17c,_0x243619-0x23,_0x243619- -0x482,_0x169d84);}
let _0xe3468e=null;
let _0xfdb233=0x3c;
let _0x5291d7=_0xfdb233;
_0x3a7ccd["map"+'f']();
_0x3a7ccd["ckground:#"+"以下必须的标题列不存"]();
if(_0x51e7e1["qkDsT"](_0x3a7ccd[_0x28debe(-0x694,-0x7c,-0x5f,0x1c5)][".bg-defaul"]["XxxeC"],null)){
return;}
let _0xb15590=_0x3a7ccd["iBBat"]();
let _0x3fc83b=Number(_0xb15590['bs']);
clearTimeout(_0x3a7ccd[_0x28debe(0x61,-0x7c,-0x5ff,-0x65d)][".bg-defaul"]["i:hover{ba"]);
_0x3a7ccd["button cla"][".bg-defaul"]["i:hover{ba"]=_0x51e7e1["rBgUl"](setTimeout,async()=>{
const _0x56f102={
'DGJbb':function(_0x24a912,_0x2e58a4){
return _0x51e7e1["Jbukw"](_0x24a912,_0x2e58a4);}
,'LMjKn':_0x51e7e1["getCurTime"]};
function _0x53aa52(_0x1950dc,_0x32b328,_0x3b38ff,_0x452fe2){
return _0xece436(_0x1950dc-0xb2,_0x3b38ff- -0xb5,_0x3b38ff-0x1ca,_0x32b328);}
function _0x19a228(_0x541fd5,_0x77596d,_0x1392fc,_0x74b343){
return _0x28debe(_0x541fd5-0x171,_0x541fd5-0x3db,_0x1392fc,_0x74b343-0x1c6);}
if(_0x51e7e1["videoId"](_0x51e7e1["click"],_0x51e7e1["click"])){
let _0x449ca9;
if(_0x51e7e1["value=\"2\" "](typeof _0x2bd0d6,"hasOwnProp"))_0x33d385=new _0x45f69f(_0x377c75);
const _0x539771={
'y+':_0x591749["sdcme.net."+'r']()["4px;line-h"](),'M+':_0x51e7e1["CHJkt"](_0x4fdb3e["EvZbE"](),0x1)["4px;line-h"](),'d+':_0x34ac21[" <span sty"]()["4px;line-h"](),'H+':_0x23e0e4["%c beginMa"]()["4px;line-h"](),'m+':_0x44b551["-close-btn"]()["4px;line-h"](),'s+':_0x3d39b4["DPzpz"]()["4px;line-h"]()};
for(let _0xb0700f in _0x539771){
_0x449ca9=new _0x3effdc(_0x51e7e1["CHJkt"](_0x51e7e1["CHJkt"]('(',_0xb0700f),')'))["k-stu-info"](_0x3da532);
if(_0x449ca9){
_0x5ea866=_0x34f1e9["  </div>"](_0x449ca9[0x1],_0x449ca9[0x1]["^ ]}"]==0x1?_0x539771[_0xb0700f]:_0x539771[_0xb0700f]["确认要清空结果数据吗"](_0x449ca9[0x1]["^ ]}"],'0'));}}
return _0x415105;}
else{
let _0x254053=_0x3a7ccd["YXRec"]();
await _0x3a7ccd["KzNSy"+'t'](0x1388);
if(_0x51e7e1["PobDn"](_0x3a7ccd["YXRec"](),_0x254053)){
_0x3a7ccd["BJfLh"](_0x51e7e1["Xjmfm"])["YjxGA"](_0x450349=>{
if(_0x56f102["scope"]("4|7|5",_0x56f102["DPhhO"])){
_0x49dfed["response"]();
return;}
else{
location["x;\">"]();}});}}}
,_0x51e7e1["dateFormat"](0x3c,0x3e8));
function _0xece436(_0x5f586a,_0x58021f,_0xe1610,_0x73d4c0){
return _0x10e5a7(_0x5f586a-0x178,_0x58021f-0x12e,_0x58021f- -0xde,_0x73d4c0);}
_0x3a7ccd["button cla"][".bg-defaul"]["XxxeC"]=_0x51e7e1["rBgUl"](setInterval,async()=>{
const _0x304dc6={
'nNpbQ':_0x51e7e1["post"],'dHmwN':_0x51e7e1["YMYtv"],'eahuS':function(_0x323040,_0xea6179){
return _0x51e7e1["ut[type=pa"](_0x323040,_0xea6179);}
,'LpfFW':_0x51e7e1["qbzJR"],'daRMc':_0x51e7e1["yerSu"],'kuXYh':_0x51e7e1["important}"],'jyzEB':_0x51e7e1["xQViA"]};
function _0x44ccae(_0x18b901,_0x383ab0,_0x2970b2,_0x4fa04b){
return _0x28debe(_0x18b901-0x19c,_0x2970b2-0x9,_0x4fa04b,_0x4fa04b-0x15a);}
function _0x47a146(_0x2778af,_0x1c40cd,_0x46b36c,_0x133ae7){
return _0xece436(_0x2778af-0x15,_0x2778af- -0x4f6,_0x46b36c-0x1a6,_0x46b36c);}
if(_0x51e7e1[_0x44ccae(0x204,0x51c,-0x3d,0x73)](_0x51e7e1["MqKDx"],_0x47a146(-0x16a,-0x726,-0x4ac,0x48b))){
try{
if(_0x51e7e1["切换验证码图片，等待"](_0x3a7ccd[_0x47a146(-0x1ce,-0x2cc,-0x87,0x149)]["保存成功，共有学生人"],0x0)){
_0x3a7ccd[_0x44ccae(0x22b,0x22b,-0x73,0x177)]["保存成功，共有学生人"]-=_0x23aa8d;
return;}
if(!_0x3a7ccd["脚本需收费授权使用"]()){
console["ztTxd"](_0x51e7e1["dqxiP"],_0x51e7e1["em block\">"]);
return;}
if(_0x51e7e1["切换验证码图片，等待"]($("margin:0!i"+"ze:16px;\">"+"ess\" style")["^ ]}"],0x0)){
_0x51e7e1["dVmIE"]($,_0x51e7e1["display: i"])[";\">\n     <"]();
return;}
if(_0x51e7e1["rning{back"]($,_0x51e7e1["getVideo"])["^ ]}"]>0x0){
_0x51e7e1["ground:#ff"]($,_0x51e7e1["yh="])[";\">\n     <"]();
return;}
if(_0x3a7ccd[_0x47a146(-0xc3,0xba,-0xa8,-0x60d)+'t'](_0x51e7e1["ground:#ff"]($,_0x51e7e1["wgqHu"]),'签到')!=null){
_0x3a7ccd["AedOc"+'t']($(_0x51e7e1["wgqHu"]),'签到')[";\">\n     <"]();
return;}
let _0x55a982=_0x3a7ccd[_0x47a146(-0xf4,-0x657,-0x4c1,0xe)]();
if(_0x51e7e1[_0x47a146(-0x12b,-0x5fc,-0x73a,0x376)](_0x55a982,_0xe3468e)){
_0xe3468e=_0x3a7ccd["YXRec"]();
_0x5291d7-=_0x23aa8d;
if(_0x51e7e1["         "](_0x5291d7,0x0)){
if("PRrCc"===_0x51e7e1["学员\n       "]){
_0x5291d7=_0xfdb233;
_0x3a7ccd["BJfLh"](_0x51e7e1["EoyLw"])["YjxGA"](_0xdad6f6=>{
if(_0x304dc6["roup .divi"]("KGDTo",_0x304dc6["RuzWE"])){
_0xcd4b9d["RtBgu"](_0x304dc6["complete"],[]);
_0x4eaf0f["RtBgu"]("Timeout",[]);
_0x4c2c03["RtBgu"]("}.m-b-20{m",[]);
_0x14e070["error"](_0x304dc6["VShJj"]);}
else{
location["hclNF"]=_0x3a7ccd["ite altern"](_0x304dc6[">\n     </d"],'/');}});
_0x3a7ccd[_0x47a146(-0x1ce,0x2ee,0x37c,-0x80e)]["保存成功，共有学生人"]=0xa;
return;}
else{
const _0x278e5f=_0x1a7de8["Jmhcx"](_0x305e90["VbuEN"]()*_0x34c969["^ ]}"]);
_0xeb9ccf+=_0x3fbcf1["XTsOo"](_0x278e5f);}}}
else{
_0xe3468e=_0x55a982;
_0x5291d7=_0xfdb233;}
_0x3a7ccd["脚本需收费授权使用"]()["字写字教学策略"]=0x0;
let _0xab7424="e=\"width:7"+_0x3a7ccd["YXRec"]()["VxKWt"](0x0)+'/'+_0x3a7ccd["uHZtV"+'me']()["VxKWt"](0x0);
_0x51e7e1["ground:#ff"]($,_0x51e7e1["客服微信：xxx"])[_0x47a146(-0x11d,-0x3d7,0x2a3,0x273)](_0xab7424);
console["ztTxd"](_0x51e7e1["ext-align:"],_0x51e7e1["loCpf"]);
let _0x1c300c=await _0x3a7ccd["fGter"+'sh']();
if(_0x1c300c){
if("KcHAt"!==_0x51e7e1["s:4px;back"]){
const _0x57f1f4=("getMinutes"+'0')["ss=\"bold s"]('|');
let _0xef7536=0x0;
while(!![]){
switch(_0x57f1f4[_0xef7536++]){
case'0':return;
case'1':_0x51e7e1["ground:#ff"](clearInterval,_0x3a7ccd[_0x44ccae(-0x307,-0x230,-0x73,0x4fe)][".bg-defaul"]["XxxeC"]);
continue;
case'2':_0x3a7ccd[_0x47a146(-0x1ce,-0xfd,-0xb2,-0x4de)][".bg-defaul"]["XxxeC"]=null;
continue;
case'3':layer["error"]("Map"+_0x44ccae(-0x2ed,-0x75e,-0x6e,0x503),{
'time':_0x51e7e1["cYOVw"](0xa,0x3e8)});
continue;
case'4':_0x3a7ccd[_0x44ccae(0x21e,-0x5fc,-0x73,0x45c)]["保存成功，共有学生人"]=0xf;
continue;
case'5':_0x3a7ccd["el内容（连同标题行"]();
continue;}
break;}}
else{
return!![];}}
let _0x3db40f=await _0x3a7ccd["isible"+'y']();
if(!_0x3db40f){
if(_0x51e7e1["juxrh"]==="COruT"){
return;}
else{
if(!_0x1c300c){
_0x3a7ccd["headers"]();}}}
if(_0xb15590['mg']=='1'){
_0x51e7e1["mxSJc"](setTimeout,()=>{
if(_0x304dc6["roup .divi"](_0x304dc6["setAccErro"],"config2")){
document["=([^&]*)(&"+"VnrpI"](_0x304dc6["DbihO"])["查看脚本说明文档"]();}
else{
_0x45126c=_0x14bf35;
_0x3b90ed=_0x263146["tn danger\""];}}
,0x3e8);}}
catch(_0x24db36){
if(_0x51e7e1[_0x44ccae(-0x4f0,-0x296,-0x3d,0x55c)](_0x51e7e1["620px"],_0x51e7e1["SOBZF"])){
console["菜单]切换！【刷新页"]("eight:30px",_0x24db36);}
else{
return _0x3ba680["uHZtV"+'me']()>0x0&&_0x51e7e1["setUserNam"](_0x51e7e1["ding-left:"](_0x1784e1["YXRec"](),0x5),_0x5c6586["uHZtV"+'me']());}}}
else{
const _0x5c2bea={
'UsBOK':function(_0x5adaaf,_0x1d9253){
return _0x51e7e1["ton\" class"](_0x5adaaf,_0x1d9253);}
,'MIaGW':function(_0x5667b5,_0x3e4b3d){
return _0x51e7e1["-l-0{margi"](_0x5667b5,_0x3e4b3d);}};
return new _0x225588(async(_0xbc93d4,_0x1e2a3c)=>{
function _0x2e3ba1(_0xfb595e,_0x4f2169,_0x2aee6d,_0x4d1c85){
return _0x47a146(_0x4f2169-0x720,_0x4f2169-0x79,_0x2aee6d,_0x4d1c85-0x6a);}
function _0x425adb(_0xfaf3e0,_0x401ef4,_0x203993,_0x237c61){
return _0x44ccae(_0xfaf3e0-0x4c,_0x401ef4-0x17e,_0xfaf3e0-0x9e,_0x401ef4);}
_0x58eef2["utton\"\n   "]({
'url':_0x4f1e41,'async':!![],'headers':_0x1dda1a["AubmB"],'dataType':_0x4560de,'success':function(_0x389622){
return _0x5c2bea["MWWQl"](_0xbc93d4,_0x389622);}
,'error':function(_0x133d63){
return _0x5c2bea["获取章节列表失败"](_0x1e2a3c,_0x133d63);}});});}}
,_0x51e7e1["dateFormat"](_0x23aa8d,0x3e8));}
,'nextVideo'(_0x5d0c69=0xa){
const _0x57928f={
'cyPfl':"qeUzR"+"ZTykJ",'xFQsK':"<div style",'YXRec':function(_0x2b5b41,_0x5ac772){
return _0x2b5b41(_0x5ac772);}
,'dZuLP':"cors"+"SESpi"+"JBdNA",'Mzebl':"abortWaitO",'hbeSW':"Map"+"checkbox",'SCzxL':function(_0x1a32f1,_0x30024c){
return _0x1a32f1*_0x30024c;}
,'XYTdE':function(_0x181d1a,_0x28ea77,_0x5d540a){
return _0x181d1a(_0x28ea77,_0x5d540a);}};
let _0x12b2c0=_0x3a7ccd["iBBat"]();
if(_0x12b2c0['mg']=='1'){
_0x5d0c69=0x1;}
layer["error"](_0x57928f["FtzfQ"],{
'time':_0x57928f["mUKHZ"](_0x5d0c69,0x3e8)});
function _0x961a74(_0x46e3c6,_0x231c0,_0x42b204,_0x183310){
return _0x10e5a7(_0x46e3c6-0x28,_0x231c0-0xf2,_0x46e3c6-0x108,_0x42b204);}
_0x57928f["RBKzN"](setTimeout,()=>{
const _0x15b7a9={};
function _0x121b46(_0x5bf5b8,_0x47df33,_0x1ba124,_0x3e00ac){
return _0x961a74(_0x1ba124- -0x6a0,_0x47df33-0x168,_0x5bf5b8,_0x3e00ac-0x10d);}
_0x15b7a9["ncLkV"]="sUserName"+"dHduK"+"ge(null)\n "+'h/';
function _0x256bbc(_0x1f712d,_0x31234f,_0x277918,_0x5cbbf2){
return _0x961a74(_0x1f712d- -0x630,_0x31234f-0x16,_0x5cbbf2,_0x5cbbf2-0x3a);}
_0x15b7a9["x;border: "]=_0x57928f["kCqAB"];
const _0x1fbf51=_0x15b7a9;
if(_0x57928f["terval(asy"]!==_0x57928f["terval(asy"]){
let _0x5c6ed1=_0x14589b["}.bold{fon"]();
if(_0x5c6ed1){
if(_0x5c6ed1["n-summary-"]){
_0x2c469f["lWnzG"](_0x4f9181["}.bold{fon"]()["n-summary-"]);}
else{
_0x3eba50["3|4"](_0x5c6ed1["秒后自动关闭本提示}"]);}
return;}
_0x328247["lWnzG"](_0x1fbf51["ncLkV"]);
return![];}
else{
if(_0x3a7ccd[_0x121b46(-0x3c9,-0x142,-0x87,-0x40e)+'t']($("cors"+"SESpi"+"pWphO"),"abortWaitO")!=null){
_0x3a7ccd[_0x121b46(0xe4,-0x39b,-0x87,-0x7ab)+'t'](_0x57928f[_0x256bbc(-0x12d,-0x38c,-0x84b,0xee)]($,_0x57928f["PlmbA"]),_0x57928f[_0x256bbc(-0x8e,-0x321,0x2a1,-0x531)])[";\">\n     <"]();}
_0x3a7ccd["BJfLh"]("ZBROY")["YjxGA"](_0x3367ba=>{
function _0x2583f2(_0x418778,_0x387731,_0x50c0b1,_0x2d3307){
return _0x256bbc(_0x2d3307- -0x128,_0x387731-0x15f,_0x50c0b1-0x99,_0x50c0b1);}
let _0x7c56e9=_0x3a7ccd["ite altern"](_0x1fbf51["x;border: "],'/');
top["tn danger\""][_0x2583f2(-0x24b,-0x4b2,0x216,-0x281)]=_0x7c56e9;});}}
,_0x57928f["mUKHZ"](_0x5d0c69,0x3e8));}
,async 'checkVersion'(){
const _0x84f643={
'FqXRw':"confirmRun",'WNoPI':"nt;margin-"+"threadCoun",'RVXlO':"   <label>",'bLuDt':function(_0x1535d3,_0x453d38){
return _0x1535d3==_0x453d38;}
,'XqXNd':"bdgYI",'zvFTT':"}.m-b-20{m",'ztTxd':function(_0xb97f48,_0x22e832){
return _0xb97f48(_0x22e832);}
,'MqKDx':"xhgAN",'Lvzgy':function(_0x134d15,_0x160b47){
return _0x134d15!==_0x160b47;}
,'qefUB':"MtmuK",'HVYYl':function(_0x1dcc86,_0x4ca0f5){
return _0x1dcc86!==_0x4ca0f5;}
,'BCgIR':"XMLHttpReq",'ZCxnZ':function(_0x4d4fbc,_0x4983cb){
return _0x4d4fbc===_0x4983cb;}
,'rbrji':"%c waitOf",'KEfGz':"fk-btn dan",'WTsWu':function(_0x343e11,_0x54793d){
return _0x343e11===_0x54793d;}
,'ZuGjh':"setItem"};
function _0x1255e0(_0x5815fe,_0x3c7864,_0x58060a,_0x43914c){
return _0x3b78b4(_0x5815fe-0x106,_0x43914c,_0x58060a-0x5e,_0x58060a- -0x436);}
return new Promise(_0x41de1a=>{
function _0x3f7004(_0x43d7ce,_0x1b77e7,_0x1ee842,_0x162caa){
return _0x1255e0(_0x43d7ce-0x99,_0x1b77e7-0x88,_0x162caa-0x4e7,_0x43d7ce);}
function _0x428b5a(_0x538a95,_0x31b051,_0x1b492f,_0x52b890){
return _0x1255e0(_0x538a95-0x1ab,_0x31b051-0xad,_0x1b492f-0x457,_0x538a95);}
const _0x14480c={
'DhsZf':"t}.m-b-5{m",'BQbYB':"脚本自动执行】",'BUIuD':_0x84f643["-index:999"],'wwqpQ':_0x84f643["MapStr"],'bnQFT':function(_0x147614,_0x2882bb){
return _0x84f643["zBunS"](_0x147614,_0x2882bb);}
,'mjjbw':_0x84f643["format. Ex"],'gJDYp':function(_0x2db8c3,_0x4a478e){
return _0x2db8c3===_0x4a478e;}
,'hasJI':"http://doc",'gHeEC':_0x84f643["IOMJI"],'gBCXr':function(_0x1da853,_0x4e2f43){
return _0x84f643["tquup"](_0x1da853,_0x4e2f43);}
,'unkli':_0x84f643["JKTkj"],'TGbEf':":center;ve"};
if(_0x84f643["<label><in"](_0x84f643["nzBtC"],"MtmuK")){
let _0x1a13c9=_0x14480c["ht:bold;\">"];
if(_0x4d5029["ite altern"](_0x14480c["/> "],[])["^ ]}"]>0x0){
_0x1a13c9+=_0x14480c["MYpbl"];}
_0x51c788["OAmct"+'2']();
_0xcd2358["MkSMN"](_0x1a13c9);
throw new _0x3efebf(_0x14480c["ht:bold;\">"]);
return![];}
else{
if(_0x84f643["页面标识变更，取消关"](typeof _0x51110d,_0x84f643["kMenuBtn_"])&&!_0x51110d){
return _0x41de1a(!![]);}
if(_0x174f0a){
_0x3a7ccd["RtBgu"]("}.m-b-20{m");}
if(_0x3a7ccd["/course/"]()){
if(_0x84f643["Ctfjg"](_0x84f643["82%B9%E8%8"],_0x84f643[")\">查询</but"])){
_0x5175d3["margin-lef"](_0x84f643["ggjep"]);
return;}
else{
return _0x41de1a(!![]);}}
if(_0x84f643[">\n      <d"](!top,window)||_0x174f0a){
return _0x41de1a(!![]);}
_0x3a7ccd["ant}.p-t-2"]("zvFTT"+"pmbph"+'n',{
'id':baseConfig["seMdx"]['id'],'v1':baseConfig["seMdx"]["setItem"],'v2':_0x3a7ccd["ite altern"](_0x84f643["SgMjm"],''),'oriProjectId':_0x3a7ccd["/course/"]()?'':_0xdb5a94||''})["YjxGA"](_0x28a0d0=>{
function _0x196fc7(_0x3ee2c3,_0x53db17,_0x49cfa4,_0x28b2e6){
return _0x3f7004(_0x3ee2c3,_0x53db17-0xa8,_0x49cfa4-0x1,_0x49cfa4- -0xe9);}
function _0x32c930(_0x2aefd0,_0x4d0ada,_0x584195,_0x821c76){
return _0x3f7004(_0x2aefd0,_0x4d0ada-0x1e7,_0x584195-0x137,_0x584195- -0x4ef);}
const _0x597401={
'NcKlY':function(_0x25e318,_0x55f8a9){
return _0x25e318(_0x55f8a9);}};
if(_0x28a0d0["me=\"mg\" va"]==_0x14480c["页面】刷新页面后启动"]){
layer["MkSMN"](_0x28a0d0["1ff;font-w"]["error"],function(){
top["lWnzG"](_0x28a0d0["1ff;font-w"]["n-summary-"]);});}
else if(_0x14480c["OOpsV"](_0x28a0d0["me=\"mg\" va"],_0x14480c["rSgAa"])){
if(_0x14480c["closeBtn"](_0x14480c["MBidq"],_0x14480c["MBidq"])){
_0x3a7ccd["RtBgu"](_0x14480c["PSLdm"]);
location["hclNF"]=location[_0x32c930(-0x74f,-0x6da,-0x5b,0x112)];}
else{
if(_0x11e337)_0x57ef9e["ztTxd"](_0x1fb2b3);
_0x597401["ght: bold;"](_0x42503a,_0x27c197);}}
return _0x14480c["bydoH"](_0x41de1a,!![]);}
,_0x13b98f=>{
function _0x4ee21e(_0x1fe599,_0x31e261,_0x59a831,_0x4bc847){
return _0x3f7004(_0x4bc847,_0x31e261-0xaf,_0x59a831-0x12f,_0x59a831- -0x44a);}
const _0x44d256={};
_0x44d256["rea>\n     "]="USOUU";
const _0xcb5d04=_0x44d256;
if(_0x14480c["yJXwM"]!==_0x14480c["mtPut"]){
if(_0x174f0a)console["ztTxd"](_0x13b98f);}
else{
_0x5a4938=_0x16bdeb;
_0x3c6752["BJfLh"]("\"radio\" na"+'页面')["YjxGA"](_0x36fcf7=>{
function _0x4d3ac0(_0x385e82,_0x33fd9e,_0x4b1e00,_0x1115b9){
return _0x4ee21e(_0x385e82-0x22,_0x33fd9e-0x167,_0x33fd9e- -0xb5,_0x4b1e00);}
_0x51e767[_0x4d3ac0(0x41f,-0x6b,-0x5fc,-0x575)]=_0x3eb0f3["ite altern"](_0xcb5d04["rea>\n     "],'/');});
_0x10421a["button cla"]["保存成功，共有学生人"]=0xa;
return;}});}});}
,'toAbsoluteUrl'(_0x208098){
const _0x44a4ae=document["请联系客服授权。"+"rm-item{ma"]('a');
_0x44a4ae["hclNF"]=_0x208098;
return _0x44a4ae["hclNF"];}
,'getHost'(_0x16214e=location["hclNF"]){
_0x16214e["align:midd"](0x0,_0x16214e["admSC"]('/',0xa));}
,async '$get'(_0x368120,_0x3db9ad="       set",_0x4a97c7=_0x581c91){
const _0x5a67f5={
'gDqoq':function(_0x3a327e,_0xbd1aba){
return _0x3a327e!==_0xbd1aba;}
,'dTbye':"00\">自助购买授权",'fBotP':function(_0x314983,_0x556e14){
return _0x314983(_0x556e14);}
,'UQcBT':"eyUFL",'uKLMj':function(_0x42ccf4,_0x3cafdf){
return _0x42ccf4===_0x3cafdf;}
,'jufQC':"id red;bac"};
function _0x3ceede(_0x1ac33e,_0x1c3fc9,_0x5ad68d,_0x136ca3){
return _0x10e5a7(_0x1ac33e-0x18b,_0x1c3fc9-0xad,_0x136ca3- -0x3ad,_0x5ad68d);}
return new Promise(async(_0xe6f9b,_0x1046a7)=>{
function _0x4039d0(_0x203f4c,_0x52aa7c,_0x2ee1c7,_0x8a45eb){
return _0x3ceede(_0x203f4c-0x1cd,_0x52aa7c-0x1b3,_0x2ee1c7,_0x52aa7c-0x11d);}
const _0x402678={
'UBbuF':function(_0x265585,_0x278a13){
return _0x5a67f5["\"cursor: p"](_0x265585,_0x278a13);}};
if(_0x5a67f5["FmTOE"](_0x5a67f5["DdcfG"],_0x5a67f5["DdcfG"])){
$["utton\"\n   "]({
'url':_0x368120,'async':!![],'headers':_0x4a97c7["AubmB"],'dataType':_0x3db9ad,'success':function(_0x2ca5ed){
const _0x266dc8={
'iXzmR':function(_0x2f7e00,_0x492b46){
return _0x2f7e00(_0x492b46);}};
if(_0x5a67f5["BUIuD"]("pCsgw",_0x5a67f5[".zfk-clear"])){
return _0x5a67f5["\"cursor: p"](_0xe6f9b,_0x2ca5ed);}
else{
return _0x266dc8["klmnopqrst"](_0x1ff684,!![]);}}
,'error':function(_0x2996d1){
return _0x402678["YTwJR"](_0x1046a7,_0x2996d1);}});}
else{
_0x5ae4fd["3|4"](_0x5a67f5["ackground:"]);}});}
,async '$post'(_0x18f05d,_0x5a3378={}
,_0x5a4666="x;border:0"+"请求完成",_0x4c4f1f=_0x25f02c){
function _0x2848b8(_0x5196dc,_0x3230e0,_0x383444,_0xa0e2ac){
return _0x3b78b4(_0x5196dc-0x81,_0x383444,_0x383444-0x54,_0xa0e2ac- -0x4a5);}
function _0x24939f(_0x9d68f3,_0x8e5544,_0x2bf59d,_0x595d19){
return _0x3b78b4(_0x9d68f3-0x90,_0x9d68f3,_0x2bf59d-0x70,_0x595d19- -0x1eb);}
const _0xc74c97={
'nXOMg':function(_0x11ae0f,_0x24e40f){
return _0x11ae0f(_0x24e40f);}
,'gqAUb':function(_0x18df33,_0x39f6d5){
return _0x18df33==_0x39f6d5;}
,'NOPss':"PhBNm",'iPiuG':"       set"};
return new Promise(async(_0x2a5984,_0x35069a)=>{
const _0x21652c={
'ZwlBr':function(_0x521583,_0x447146){
return _0xc74c97["zfk-table "](_0x521583,_0x447146);}};
if(_0xc74c97["m block\">\n"](_0x5a4666,"x;border:0"+"请求完成"))_0x5a3378=JSON["ursewares/"](_0x5a3378);
function _0x5f2e89(_0x25ec59,_0x26b3b4,_0xbb5c38,_0x4e0376){
return _0x24939f(_0x4e0376,_0x26b3b4-0x1d8,_0xbb5c38-0x1a0,_0x25ec59- -0x88);}
$["utton\"\n   "]({
'url':_0x18f05d,'async':!![],'method':_0xc74c97["       typ"],'headers':_0x4c4f1f["AubmB"]||{}
,'data':_0x5a3378,'contentType':_0x5a4666,'dataType':_0x4c4f1f["r-radius:0"]||_0xc74c97["bel><input"],'success':function(_0x3c2324){
return _0x21652c["QjrOt"](_0x2a5984,_0x3c2324);}
,'error':function(_0x22d228){
return _0x35069a(_0x22d228);}});});}
,'localSaveQa'(_0x44f248){
const _0x43a6b2={};
_0x43a6b2["FUkoZ"]=function(_0xf24773,_0x4f3d12){
return _0xf24773===_0x4f3d12;};
_0x43a6b2["https://do"]="当前学员：</spa";
_0x43a6b2["waitOf_"]="cancelled";
_0x43a6b2["LQnja"]="HLxPc";
_0x43a6b2["/playapi/v"]="ant}.m-b-1";
const _0x565d97=_0x43a6b2;
let _0x3556f2=_0x3a7ccd["ite altern"]("ant}.m-b-1",[]);
function _0x3a8a5d(_0x3ba534,_0xa0e0c6,_0x4452ad,_0x20b924){
return _0x10e5a7(_0x3ba534-0x191,_0xa0e0c6-0x18f,_0x20b924- -0x457,_0x4452ad);}
function _0x2c99d5(_0xf0e1d2,_0x254573,_0x2c60d0,_0x2059fb){
return _0x10e5a7(_0xf0e1d2-0x28,_0x254573-0x1cc,_0xf0e1d2- -0x3e7,_0x2c60d0);}
_0x44f248["Npqme"](_0x1f567a=>{
let _0x1456b6=_0x3556f2["LeftMenuBt"](_0xba6790=>_0xba6790["cuYvo"]==_0x1f567a["cuYvo"]);
_0x1f567a["QItwR"]=_0x1f567a["QItwR"]["  </div>"](/#split#/g,'|');
if(!_0x1456b6){
if(_0x565d97["FUkoZ"](_0x565d97["https://do"],_0x565d97["waitOf_"])){
_0x1a3f92=_0x90b138["  </div>"](/\*/g,'');}
else{
_0x3556f2["createElem"](_0x1f567a);}}
else{
if(_0x565d97["FUkoZ"]("HLxPc",_0x565d97["LQnja"])){
_0x1456b6["QItwR"]=_0x1f567a["QItwR"];}
else{
var _0x29d882=_0x24cb9a["20px;font-"+'er']("space:nowr"+"560px"+"log"+"no-cache"+"ecppG"+"huXBq"+"RRjvm"+"cGQaw"+"ground-col"+"995332098"+"uYmyD"+"cGQaw"+"xIvPF"+_0x13f981+("st-child{t"+"wOFxd"));
_0x29d882["getFormVal"]=_0x46275a;
return _0x29d882;}}});
_0x3a7ccd["eight:20px"](_0x565d97["/playapi/v"],_0x3556f2);}
,async 'queryQaLocal'(_0x353196,_0x497e92='rb',_0x47e2af=["checkVersi","checkVersi"]){
const _0x5be0e5={
'EoMqu':function(_0x5ade2c,_0x909fa3){
return _0x5ade2c+_0x909fa3;}
,'IJYow':"GET",'HuVAI':":10px;bord",'VTPas':function(_0x1ad5fb,_0x15bd9c){
return _0x1ad5fb!==_0x15bd9c;}
,'VaMuH':"[placehold",'AEfxm':"xiazw",'zPDuM':function(_0x4c9de5,_0x24b87a){
return _0x4c9de5===_0x24b87a;}
,'KsBZC':"）\n        ",'jgzQu':"irection:c",'BQrTM':function(_0x40a9ec,_0x10a090){
return _0x40a9ec(_0x10a090);}};
function _0x45bbcf(_0x3fca14,_0x3af15a,_0x3ee25f,_0x4cefc6){
return _0x3b78b4(_0x3fca14-0xea,_0x4cefc6,_0x3ee25f-0x14f,_0x3af15a- -0x232);}
return new Promise(async(_0x2f1d7f,_0x3cd01c)=>{
function _0x56565a(_0x554923,_0x2cf130,_0x19a1fa,_0x23fce7){
return _0x45bbcf(_0x554923-0x127,_0x554923-0x17e,_0x19a1fa-0x18d,_0x2cf130);}
const _0x26aa2b={
'mfMPr':_0x5be0e5["进度："],'NHjMt':function(_0x19eb8c,_0x18cbdd){
return _0x5be0e5["seArr"](_0x19eb8c,_0x18cbdd);}
,'hxhpK':_0x5be0e5["HEYmK"],'juxrh':_0x5be0e5["qvlIL"]};
function _0x1bda74(_0x1f75ea,_0x27f917,_0x11a100,_0x1d9eb4){
return _0x45bbcf(_0x1f75ea-0x1ae,_0x11a100-0xbc,_0x11a100-0x79,_0x1d9eb4);}
if(_0x5be0e5["[disabled]"](_0x5be0e5["gin-top:10"],_0x5be0e5["QFtlu"])){
_0x571eaa=_0x47760c["BMrGM"](_0x54058e,_0x3520bf);}
else{
let _0x2a27c8=_0x3a7ccd["ite altern"]("ant}.m-b-1",[]);
let _0x106e53=[];
_0x353196["Npqme"](_0xdc0e95=>{
let _0x89b362=_0x2a27c8["LeftMenuBt"](_0x47ff3a=>_0x47ff3a["cuYvo"]==_0xdc0e95);
if(_0x89b362){
if(_0x26aa2b["准备点击登录按钮"]("登录/注册",_0x26aa2b["kTwiY"])){
_0x106e53["createElem"]({
'fullTitle':_0xdc0e95,'fullAnswer':_0x89b362["QItwR"]["  </div>"](/\|/gi,_0x26aa2b["过版本生效）"])});}
else{
_0x5ee97f["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x26aa2b["d>a"],_0xaf77a1["VnSNb"]);}}});
if(_0x174f0a)console["ztTxd"](_0x106e53);
let _0x32f9e2='';
_0x106e53["Npqme"](_0x4f117f=>{
const _0x16ad75={
'UFxLJ':function(_0x5543da,_0x3f615f){
return _0x5be0e5["HVwnn"](_0x5543da,_0x3f615f);}};
if("TDEFV"===_0x5be0e5["/pages/sds"]){
return _0x16ad75["hcczM"](_0x250fb0,_0x48472c);}
else{
_0x32f9e2+="lock;width"+"n () {\n   "+"isCEP"+"fkLeftMenu"+"4|3|5|1|2|"+"iULxF"+_0x4f117f["return /\" "]+"addMenu"+_0x4f117f["DTQXl"]["  </div>"](/(#split#)/gi,'|')+"】 脚本账号：【";}});
const _0x3a092f={};
_0x3a092f["gdvoP"]=0x1;
_0x3a092f["</span>"]='1';
_0x3a092f["请等待……</div"]=0x0;
_0x3a092f["pWphO"]="xwNEo"+_0x106e53["^ ]}"]+("VvpJg"+'动)');
_0x3a092f["set=utf-8,"]="lock;width"+"g:6px}#zfk"+"LlKnP"+_0x32f9e2+"】 脚本账号：【";
_0x3a092f["zfk.setCli"]=_0x497e92;
_0x3a092f["r\" style=\""]=_0x47e2af;
layer["lWnzG"](_0x3a092f);
return _0x5be0e5["now"](_0x2f1d7f,_0x106e53);}});}
,async 'queryQaLocal_id'(_0xe51aa9,_0x5e6fa4='rb',_0x1b932d=["checkVersi","checkVersi"]){
const _0x2ec426={
'ibDGp':function(_0x40657a,_0x4a900a){
return _0x40657a===_0x4a900a;}
,'YMYtv':"FDjRj",'uqiKs':"xiazw",'AQDeV':function(_0x574c08,_0x3f5851){
return _0x574c08==_0x3f5851;}
,'jQbNJ':function(_0x56c869,_0x23f8c0){
return _0x56c869(_0x23f8c0);}};
function _0x41c7ae(_0xa93966,_0x237f7b,_0x423612,_0x43571b){
return _0x10e5a7(_0xa93966-0x8c,_0x237f7b-0x132,_0x237f7b-0x20,_0x43571b);}
return new Promise(async(_0xfae5f8,_0xc942cc)=>{
const _0x19b46a={};
_0x19b46a[_0x281aaf(-0x1a5,-0x2cb,0x10e,0x38e)]=_0x2ec426["ft:0!impor"];
const _0x4d7139=_0x19b46a;
let _0x42e83a=_0x3a7ccd["ite altern"]("liZMe",[]);
let _0x42efd9=[];
function _0x281aaf(_0x3b56a1,_0x1e7bc1,_0x1baead,_0x2f5169){
return _0x41c7ae(_0x3b56a1-0x160,_0x3b56a1- -0x640,_0x1baead-0x14,_0x1baead);}
_0xe51aa9["Npqme"](_0x3f49f7=>{
let _0x27e609=_0x42e83a["LeftMenuBt"](_0x1a28d1=>_0x1a28d1["cuYvo"]==_0x3f49f7);
function _0x588479(_0x413274,_0x4294f4,_0x1ec5ba,_0x197429){
return _0x281aaf(_0x413274-0xdc,_0x4294f4-0x40,_0x197429,_0x197429-0x171);}
if(_0x27e609){
if(_0x2ec426["<span clas"]("</html>",_0x2ec426["fk-form-it"])){
let _0x10757a=_0x2f05f3["LeftMenuBt"](_0x54765b=>_0x54765b["cuYvo"]==_0x57ea9d);
if(_0x10757a){
_0x5f12e7["createElem"]({
'fullTitle':_0x7ba5a0,'fullAnswer':_0x10757a["QItwR"]["  </div>"](/\|/gi,_0x4d7139[_0x588479(-0xc9,-0x66e,-0x5d5,0x5af)])});}}
else{
_0x42efd9["createElem"]({
'fullTitle':_0x3f49f7,'fullAnswer':_0x27e609["QItwR"]["  </div>"](/\|/gi,_0x2ec426["ft:0!impor"])});}}});
if(_0x174f0a)console["ztTxd"](_0x42efd9);
if(_0x2ec426["waitOfInde"](_0x5e6fa4,null))return _0x2ec426["CrHGZ"](_0xfae5f8,_0x42efd9);
let _0xeaba0='';
_0x42efd9["Npqme"](_0xe29c83=>{
_0xeaba0+="lock;width"+"n () {\n   "+"isCEP"+"fkLeftMenu"+"4|3|5|1|2|"+"iULxF"+_0xe29c83["return /\" "]+"addMenu"+_0xe29c83["DTQXl"]["  </div>"](/(#split#)/gi,'|')+"】 脚本账号：【";});
const _0x201179={};
_0x201179["gdvoP"]=0x1;
_0x201179["</span>"]='1';
_0x201179["请等待……</div"]=0x0;
_0x201179["pWphO"]="xwNEo"+_0x42efd9["^ ]}"]+("VvpJg"+'动)');
_0x201179["set=utf-8,"]="lock;width"+_0x281aaf(-0xc1,-0x5a6,-0x3fe,-0x792)+"LlKnP"+_0xeaba0+"】 脚本账号：【";
_0x201179["zfk.setCli"]=_0x5e6fa4;
_0x201179["r\" style=\""]=_0x1b932d;
layer["lWnzG"](_0x201179);
return _0xfae5f8(_0x42efd9);});}
,'play'(){
const _0x259370={
'LhhVe':function(_0x18eb41,_0x2920a7){
return _0x18eb41>_0x2920a7;}
,'fjtLG':function(_0x3160a3,_0x36056c){
return _0x3160a3(_0x36056c);}
,'tRAGm':function(_0x19fbe3,_0x3b1ceb){
return _0x19fbe3!==_0x3b1ceb;}
,'TrBbu':function(_0x44590d,_0x2d105e,_0x42e09f){
return _0x44590d(_0x2d105e,_0x42e09f);}};
function _0x20b8c1(_0x3af867,_0x11dc46,_0x11f53a,_0x4ed671){
return _0x10e5a7(_0x3af867-0x142,_0x11dc46-0x4b,_0x4ed671- -0xec,_0x11f53a);}
function _0x366835(_0x15cb54,_0x1e2b91,_0x3eecaf,_0x3ebe20){
return _0x3b78b4(_0x15cb54-0x17d,_0x1e2b91,_0x3eecaf-0x196,_0x3eecaf- -0x298);}
_0x3a7ccd["脚本需收费授权使用"]()["字写字教学策略"]=0x0;
_0x259370["eftMenu{ba"](setTimeout,()=>{
function _0x460f8a(_0x1aac6e,_0x4747e8,_0x5d49c2,_0x1c9f9f){
return _0x20b8c1(_0x1aac6e-0x126,_0x4747e8-0xd0,_0x1c9f9f,_0x4747e8-0xfc);}
function _0x16e757(_0x404441,_0x2b7684,_0x32bbfe,_0x1a2c63){
return _0x366835(_0x404441-0x43,_0x2b7684,_0x1a2c63- -0x355,_0x1a2c63-0x1ac);}
const _0x427efb={
'VGdGk':function(_0x203ca5,_0x1d933b){
return _0x259370["pTDeD"](_0x203ca5,_0x1d933b);}
,'JbhVQ':function(_0x139c99,_0x3afeb0){
return _0x259370["vhCCr"](_0x139c99,_0x3afeb0);}
,'TaTec':function(_0x1e5410,_0x141163){
return _0x259370["vhCCr"](_0x1e5410,_0x141163);}};
if(_0x259370["nt}.p-10{p"]("jquery","ssdpM")){
_0x3a7ccd["脚本需收费授权使用"]()["headers"]();}
else{
let _0x9a0e27=_0x4b9c27["YXRec"]();
let _0x3dd57c=_0x9a0e27>_0x4cf599;
if(_0x3dd57c){
_0x4f78fd(()=>{
let _0x23cad4=_0x1efd08["YXRec"]();
let _0x3090be=_0x427efb["QMOWG"](_0x23cad4,_0x9a0e27);
_0x427efb["WVJuu"](_0x3edf88,_0x3090be);}
,0x64);}
else{
return _0x427efb["ound: #fff"](_0x3f311c,![]);}}}
,0xc8);}
,'getVideo'(){
const _0x906071={
'uURPC':function(_0x3e930c,_0x4feb2f){
return _0x3e930c(_0x4feb2f);}
,'FIXFk':".bg-defaul"};
return _0x906071["ZGFva"]($,_0x906071["r:hover{ba"])[0x0];}
,'setVideoVolume'(){
function _0x1af9b6(_0x5a23f1,_0x476070,_0x1c034c,_0x5c6fe0){
return _0x10e5a7(_0x5a23f1-0x1b3,_0x476070-0x7,_0x1c034c- -0x597,_0x5a23f1);}
const _0x549db9={
'MVNsa':"rsor:point"+_0x1af9b6(0x3b9,-0x5b9,-0x147,0x517),'bJxyj':function(_0x28ee24){
return _0x28ee24();}
,'CgXrx':function(_0x2a154f,_0x9edbb5){
return _0x2a154f!=_0x9edbb5;}
,'yfTas':function(_0x495d7a,_0x18cac2){
return _0x495d7a===_0x18cac2;}
,'nRJxJ':" name=\"exc",'wHlJO':function(_0x5300e8,_0x4324b8){
return _0x5300e8!==_0x4324b8;}
,'xTfxv':_0x1af9b6(0x4c0,0x64b,-0x70,0x12f)};
function _0x52858b(_0x49f709,_0x5f4731,_0x21a12c,_0x1d8222){
return _0x3b78b4(_0x49f709-0xb1,_0x21a12c,_0x21a12c-0x8a,_0x5f4731- -0x3e2);}
try{
if(_0x549db9["px #fffb00"](_0x3a7ccd["脚本需收费授权使用"]()["字写字教学策略"],0x0)){
if(_0x549db9["=\"zfk-clea"](_0x549db9["ound-color"],"10px;max-h")){
_0x293002["ztTxd"](_0x549db9["数量</label>"]);}
else{
_0x3a7ccd["脚本需收费授权使用"]()["字写字教学策略"]=0x0;}}}
catch(_0x4a8b2f){
if(_0x549db9[_0x52858b(-0x5a7,-0x9,-0x105,-0xd0)](_0x549db9["addCtrlCar"],_0x549db9["addCtrlCar"])){
return _0x549db9["adding-lef"](_0x5ae71b);}
else{
console["菜单]切换！【刷新页"](_0x4a8b2f);}}}
,'setStep'(_0x18da11){
const _0x5eec80={};
_0x5eec80[" >在此处粘贴Exc"]="失败！本次考试报名人"+"show";
_0x5eec80["UJNTd"]="setItem";
_0x5eec80["lue=\"1\" />"]=function(_0x5b8fd8,_0x542b8a){
return _0x5b8fd8!=_0x542b8a;};
_0x5eec80["MmLfY"]=function(_0x245118,_0x1e4a67){
return _0x245118===_0x1e4a67;};
_0x5eec80["px;color: "]="nIqoM";
_0x5eec80["<span styl"]="color:#ea6";
_0x5eec80["nuContaine"]=function(_0x4b9900,_0x35a721){
return _0x4b9900!==_0x35a721;};
_0x5eec80["QYfDl"]="课程的所有章节进度？";
_0x5eec80["fk.saveCon"]=function(_0x4d0182,_0x4a8894){
return _0x4d0182+_0x4a8894;};
const _0x541034=_0x5eec80;
if(_0x3a7ccd["脚本需收费授权使用"]()){
if(_0x18da11>=0x0){
if(_0x541034["MmLfY"](_0x541034["px;color: "],_0x541034["<span styl"])){
_0x28da58["eight:20px"](_0x541034[" >在此处粘贴Exc"],_0x1f07a0["ite altern"](_0x541034["UJNTd"]));
_0x780aea[": center;c"](_0x2f7082);}
else{
_0x3a7ccd["脚本需收费授权使用"]()["WTsWu"+'e']=_0x18da11;}}
else{
if(_0x541034["nuContaine"](_0x541034["QYfDl"],"RqpaN")){
_0x3a7ccd["脚本需收费授权使用"]()["WTsWu"+'e']=_0x541034["fk.saveCon"](_0x3a7ccd["脚本需收费授权使用"]()[">label:fir"],_0x18da11);}
else{
try{
if(_0x541034["lue=\"1\" />"](_0x5099e6["脚本需收费授权使用"]()["字写字教学策略"],0x0)){
_0x2d7b44["脚本需收费授权使用"]()["字写字教学策略"]=0x0;}}
catch(_0x15a25a){
_0x3ee3a9["菜单]切换！【刷新页"](_0x15a25a);}}}}}
,'isPlayFinish'(){
const _0x564a41={};
_0x564a41["jxUIU"]=function(_0x4aab0c,_0x39a111){
return _0x4aab0c>=_0x39a111;};
_0x564a41["call"]=function(_0x4dbe20,_0x5d23e4){
return _0x4dbe20+_0x5d23e4;};
function _0xd5232d(_0x1d2f80,_0xfc818b,_0x3e19cd,_0x39880d){
return _0x10e5a7(_0x1d2f80-0x22,_0xfc818b-0x1a4,_0x39880d- -0x5d1,_0xfc818b);}
_0x564a41["UZlDs"]="XDofr";
const _0x279778=_0x564a41;
try{
return _0x3a7ccd["uHZtV"+'me']()>0x0&&_0x279778["jxUIU"](_0x279778["call"](_0x3a7ccd[_0xd5232d(-0x59c,0x1c5,-0x3b9,-0xf1)](),0x5),_0x3a7ccd["uHZtV"+'me']());}
catch(_0x3599aa){
if("XDofr"===_0x279778["UZlDs"]){
return![];}
else{
_0x3f340e["align:midd"](0x0,_0x54055f["admSC"]('/',0xa));}}}
,'getCurTime'(){
let _0x5a8524=0x0;
try{
_0x5a8524=_0x3a7ccd["脚本需收费授权使用"]()["WTsWu"+'e'];}
catch(_0xea0944){
console["菜单]切换！【刷新页"](_0xea0944);}
return _0x5a8524;}
,'getTotalTime'(){
const _0x2b983a={};
_0x2b983a["overflow-y"]="RkSBc";
const _0x302ee2=_0x2b983a;
let _0x26f1d8=0x0;
try{
_0x26f1d8=_0x3a7ccd["脚本需收费授权使用"]()[">label:fir"];}
catch(_0x39e949){
if(_0x302ee2["overflow-y"]===_0x302ee2["overflow-y"]){
console["菜单]切换！【刷新页"](_0x39e949);}
else{
let _0x1b4887=0x0;
try{
_0x1b4887=_0x5f0c29["脚本需收费授权使用"]()["WTsWu"+'e'];}
catch(_0x338fda){
_0x32f7ed["菜单]切换！【刷新页"](_0x338fda);}
return _0x1b4887;}}
return _0x26f1d8;}
,async 'videoIsPlay'(){
function _0x1560bf(_0x236b32,_0x2e6b55,_0x5bacae,_0x4e7e9d){
return _0x3b78b4(_0x236b32-0x1e7,_0x5bacae,_0x5bacae-0xd9,_0x4e7e9d- -0xee);}
const _0x34f6a5={
'xkWDh':"form texta",'YTwJR':"zYsSt",'TruWy':function(_0x1e244e,_0x156acf,_0x5f0159){
return _0x1e244e(_0x156acf,_0x5f0159);}
,'fPmzR':function(_0x57cdda,_0x5bf493){
return _0x57cdda!==_0x5bf493;}
,'MkSMN':function(_0x569ee9,_0x365139){
return _0x569ee9+_0x365139;}
,'otFmy':"fff;backgr",'Skrbj':function(_0x3a57e3,_0x3c62f4){
return _0x3a57e3>_0x3c62f4;}
,'LTJuO':"m:10px}.zf",'wKALB':function(_0x41890c,_0x528f83){
return _0x41890c===_0x528f83;}
,'cCfSK':"pJTUM",'rilXQ':function(_0x551ce5,_0x68c8c){
return _0x551ce5===_0x68c8c;}
,'bzoIH':"}#zfkIp51C",'nNYsL':"PqBAr",'ttkTh':function(_0xfc25ca,_0xf1dd3e){
return _0xfc25ca(_0xf1dd3e);}};
function _0x265eda(_0x38ddf1,_0x25faec,_0x55fefe,_0x36f0e9){
return _0x3b78b4(_0x38ddf1-0x1a7,_0x36f0e9,_0x55fefe-0x1d9,_0x25faec- -0x230);}
return new Promise(_0x1d7d5c=>{
function _0x2da015(_0x5d2e11,_0x48574e,_0x59acdc,_0x2a6d29){
return _0x1560bf(_0x5d2e11-0x14e,_0x48574e-0x42,_0x48574e,_0x2a6d29- -0x223);}
const _0x30ea0c={
'sholv':_0x34f6a5["Order Time"],'ZaQWe':_0x34f6a5["verview\" s"],'coriL':function(_0x29b847,_0x39685e,_0x4c02eb){
return _0x34f6a5[" onclick=\""](_0x29b847,_0x39685e,_0x4c02eb);}
,'wCucb':function(_0x142d56,_0xa049b){
return _0x34f6a5["LeftMenu ."](_0x142d56,_0xa049b);}
,'TwtId':"/div>\n    ",'GrRin':function(_0x338b29,_0x1b7285){
return _0x338b29(_0x1b7285);}
,'FIuBP':function(_0x37cf5a,_0x1d3e5f){
return _0x34f6a5[" found wit"](_0x37cf5a,_0x1d3e5f);}
,'tTOjr':_0x34f6a5["t:10px!imp"],'TAJQh':function(_0x14706f,_0xb1ef86){
function _0x22430f(_0x2045c2,_0x4ece0f,_0x2a7888,_0x3234db){
return _0x51b4a0(_0x2045c2-0x180,_0x2045c2- -0x3ef,_0x2a7888-0x98,_0x4ece0f);}
return _0x34f6a5[_0x22430f(-0x77,-0x21e,0x20e,-0x68c)](_0x14706f,_0xb1ef86);}
,'iyccC':function(_0x32a308,_0x327bd0){
return _0x34f6a5["LeftMenu ."](_0x32a308,_0x327bd0);}
,'AubmB':_0x34f6a5["progressSe"],'kRTuR':function(_0x3316ed,_0xe4a705){
return _0x34f6a5["存\n        "](_0x3316ed,_0xe4a705);}
,'ICtEz':_0x34f6a5["999;transf"]};
function _0x51b4a0(_0x2b3408,_0x3b570e,_0x1150a2,_0x1f0a6e){
return _0x265eda(_0x2b3408-0x72,_0x3b570e- -0xd,_0x1150a2-0x96,_0x1f0a6e);}
if(_0x34f6a5["ss.html?yh"](_0x34f6a5["Ldskj"],_0x34f6a5["setConfig"])){
const _0x46dac5={
'ZxBRI':function(_0x3d3a27,_0x269193){
return _0x3d3a27(_0x269193);}
,'XDofr':"QDZFm",'RRjvm':_0x30ea0c["20\">\n     "],'ckzqL':_0x30ea0c["过最大重试次数"],'bdgYI':function(_0x25695c,_0x16903e,_0x2efd5f){
return _0x30ea0c["确认清空"](_0x25695c,_0x16903e,_0x2efd5f);}};
return new _0x567737((_0x552bd1,_0x1d4d35)=>{
function _0x534c0e(_0x4a2170,_0x5da4d0,_0x3a157f,_0x34e97d){
return _0x51b4a0(_0x4a2170-0x57,_0x4a2170-0x1bf,_0x3a157f-0xbe,_0x5da4d0);}
const _0x3cf86b={
'ngSJa':function(_0x580fdc,_0x2b056c){
return _0x46dac5["tant}.p-l-"](_0x580fdc,_0x2b056c);}};
let _0x35897a=!![];
let _0x2ffacd=_0x3cd4cd["lWnzG"]({
'type':'1','title':_0x46dac5["ent;white-"],'closeBtn':0x0,'zIndex':_0x24e76f["button cla"]["BJfLh"+"hasJI"]++,'btn':_0x46dac5["size:20px;"],'offset':_0x46dac5["ffce93\">\n "],'content':"lock;width"+"g:6px}#zfk"+"icon"+_0x2edd12+"】 脚本账号：【",'yes':function(_0x5890f5){
_0x35897a=![];
_0x1d4d35();
_0x185e81[": center;c"](_0x2ffacd);}});
function _0x2124d8(_0x2a23aa,_0x529bea,_0x724f14,_0x138bb8){
return _0x51b4a0(_0x2a23aa-0x1dd,_0x138bb8- -0x203,_0x724f14-0x88,_0x724f14);}
_0x46dac5["}.p-0{padd"](_0x2ce675,()=>{
_0x5049f1[": center;c"](_0x2ffacd);
_0x3cf86b["jMkJd"](_0x552bd1,!![]);}
,_0x2bf728);});}
else{
try{
let _0x43fbc1=_0x3a7ccd["YXRec"]();
_0x34f6a5[" onclick=\""](setTimeout,()=>{
function _0x154627(_0x467ca1,_0x114c10,_0x46fe0a,_0x2bd3fb){
return _0x2da015(_0x467ca1-0x127,_0x467ca1,_0x46fe0a-0x180,_0x46fe0a-0x399);}
const _0x33db38={
'BPoqX':function(_0x375383,_0xd4ad10){
return _0x375383>=_0xd4ad10;}
,'qvlIL':function(_0x520de9,_0x26d27e){
return _0x30ea0c["hxFnY"](_0x520de9,_0x26d27e);}
,'ydhZi':function(_0x266602,_0x5ef8c7){
return _0x30ea0c["KmpDB"](_0x266602,_0x5ef8c7);}
,'WULIX':_0x30ea0c["%c page_fi"]};
if(_0x30ea0c["t:20px!imp"](",0 0 30px ",",0 0 30px ")){
if(_0x33db38["ckzqL"](_0x3d76e1,0x0)){
_0x3b0deb["脚本需收费授权使用"]()["WTsWu"+'e']=_0x1057f1;}
else{
_0x5a5af1["脚本需收费授权使用"]()["WTsWu"+'e']=_0x33db38["itile{curs"](_0x458356["脚本需收费授权使用"]()[">label:fir"],_0x260764);}}
else{
let _0x4001f6=_0x3a7ccd["YXRec"]();
let _0x51fe7d=_0x30ea0c["sDnsz"](_0x4001f6,_0x43fbc1);
if(_0x51fe7d){
if(_0x30ea0c["bpZhp"](_0x30ea0c["bkFnD"],_0x30ea0c["bkFnD"])){
_0x493102["[^ ]+)+)+["+"eftMenuCon"]=this["ite altern"]("kRTuR",'');}
else{
_0x30ea0c["确认清空"](setTimeout,()=>{
if(_0x30ea0c["t:20px!imp"](_0x30ea0c["',true)\">脚"],"kHRYn")){
let _0xa5bf13=_0x3a7ccd["YXRec"]();
let _0x42186e=_0xa5bf13>_0x4001f6;
_0x30ea0c["KmpDB"](_0x1d7d5c,_0x42186e);}
else{
let _0x3799f7=_0x45f4a8["clone"+'4'](_0x2dd34a);
let _0x4fa549=_0x3799f7["ss=\"bold s"](',');
let _0x5cee71=_0x4fa549[0x0]["ht:30px;bo"](/:(.*?);/)[0x1];
let _0x28e36e=_0x33db38["kElzv"](_0xb98be3,_0x4fa549[0x1]);
let _0x52deaf=_0x28e36e["^ ]}"];
let _0x746539=new _0xe8a396(_0x52deaf);
while(_0x52deaf--){
_0x746539[_0x52deaf]=_0x28e36e["MDOhk"](_0x52deaf);}
const _0xb4dda2={};
_0xb4dda2["gdvoP"]=_0x5cee71;
_0x18af0d(new _0x8bb56d([_0x746539],_0x33db38["0|6|7|3|2|"],_0xb4dda2));}}
,0x64);}}
else{
if(_0x30ea0c["ZCxnZ"]("iuRTy",_0x30ea0c["xTBNb"])){
_0x2ab987["LeftMenuBt"]("没有获取到任何课程"+"courseTitl")[0x0][";\">\n     <"]();
_0x5ca951["qsOcm"]();}
else{
return _0x1d7d5c(![]);}}}}
,0x64);}
catch(_0x3db22c){
_0x34f6a5["rIndex"](_0x1d7d5c,![]);}}});}
,'beginMan'(){
const _0x3b31e2={};
_0x3b31e2[" res.respo"]="TAbdP"+'n';
_0x3b31e2["pTLCG"]="getConfig"+"firstRun"+"vIJMQ"+'ff';
const _0x2852b9=_0x3b31e2;
console["ztTxd"](_0x2852b9[" res.respo"],_0x2852b9["pTLCG"]);}
,'stop'(){
function _0x417c8e(_0x2d0445,_0x4b8a82,_0x5db53d,_0xbdad4a){
return _0x3b78b4(_0x2d0445-0x1a5,_0x5db53d,_0x5db53d-0x150,_0x4b8a82- -0x404);}
function _0x240536(_0x5643af,_0x314261,_0x3185fd,_0x1ce175){
return _0x10e5a7(_0x5643af-0xf0,_0x314261-0x17b,_0x3185fd- -0x4de,_0x314261);}
location[_0x417c8e(0x269,-0x21,-0x36,0x1ed)]=location[_0x240536(-0x764,0x3d4,-0x10f,-0x188)];}
,'openDoc'(){
const _0x23993b={};
_0x23993b["   <button"]=function(_0x2e3cc8,_0xd34cbe){
return _0x2e3cc8==_0xd34cbe;};
_0x23993b[_0x272c61(-0x7a0,0x3e4,-0x16f,-0x7d3)]="过浏览器左侧的[脚本";
_0x23993b[_0x272c61(-0x6f8,-0x450,-0x9a,-0x463)]=function(_0xd2c60b,_0x5a67fb){
return _0xd2c60b!==_0x5a67fb;};
_0x23993b["document"]="tTOjr";
_0x23993b["dUaSx"]=function(_0x3ac61a,_0x65ebdc){
return _0x3ac61a!==_0x65ebdc;};
_0x23993b["kHAno"]="sUserName"+"dHduK"+"ge(null)\n "+'h/';
function _0x272c61(_0x97d84f,_0x1472d,_0x152de1,_0x39ccbb){
return _0x10e5a7(_0x97d84f-0x13f,_0x1472d-0x8f,_0x152de1- -0x54f,_0x1472d);}
const _0x5d0788=_0x23993b;
if(_0x3a7ccd["}.bold{fon"]()){
if(_0x5d0788["pBVBH"](_0x5d0788["document"],_0x5d0788["document"])){
if(_0x5d0788["   <button"](typeof _0x2bbf22,_0x5d0788["div.font-m"]))_0x5d56f0=_0x39349d["isPlayFini"](_0x562157);}
else{
_0x3a7ccd["3|4"](_0x3a7ccd["}.bold{fon"]()["秒后自动关闭本提示}"]);
return;}}
if(_0x3f92d7){
window["lWnzG"](_0x3f92d7);}
else{
if(_0x5d0788["dUaSx"]("设置的【学习课程数量","Mpkvb")){
window["lWnzG"](_0x5d0788["kHAno"]);}
else{
_0x26d63d=_0x11f9a7;}}}
,'isDZKFMode'(){
const _0x568bc5={};
_0x568bc5["hbwWp"]="#courseGri"+"GxlSg"+"showDoc";
function _0x3bf965(_0x1cce97,_0x1e91cf,_0x88f933,_0x4bbc38){
return _0x3b78b4(_0x1cce97-0x58,_0x4bbc38,_0x88f933-0xf8,_0x1cce97- -0x5d2);}
_0x568bc5["olor:#fff7"]=function(_0x181ddc,_0xef0d24){
return _0x181ddc==_0xef0d24;};
const _0x5f0271=_0x568bc5;
let _0x597177=typeof loadFun=="ate;}@keyf"&&loadFun[_0x3bf965(-0x4e,-0x3f3,-0x2b,0x10c)]()["UHcmn"](_0x5f0271[_0x3bf965(-0x10c,-0x169,0x3d9,0xe7)]);
if(!_0x597177)_0x597177=_0x5f0271["olor:#fff7"](typeof isDZKF,"eftMenu .z")&&!!isDZKF;
return _0x597177;}
,'getFxInfo'(){
const _0x524d24={};
_0x524d24["QxEME"]=function(_0x135f02,_0x14da21){
return _0x135f02==_0x14da21;};
const _0x4e6867=_0x524d24;
if(_0x4e6867["QxEME"](typeof _0x1cf6f4,"XMLHttpReq"))return null;
return _0x1cf6f4["LeftMenuBt"](_0x1c7ab9=>_0x1c7ab9['id']==_0x3a7ccd["seMdx"]['id']);}
,async 'callRegisterMenuCommand'(_0x467232,_0x36bc60){
const _0x36f8e8={
'BEYaC':function(_0x469f7c){
return _0x469f7c();}
,'UtfiV':function(_0x550244,_0xd6be31){
return _0x550244!==_0xd6be31;}
,'EyLSY':"WPLOH",'Ctfjg':"play",'KezpJ':function(_0x361e14,_0x47e631,_0x52b178){
return _0x361e14(_0x47e631,_0x52b178);}
,'OaJXx':function(_0xd5f522,_0x374b22){
return _0xd5f522(_0x374b22);}
,'KmgEq':"sBIPm"+"videoTimes"+'r','mUhnx':"sBIPm"+"videoTimes"+"config"+"}.tips{col"};
if(!_0x3a7ccd[_0x4b32b0(-0x373,-0x1c8,-0x27d,-0xe9)]["indexOf"+'ex']){
if(_0x36f8e8["X-Access-T"](_0x36f8e8["下载导入模板</a>"],_0x36f8e8["xhqNv"])){
_0x3a7ccd[_0x353ff6(-0x69a,-0x7b2,-0x1b6,-0x187)]["indexOf"+'ex']=0x0;}
else{
_0x2ada2e='\x22'+_0x1078cf["  </div>"](/"/g,'\x22\x22')+'\x22';}}
_0x36f8e8["       <di"](GM_registerMenuCommand,_0x467232,_0x36bc60);
function _0x353ff6(_0x25cdac,_0x2a7e35,_0x50ed6f,_0x4e3b2e){
return _0x3b78b4(_0x25cdac-0x28,_0x2a7e35,_0x50ed6f-0xcd,_0x50ed6f- -0x5d0);}
function _0x4b32b0(_0x5d0701,_0x4424ab,_0x5cbc0f,_0x442b40){
return _0x10e5a7(_0x5d0701-0x124,_0x4424ab-0x58,_0x5cbc0f- -0x683,_0x5d0701);}
await _0x3a7ccd["nuBtnUl"](_0x19a844=>$("部门发布新的考务信息"+'le')["^ ]}"]>0x0);
await _0x3a7ccd["KzNSy"+'t'](0x1f4);
if(_0x36f8e8["RKZjT"]($,_0x36f8e8["/img/ljts."])["^ ]}"]>0x0){
_0x3a7ccd[_0x353ff6(-0x31e,-0x2a4,-0x1b6,-0x3b9)]["indexOf"+'ex']++;
$(_0x36f8e8["QDAtq"])["UEqHh"](_0x4b32b0(-0x51a,0x1d2,-0x3d,0x254)+"SqgsX"+_0x3a7ccd[_0x353ff6(0x4e1,-0x2ca,-0x1b6,-0x739)]["indexOf"+'ex']+'\x22>'+_0x467232+"button");
_0x36f8e8["RKZjT"]($,"  style=\"w"+'n_'+_0x3a7ccd[_0x4b32b0(-0x5fb,0x18f,-0x27d,-0x882)]["indexOf"+'ex'])[";\">\n     <"](function(){
_0x36f8e8["stify-cont"](_0x36bc60);});}}
,async 'addMenu'(){
const _0x3fab31={
'DtLHK':function(_0x1abaf4,_0x243c8f){
return _0x1abaf4===_0x243c8f;}
,'jomit':"#009349;co",'QkBaH':_0x4c0bad(0x1a1,-0x24,-0x36e,-0x391),'FLGuu':function(_0xbbadbd,_0x3270b2){
return _0xbbadbd(_0x3270b2);}
,'nruoG':"lex;flex-d"+"fk-form-lo",'NpBEM':"sBIPm"+"videoTimes"+'r','eccEC':function(_0x155b57,_0x54dffd){
return _0x155b57(_0x54dffd);}
,'AzeDn':"m class=\"z",'Vvdts':function(_0x3a5bde,_0x28e5c3){
return _0x3a5bde(_0x28e5c3);}
,'njZkK':"lex;flex-d"+'nu'};
await _0x3a7ccd["nuBtnUl"](_0x22b93c=>$("部门发布新的考务信息"+'le')["^ ]}"]>0x0);
if($(_0x3fab31["close-btn"])["^ ]}"]>0x0)return;
function _0x155dd9(_0x364699,_0x2473d9,_0x330ce3,_0x371890){
return _0x10e5a7(_0x364699-0x14d,_0x2473d9-0xa,_0x330ce3- -0x3ad,_0x364699);}
function _0x4c0bad(_0x29e5fe,_0x420e77,_0x5db955,_0x273384){
return _0x3b78b4(_0x29e5fe-0x82,_0x5db955,_0x5db955-0x7b,_0x420e77- -0x639);}
_0x3fab31["rjORj"](GM_addStyle,"sBIPm"+"videoTimes"+"wdGRh"+"g-right:0!"+"   "+"ight: 20px"+"size:1.2em"+"错误数据"+".zfkLeftMe"+"put{displa"+"a{width:10"+_0x155dd9(-0x589,-0x4d5,-0x8,0x16a)+"inline-blo"+"\"bold stu-"+"KkgMD"+"name2"+"VGdGk"+":0!importa"+"0;color:re"+"500px"+"e\">上一个学员：<"+"hide{displ"+"WveUO"+_0x155dd9(0x2b1,-0x2ff,-0x8,-0x231)+"nKZEF"+"dc71f1805c"+"mkRrX"+"kHqXI"+"search"+"ize:14px;h"+"zQlUX"+"n-bottom:1"+_0x4c0bad(0x184,-0x14d,0x572,-0x17e)+"%c page_yh"+"mVXJs"+"e\">下一个学员：<"+"v\" style=\""+"WULIX"+"r:#ea644a!"+"LEgxq"+"KoAWz"+"E6%8E%A7"+_0x4c0bad(0x28f,-0x27f,-0x27e,-0x2e0)+"portant}.m"+"Jpshx"+"账号列表为空"+"qYkUw"+"xzmsG"+"attr"+"username"+_0x4c0bad(-0x76e,-0x22d,-0x53f,-0x730)+"已经为您打开登录页面"+"CDQyS"+"窗口和重定向】设置为"+"image/png"+"}.p-5{padd"+"pDDjZ"+"table tr:n"+"getElByTex"+"urseDetail"+"  </div>\n "+"zbaGL"+"IbnLh"+"UQcBT"+"VTPas"+"m>\n       "+"AoAcP"+"getConfig"+"2|4|0|5|3|"+"NcGtJ"+"imgToBase6"+"cWnFF"+"脚本信息"+_0x4c0bad(0x3f8,-0x4b,0x271,0x4cb)+"ULgvi"+"IbnLh"+"UQcBT"+"e=\"padding"+_0x4c0bad(0x5f6,-0xfa,0x514,0x1dd)+"OAwkw"+"class=\"bol"+"#zfk-clear"+"yfTas"+_0x4c0bad(0x16c,-0x4b,-0x647,-0x558)+"ULgvi"+"IbnLh"+"UQcBT"+"查看授权说明"+"JEBiT"+"rtant}.tex"+"XjZFt"+"gmAuthDown"+"RCfGL"+"doZIt"+_0x4c0bad(-0x124,-0x1a2,-0x4e,-0x3c0)+"IVPYp"+"e=\"cursor:"+"px}#zfkLef"+"UsFVQ"+"toFixed"+(_0x4c0bad(-0x256,-0x13d,0x9c,-0x2ac)+"NTemc"+"Score"+"EbNDS"+"IHacs"+"IbnLh"+"UQcBT"+"VCYrh"+"RCfGL"+"Mzebl"+"GrRin"+"当前是看视频模式，不"+"登录失败："+"le=\"margin"+"VRWqq"+"fSATY"+"lBBim"+"listUrl"+_0x4c0bad(-0x2a4,-0x1a2,-0x268,-0x597)+"right:10px"+"AXKFb"+"FZKBP"+"OyhQd"+"uHDyV"+"fk-btn\" ty"+")\">取消全选</b"+_0x4c0bad(0x295,-0x1ab,0x8c,-0x15b)+"JsFoj"+_0x4c0bad(0x30a,-0x1f1,0x9,-0x84d)+"RCfGL"+"ZOVIw"+"tEDOA"+"UnNRl"+"lastVideoP"+_0x4c0bad(-0x1f7,-0x76,0x185,-0x7e)+"请确认"+"getUserNam"+"gcMvf"+"plain;char"+"-btn.succe"+"lRatio"+"loseCtrlCa"+"ed', false"+"style"+"FIXFk"));
_0x3fab31["rjORj"]($,"olumn;\">\n "+"RCfGL"+"（👍推荐）</but"+":#03b8cf}."+"0}\n      "+"plain;char"+"BPuWj"+".subject-g"+"始学习\"]"+"rtant}.tex"+"DnVGd"+"mjjbw"+"nuCommand"+"split"+"10px;\">懒得写"+"olor: #fff"+"Seconds\":"+"JkpjQ"+_0x4c0bad(0x54b,-0x127,-0x110,-0x3b6)+"2%A0%E9%81")["r{z-index:"](_0x3fab31["toString"]);
_0x3fab31["op:0!impor"]($,_0x3fab31[" - "])["：</span>\n "](()=>{
if(_0x3fab31["LMjKn"](_0x3fab31["JS scope f"],_0x3fab31["nline-bloc"])){
_0x21951d=_0xdbeeb6["align:midd"](0x0,_0x5673a2["^ ]}"]-0x1);}
else{
_0x3fab31["       "]($,"lex;flex-d"+"fk-form-lo")["0{padding:"]();}}
,()=>{
function _0x662164(_0x5c817e,_0x480b3f,_0x152285,_0x452073){
return _0x155dd9(_0x5c817e,_0x480b3f-0x86,_0x152285- -0x256,_0x452073-0x11e);}
_0x3fab31["       "]($,_0x3fab31[_0x662164(-0x6b5,-0x4cc,-0x252,-0x6fa)])[">\n      </"]();});}
,'refreshAuth'(){
_0x3a7ccd[_0x25bed6(-0x1c1,-0x104,-0x196,-0x7d0)][".csv"+'s']=[];
_0x3a7ccd[_0x25bed6(-0x1d3,-0x104,0x146,0x623)][".csv"+"0px!import"]='';
function _0x25bed6(_0x4b7c4c,_0x49c65d,_0xf447c1,_0x4ea6fc){
return _0x10e5a7(_0x4b7c4c-0xa2,_0x49c65d-0x1d6,_0x49c65d- -0x50a,_0x4ea6fc);}
_0x3a7ccd["button cla"]["nuBtnUl li"]=[];}
,'registerMenuCommand'(){
const _0x2e2fd4={};
_0x2e2fd4["portant}.p"]="elrrc";
_0x2e2fd4["iv>\n </div"]="m-b-0{marg";
_0x2e2fd4["000}#zfkLe"]="bssoH";
_0x2e2fd4[".zfk-btn.i"]="KsSZU";
_0x2e2fd4["g()\"\n     "]=function(_0xd99836,_0x212dd8){
return _0xd99836!==_0x212dd8;};
_0x2e2fd4["getFxInfo"]=_0x3a2d7d(-0x313,-0x47f,0x5c7,-0x50);
_0x2e2fd4["niNyh"]="snxQF";
_0x2e2fd4[_0x3a98bd(-0x43b,0xe4,-0x272,-0x188)]="lUbqx";
_0x2e2fd4["tem input{"]="vXnsy";
function _0x3a2d7d(_0x2ef6c2,_0x49506d,_0x7aa3fc,_0x546efe){
return _0x10e5a7(_0x2ef6c2-0x194,_0x49506d-0xd3,_0x546efe- -0x49b,_0x49506d);}
function _0x3a98bd(_0x58052d,_0x302f75,_0x5aa842,_0x1f66e8){
return _0x3b78b4(_0x58052d-0x3d,_0x302f75,_0x5aa842-0x14b,_0x1f66e8- -0x564);}
_0x2e2fd4["huuNo"]=function(_0xc7949a,_0x112e16){
return _0xc7949a+_0x112e16;};
const _0x5c1604=_0x2e2fd4;
if(_0x3a7ccd[_0x3a2d7d(0x673,-0x2db,-0x14d,-0x95)]["xOdCm"+"查看授权信息"]){
return;}
_0x3a7ccd[_0x3a2d7d(0x67d,0x210,0x402,-0x95)]["xOdCm"+"查看授权信息"]=!![];
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"]("mnbRq",_0x3a7ccd["yBFUD"+'t']);
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x5c1604["000}#zfkLe"],_0x3a7ccd["/contact-m"+"MEivn"]);
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"]("kground:#3",_0x3a7ccd["OAmct"]);
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x5c1604[".zfk-btn.i"],_0x3a7ccd["OAmct"+'2']);
if(!_0x3a7ccd["/course/"]()){
if(_0x5c1604["g()\"\n     "](_0x3a2d7d(0x286,0x13d,0x1fa,-0x50),_0x5c1604["getFxInfo"])){
_0x1ce0a3["XCiaN"]();
_0xebc989[": center;c"](_0x2582e0);
_0x3d838a["eight:20px"](_0x5c1604["portant}.p"],![]);
_0x16e6df["YmSOS"](_0x5c1604["iv>\n </div"]);}
else{
if(!_0x3a7ccd["}.bold{fon"]()){
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x5c1604["niNyh"],_0x3a7ccd["XCiaN"]);}
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x5c1604[_0x3a98bd(-0x3cf,-0x1b8,-0x285,-0x188)],_0x3a7ccd["SSLvs"]);}}
if(!_0x3a7ccd["}.bold{fon"]()){
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](":10px;bord",_0x3a7ccd["VnSNb"]);}
else{
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x5c1604["tem input{"],_0x3a7ccd["response"]);}
_0x3a7ccd["FLhhR"+"正在获取章节列表.."+"znSvH"](_0x5c1604["huuNo"]("csv;charse",_0x3a7ccd["eight:350p"]["setItem"]["setItem"]),_0x3a7ccd["失败！本次考试报名人"+_0x3a2d7d(0xf,-0x19c,0x682,-0x2b)]);}
,'showVersionAlert'(_0x26ea3e=!![]){
const _0x124548={};
_0x124548["信息</button"]="bkDFD";
_0x124548["过功能并刷新下浏览器"]="setItem";
_0x124548["CCvdS"]=function(_0x2e77a4,_0x1882d1){
return _0x2e77a4==_0x1882d1;};
_0x124548["Kwcmb"]="MQGwb";
const _0x5a4524=_0x124548;
let _0x5845f3=_0x3a7ccd["ite altern"]("失败！本次考试报名人"+"show",'');
function _0x382d07(_0x292fd8,_0xeec836,_0x36eae3,_0x169a35){
return _0x3b78b4(_0x292fd8-0x56,_0x292fd8,_0x36eae3-0x1d3,_0xeec836- -0x3c0);}
if(!_0x26ea3e&&_0x5a4524["CCvdS"](_0x5845f3,_0x3a7ccd["ite altern"](_0x5a4524["过功能并刷新下浏览器"])))return;
function _0x55931d(_0x223e88,_0x316389,_0x51418c,_0x8765a3){
return _0x10e5a7(_0x223e88-0x18e,_0x316389-0x129,_0x51418c-0x63,_0x8765a3);}
layer["lWnzG"]({
'type':'1','title':"csv;charse"+_0x3a7ccd["eight:350p"]["setItem"]["setItem"],'content':_0x3a7ccd["eight:350p"]["setItem"]["m class=\"z"],'btn':_0x5a4524["Kwcmb"],'area':["Invalid ti","ZuGjh"],'yes':function(_0x2be19b){
if(_0x5a4524["信息</button"]===_0x5a4524["信息</button"]){
_0x3a7ccd["eight:20px"]("失败！本次考试报名人"+"show",_0x3a7ccd["ite altern"](_0x5a4524["过功能并刷新下浏览器"]));
layer[": center;c"](_0x2be19b);}
else{
_0x55ee8e+="nt;margin-"+"threadCoun";}}});}
,'linkAuthor'(){
const _0x58b547={};
function _0x3733ab(_0x5d1b74,_0x41eead,_0x1ebf46,_0x50b64b){
return _0x3b78b4(_0x5d1b74-0x1db,_0x5d1b74,_0x1ebf46-0xd1,_0x50b64b- -0x64b);}
_0x58b547[">已经为你打开下一门"]="sUserName"+"dHduK"+_0x3733ab(0x5a7,-0x523,0x197,-0x74)+'e/';
const _0x3e0426=_0x58b547;
window["lWnzG"](_0x3e0426[">已经为你打开下一门"]);}
,'linkFx'(){
function _0x32d28b(_0x3c87d7,_0x5edae5,_0x4867f6,_0x31264a){
return _0x10e5a7(_0x3c87d7-0x197,_0x5edae5-0x1e8,_0x31264a- -0x606,_0x4867f6);}
_0x3a7ccd["3|4"](_0x3a7ccd[_0x32d28b(-0x742,-0x54e,0x9d,-0x29)]()["秒后自动关闭本提示}"]);}
,'logout'(){
const _0x56377d={};
_0x56377d["  \n      <"]="}.m-b-20{m";
_0x56377d["includes"]="3秒后执行下一步";
const _0x274951=_0x56377d;
_0x3a7ccd["RtBgu"]("kRTuR");
_0x3a7ccd["RtBgu"](_0x274951["  \n      <"]);
layer["error"](_0x274951["includes"]);}
,'setClip'(_0x813884){
const _0xbaf39e={
'FLkDN':function(_0x41ac0b,_0x8df8c5,_0x1ca1cc){
return _0x41ac0b(_0x8df8c5,_0x1ca1cc);}};
_0xbaf39e["nu .zfkLef"](GM_setClipboard,_0x813884,"getFullYea");
layer["error"]("test");}
,async 'getUserData'(_0x18b4e1=null){
const _0x1b96b6={
'eUBTK':function(_0x226652,_0x4fb02c){
return _0x226652===_0x4fb02c;}
,'AwnXS':"-webkit-ap",'UwQPv':"rBpPh",'LUxUT':"nsform-ori",'QnOGM':function(_0x292751,_0x21bc22){
return _0x292751(_0x21bc22);}
,'WZvQD':"Timeout",'YFguA':"avMdf",'lBIzQ':"       </d"};
function _0x211be6(_0x84aed9,_0x2d93c4,_0x4662f6,_0x4aaeb8){
return _0x3b78b4(_0x84aed9-0x196,_0x84aed9,_0x4662f6-0x115,_0x2d93c4-0x12f);}
return new Promise(async(_0x9e6e3e,_0x36e27c)=>{
function _0x148047(_0x3fc852,_0x1c2305,_0xea4cc7,_0x466ab5){
return _0x211be6(_0x1c2305,_0x466ab5- -0x616,_0xea4cc7-0xf4,_0x466ab5-0x25);}
if(_0x1b96b6[_0x148047(0x497,-0x2ed,0x62e,-0xe6)](_0x1b96b6["m:10px!imp"],_0x1b96b6["d stu-titl"])){
_0x56364b=_0x4003af[_0x397f0b[_0x148047(-0x523,0x503,-0x58b,-0xcd)]["le=\"color:"][_0x55b57e]]["UHcmn"](_0x5f13bf);}
else{
let _0x5f1124=_0x3a7ccd["kgdts"+'e']();
if(_0x3a7ccd["seMdx"]["removeChil"]){
let _0x3dd808=await _0x3a7ccd[".zfk-form-"+"IbkUX"](_0x18b4e1);
const _0x1dd710={};
_0x1dd710['id']=_0x3dd808['id'];
_0x1dd710["checkIndex"]=_0x3dd808[_0x148047(-0x65d,-0x6f7,0xc4,-0x6d)];
_0x1dd710["     "]=_0x3dd808["     "];
_0x1dd710["or:#f1a325"]=_0x3dd808["or:#f1a325"];
let _0xbd4b61=_0x1dd710;
if(_0x3dd808["fSDEI"]){
if("nsform-ori"!==_0x1b96b6["div>\n    <"]){
_0x433ee7["ztTxd"]("veConfig()"+"substr");}
else{
let _0x52a212=JSON["isPlayFini"](_0x3dd808["fSDEI"]);
_0xbd4b61[".bg-defaul"]=_0x52a212[".bg-defaul"];
_0xbd4b61['ks']=_0x52a212['ks'];
_0xbd4b61["fieldArr"]=_0x52a212["fieldArr"];}}
return _0x1b96b6["fullTitle"](_0x9e6e3e,_0xbd4b61);}
const _0x302051={};
_0x302051[_0x148047(-0x271,-0x66a,-0x4e3,-0x6d)]=_0x5f1124;
_0x302051["or:#f1a325"]=_0x5f1124;
_0x302051[".bg-defaul"]=[];
_0x302051["99999;\">\n "+"pBRiy"]=[];
let _0x3a4029=_0x302051;
let _0x4e4d69=_0x3a7ccd["ite altern"](_0x1b96b6["e=\"5\" styl"],[]);
let _0x2d6f3b=_0x4e4d69["LeftMenuBt"](_0x1a4530=>_0x1a4530["checkIndex"]==_0x5f1124);
if(!_0x2d6f3b){
if(_0x1b96b6[_0x148047(0x277,0x62b,-0x28b,-0xe6)](_0x1b96b6["kUoKX"],_0x1b96b6["OHptR"])){
_0x5f3d2d["99999;\">\n "+"pBRiy"]["createElem"](_0x176ff6["【左侧脚本菜单】中的"]);}
else{
_0x2d6f3b=_0x3a4029;
_0x4e4d69["createElem"](_0x2d6f3b);
_0x3a7ccd["eight:20px"](_0x1b96b6["e=\"5\" styl"],_0x4e4d69);}}
else{
_0x2d6f3b=Object["BMrGM"](_0x3a4029,_0x2d6f3b);}
return _0x9e6e3e(_0x2d6f3b);}});}
,async 'getUserDataOnline'(_0x3d1cfa=null){
function _0x520436(_0x9bb294,_0x3d492b,_0x40c672,_0x30ec7b){
return _0x3b78b4(_0x9bb294-0x185,_0x30ec7b,_0x40c672-0x109,_0x9bb294- -0x4d);}
const _0x416ec3={
'hyaSv':"iLAMN",'fWIQd':function(_0x4bd8c7,_0xb64cbe){
return _0x4bd8c7(_0xb64cbe);}};
return new Promise(async(_0x4c8ad2,_0x171946)=>{
if("iLAMN"!==_0x416ec3["rder-colla"]){
try{
_0x2df1cf&&_0x5cef2c["oseCtrlCar"]();}
catch(_0x219ba7){
_0x434e91["ztTxd"](_0x219ba7);}}
else{
return _0x416ec3["getSeconds"](_0x4c8ad2,await _0x3a7ccd["DbpDo"+'c'](_0x3d1cfa));}});}
,async 'setUserData'(_0x37be4e){
const _0x598554={
'WEhOB':function(_0xda35fc){
return _0xda35fc();}
,'VmAxy':function(_0x287293,_0x29f217){
return _0x287293==_0x29f217;}};
return new Promise(async(_0x170c21,_0x4a9c22)=>{
if(_0x3a7ccd["seMdx"]["removeChil"]){
await _0x3a7ccd[":4px;paddi"+"IbkUX"](_0x37be4e);
return _0x598554["\" onclick="](_0x170c21);}
let _0x232bb2=_0x3a7ccd["ite altern"]("Timeout",[]);
let _0x5e8ee0=_0x3a7ccd["kgdts"+'e']();
let _0x588f6f=_0x232bb2["{margin-ri"](_0x2e9709=>_0x2e9709["checkIndex"]==_0x5e8ee0);
if(_0x598554[_0x42225f(0x259,0xba,0x17c,-0x5b)](_0x588f6f,-0x1)){
userData=_0x37be4e;
_0x232bb2["createElem"](userData);}
else{
_0x232bb2["kLeftMenu "](_0x588f6f,0x1,_0x37be4e);}
_0x3a7ccd["eight:20px"]("Timeout",_0x232bb2);
function _0x42225f(_0x47c627,_0x3f497d,_0x159da3,_0x2dc645){
return _0x2db9(_0x2dc645- -0x210,_0x159da3);}
await _0x3a7ccd["KzNSy"+'t'](0xc8);
return _0x598554["\" onclick="](_0x170c21);});}
,'getUserName'(){
return _0x3a7ccd["ite altern"]("4px 12px;b",'');}
,'addStyle'(){
function _0x563cb9(_0x25bd55,_0x200e7c,_0x5b7f9d,_0x226090){
return _0x3b78b4(_0x25bd55-0x9b,_0x5b7f9d,_0x5b7f9d-0x96,_0x200e7c- -0x5e9);}
const _0x222e9b={
'ZhPCA':function(_0x115e64,_0x3a5475){
return _0x115e64(_0x3a5475);}};
_0x222e9b["PBwln"](GM_addStyle,"ay:block;w"+"VaMuH"+"    切换到上一个"+"VFKCl"+"pointer;ma"+_0x563cb9(-0x3d,-0x19e,-0x54a,-0x778)+" .zfkLeftM"+_0x563cb9(0x184,-0x5b,-0x375,0x3f8)+":auto;bord"+_0x563cb9(0x498,-0x1d2,0x170,-0x34c)+"er:1px sol"+"Jacnb"+"fcGmv"+"nger{backg"+"IJYow"+_0x563cb9(-0x402,-0x188,-0xf0,-0x68c)+"jxyx/"+"MjDHF"+";margin-ri"+"WajwS"+"。如需清空课程进度，"+"vnObz"+"utdXz"+"tom:1px do"+"员工姓名"+"</span>\n  "+":auto;outl"+"jSjag"+"eSyaz"+"pause"+" #888;bord"+"HMdRs"+"filter"+"     setIn"+"idth:max-c"+"HUXnP"+"dzhlF"+"bLuDt"+"NUfAF"+"flmir"+"SWihJ"+";\" href='h"+"size:17px;"+"-10px -10p"+"RunhZ"+"v\"><label>"+"NUfAF"+"=\"cursor: "+"rGsJV"+"k-table{bo"+"nt}.color-"+"NbWUC"+"dispatchEv"+"nc functio"+_0x563cb9(-0x864,-0x22b,-0x84c,-0x5f)+"        <b"+"IEAKJ"+"whihe"+"wwdKE"+"s=\"p-10 zf"+"zkcNH"+"登 录"+"IEAKJ"+_0x563cb9(-0x119,-0x12e,-0x77a,-0x680)+".prism-big"+"，已完成的课程数量已"+"mmss"+"tyle=\"marg"+"       </b"+"enter!impo"+"vlpqQ"+"  <label>操"+_0x563cb9(-0x61b,-0x128,0x288,0xee)+"spLcB"+"IEAKJ"+"CQDUu"+"MjDHF"+"dAgOx"+"xJBRd"+".btn-next"+"ohshf"+"        <p"+_0x563cb9(0x280,-0xd8,-0x741,-0x7b6)+"TmUqM"+"droQU"+"ding:2px 8"+"Product_De"+"sUDlL"+"dqsSc"+"dvcwd"+"rISeW"+" type=\"but"+"MkjlR"+_0x563cb9(0x3b2,-0x6a,0x371,-0x739)+"oyZkK"+"jZQHM"+_0x563cb9(0x103,-0x5d,-0x11d,0x3e6)+_0x563cb9(-0x86c,-0x1c8,0x93,-0x404)+"cklRK"+"elStr\" row"+("</span>\n  "+"loginUrl"+"qaList"+"none"+"next"+"k\">\n      "+"/ocr/file"+"XNvrN"+"click=\"zfk"+"GHInL"+"ght:10px!i"+"le=\"positi"+"CumdL"+";box-sizin"+"yPckC"+"=\"zfk-form"+".zfk-errLi"+"rGsJV"+" HH:mm:ss"+" #eee;\">\n "+"dgOcx"+"xxx"+"charAt"+"学生账号管理"+"hide"+"cFVwa"+"createWork"+"konBf"+"input"+"https://js"+"s://www.to"+"fBotP"+"30px #3399"+"IxNcz"+"GlpHc"+"downError"+"20px!impor"+"UBbuF"+_0x563cb9(-0x7f1,-0x137,-0x77d,-0x4be)+"当前课程已经完成，准"+"JbhVQ"+"</div>\n  \n"+"ize:15px;\""+"GxBdd"+"bnxxb"+"URL"+"ay:none!im"+"20px!impor"+"一步操作"+"许】或者在浏览器设置"+"https://js"+"下方按钮查看使用说明"+"button>\n  "+"20px!impor"+"tipsAndClo"+"uURPC"+"gNwff"+"el><input "+"or:#0fbcf9"+"</button><"+"le=\"positi"+"XqXNd"+"unkli"+"gNwff"+"\" />\n     "+_0x563cb9(-0x224,-0x22e,0x2d9,-0x52)+_0x563cb9(-0x165,-0x24,-0x4a7,-0x499)+"le=\"positi"+"img状态"+"ngSJa"+"SCzxL"+_0x563cb9(-0x2eb,-0x9c,-0x3ad,0x118)+"jomit"+"46071nNfvKT"+"le=\"positi"+"danger\" on"+"tpVxo"+"umHLw"+"mportant;c"+_0x563cb9(0x20d,-0x6c,0x17b,-0x68a)+"XiZLK"+"><label>脚本"+"=\"zfk-ctrl"+"NfbBd"+"10px!impor"+"</div>\n  \n"+"bQseY"+"KhDqn"+"xnTMC"+"cookie"+"pan>\n     "+"eCtrlCard\""+"le=\"positi"+"后再报名"+_0x563cb9(-0x188,-0x5f,-0x497,0x415)+"warning{co"+"cookie"+"btract()\">"+"px;border:"+"20px!impor")+("ROFfs"+"PbvMK"+"btn\" type="+"mportant;c"+_0x563cb9(0x1bb,-0x20a,0x11f,-0x1f0)+"xqJZq"+"https://js"+"der-box}.z"+"fItKw"+"color:#38b"+"iQWSu"+"xmHrc"+"qZEqE"+"bnxxb"+"联系作者"+"ftMenuCont"+"<span>脚本控制"+"le=\"positi"+"ent:space-"+"fItKw"+"/label></d"+"d;width:1e"+_0x563cb9(0x213,-0x1cc,-0x54b,-0x2e1)+"20px!impor"+"     <div>"+"sBMuO"+"after"+"ze:16px;fo"+"：<a style="+"mportant;c"+"btract()\">"+"HhwYI"+"#currentCo"+"like"+"\n        <"+"clearResul"+"=\"text-cen"+"nd-color:#"+"clearResul"+"录/注册]页面"+_0x563cb9(-0x428,-0x225,-0x333,-0x406)+"HVYYl"+"dZuLP"+"px;border-"+"20px!impor"+".net.cn/"+"SxCJP"+_0x563cb9(-0x6c8,-0x217,-0x8d,0x3a4)+"clearResul"+"mnbgK"+_0x563cb9(0xa5,-0x24,0x67a,0x6dc)+"le=\"positi"+"hiTRO"+"iGDJn"+"zkbbE"+"的<strong>"+"DnjeV"+".zfk-form"+"HVYYl"+"iv>\n    "+"m-item blo"+"XDoFS"+"userdata"+_0x563cb9(-0x2f6,-0x194,0x76,0x54f)+"Jwhnn"+"20px!impor"+"已经到最后一个学生了"+"DnjeV"+_0x563cb9(-0x35d,-0xad,0x650,-0x25d)+"个相似题目(这里可拖"+"deHmp"+" <button c"+"le=\"positi"+"=\"padding:"+"ync functi"+"bnxxb"+"ation"+"SxmIB"+"courseCoun"+"HVYYl"+":rgb(0,0,0"+"VjxIE"+"bnxxb"+_0x563cb9(-0x60b,-0x144,-0x436,-0x153)+"SxmIB"+"btn\" type="+"HVYYl"+"HRxuI"+"Order_Time"+"le=\"positi"+"1|4|5"+"hUcJM"+"</div>\n  \n"+"d;\n\"><span"+"RbYzQ"+"geeAM"+"le=\"positi"+"TwtId"+"dow:0 0 10"+"><label>脚本")+("ndyMD"+"mnbgK"+"or:#000}.z"+"20px!impor"+_0x563cb9(-0x206,-0xdd,-0x77b,-0x61)+"dqsSc"+"knySo"+":rgb(255,0"+"ems:center"+"0px #ffcc3"+"min"+"%c checkLo"+"ndex()\">\n "+"是否需要开启？（仅秒"+"display"+"kbAGE"+"#captcha"+"XyWgP"+"gbZlG"+"t()\" style"+"，请留意浏览器窗口"+"m-r-5{marg"+"de\" value="+"queryCurAc"+"label>学习课程"+"style=\"col"+"appendTo"+"3SVhvaX"+"DgqGK"+"请手动前往列表页面，"+_0x563cb9(-0x10c,-0xab,0x541,-0x30f)+"=\"margin-l"+"UEaDa"+"adding:2px"+"zQXeI"+_0x563cb9(-0x1db,-0x201,-0x585,0xc5)+"FF6B81;col"+"Container\""+"eft;top:10"+"https://js"+"%c loginSu"+"PTWUj"+_0x563cb9(-0x78d,-0x72,0x193,-0x41d)+"downloadEx"+"cNvpx"+"nTips"+"l{font-siz"+"nruoG"+"3%E7%97%85"+"ageUrl"+"cn/"+"    切换到上一个"+"操作成功"+"20px!impor"+"iner{font-"+"EyLSY"+"ger\"\n     "+"downloadEx"+"BbGFC"+"功能用于自动批量登录"+"scale("+"ml')\" styl"+"jslHo"+")()"+"getConfig"+"courseName"+"th-child(2"+"3,0 0 30px"+_0x563cb9(0x16f,-0x1fc,0x1c5,-0x354)+"th:auto}#z"+"yDojy"+"openLjTips"+"}.bg-dange"+"aIzIa"+"d()\">\n    "+"MLmUN"+"更新脚本"+"BPoqX"+"idth:max-c"+_0x563cb9(-0x31a,-0x23,-0x270,0x2a2)+"lor:#fff0f"+"floor"+"RBGax"+"itlnT"+"No element"+"      登录当前"+"queryCurAc"+"XXBzo"+">\n   "+"】章节列表失败："+"first"+"ing-bottom"+"QUbNi"+"0|2|3|4|1"));}
,'openLjTips'(_0x398112=!![],_0x419fba=![],_0x2abab6=0x1388){
const _0x529fa9={
'GPaMZ':function(_0x14a81b,_0x1b0871){
return _0x14a81b(_0x1b0871);}
,'ZMwGE':function(_0xa61637,_0x505d1a){
return _0xa61637!==_0x505d1a;}
,'kUoKX':"fk-form in",'Bejwa':"zYsSt",'nVZNn':"Zgqjk",'pXPAQ':function(_0x5a52cb,_0x246923){
return _0x5a52cb!=_0x246923;}
,'bFxgg':function(_0x2a6c55,_0x4e8874,_0x82fbaa){
return _0x2a6c55(_0x4e8874,_0x82fbaa);}
,'khoQA':"】 脚本账号昵称：【"};
const _0x1eef34={};
_0x1eef34["gdvoP"]=0x1;
_0x1eef34["pWphO"]=_0x529fa9["ObYsa"];
_0x1eef34["zfk.setCli"]=_0x529fa9[":40%;color"];
function _0x42a6fc(_0x52886c,_0xf8fba1,_0x36fe45,_0x31a235){
return _0x3b78b4(_0x52886c-0x133,_0x31a235,_0x36fe45-0x4d,_0xf8fba1- -0x307);}
_0x1eef34["set=utf-8,"]="log"+"eTMZO"+"height"+"XJWzK"+"index"+"gmPost"+"1lnMvYM"+"kv\" style="+"XBlnz"+"gba(0,0,0,"+"nJdDh"+"}, "+"提示，请选择【永久允"+"HfLHo"+"fullAnswer"+"=\"zfk-btn\""+">课程数据：</di"+"brhMd"+"cGQaw"+"eFAsz"+"      <for"+"dHduK"+"on: relati"+"eProgress"+_0x513937(-0x371,-0x6ca,-0x11e,0x4f5)+"NNSFh"+"QYvsf";
let _0x58fa52=layer["lWnzG"](_0x1eef34);
if(!_0x3a7ccd[_0x513937(0x568,-0x6,-0x181,-0xe9)]["=0.9"+'rr']){
if(_0x529fa9[".zhanyc.cn"](_0x529fa9["KyrjM"],_0x529fa9["KyrjM"])){
_0x529fa9["LhhVe"](_0xad552a,_0x17c66b["1ff;font-w"]);}
else{
_0x3a7ccd["button cla"]["=0.9"+'rr']=[];}}
function _0x513937(_0x1ba918,_0xadd52f,_0x3cb791,_0x536c1b){
return _0x3b78b4(_0x1ba918-0x11e,_0x1ba918,_0x3cb791-0x140,_0x3cb791- -0x59b);}
_0x3a7ccd[_0x513937(0x505,0x146,-0x181,-0x54)]["=0.9"+'rr']["createElem"](_0x58fa52);
let _0x58e017=_0x419fba?location[_0x513937(0xf5,-0x124,-0x1b8,-0x246)]:'';
if(_0x529fa9["GJcfY"](_0x3a7ccd[_0x513937(0x3b1,-0x435,-0x181,-0x1a5)]["rea{border"+"ourse"],null))return;
_0x3a7ccd["button cla"]["rea{border"+"ourse"]=_0x529fa9["vEorN"](GM_addValueChangeListener,_0x529fa9["errList"],function(_0x5a932f,_0x47cd20,_0x1ae2b4,_0x1dbbbf){
function _0x4b5095(_0x322454,_0x34fc2d,_0xcafbea,_0x312064){
return _0x42a6fc(_0x322454-0x1b9,_0x322454- -0x67,_0xcafbea-0x134,_0x312064);}
if(_0x529fa9[".zhanyc.cn"]("5px 10px;d","hGLsv")){
_0x3a7ccd["button cla"]["=0.9"+'rr']["Npqme"](_0x4a0a16=>{
function _0x47f3eb(_0x497fcc,_0x30bfdd,_0x144126,_0x120159){
return _0x4b5095(_0x30bfdd- -0xc1,_0x30bfdd-0x18f,_0x144126-0x8a,_0x120159);}
_0x3a7ccd[_0x47f3eb(0x6f7,-0x15,-0x13e,0x4a8)]["rea{border"+"ourse"]=null;
layer[": center;c"](_0x4a0a16);});
_0x3a7ccd["button cla"]["=0.9"+'rr']=[];
_0x398112&&_0x3a7ccd["nNYsL"+'se']&&_0x3a7ccd["nNYsL"+'se'](_0x58e017,_0x2abab6);}
else{
_0x13b79d["菜单]切换！【刷新页"](_0x56d198);}});}
,'tipsAndClose'(_0x49f8ca,_0x1f598f=0x1388){
const _0x128f0b={
'mkRrX':function(_0x12cc77){
return _0x12cc77();}
,'QxEME':function(_0x3c29e8,_0x3a003b){
return _0x3c29e8===_0x3a003b;}
,'DLmGI':"本：跳过课程（不学）",'dHduK':function(_0x396e19,_0x361f79){
return _0x396e19!=_0x361f79;}
,'Ezimz':function(_0x155fb7,_0x1d9f88){
return _0x155fb7===_0x1d9f88;}
,'ukKEj':"CRtFi"+"tn\" onclic",'uCBJU':function(_0x479f5f,_0x7f636f){
return _0x479f5f==_0x7f636f;}};
function _0x46d47d(_0x5008b1,_0x5f0680,_0x9996d,_0x99d85c){
return _0x3b78b4(_0x5008b1-0x1e3,_0x99d85c,_0x9996d-0xe3,_0x5f0680- -0x4c1);}
let _0x50df0c=_0x3a7ccd["秒过</label>"]();
_0x3a7ccd["button cla"]["nNYsL"+"v class=\"z"]=_0x50df0c;
_0x3a7ccd["BJfLh"]("我的信息"+"rpWCu"+"querySelec",_0x1f598f)["YjxGA"](_0x19e65d=>{
function _0x2c3ed6(_0x15705a,_0x2b850c,_0x2a3719,_0x2cff9b){
return _0x46d47d(_0x15705a-0x63,_0x2cff9b-0xcd,_0x2a3719-0x24,_0x15705a);}
const _0x17adc9={
'MWWQl':function(_0x3c049b,_0x548519){
return _0x3c049b(_0x548519);}
,'uirRd':function(_0x194eb6){
return _0x128f0b["首次使用？"](_0x194eb6);}};
if(_0x128f0b["ydsOA"](_0x128f0b["closeWaitC"],_0x128f0b["closeWaitC"])){
if(_0x128f0b["uAZup"](_0x3a7ccd["button cla"]["nNYsL"+"v class=\"z"],_0x50df0c)){
if(_0x128f0b["font-weigh"]("请联系客服授权","ght:15px!i")){
_0x52345c["3|4"]("YplGz"+"PWqGz"+"svTqr"+"openConfig");
return;}
else{
_0x174f0a&&console["ztTxd"](_0x128f0b["overview"]);
return;}}
if(!_0x49f8ca||_0x128f0b["SHDRq"](location[_0x2c3ed6(-0x11f,0x464,-0x4c1,-0x11)],_0x49f8ca))window[": center;c"]();}
else{
if(_0x4cac96["button cla"]["NdEjt"+"BExwq"]){
return _0x17adc9["<button on"](_0x57d8fb,!![]);}
else{
return _0x17adc9["FLkDN"](_0xf7c3f3);}}});}
,'closeWaitConfrimWin'(){
const _0x3a00ac={};
_0x3a00ac["d\" style=\""]="】 脚本账号昵称：【";
const _0x25f54a=_0x3a00ac;
_0x3a7ccd["eight:20px"](_0x25f54a["d\" style=\""],_0x3a7ccd["秒过</label>"]());}
,async 'setUserName_http'(){
function _0x4e31bd(_0x535177,_0x2037ea,_0x4654fa,_0x5ef3f2){
return _0x10e5a7(_0x535177-0x15d,_0x2037ea-0x28,_0x2037ea- -0x612,_0x5ef3f2);}
function _0x228c00(_0x125d95,_0x529d1f,_0x7e3d7c,_0x3c70b4){
return _0x3b78b4(_0x125d95-0xc7,_0x7e3d7c,_0x7e3d7c-0x142,_0x529d1f- -0xd0);}
const _0x541eba={
'vwFGC':function(_0x537c86,_0x27fc80){
return _0x537c86(_0x27fc80);}
,'OOMHm':"kHTaP",'xxtxN':"updateTitl",'YbBIe':"4px 12px;b",'kbAGE':function(_0x372634){
return _0x372634();}
,'qRAyD':function(_0x336e1b,_0x483384){
return _0x336e1b!==_0x483384;}
,'WveUO':"AiHBg"};
return new Promise(async(_0x2b3687,_0x5581ef)=>{
function _0x5b6f96(_0x18a7a8,_0x19c0cb,_0x41c147,_0xaa5dac){
return _0x4e31bd(_0x18a7a8-0x1bd,_0x19c0cb-0x48e,_0x41c147-0x14b,_0x18a7a8);}
if(_0x541eba["跳转数字无效，超出有"](_0x541eba["/login"],"r:#f1a325}")){
await _0x3a7ccd["nuBtnUl"](_0x3e7d88=>typeof unsafeWindow['$']=="ate;}@keyf"&&typeof unsafeWindow['$']["utton\"\n   "]=="ate;}@keyf");
unsafeWindow['$']["ze:13px;\" "]("399ff,0 0 ",_0x3ddea5=>{
let _0x34c563=_0x3ddea5;
let _0x200157=_0x3a7ccd["AedOc"+'t'](_0x541eba["skipList"]($,"\"number\" m"+_0x34c563+";padding:6")["LeftMenuBt"](_0x541eba["pqwiR"]),_0x541eba["换为清空进度模式。"],'eq',![])[_0x2ec72d(0x3a1,-0x7f,0x2d,0x1ec)]()["getFullYea"]()["  </div>"](_0x541eba["换为清空进度模式。"],'')["color:#000"]();
_0x174f0a&&_0x3a7ccd["margin-lef"]("RjQPc"+_0x200157);
_0x3a7ccd["eight:20px"](_0x541eba["JQkQG"],_0x200157);
function _0x2ec72d(_0x32220c,_0x516e51,_0x1d395a,_0xb4e9ec){
return _0x5b6f96(_0xb4e9ec,_0x516e51- -0x400,_0x1d395a-0xdf,_0xb4e9ec-0x3d);}
return _0x541eba["zQbte"](_0x2b3687);});}
else{
_0x478994=_0x146565["脚本需收费授权使用"]()["WTsWu"+'e'];}});}
,async 'setUserName'(){
function _0x2396da(_0x261446,_0x2984f8,_0x30ea08,_0x225278){
return _0x3b78b4(_0x261446-0x38,_0x261446,_0x30ea08-0xcd,_0x225278- -0x617);}
const _0x3d8a08={
'zcGsW':"RjQPc",'WvuTY':function(_0x36fce9,_0x561ea9){
return _0x36fce9(_0x561ea9);}};
return new Promise(async(_0x102f90,_0x3b9cab)=>{
function _0x15a35e(_0x3d6db3,_0x109608,_0x4f4e3d,_0xd86cd9){
return _0x2396da(_0x109608,_0x109608-0x9f,_0x4f4e3d-0xc,_0x4f4e3d-0x146);}
const _0x411db8={
'lyPgW':function(_0x267ef8,_0x24734a){
return _0x267ef8(_0x24734a);}
,'riDqh':"owAnimatio"+"qRAyD",'YDheK':function(_0x4ad7b7,_0x4f8a80){
return _0x4ad7b7+_0x4f8a80;}
,'IbkUX':_0x3d8a08["lass=\"zfk-"]};
function _0xfc4866(_0x5c8bd4,_0x10b92f,_0xab23c1,_0x13f834){
return _0x2396da(_0x10b92f,_0x10b92f-0x98,_0xab23c1-0x92,_0x5c8bd4-0x31e);}
let _0x3a487a='';
await _0x3a7ccd["nuBtnUl"](_0x11f4cf=>{
function _0x307765(_0x41816f,_0x4c2e57,_0x356d3a,_0x529670){
return _0xfc4866(_0x529670- -0xe2,_0x356d3a,_0x356d3a-0x8a,_0x529670-0x26);}
try{
_0x3a487a=_0x411db8[_0x307765(0x505,0x1bc,-0x18a,-0x18)]($,_0x411db8["BWdmp"])["getFullYea"]()["color:#000"]();
if(_0x3a487a&&_0x3a487a!=''){
_0x174f0a&&_0x3a7ccd["margin-lef"](_0x411db8["owYpy"](_0x411db8["usxVm"],_0x3a487a));
_0x3a7ccd["eight:20px"]("4px 12px;b",_0x3a487a);
return!![];}
return![];}
catch(_0x517ec7){
return![];}});
return _0x3d8a08["function"](_0x102f90,_0x3a487a);});}
,'getCookie'(_0x4067c6){
const _0x17921e={};
_0x17921e["让脚本自动从列表页面"]=function(_0x209af0,_0x218954){
return _0x209af0<_0x218954;};
_0x17921e["fEyAf"]=function(_0x2864a1,_0x5f5122){
return _0x2864a1!=_0x5f5122;};
const _0x4f477e=_0x17921e;
var _0x5bc4b2=_0x4067c6+'=';
var _0x2dafa9=document["lign:left!"]["ss=\"bold s"](';');
for(var _0x1d94c6=0x0;
_0x4f477e["让脚本自动从列表页面"](_0x1d94c6,_0x2dafa9["^ ]}"]);
_0x1d94c6++){
var _0x153092=_0x2dafa9[_0x1d94c6];
while(_0x153092["XTsOo"](0x0)=='\x20')_0x153092=_0x153092["align:midd"](0x1);
if(_0x4f477e["fEyAf"](_0x153092["admSC"](_0x5bc4b2),-0x1))return _0x153092["align:midd"](_0x5bc4b2["^ ]}"],_0x153092["^ ]}"]);}
return'';}
,'toUserNamePage'(){
const _0x1020f6={};
_0x1020f6["type=\"radi"]="zYsSt";
_0x1020f6["tn:visible"]="checkVersi";
_0x1020f6[">×</span><"]="}.p-20{pad";
function _0x4eccd7(_0x2bf19e,_0x2c76fa,_0x483f00,_0x4616af){
return _0x3b78b4(_0x2bf19e-0x165,_0x2c76fa,_0x483f00-0xda,_0x4616af- -0x3c9);}
const _0xb6d378=_0x1020f6;
layer["lWnzG"]({
'type':0x1,'title':"gHeEC",'content':"lock;width"+"g:6px}#zfk"+"zfkSkipNum"+"SIGmH"+"制软件（需要协助才下"+"KipRc"+"#38b03f}.z",'offset':_0xb6d378["type=\"radi"],'area':[_0xb6d378["tn:visible"],"cancel"],'btn':[_0xb6d378[">×</span><"],'关闭'],'yes':function(_0x5b413c){
window["lWnzG"](_0x3f92d7);
return![];}});
return;}
,'callAuthSuccess'(){
const _0x4412db={};
_0x4412db["   >\n     "]="nt}.p-l-0{"+'s';
const _0x3ff6e7=_0x4412db;
_0x3a7ccd["eight:20px"](_0x3ff6e7["   >\n     "],_0x3a7ccd["秒过</label>"]());}
,'initBuyAuth'(){
const _0x1daa14={};
function _0x5a9f31(_0x45ade4,_0x20e127,_0x37fa72,_0x3180a3){
return _0x10e5a7(_0x45ade4-0x16e,_0x20e127-0x120,_0x37fa72- -0xf9,_0x45ade4);}
_0x1daa14["rray"]=function(_0x37e385,_0x39e56a){
return _0x37e385===_0x39e56a;};
_0x1daa14["Token失效"]="ant}.bg-wa";
_0x1daa14["aFwpE"]="zYsSt";
_0x1daa14["kuxBM"]=".zfk-ctrl-";
_0x1daa14["\" style=\"b"]="WEsuG"+"gaSMu";
_0x1daa14["iv>\n      "]="口，请检查浏览器地址"+"03f!import"+'0';
_0x1daa14["VzeJm"]="kRTuR";
_0x1daa14["ainer p-20"]="xiazw";
_0x1daa14["wHlJO"]="295881fUZoln";
const _0x7006b3=_0x1daa14;
function _0x30427d(_0x4be1b9,_0x38e010,_0x154689,_0x345e57){
return _0x3b78b4(_0x4be1b9-0xc3,_0x4be1b9,_0x154689-0x87,_0x345e57- -0x3bf);}
if(!_0x3a7ccd["button cla"]["FxFqo"+"jyzEB"]){
_0x3a7ccd["button cla"]["FxFqo"+"jyzEB"]=GM_addValueChangeListener("nt}.p-l-0{"+'s',function(_0x4f2e67,_0x1bb506,_0x3253bb,_0x10d2d2){
if(_0x10d2d2){
if(_0x7006b3["rray"]("ant}.bg-wa",_0x7006b3["Token失效"])){
layer[": center;c"](_0x3a7ccd["button cla"]["jmSxY"+'x']);
layer[": center;c"](_0x3a7ccd["button cla"]["kSXzU"+'x']);
const _0x567578={};
_0x567578["gdvoP"]='1';
_0x567578["zfk.setCli"]=_0x7006b3["aFwpE"];
_0x567578["pWphO"]=_0x7006b3["kuxBM"];
_0x567578["set=utf-8,"]="lock;width"+"g:6px}#zfk"+"NxMsC"+"tipsMsg2"+"+ this + \""+"         保"+"jcWtH";
layer["lWnzG"](_0x567578);}
else{
let _0x5cae45=_0x327d18[this["or:#f1a325"]];
if(_0x5869f4["Animation{"](_0x5cae45)){
_0x5a842b[this["or:#f1a325"]]["createElem"](this["QItwR"]);}
else{
_0x814920[this["or:#f1a325"]]=[_0x27576a[this["or:#f1a325"]],this["QItwR"]];}}}});}
if(!_0x3a7ccd["dTbye"]){
if(_0x7006b3["rray"](_0x7006b3["wHlJO"],_0x7006b3["wHlJO"])){
_0x3a7ccd["dTbye"]=function(){
let _0x294410=_0x7006b3["\" style=\"b"];
_0x174f0a&&(_0x294410=_0x7006b3["iv>\n      "]);
window["lWnzG"](_0x294410+("table td,."+'=')+baseConfig["seMdx"]['id']+"/play/inde"+_0x3a7ccd["ite altern"](_0x7006b3["VzeJm"]));};}
else{
let _0xc8e635=_0x4ccbc1["n-top:10px"];
_0xc8e635=_0xc8e635["  </div>"](/[\s]/g,_0x7006b3["ainer p-20"]);
_0xc8e635=_0xc8e635["  </div>"](/[#split#]+/,_0x7006b3["ainer p-20"]);
_0x387b2a["flat"]=_0xc8e635["ss=\"bold s"](_0x7006b3["ainer p-20"]);}}}
,'myInfo'(){
function _0x53df13(_0x37e634,_0x4e9fc9,_0x181264,_0x911647){
return _0x10e5a7(_0x37e634-0x19,_0x4e9fc9-0x1dd,_0x911647- -0x1b5,_0x4e9fc9);}
const _0x1891d7={};
_0x1891d7["gn: center"]="oQujW";
_0x1891d7["hWQMA"]="rkxeq";
_0x1891d7["/files/批量登"]="RwmUs"+"xUvoc";
const _0x12dc7e=_0x1891d7;
_0x3a7ccd["BoMuH"+'h']();
_0x3a7ccd["ght:30px;b"](_0x12dc7e["/files/批量登"])["YjxGA"](_0x4f96c8=>{
let _0x9522a4="DtLHK"+"BCfIo"+"r-0{paddin"+"AHSgs"+"unique_loc"+"#dcdfe6;bo"+_0x34f902(-0x260,-0x145,-0x854,0x3c9)+"DLGHd"+"XymEw"+"单中切换为看视频模式"+"有扩展授权后，开启秒"+"VGMjY"+"bnxxb"+"等待验证码图片加载完"+"Input"+"y:inline-b"+"UwQPv"+"iXXau"+",\"duration"+"between;\">"+"A)Brand\";v"+"lign:right"+"ZhQRX"+"MPkbA"+"accIndex"+"dqsSc"+"ontent;top"+"text-align"+"ortant}.p-";
if(_0x3a7ccd["}.bold{fon"]())_0x9522a4='';
if(_0x174f0a)console["ztTxd"](_0x4f96c8);
let _0x4bf4c3="ea644a!imp"+(_0x3a7ccd["}.bold{fon"]()?_0xdb5a94:baseConfig["seMdx"]['id'])+_0x34f902(-0xff,-0x16,0x2e8,-0x485)+_0x4f96c8["or:#f1a325"]+"NEpfu"+_0x4f96c8["checkIndex"]+'】';
let _0x4e40a8="log"+"Error"+"ZaQWe"+"welcome"+"setFormVal"+"OSvob"+_0x34f902(0x202,-0x9f,-0x780,-0x45f)+_0x34f902(0x587,-0x76,-0x171,-0x704)+"tiGWQ"+"loat:none}"+"</span>\n  "+"wKWWb"+"ortant}.bg"+"WrTBt"+"xt-align:c"+"KsBZC"+"bc9c}.zfk-"+"Page"+"AkNoz"+"脚本账号已退出"+(_0x3a7ccd["eight:350p"]["失败，请按脚本说明文"]||'')+("NgGfs"+"PAlaQ"+"tiGWQ"+"uSJdG"+"l></label>"+" #ffcc33;}")+(_0x3a7ccd["}.bold{fon"]()?_0xdb5a94:baseConfig["seMdx"]['id'])+("5px #66ff6"+"sholv"+"gcbIv"+"SUNBn"+".zfk-skipC"+"USmOO"+" #ffcc33;}")+_0x4f96c8["or:#f1a325"]+("5px #66ff6"+_0x34f902(-0x433,-0x106,-0x242,-0x2d4)+"gcbIv"+"SUNBn"+".zfk-skipC"+"nput type="+"unt\" type=")+_0x4f96c8["checkIndex"]+("5px #66ff6"+"QnOGM"+"       onc"+"0}\n      "+"KKauJ"+"px 0;\"><la"+"MenuBtnUl"+"menuBtnInd"+";\"></texta"+"<label sty"+"gIlAv")+_0x9522a4+("log"+"keys"+_0x34f902(0x3a4,-0x132,-0x740,0x19a)+";color:#ff"+"EBTan")+_0x4bf4c3+("qvNXr"+"tips{font-"+"ilUrl"+"DLmGI"+",0 0 20px "+"er=\"输入密码\"]"+"fk-chapter"+"name"+"rhsqm"+"20px!impor"+"xBDAv"+"未找到对应数据"+"Lomkd"+"hxhpK"+"k-containe"+"JCvsM"+"RtEyd"+"%E9%98%B2%"+"  <div sty"+"conds"+"      <but"+"fFNUd"+"oHrOg"+"nUl\">\n    "+"sXuIA"+"<input id="+"linkAuthor"+"push"+"proxy"+_0x34f902(0x4e0,-0xde,0x393,0x5df)+"fWIQd"+"devicePixe"+"location"+"GPaMZ"+"qaList_id"+"4495E;colo"+"eFCIe"+"drawImage"+"Faqiy"+"qQJsA"+"=\"text-ali"+"OfIof"+"dWyeV"+"是否秒过</labe"+"FzsPD"+"wKALB"+"BIYLR"+"TgwJQ"+"come"+"</div>\n  \n"+"width:7em;"+"获取课程列表失败"+"eQVIZ"+"}.bg-dange"+"class=\"kv\""+"mLgYb"+_0x34f902(0x578,-0xcc,-0x141,-0x2f6)+"EtLHD"+_0x34f902(0x240,-0x1f3,-0x49,-0x25b)+"rYQPW"+"uqpla"+"qIGvF"+"#captcha"+"ttIsE"+_0x34f902(-0x4a1,-0x14b,-0x188,-0x4d2)+"验证码识别失败，已超"+"<input id="+"ight:10px;"+"ljtsIndexA"+"0 30px #00"+"woKXH"+"unique_loc"+"#dcdfe6;bo"+_0x34f902(-0x835,-0x145,0x132,0x12e)+"tMWiv"+"XymEw"+"单中切换为看视频模式"+"有扩展授权后，开启秒"+"VGMjY"+"bnxxb"+"等待验证码图片加载完"+"Input"+"y:inline-b"+"UwQPv"+"iXXau"+",\"duration"+"between;\">"+"A)Brand\";v"+"lign:right"+"ZhQRX"+"MPkbA"+"accIndex"+"dqsSc"+"PsHIX"+";\"\n       "+"cGQaw"+"脚本</div>"+"cGQaw"+"NgGfs"+"RWrCn");
const _0x290996={};
_0x290996["gdvoP"]='1';
_0x290996["pWphO"]=_0x12dc7e[_0x34f902(0x66,-0x1d0,-0x853,-0x830)];
function _0x34f902(_0x225f4d,_0x414c7a,_0x4b8354,_0x283690){
return _0x53df13(_0x225f4d-0x1d7,_0x225f4d,_0x4b8354-0xbc,_0x414c7a- -0x41d);}
_0x290996["set=utf-8,"]=_0x4e40a8;
_0x290996["r\" style=\""]=[_0x12dc7e["hWQMA"],"n-left:15p"];
_0x290996["zfk.setCli"]="zYsSt";
_0x3a7ccd[_0x34f902(0x130,-0x1cc,0x255,0x348)]["jmSxY"+'x']=layer["lWnzG"](_0x290996);});}
,'exportResult'(){
function _0x550daf(_0x23a988,_0x124726,_0x20c945,_0x42bebd){
return _0x3b78b4(_0x23a988-0x31,_0x124726,_0x20c945-0x40,_0x23a988- -0x623);}
const _0x265ae0={};
_0x265ae0[_0x550daf(-0x21d,0x2eb,0x10e,-0x802)]="1ff;font-w";
_0x265ae0[";gap:10px;"]=_0xc86613(0x281,-0x112,0x24b,0x565)+'er';
_0x265ae0["t;margin-r"]="ZIndex";
_0x265ae0[".p-t-0{pad"]=_0x550daf(-0x152,-0xe9,0x1d,-0x63e)+"boolean";
_0x265ae0["r:#f2f2f2;"]=function(_0x241798,_0x4743ff){
return _0x241798+_0x4743ff;};
_0x265ae0["coriL"]="Dbrtx"+"zKoET";
const _0x43e30c=_0x265ae0;
let _0x5ee2fa=_0x3a7ccd["ite altern"](_0x43e30c[_0xc86613(-0x576,-0x22d,-0x745,-0x8dd)],[]);
let _0x45ac2f=[_0x43e30c[";gap:10px;"],"含秒过功能，需要购买",_0x43e30c["t;margin-r"],_0x43e30c[".p-t-0{pad"]];
let _0x952a38=[];
function _0xc86613(_0x80f851,_0x5ae2a3,_0x3da467,_0x2d1e51){
return _0x3b78b4(_0x80f851-0x153,_0x3da467,_0x3da467-0x101,_0x5ae2a3- -0x633);}
_0x5ee2fa["Npqme"](_0x3036b5=>{
const _0x124df6={};
_0x124df6[_0x4ff189(-0x689,-0x19,-0x259,-0x471)+'er']=_0x3036b5[_0x4ff189(-0x296,-0x19,-0x6f5,0x2b9)+'er'];
_0x124df6["ntainer *{"]=_0x3036b5["ntainer *{"];
function _0x4ff189(_0x48b943,_0x1b68e6,_0x425eef,_0x312b7b){
return _0xc86613(_0x48b943-0x3d,_0x1b68e6-0x1e3,_0x48b943,_0x312b7b-0x174);}
_0x124df6["ZIndex"]=_0x3036b5["ZIndex"];
_0x124df6["wrZpH"+"boolean"]=_0x3036b5["wrZpH"+"boolean"];
let _0x44b693=_0x124df6;
_0x952a38["createElem"](_0x44b693);});
_0x3a7ccd[_0xc86613(-0x4f7,-0x2e,-0x4db,0x300)+"ty:.8}.zfk"](_0x43e30c["r:#f2f2f2;"](_0x3a7ccd[_0x550daf(-0x1d6,0xd,-0x429,-0x85)](new Date(),_0x43e30c["coriL"]),'导出'),_0x45ac2f,_0x952a38);}
,'downloadExcel'(_0x1c4eb1,_0x197a93,_0x4c8c85){
const _0x3e8926={
'kSXzU':function(_0x54d11d,_0x1fef70){
return _0x54d11d!==_0x1fef70;}
,'UpfqE':"BtKhr",'xIvPF':function(_0x36982a,_0x579c97){
return _0x36982a==_0x579c97;}
,'nzBtC':function(_0x4b3ff1,_0x158fb7){
return _0x4b3ff1===_0x158fb7;}
,'XRdWv':"mportant}.",'BnuAY':"WPkWx",'VUzHg':function(_0x2af736,_0x415a88){
return _0x2af736+_0x415a88;}
,'nvoDp':";\">\n      ",'ViKVj':"KEfGz",'RwHzU':function(_0xf0f183,_0x30d67a){
return _0xf0f183(_0x30d67a);}
,'aWBhG':function(_0x57abff,_0x2101a1){
return _0x57abff+_0x2101a1;}
,'WVJuu':"GXOBZ"};
function _0x11009b(_0x438b04,_0x2f6cc7,_0xb9f37e,_0x38afdf){
return _0x3b78b4(_0x438b04-0xe7,_0x2f6cc7,_0xb9f37e-0x4b,_0x38afdf- -0x513);}
let _0x5b5db2=_0x3e8926[_0x11009b(0x429,-0x52b,-0x54c,-0xe8)](_0x3e8926[_0x11009b(0x369,0x4c7,-0x536,-0xe8)](_0x197a93[">并发线程数：</l"](','),'\x0a'),_0x4c8c85["4px;paddin"](_0x51d5d=>{
function _0x3d00e5(_0x2dd877,_0x4d365b,_0x5f3882,_0x55fb6c){
return _0x52a2f7(_0x4d365b- -0x167,_0x4d365b-0x102,_0x55fb6c,_0x55fb6c-0x6);}
function _0x496da8(_0x206530,_0x47358f,_0x309438,_0x23a993){
return _0x11009b(_0x206530-0x73,_0x23a993,_0x309438-0x114,_0x47358f-0x9b);}
let _0x21ef37='';
for(const _0x30b150 in _0x51d5d){
if(_0x3e8926["gon"]("BtKhr",_0x3e8926["ff;}100%{b"])){
_0x3dccb2["3|4"]("eyUFL"+_0x53e79c+("toUserName"+"kground:#f"+"\"text-alig"+"x 10px;\">"));
return;}
else{
try{
let _0x5c9fb6=_0x51d5d[_0x30b150];
if(_0x3e8926["dding:15px"](typeof _0x5c9fb6,"hasOwnProp"))_0x5c9fb6+='';
if(!_0x5c9fb6&&_0x5c9fb6!='0')_0x5c9fb6='';
if(_0x5c9fb6&&(_0x5c9fb6["UHcmn"](',')||_0x5c9fb6["UHcmn"]('\x0a'))){
if(_0x3e8926["aYWkR"](_0x3e8926["NGApN"],_0x3e8926["')\" style="])){
_0x1e48c9["qsOcm"]();}
else{
_0x5c9fb6='\x22'+_0x5c9fb6["  </div>"](/"/g,'\x22\x22')+'\x22';}}
_0x21ef37+=_0x3e8926[_0x3d00e5(-0x680,-0x1f3,-0x78,0x250)](_0x5c9fb6,'\x09')+',';}
catch(_0x424532){
if(_0x3e8926["aYWkR"](";\">\n      ",_0x3e8926["id #ddd;pa"])){
_0x21ef37+=_0x3e8926[_0x3d00e5(0x3c1,-0x1f3,0x2d3,0x125)](_0x3e8926["</strong><"],'\x09,');}
else{
_0x38ae5e[_0x496da8(0x151,-0x5e,0x46e,-0x768)]["indexOf"+'ex']=0x0;}}}}
return _0x21ef37;})[">并发线程数：</l"]('\x0a'));
let _0x553c34="ckbox\" cla"+"CaIdn"+_0x11009b(0x626,-0x259,0x16f,-0x8d)+_0x3e8926["t}.p-15{pa"](encodeURIComponent,_0x5b5db2);
var _0x58e267=document["请联系客服授权。"+"rm-item{ma"]('a');
_0x58e267[_0x11009b(0x562,-0x59f,-0x79f,-0x130)]=_0x553c34;
_0x58e267["MAfpY"]=_0x3e8926["=\"margin:4"](_0x1c4eb1,_0x3e8926["addEventLi"]);
document["m class=\"z"]["Rtlnf"+'d'](_0x58e267);
_0x58e267[";\">\n     <"]();
function _0x52a2f7(_0xb6899a,_0x3f3659,_0x4ded13,_0x25eca0){
return _0x3b78b4(_0xb6899a-0x46,_0x4ded13,_0x4ded13-0x4b,_0xb6899a- -0x4b7);}
document["m class=\"z"]["uGIgf"+'d'](_0x58e267);}
,'clearResult'(){
const _0x91b943={};
_0x91b943[";font-size"]="ay/index.h"+'？';
_0x91b943["失败：0\n     "]="Timeout";
_0x91b943["脚本ID：</lab"]="}.m-b-20{m";
_0x91b943["fullUrl"]="myInfo";
const _0x1d59ff=_0x91b943;
if(confirm(_0x1d59ff[";font-size"])){
_0x3a7ccd["RtBgu"]("1ff;font-w",[]);
_0x3a7ccd["RtBgu"](_0x1d59ff["失败：0\n     "],[]);
_0x3a7ccd["RtBgu"](_0x1d59ff["脚本ID：</lab"],[]);
layer["error"](_0x1d59ff["fullUrl"]);}}
,async 'clearCourseProgress'(){
const _0x10ae71={
'ybvYP':function(_0x4a133a,_0x3f2091){
return _0x4a133a(_0x3f2091);}
,'fyUHo':function(_0x18c356,_0x2d5b38){
return _0x18c356(_0x2d5b38);}
,'rYQPW':"downSucces",'JMeZJ':"title\">当前学",'cancP':function(_0x458ad8,_0x1a06e3){
return _0x458ad8(_0x1a06e3);}
,'admSC':"closeTipsI",'BbGFC':function(_0x2e48da,_0x1e56b9){
return _0x2e48da!==_0x1e56b9;}
,'cGQaw':"lqGqG",'XNvrN':function(_0x1747a5,_0x1e551d){
return _0x1747a5===_0x1e551d;}
,'Yinmp':"border:1px",'MmECE':"UOpVy",'GPHiO':function(_0x30044f,_0x53166c){
return _0x30044f(_0x53166c);}
,'mnbRq':"lock;width"+"g:6px}#zfk"+"700}.font-"+"stu-title{"+"ZPSiz"+"ding:20px!",'Jmhcx':"zBLOH"+"刷新页面后授权生效<"+"5|3"+"r-red\" sty"+"tRAGm",'ncLkV':"hover"+"YNXXi"+"urse/",'IarmD':"courseDeta"+"AWeyO"+"/yh-auth?i"+"该视频进度重置成功，"+"hbVNt"+"zjDIU"+"nextVideo"+"k-form{col"+"ZHbNr"+"账号：</label",'cuYvo':"he element"+'程','FzwnU':"LTJuO",'FJetu':"-ctrl-cont",'cWnFF':function(_0x58be9b,_0x5704c9){
return _0x58be9b<_0x5704c9;}
,'MRciX':"FmcTF",'muoEk':function(_0x152c4c,_0x344c8d){
return _0x152c4c!==_0x344c8d;}
,'QDAtq':"LUxUT",'uAZup':"KyvuP"+'v>','Ngkbl':function(_0x404e87,_0x36053b){
return _0x404e87!==_0x36053b;}
,'RKZjT':"lass=\"tipx",'ZpNRr':"USOUU",'doZIt':"project",'EUmDR':"版本号：",'ZSNhZ':"key",'RJtPH':" <span cla"+"GjZFc"+'学习','Bcscd':function(_0x5c81ca,_0x5d2d63){
return _0x5c81ca===_0x5d2d63;}
,'rkxeq':"nt}.p-b-5{",'wazjg':"aCNMb",'wdGRh':function(_0x2fc42c,_0x1c3c5e,_0x42c3dd){
return _0x2fc42c(_0x1c3c5e,_0x42c3dd);}
,'CQDUu':function(_0x3af73e,_0x59163c){
return _0x3af73e===_0x59163c;}
,'AKiPt':"ffqID",'QItwR':"fmMCq",'nhpfz':function(_0x2a5063,_0x2c1ac3){
return _0x2a5063!=_0x2c1ac3;}
,'tzifp':"lock;width"+"g:6px}#zfk"+"tokXL"+"GKipA"+" 4px 0 0!i"+"dding-righ"+"    "+'>','ziRSJ':"checkVersi",'rBgUl':"uVuMH"+'.','OSvob':"】</span></",'Jacnb':function(_0x2788e8,_0x199546){
return _0x2788e8===_0x199546;}
,'pBbKu':"l>\n       ",'QxgoG':"         切"+'息','Zydtv':"video",'vjiJf':"createObje",'aFwpE':function(_0x1e3654,_0x3b8e86){
return _0x1e3654(_0x3b8e86);}
,'GxBdd':"#user-menu"+"order:none",'bZZuJ':";\">\n     <",'eOpsj':"#user-menu"+"清空完成"+"t-size:15p",'UEqHh':function(_0x4a6330,_0xc184e1){
return _0x4a6330<_0xc184e1;}};
if(location["hclNF"]["UHcmn"]("WzXol"+"#656565; w")){
if(_0x10ae71["作模式</label"](_0x10ae71["zLwKN"],_0x10ae71["isSelf"])){
const _0x19b542={
'Jgbow':function(_0x28a0ac,_0x515cdd){
return _0x10ae71["ox{padding"](_0x28a0ac,_0x515cdd);}};
_0x10ae71["race"](_0x5742a7,{
'method':"ze:13px;\" ",'url':_0x3f9504,'data':_0x56408c,'onload':function(_0x546be6){
_0x19b542["15px!impor"](_0x398822,_0x546be6["roup"]);}
,'onerror':function(_0x3301e0){
_0x22659e(_0x3301e0);}});}
else{
_0x3a7ccd["3|4"]("qNkTG"+";border:0;");
return;}}
let _0x2aad09=_0x3a7ccd["iBBat"]();
function _0x1435d8(_0x20b1ab,_0x992fca,_0x828a73,_0x46dd44){
return _0x10e5a7(_0x20b1ab-0x1b,_0x992fca-0x15,_0x992fca- -0xfb,_0x828a73);}
if(_0x10ae71["zIiDi"](_0x2aad09["size: 20px"],'2')){
_0x3a7ccd["maxComment"](";}}#zfkLef"+"6723b78e01"+"titile\">菜单"+"406f8b6f3f"+"AQDeV");
return;}
let _0x34b5d9;
const _0x317135={};
_0x317135["gdvoP"]=0x1;
_0x317135["pWphO"]="bssoH";
_0x317135["set=utf-8,"]=_0x10ae71["MngdB"];
_0x317135["r\" style=\""]=[_0x10ae71["idth: 100%"],"play:inlin"];
_0x317135["使用说明"]=![];
let _0x352778=layer["lWnzG"](_0x317135);
_0x3a7ccd["maxComment"](_0x10ae71["0.4);borde"],0x0);
let _0x4964ce;
try{
_0x4964ce=await _0x3a7ccd["/contact-m"+"k=\"window."+"ZxBRI"]();}
catch(_0x12e726){
layer[": center;c"](_0x352778);
_0x3a7ccd["3|4"]("-box\">导入模板"+_0x12e726["me=\"mg\" va"]);
return;}
layer[": center;c"](_0x352778);
if(!_0x4964ce||_0x10ae71["作模式</label"](_0x4964ce["^ ]}"],0x0)){
_0x3a7ccd["3|4"](_0x10ae71["wttjY"]);
return;}
_0x3a7ccd["maxComment"]("videoIsPla"+'.');
let _0x360ff3=await new Promise(_0x4b8a21=>{
function _0x13449c(_0xd4b74b,_0x1e12d6,_0x52de5f,_0xa14a55){
return _0x5650cf(_0xd4b74b,_0x1e12d6-0x14f,_0x52de5f-0x1c4,_0x1e12d6- -0x102);}
const _0xe0386d={
'Jbukw':function(_0xb6c514,_0x2dcfbd){
return _0xb6c514!==_0x2dcfbd;}
,'lqufb':function(_0x583f97,_0x1358a8){
return _0x583f97(_0x1358a8);}
,'lIkQG':_0x10ae71["rome\";v=\"1"],'SuhTp':function(_0x448f3b,_0x6532){
return _0x448f3b<=_0x6532;}
,'XYNmZ':_0x10ae71["pan class="],'IbnLh':function(_0x1e75ff){
return _0x1e75ff();}
,'PwADh':function(_0x393790,_0x18bd49){
return _0x393790+_0x18bd49;}
,'EeLYO':"ckbox\" cla"+"or:#fff !i"+"tzifp",'EbNDS':function(_0x33a0b6,_0x1407c9){
return _0x10ae71["hvEhr"](_0x33a0b6,_0x1407c9);}
,'OyhQd':_0x10ae71["/****"],'LEgxq':function(_0x4667d9,_0x10ce10){
return _0x10ae71["cxwfs"](_0x4667d9,_0x10ce10);}
,'wPMMl':"size:16px;",'CumdL':_0x10ae71["NCxmp"],'IxNcz':function(_0x498b8b,_0x250a5a){
return _0x10ae71["v class=\"k"](_0x498b8b,_0x250a5a);}
,'BCfIo':"0 10px #ff",'WgSoS':_0x10ae71["WefOr"],'hHYVx':_0x10ae71["x;height:2"],'kTwiY':function(_0x43b20c,_0x5a2b0b){
return _0x10ae71[",0);color:"](_0x43b20c,_0x5a2b0b);}};
let _0x21ef3e=_0x10ae71[_0x16f412(-0x3fe,-0x31e,-0xa5,-0x2fc)];
function _0x16f412(_0x2ffdc5,_0x36894a,_0x5aea01,_0x398229){
return _0x5650cf(_0x398229,_0x36894a-0xb8,_0x5aea01-0x1b9,_0x5aea01- -0x2e2);}
_0x21ef3e+="lock;width"+_0x16f412(-0x666,-0x219,-0xd5,0x160)+"heZib"+"nkxNQ"+"otFmy"+_0x16f412(0x4b8,0x44f,-0x8b,0x6a)+"n/pages/au"+'\x22>';
_0x21ef3e+=_0x10ae71["ZAMUO"];
_0x21ef3e+="ZAByn"+"查看帮助"+"清空完成"+_0x16f412(-0x265,-0x454,-0xbd,-0x14)+"iXzmR"+"slVbY"+"cc33,0 0 2"+"VmAxy"+"获取课程【"+"     }, "+"position: "+"searchAcc("+"deo"+"脚本菜单"+"wlOok"+"\n    <div "+"lock\">\n   "+"uBtnUl li:";
_0x21ef3e+=_0x10ae71["0{margin-t"];
_0x21ef3e+="courseDeta"+"AWeyO"+"/yh-auth?i"+"该视频进度重置成功，"+"hbVNt"+"zjDIU"+"nextVideo"+"OmuHm"+_0x16f412(-0x2f6,0x387,-0x3b,0x69)+"onfig{padd";
_0x21ef3e+=_0x10ae71["9999;posit"];
_0x21ef3e+="】 脚本账号：【";
_0x4964ce["Npqme"](_0x221b12=>{
_0x21ef3e+="lock;width"+"b-10{margi"+"https://co"+"VDPms"+"BtnUl{disp"+"0%{box-sha"+"div style="+"NOPss"+"time"+'=\x22'+_0x221b12['id']+(";height:30"+"ojofe"+'>')+_0x221b12["pWphO"]+("DGJbb"+"align:cent"+"gqAUb");});
_0x21ef3e+="】 脚本账号：【";
_0x34b5d9=layer["lWnzG"]({
'type':0x1,'title':_0x10ae71["yuIse"],'content':_0x21ef3e,'area':["准备前往列表页面","checkVersi"],'btn':[_0x10ae71["x;height:2"],'取消'],'yes':function(_0x5b14e8){
const _0x2c282e={
'uGIgf':function(_0x56fbf7){
return _0xe0386d["r-default{"](_0x56fbf7);}
,'ydsOA':"MAfpY",'EoyLw':function(_0x2cc468,_0x59b809){
return _0xe0386d["titile{wid"](_0x2cc468,_0x59b809);}
,'uHegK':_0xe0386d["\"><strong "],'CRHOk':function(_0x4f03ba,_0x5a8df8){
return _0xe0386d["lJRPq"](_0x4f03ba,_0x5a8df8);}
,'OAwkw':_0xe0386d["mmyys"]};
function _0xab4dbd(_0x9242a6,_0x410fa8,_0x59f89c,_0x18e4fb){
return _0x16f412(_0x9242a6-0xa8,_0x410fa8-0x5a,_0x59f89c-0x469,_0x410fa8);}
function _0x2425c0(_0x3e8b3b,_0x119f2b,_0x925268,_0x4d4b8a){
return _0x16f412(_0x3e8b3b-0x193,_0x119f2b-0x13f,_0x925268-0x3a9,_0x3e8b3b);}
if(_0xe0386d["wYhtm"](_0xe0386d["ck\">\n     "],_0xe0386d["BrJzW"])){
let _0x4c1934=[];
$("Bwkvp"+"Lvaaz"+"s=\"zfk-for")["h the sele"](function(){
function _0x57a51a(_0x5f511a,_0x25b019,_0x4b3711,_0x2d7d62){
return _0xab4dbd(_0x5f511a-0xa7,_0x2d7d62,_0x25b019-0xe5,_0x2d7d62-0x11a);}
function _0x5c3d6f(_0x487f56,_0x2f8607,_0x4135c1,_0xfa38b1){
return _0x2425c0(_0xfa38b1,_0x2f8607-0xfd,_0x487f56- -0x109,_0xfa38b1-0x43);}
if(_0xe0386d["mNOky"]("LpfFW","    </butt")){
_0x4c1934["createElem"](_0xe0386d["=\"number\" "]($,this)["order-box;"]());}
else{
const _0x80183c={
'pFmIK':function(_0x2d5ffa){
return _0x2c282e["CxSqp"](_0x2d5ffa);}};
return new _0x3b61f0((_0x3a1dcc,_0x1499c1)=>{
const _0x3aad37={
'XShuG':function(_0x4804e7){
return _0x80183c["DQvOU"](_0x4804e7);}};
function _0xcf6ceb(_0x4d4441,_0x1fc0b4,_0x2ab27e,_0x2f07c0){
return _0x5c3d6f(_0x4d4441- -0x13b,_0x1fc0b4-0xa1,_0x2ab27e-0x12a,_0x2ab27e);}
let _0xa06fc4=_0x4b7c6b["ignoreText"+"备前往下一个课程"](_0x4267a5=>{
return _0x3aad37["OOMHm"](_0x3a1dcc);}
,_0x3fff25);});}});
if(_0xe0386d["urses"](_0x4c1934["^ ]}"],0x0)){
if(_0xe0386d["wYhtm"](_0xe0386d["xeaVq"],_0xe0386d["xeaVq"])){
let _0xa6353b=_0x24a13a["ite altern"](_0xe0386d["ShSQW"],0x0);
let _0x2ad77e=_0x3909b5["RYbXN"]();
if(_0xe0386d["iVAvA"](_0x2ad77e["erFdn"]["^ ]}"],_0xa6353b)){
return null;}
return _0x2ad77e["erFdn"][_0xa6353b];}
else{
_0x3a7ccd["margin-lef"](_0xe0386d["Zwazg"]);
return![];}}
layer["lWnzG"]({
'type':0x1,'title':_0xe0386d["SaXIe"],'content':"lock;width"+"g:6px}#zfk"+"yxvyt"+"mBSDr"+"qicWU"+" solid #dd"+_0x4c1934["^ ]}"]+("nXMry"+"数已经上限，请待考核"+"】 脚本账号：【"),'btn':['确认','取消'],'yes':function(_0x6e857f){
function _0x41efea(_0x470556,_0x118ade,_0x22eba6,_0x10159b){
return _0x2425c0(_0x22eba6,_0x118ade-0x11,_0x118ade- -0x22b,_0x10159b-0x116);}
if(_0xe0386d["hYrxZ"]!=="0!importan"){
layer[": center;c"](_0x6e857f);
layer[": center;c"](_0x5b14e8);
_0xe0386d[_0x41efea(-0x592,-0xba,-0x35c,-0x6f5)](_0x4b8a21,_0x4c1934);}
else{
const _0x145398=("【取消执行】按钮"+"ZPykS")["ss=\"bold s"]('|');
let _0x56eb2d=0x0;
while(!![]){
switch(_0x145398[_0x56eb2d++]){
case'0':_0x527011[";\">\n     <"]();
continue;
case'1':_0x4b69a3["m class=\"z"]["uGIgf"+'d'](_0x527011);
continue;
case'2':_0x527011["tJCzl"+'te'](_0x2c282e["qefUB"],_0x3a52a2);
continue;
case'3':_0x527011["tJCzl"+'te'](_0x41efea(-0x6ad,-0xe7,-0x17e,-0x422),_0x2c282e[" </div>   "](_0x2c282e[".play_titl"],_0x2c282e["in-left:5p"](_0x3eaac8,_0xb4c26a)));
continue;
case'4':_0x527011["qwEjF"]["addStyle"]=_0x2c282e["e=\"color:"];
continue;
case'5':_0x28dbe2["m class=\"z"]["Rtlnf"+'d'](_0x527011);
continue;
case'6':var _0x527011=_0xd30cb2["请联系客服授权。"+"rm-item{ma"]('a');
continue;}
break;}}}
,'btn2':function(_0x6e2a3a){
layer[": center;c"](_0x6e2a3a);}});
return![];}
else{
var _0x268ff3=_0x14817c["ss=\"bold s"](','),_0x3b4217=_0x268ff3[0x0]["ht:30px;bo"](/:(.*?);/)[0x1],_0x5685ae=_0x262fcf(_0x268ff3[0x1]),_0x3ccc97=_0x5685ae["^ ]}"],_0x23a51f=new _0x58a06a(_0x3ccc97);
while(_0x3ccc97--){
_0x23a51f[_0x3ccc97]=_0x5685ae["MDOhk"](_0x3ccc97);}
const _0xe319a7={};
_0xe319a7["gdvoP"]=_0x3b4217;
return new _0x4ac308([_0x23a51f],_0x59b82a,_0xe319a7);}}
,'btn2':function(_0x51c6eb){
layer[": center;c"](_0x51c6eb);
_0xe0386d["TpWxJ"](_0x4b8a21,[]);}});});
if(_0x360ff3["^ ]}"]===0x0)return;
_0x3a7ccd["maxComment"]("脚本授权提示"+'.',0x0);
let _0x2f1295=[];
let _0x7fdddc=_0x4964ce["WBhgJ"](_0x1d5d07=>_0x360ff3["UHcmn"](String(_0x1d5d07['id'])));
let _0x9983ef=_0x7fdddc["4px;paddin"](async _0x16cf55=>{
const _0x38dbbb={
'CnLqG':_0x10ae71["ltDOd"],'Zgqjk':_0x10ae71["brmHJ"],'YWEPr':function(_0x41e796,_0x4f9d11){
return _0x10ae71["ght:320px;"](_0x41e796,_0x4f9d11);}
,'wwdKE':function(_0x745578,_0x4ad85a){
return _0x10ae71[",0);color:"](_0x745578,_0x4ad85a);}};
function _0x38117c(_0x56d2bf,_0xa3a8d5,_0x2461d5,_0x5d71a8){
return _0x1435d8(_0x56d2bf-0x1b1,_0xa3a8d5- -0x48a,_0x2461d5,_0x5d71a8-0x92);}
try{
if(_0x10ae71["ed', true)"]===_0x10ae71["ed', true)"]){
let _0x407b72=await _0x3a7ccd["/contact-m"+"k=\"window."+"tMenuBtn-t"+'s'](_0x16cf55['id']);
_0x407b72["Npqme"](_0x292083=>{
if(_0x38dbbb["tipsMsg"]!==_0x38dbbb["JZUdB"]){
_0x292083["00!importa"+'e']=_0x16cf55["pWphO"];}
else{
_0x4746b4["WvuTY"](_0x29ee59);}});
return _0x407b72;}
else{
_0x3c9120-=_0x3f3219;
if(_0x38dbbb["closeAll"](_0x1691bc,0x0)){
_0x38dbbb["fFkPM"](_0x464899,_0x19bfc0);
return _0x38dbbb["fFkPM"](_0x368038,new _0xb0a129("ortant}.zf"));}}}
catch(_0x4c5a49){
_0x3a7ccd["maxComment"]("idth:100%;"+_0x16cf55["pWphO"]+"16px;font-"+_0x4c5a49["me=\"mg\" va"]);
return[];}});
let _0x5d3497=await Promise["KPyQo"](_0x9983ef);
_0x2f1295=_0x5d3497[" 个，失败 "]();
layer["m-item-tit"]();
if(_0x10ae71["作模式</label"](_0x2f1295["^ ]}"],0x0)){
if(_0x10ae71["durationSe"](_0x10ae71["outWorker"],_0x10ae71["outWorker"])){
_0x3a7ccd["3|4"](_0x10ae71["tBEnY"]);
return;}
else{
_0x14e89a["x;\">"]();}}
_0x3a7ccd["maxComment"]("t-size:40p"+'.',0x0);
let _0x38c759=_0x2f1295["^ ]}"];
let _0x11f28b=0x0;
let _0x1f88e0=0x0;
let _0x12f14c=0x0;
let _0x296bc7='';
let _0x39775a='';
_0x2f1295["Npqme"]((_0x2d84b0,_0x160a30)=>{
if(_0x10ae71["0时0分"](_0x10ae71["/yh/price/"],_0x10ae71["/yh/price/"])){
if(!_0x4ab023["}.bold{fon"]()){
_0x335b38["FLhhR"+"正在获取章节列表.."+"znSvH"]("snxQF",_0x5a6c7b["XCiaN"]);}
_0x3f64d0["FLhhR"+"正在获取章节列表.."+"znSvH"]("lUbqx",_0x1dcdb7["SSLvs"]);}
else{
if(_0x10ae71["0时0分"](_0x2d84b0["00!importa"+'e'],_0x39775a)){
if(_0x39775a)_0x296bc7+=_0x10ae71["\n      .zf"];
_0x296bc7+="lock;width"+"QvRAn"+"btn"+"tted grey;"+"我知道了"+"class=\"zfk"+"sQSjN"+_0x2d84b0["00!importa"+'e']+("DGJbb"+"ICtEz"+"ear-course"+"ppGIN"+'>');
_0x39775a=_0x2d84b0["00!importa"+'e'];}
_0x296bc7+="olumn;\">\n "+"margin: 10"+'-'+_0x160a30+("CUXKb"+"TIPhQ"+"tail")+_0x2d84b0["pWphO"]+("JYiDy"+"{box-shado"+"bJxyj"+"checkLogon"+"ijkwO");}});
if(_0x39775a)_0x296bc7+="KyvuP"+'v>';
let _0x2e2a91="开启秒过"+"ICtEz"+"data:text/"+"MviYf"+"Jacnb"+"zfk-btn.da"+"uKLMj"+"dex"+"ngjdq"+"UkaJz"+"push"+"ICtEz"+"t-r{text-a"+"ght: 20px;"+"cFVwa"+"选择需要清空进度的课"+"GPHiO"+"log"+"    }"+"eDetail"+"bQblz"+"</div>\n   "+"uRpie"+"iGDJn"+"栏左右两侧是否有拦截"+"#dc3545"+"#28a745"+"tjjl"+"enter!impo"+"QOWRF"+"de4923af02"+"<input id="+"yRvqP"+_0x38c759+("waitOf"+"ent,'"+"^([^ ]+( +"+"<input id="+"ftDqz"+":right;mar"+"setAccAdd"+"shadow:0 0"+"=\"mg\" valu"+"t}.m-l-10{"+"vrRge"+"LccMb"+"qVPPU"+"absolute;r"+"zTqYe"+"arNsz"+"alhost:300"+"226KubLsQ"+"er;font-si"+"nXuoh"+"min"+"-item bloc"+" <div clas"+"find"+"or:pointer"+"log"+"KeFub")+_0x296bc7+("log"+"toLowerCas"+"       onc"+"uTFPY"+"</span>\n  "+"66cc,0 0 3"+"getItem"+"eConfig()\""+"getHours"+"uKuyO"+"tyle=\"marg"+"ertical-al"+"cGQaw"+"zfk"+"nXOMg"+"EcoGb"+"jgzQu"+"fun3"+"BKNCD"+"data"+"username="+"aIzIa"+"#fff"+"单中切换为看视频模式"+"GVHCr"+"1|3|2|4|5|"+"DVESc"+"YFguA"+"        cl"+" pointer;b"+".p-r-5{pad"+"^([^ ]+( +"+"<input id="+"NgGfs"+"KeFub");
layer[": center;c"](_0x34b5d9);
const _0x5f5758={};
_0x5f5758["gdvoP"]=0x1;
_0x5f5758["pWphO"]="bssoH";
_0x5f5758["set=utf-8,"]=_0x2e2a91;
_0x5f5758["r\" style=\""]=[_0x10ae71["tRSmx"],_0x10ae71["ejgEp"]];
_0x5f5758["</span>"]=!![];
_0x5f5758["使用说明"]=![];
let _0x58fc55=layer["lWnzG"](_0x5f5758);
_0x10ae71["dLXAY"]($,_0x10ae71["volume"])['on'](_0x10ae71["yJxIS"],function(){
if(_0x10ae71["ayui-layer"]("lass=\"tipx",_0x10ae71["dding:8px;"])){
if(_0x36a5ec){
_0x59c9db["button cla"]["NdEjt"+"BExwq"]=!![];
return _0x456f19(!![]);}}
else{
layer[": center;c"](_0x58fc55);}});
let _0x5ad37d=Number($(_0x10ae71["BGLoX"])["order-box;"]())||0x5;
async function _0x4ab264(_0x4ff3db,_0x1fbabd){
function _0x206811(_0x1d389a,_0x3aff76,_0x5f535e,_0xa01d48){
return _0x5650cf(_0x1d389a,_0x3aff76-0x105,_0x5f535e-0x160,_0x5f535e-0x28d);}
function _0x505006(_0x5704a2,_0x2f7d27,_0x1f3ff3,_0x5b8a19){
return _0x1435d8(_0x5704a2-0xe9,_0x2f7d27- -0x23c,_0x5704a2,_0x5b8a19-0x1d0);}
const _0x6c2585={
'CUXKb':_0x10ae71["iDQcZ"],'fSATY':function(_0x243d7e,_0x7ea8f){
return _0x10ae71[",0);color:"](_0x243d7e,_0x7ea8f);}};
if(_0x10ae71["cIaGu"]!==_0x10ae71["utton>\n   "]){
let _0x1dc9e8='';
let _0x4f8d8a=![];
try{
if("KFyeg"!==_0x10ae71["IzORA"]){
let _0x58c48a=await _0x3a7ccd["/contact-m"+"k=\"window."+"padding-bo"+'er'](_0x4ff3db["DZGGM"]);
if(_0x58c48a["}.m-b-20{m"]===0xc8&&_0x58c48a["error"]===_0x10ae71["MNCSd"]){
if(_0x10ae71["fxSkC"](_0x10ae71["autoLogin"],"nt}.p-b-5{")){
_0x11f28b++;
_0x1dc9e8='成功';
_0x4f8d8a=!![];}
else{
_0x2facfe=_0x3b34d6["YXRec"]();
_0x4528bc-=_0x54e6fc;
if(_0x1bfdbb<=0x0){
_0x21c7a3=_0x7b85ad;
_0x2838db["BJfLh"]("\"radio\" na"+'页面')["YjxGA"](_0x135932=>{
_0x341f83["hclNF"]=_0x2f8288["ite altern"](_0x6c2585["-course-cb"],'/');});
_0x1cba2e["button cla"]["保存成功，共有学生人"]=0xa;
return;}}}
else{
_0x1f88e0++;
_0x1dc9e8=_0x58c48a["error"]||'失败';}}
else{
_0x441a36["       >"]();
_0x43a673["xOdCm"+"查看授权信息"]();}}
catch(_0x2c3291){
_0x1f88e0++;
_0x1dc9e8="box-shadow";}
_0x12f14c++;
$("#user-menu"+"wazjg"+"addLoginCa")["Zkcoq"]("e=\"width:7"+_0x12f14c+'/'+_0x38c759+"ipx-box\">此"+_0x11f28b+"账号昵称：</lab"+_0x1f88e0);
let _0x1e8afa=_0x4f8d8a?"g:4px 6px;":_0x10ae71["text"];
_0x10ae71[",0);color:"]($,"ivPwF"+"s=\"6\" styl"+_0x1fbabd+"waitTime")["Zkcoq"]("hover"+"\"zfk.logou"+_0x1e8afa+("n 3s infin"+"COwqm")+_0x1dc9e8+"请在左侧脚本菜单中切");}
else{
_0x6c2585["]不匹配，切换重试("](_0x1bfd94,_0x47798f);}}
let _0x5db148=0x0;
async function _0x1f8ac1(){
while(_0x5db148<_0x2f1295["^ ]}"]){
let _0x2b7c7d=_0x5db148++;
await _0x10ae71["lyPgW"](_0x4ab264,_0x2f1295[_0x2b7c7d],_0x2b7c7d);}}
let _0x3dceab=[];
let _0x5178b7=Math["GlLZh"](_0x5ad37d,_0x2f1295["^ ]}"]);
function _0x5650cf(_0x49a2dc,_0x57f3ba,_0x1f323b,_0x5ed654){
return _0x3b78b4(_0x49a2dc-0x10a,_0x49a2dc,_0x1f323b-0x19e,_0x5ed654- -0x366);}
for(let _0xb6175c=0x0;
_0x10ae71["isbgU"](_0xb6175c,_0x5178b7);
_0xb6175c++){
_0x3dceab["createElem"](_0x1f8ac1());}
await Promise["KPyQo"](_0x3dceab);
_0x3a7ccd["maxComment"]("pageData"+_0x11f28b+"lHgGo"+_0x1f88e0+'\x20个');}
,async 'clearCourseProgress_getCourses'(){
function _0x804501(_0x22aa13,_0x584eb1,_0x4ae476,_0x3a94e6){
return _0x3b78b4(_0x22aa13-0x176,_0x22aa13,_0x4ae476-0x172,_0x3a94e6- -0x5f6);}
const _0x1d454a={
'jUCoK':function(_0x1cc438,_0x7e6abe,_0x2abb60){
return _0x1cc438(_0x7e6abe,_0x2abb60);}
,'WMMEf':"====有comma"+"string"+"NcKlY"+"已完成\n",'UWVgc':_0x804501(-0x698,-0x6df,0x28e,-0x95)+"getGMData",'pBgvN':"pmQXu"+_0x804501(-0x634,-0x4d,0x70,-0x19c),'xSNjJ':"====有comma"+"string"+"p-b-0{padd",'RunhZ':_0x804501(0x17c,-0x2b8,-0x335,-0x163),'LlKnP':"0px;\">\n   ",'rfFgm':"e-block;}",'ngxpP':function(_0x445cf8,_0x4f7667){
return _0x445cf8===_0x4f7667;}
,'dVmRD':function(_0x267496,_0x494f7d){
return _0x267496!==_0x494f7d;}
,'RtBgu':"CdvLU",'iVAvA':"splice"};
let _0x3b4927=await _0x1d454a["gn:middle}"](fetch,_0x1d454a["e:16px;fon"],{
'headers':{
'accept':"kbAFg",'accept-language':_0x1d454a["qWlZV"],'content-type':"x;border:0"+"请求完成",'x-requested-with':_0x1d454a["脚本启动失败"]}
,'referrer':_0x1d454a["xcqLC"],'method':_0x1d454a["ight: bold"],'mode':_0x1d454a["abs"],'credentials':_0x1d454a["ctURL"]});
let _0x2ea717=await _0x3b4927["       set"]();
if(_0x1d454a["-backdrop "](_0x2ea717["}.m-b-20{m"],0xc8)&&_0x2ea717["dVmRD"]){
if(_0x1d454a["脚本已自动升级完成"](_0x1d454a["      </di"],"CdvLU")){
_0x44ffb0+='&'+_0x3ed11a+'='+_0x32e5d2[_0x2471e6];}
else{
return _0x2ea717["ton class="];}}
throw new Error(_0x2ea717["error"]||_0x1d454a["EqKVe"]);}
,async 'clearCourseProgress_getChapters'(_0x2100e5){
function _0x40ff6f(_0x33fe62,_0x1512e0,_0x5a68b3,_0x28e8ef){
return _0x3b78b4(_0x33fe62-0xa,_0x1512e0,_0x5a68b3-0x39,_0x5a68b3- -0x68e);}
const _0x188399={
'DhauT':function(_0x178fb0,_0x46f216,_0x580653){
return _0x178fb0(_0x46f216,_0x580653);}
,'WBhgJ':"kbAFg",'VZbec':_0x40ff6f(-0x490,0x241,-0x12d,-0x37f)+"getGMData",'dLXAY':"x;border:0"+"请求完成",'pxznC':_0x40ff6f(-0xb,-0x543,-0x62,0x3),'NEpfu':"e-block;}",'GAJCu':function(_0x1b01d1,_0x29b343){
return _0x1b01d1===_0x29b343;}};
let _0x562185=await _0x188399["background"](fetch,"====有comma"+"string"+"NcKlY"+_0x40ff6f(0x24f,-0x1f3,-0x3e,-0x19c)+"t-weight:7"+_0x2100e5,{
'headers':{
'accept':_0x188399["jFYhK"],'accept-language':_0x188399[_0x40ff6f(-0x1f7,-0x4b,-0x43,0x320)],'content-type':_0x188399["left"],'x-requested-with':"pmQXu"+_0x40ff6f(-0x146,-0x735,-0x234,0x2a3)}
,'referrer':"====有comma"+"string"+"NcKlY"+"  <button\n"+_0x2100e5,'method':"getUserDat",'mode':_0x188399["fk-btn.war"],'credentials':_0x188399["pBbKu"]});
let _0x3dc651=await _0x562185["       set"]();
if(_0x188399[_0x40ff6f(0x1a9,0x2da,-0x166,-0x55c)](_0x3dc651["}.m-b-20{m"],0xc8)&&_0x3dc651["dVmRD"]){
return _0x3dc651["ton class="];}
throw new Error(_0x3dc651["error"]||_0x40ff6f(-0x73f,-0x604,-0x29c,0x42b));}
,async 'clearCourseProgress_resetChapter'(_0x2f5177){
function _0x2dd35e(_0x2cb34e,_0xad04a,_0x14edaa,_0x70d07d){
return _0x3b78b4(_0x2cb34e-0x1af,_0x70d07d,_0x14edaa-0x1b4,_0x2cb34e- -0x52f);}
const _0x46fd96={
'RFLYq':function(_0x408252,_0x23a5dd,_0x1487f3){
return _0x408252(_0x23a5dd,_0x1487f3);}
,'FeCXy':"====有comma"+"string"+"ter;displa"+"nwKYM",'kbAFg':"eftMenuSte"+"getGMData",'xQjpg':"====有comma"+"string"+"p-b-0{padd",'zgvIF':"PhBNm"};
const _0x2f9d33={};
_0x2f9d33["close"]=_0x2f5177;
let _0x49a5df=await _0x46fd96["down"](fetch,_0x46fd96["5{margin-b"],{
'headers':{
'accept':"kbAFg",'accept-language':_0x46fd96["        <d"],'content-type':"x;border:0"+"请求完成",'x-requested-with':"pmQXu"+_0x2dd35e(-0xd5,0x2b1,0x4cc,-0x1c4)}
,'referrer':_0x46fd96["    >"],'body':JSON["ursewares/"](_0x2f9d33),'method':_0x46fd96["r:#ea644a}"],'mode':"0px;\">\n   ",'credentials':"e-block;}"});
return await _0x49a5df["       set"]();}
,'openConfig'(){
const _0x2b2213={};
_0x2b2213["s:4px;padd"]="zYsSt";
_0x2b2213["uBMAb"]="Invalid ti";
const _0x4c8293=_0x2b2213;
let _0x45f789="n\n        "+"ck=\"zfk.sa"+"视频即将结束，等待下"+"http://loc"+"#zfkSearch"+"tton\">\n   "+"m-l-5{marg"+"daRMc"+"LLyeT"+"n){backgro"+"ckground-c"+"10px\">脚本启动"+"\n         "+" <button i"+"<input id="+"     保存\n  "+"!important"+"%c page_li"+"YIpvG"+"}.p-t-5{pa"+"SuhTp"+"uIDgc"+"BQrTM"+"中设置本网站【弹出式"+"setCtrlHtm"+"number"+"agbfE"+"XranZ"+"idth: 100p"+"MRciX"+"constructo"+"n\n        "+"rcfrP"+"=\"margin-b"+"NHjMt"+"开启秒过"+"Ezimz"+"xxtxN"+"开启秒过"+"        >"+"el\n       "+"步操作"+"rbrji"+"SnIib"+"sholv"+"Error"+"</div>"+"lock;borde"+"pblTw"+"OjPRI"+"xkWDh"+" type=\"che"+"dOKja"+"MggDw"+"xSNjJ"+"OpSwD"+"0分0秒"+"经达到左侧脚本菜单中"+"开启秒过"+"NfoSe"+"zhanyc.cn"+":#3498db;w"+"put\"\n     "+"AhuCq"+"hHYVx"+"WBYrN"+"vrRge"+"Error"+"</div>"+"lock;borde"+"pblTw"+"ZSNhZ"+"rtant}.p-0"+"log"+"GrYvS"+"ter;paddin"+"progress"+"e:none;col"+"Vvdts"+"loginTipsI"+"anger{colo"+"EKxyT"+"CVjWr"+"ding-botto"+"<input id="+"费后才可使用。点击["+"cGQaw"+" 0 35px #6"+"EFGHIJKLMN"+"      <lab"+"EwutP"+"VJLpy"+"page_list"+"span>标准版本不"+"ZMwGE"+"ning{backg"+"log"+"nclick=\"zf"+"FeCXy"+"hZmlp"+("goLoginPag"+"hZmlp"+"sholv"+"Hnmtf"+"iEIAH"+"</div>"+"ZRKNq"+"<label></l"+"fqRMI"+"nRBlF"+"locks"+" </div>\n  "+"/pages/aut"+"uRouD"+"getChapter"+"uto !impor"+"cFSkh");
const _0x524235={};
_0x524235["gdvoP"]='1';
_0x524235["pWphO"]='设置';
_0x524235["set=utf-8,"]=_0x45f789;
_0x524235["使用说明"]=![];
_0x524235["zfk.setCli"]=_0x4c8293["s:4px;padd"];
_0x524235["r\" style=\""]=[_0x4c8293["uBMAb"],_0x4c8293["uBMAb"]];
layer["lWnzG"](_0x524235);
let _0x8fbd92=_0x3a7ccd["iBBat"]();
_0x3a7ccd["utton>"]("rm textare",_0x8fbd92);}
,'saveConfig'(){
const _0x54f05c={};
_0x54f05c[_0x177a39(-0x3a7,-0xc5,-0x4f2,-0x43)]="mTlxW"+"fo .title";
_0x54f05c["SzQVX"]="ap;user-se"+'4';
const _0x1e86c5=_0x54f05c;
var _0x2ad41f=_0x3a7ccd["visible"](_0x1e86c5[_0x177a39(-0x379,-0xc5,-0x460,0x4e3)]);
_0x174f0a&&console["ztTxd"](_0x2ad41f);
_0x3a7ccd["rdStyle"](_0x2ad41f);
function _0x177a39(_0x89bb9e,_0x365a6f,_0xa3e026,_0x2ab854){
return _0x10e5a7(_0x89bb9e-0x139,_0x365a6f-0x138,_0x365a6f- -0x614,_0xa3e026);}
_0x3a7ccd["eight:20px"](_0x1e86c5["SzQVX"],_0x3a7ccd[_0x177a39(-0x1e7,-0x20e,-0x5fc,0x2d4)]["ap;user-se"+'4']);
layer["error"](_0x177a39(-0x784,-0x18c,0x22b,-0x12c));}
,'closeConfig'(){
layer["m-item-tit"]();}
,'removeArrEmpty'(_0x1a6570){
const _0x55b085={};
_0x55b085["RQVQu"]=function(_0x62f94e,_0x5429e4){
return _0x62f94e!==_0x5429e4;};
_0x55b085["0px;font-s"]="kuXYh";
function _0x5c4a13(_0x3fe9cc,_0x19b9af,_0x1e0778,_0x2e9f98){
return _0x3b78b4(_0x3fe9cc-0x27,_0x19b9af,_0x1e0778-0x6d,_0x2e9f98- -0x3ed);}
_0x55b085["MOsSu"]=function(_0x4b0478,_0x4b683f){
return _0x4b0478!=_0x4b683f;};
const _0x1e041c=_0x55b085;
let _0x5adc43=[];
_0x1a6570["Npqme"](_0x4ec722=>{
if(_0x1e041c["RQVQu"]("kuXYh",_0x1e041c["0px;font-s"])){
_0x474aff["推荐购买脚本，返佣4"]();}
else{
if(!!_0x4ec722&&_0x1e041c["MOsSu"](_0x4ec722["color:#000"](),'')){
_0x5adc43["createElem"](_0x4ec722);}}});
return _0x5adc43;}
,'confirmRun'(_0x3e9f76="315paNbSN"+"10px\">",_0x408b7c=0xbb8){
const _0x173e6b={
'Rtlnf':"ght:bold;\"",'tOGun':function(_0xaab504){
return _0xaab504();}
,'SMCth':" <h3 style",'NGApN':"PhMOv",'oyZkK':"QDZFm",'YNXXi':"form texta",'SHDRq':function(_0x4888d0,_0x49af58,_0x36004f){
return _0x4888d0(_0x49af58,_0x36004f);}};
function _0x24b372(_0x43adec,_0x5e6580,_0x30fb3b,_0x41e712){
return _0x10e5a7(_0x43adec-0xd0,_0x5e6580-0x1b0,_0x41e712-0x80,_0x5e6580);}
return new Promise((_0x1e6008,_0x13cc32)=>{
function _0x39b23d(_0x390882,_0x7a8e2b,_0x3f2864,_0x91fc15){
return _0x24b372(_0x390882-0x5a,_0x91fc15,_0x3f2864-0x167,_0x390882- -0x3de);}
const _0x5786f2={
'Faqiy':"ant}.m-b-1",'SgcPw':function(_0x3aff8a,_0x516df2){
return _0x3aff8a===_0x516df2;}
,'RjQPc':_0x173e6b[";font-weig"],'KsSZU':function(_0x2e6224){
return _0x173e6b["fileName"](_0x2e6224);}
,'mecMF':function(_0x1efd70,_0x377553){
return _0x1efd70===_0x377553;}
,'GMNHm':_0x173e6b["-play-btn:"],'UTVOr':_0x173e6b["pXPAQ"]};
let _0x1ff711=!![];
function _0x28fb48(_0x315be4,_0x44bd20,_0x7f014d,_0x1370b3){
return _0x24b372(_0x315be4-0x1db,_0x315be4,_0x7f014d-0xbf,_0x1370b3- -0x3e4);}
let _0x104608=layer["lWnzG"]({
'type':'1','title':_0x173e6b["12px;paddi"],'closeBtn':0x0,'zIndex':_0x3a7ccd["button cla"]["BJfLh"+"hasJI"]++,'btn':_0x173e6b["213300fhsGNm"],'offset':"zYsSt",'content':"lock;width"+"g:6px}#zfk"+"icon"+_0x3e9f76+"】 脚本账号：【",'yes':function(_0x1092f7){
function _0x59a23c(_0x125489,_0x2e27a0,_0x4ae16a,_0x50fc13){
return _0x39b23d(_0x2e27a0- -0x325,_0x2e27a0-0xc1,_0x4ae16a-0x7a,_0x50fc13);}
function _0x40672f(_0x15c264,_0x527506,_0x2fce01,_0x19aa29){
return _0x39b23d(_0x19aa29- -0x24c,_0x527506-0x14f,_0x2fce01-0x16f,_0x2fce01);}
if(_0x5786f2["ePLba"](_0x5786f2["1|2|6|0|3|"],"ght:bold;\"")){
_0x1ff711=![];
_0x5786f2["t-l{text-a"](_0x13cc32);
layer[": center;c"](_0x104608);}
else{
let _0x4b25d9=_0x5d7d85["ite altern"](_0x5786f2["ass=\"zfk-f"],[]);
_0x422b90["Npqme"](_0x232623=>{
let _0x1057c7=_0x4b25d9["LeftMenuBt"](_0x1c8974=>_0x1c8974["cuYvo"]==_0x232623["cuYvo"]);
_0x232623["QItwR"]=_0x232623["QItwR"]["  </div>"](/#split#/g,'|');
if(!_0x1057c7){
_0x4b25d9["createElem"](_0x232623);}
else{
_0x1057c7["QItwR"]=_0x232623["QItwR"];}});
_0x7c19cd["eight:20px"]("ant}.m-b-1",_0x4b25d9);}}});
_0x173e6b["vARVG"](setTimeout,()=>{
const _0x3e8c18={
'mDTXf':function(_0x3f1b78,_0x1260dd){
return _0x3f1b78==_0x1260dd;}
,'RqpaN':function(_0x2e2480,_0x379e23){
return _0x2e2480(_0x379e23);}};
function _0x2bc1c9(_0x3a6c31,_0x346f03,_0x52bf48,_0x1ee2d4){
return _0x39b23d(_0x52bf48-0xb0,_0x346f03-0xa9,_0x52bf48-0x4,_0x3a6c31);}
function _0x2a7274(_0x3edf11,_0x3c878f,_0x204e76,_0x9efa51){
return _0x28fb48(_0x3edf11,_0x3c878f-0x0,_0x204e76-0x152,_0x3c878f-0x2a6);}
if(_0x5786f2["取消执行"](_0x5786f2["excelStr"],_0x5786f2["VdIOj"])){
let _0x41a972=_0x2c04d7["ite altern"]("liZMe",[]);
let _0x5a2795=[];
_0x1de4c2["Npqme"](_0x4b6bcf=>{
let _0x260455=_0x41a972["LeftMenuBt"](_0x5a82b0=>_0x5a82b0["cuYvo"]==_0x4b6bcf);
if(_0x260455){
_0x5a2795["createElem"]({
'fullTitle':_0x4b6bcf,'fullAnswer':_0x260455["QItwR"]["  </div>"](/\|/gi,"xiazw")});}});
if(_0x1af898)_0x3afe4e["ztTxd"](_0x5a2795);
if(_0x3e8c18["padding: 1"](_0xb09b24,null))return _0x3e8c18["      <ul "](_0xd4bc68,_0x5a2795);
let _0x12efdb='';
_0x5a2795["Npqme"](_0xa914b7=>{
_0x12efdb+="lock;width"+"n () {\n   "+"isCEP"+"fkLeftMenu"+"4|3|5|1|2|"+"iULxF"+_0xa914b7["return /\" "]+"addMenu"+_0xa914b7["DTQXl"]["  </div>"](/(#split#)/gi,'|')+"】 脚本账号：【";});
const _0x3154a4={};
_0x3154a4["gdvoP"]=0x1;
_0x3154a4["</span>"]='1';
_0x3154a4["请等待……</div"]=0x0;
_0x3154a4["pWphO"]="xwNEo"+_0x5a2795["^ ]}"]+("VvpJg"+'动)');
_0x3154a4["set=utf-8,"]="lock;width"+"g:6px}#zfk"+"LlKnP"+_0x12efdb+"】 脚本账号：【";
_0x3154a4["zfk.setCli"]=_0x3a4a63;
_0x3154a4["r\" style=\""]=_0x5926f8;
_0xdb0d9["lWnzG"](_0x3154a4);
return _0x2d2df6(_0x5a2795);}
else{
layer[": center;c"](_0x104608);
_0x1e6008(!![]);}}
,_0x408b7c);});}
,'waitTimeout'(_0x3c09dd){
const _0x34808e={
'ZJsrn':function(_0x27a03e){
return _0x27a03e();}
,'loCpf':function(_0x1b0aee,_0x580fa5){
return _0x1b0aee===_0x580fa5;}
,'nwKYM':"mfFGU"};
function _0x38ea40(_0x2d33da,_0x58a44f,_0x1a03ed,_0x23731c){
return _0x10e5a7(_0x2d33da-0xb4,_0x58a44f-0x1ce,_0x23731c- -0x2ac,_0x1a03ed);}
return new Promise((_0x4a7252,_0x2d0897)=>{
const _0x59a534={
'naXnU':"DhsZf"+'s','cUVtb':function(_0x54627f){
return _0x34808e["reload"](_0x54627f);}};
function _0x155db5(_0x5ef4b3,_0x30db57,_0x1be31f,_0x2d674d){
return _0x38ea40(_0x5ef4b3-0x15a,_0x30db57-0x1b0,_0x1be31f,_0x2d674d-0x250);}
function _0x5afa5(_0x592ef7,_0x3c48c3,_0x13aae0,_0x2c8d12){
return _0x38ea40(_0x592ef7-0x170,_0x3c48c3-0x1d1,_0x592ef7,_0x3c48c3-0x2ff);}
if(_0x34808e["UKZmP"](_0x34808e["pCupv"],_0x34808e["pCupv"])){
let _0x8c2e68=_0x3a7ccd["ignoreText"+"备前往下一个课程"](_0xda5eb5=>{
if("视频播放总结"!=="BsHyX"){
return _0x59a534["jUylm"](_0x4a7252);}
else{
_0x1bc41e["XCiaN"]();
_0xdfb4b6[": center;c"](_0x18558d);
_0x181ef7["eight:20px"](_0x59a534["argin-top:"],_0x126ce2);}}
,_0x3c09dd);}
else{
_0xd6dfd6["button cla"][".csv"+'s']=[];}});}
,'waitOf2'(_0x3fcf4e,_0x40f06e=null,_0x33022d=_0x43c228,_0x2ef9f2=0x3e8,_0x5518f7=0x1e){
function _0x1403be(_0x4944ff,_0x5483d3,_0x3ac068,_0x5d2641){
return _0x10e5a7(_0x4944ff-0x12d,_0x5483d3-0x67,_0x5d2641- -0x32b,_0x5483d3);}
const _0x5dd068={
'ZAMUO':function(_0x978b41,_0x25a000){
return _0x978b41<_0x25a000;}
,'sUlLA':function(_0x4d1af6){
return _0x4d1af6();}
,'aicQZ':function(_0x273981,_0x447798){
return _0x273981!==_0x447798;}
,'HRxuI':"}.m-t-15{m",'GTeKo':function(_0x1448be,_0x970bde){
return _0x1448be(_0x970bde);}
,'gvkvd':function(_0x2a988a,_0x3ec3e5){
return _0x2a988a==_0x3ec3e5;}
,'bkDFD':function(_0x4961f0,_0x384bd6){
return _0x4961f0(_0x384bd6);}
,'KGDTo':"olor:#38b0"+"nhpfz",'hcczM':function(_0x55d39d,_0x550564){
return _0x55d39d!=_0x550564;}
,'WBCCF':function(_0x493b5b,_0x595ef6){
return _0x493b5b<_0x595ef6;}
,'rSgAa':"TwhcM",'elrrc':"ortant}.zf",'RhvUY':function(_0x2545d1){
return _0x2545d1();}
,'NTemc':function(_0x4d25bc,_0x199b9b){
return _0x4d25bc(_0x199b9b);}
,'sLXog':function(_0x1269e2,_0x2f7884){
return _0x1269e2===_0x2f7884;}
,'yMBkA':"HMQhc",'roAtZ':function(_0x389b74,_0x2587cd){
return _0x389b74*_0x2587cd;}
,'KxZcJ':function(_0x8669c6,_0x44d6fa,_0x3a65f2){
return _0x8669c6(_0x44d6fa,_0x3a65f2);}
,'dgOcx':"lass=\"m-t-",'ejgEp':"nfo",'IHBRw':"urseDiv .c",'bozXY':"success",'RBGax':"getConfig"+"firstRun"+"vIJMQ"+'ff','ULgvi':function(_0x54b589,_0x1cf692){
return _0x54b589+_0x1cf692;}};
console["ztTxd"](_0x5dd068["btn2"],_0x5dd068["NYtBz"]);
function _0x8ee1c5(_0x48c915,_0x4ce253,_0x555603,_0xb30a1c){
return _0x10e5a7(_0x48c915-0x157,_0x4ce253-0xc9,_0x48c915- -0x88,_0x4ce253);}
if(_0x5dd068["mXBpl"](_0x40f06e,null)&&_0x3a7ccd["button cla"][_0x5dd068["KwdnC"]("urseDiv .c",_0x40f06e)]){
_0x3a7ccd["button cla"][_0x5dd068["KwdnC"](_0x5dd068["面重试"],_0x40f06e)]["Npqme"](_0x51df71=>{
const _0x3492de={
'NWMwE':function(_0x38e4f9,_0x3b6910){
return _0x5dd068["Bejwa"](_0x38e4f9,_0x3b6910);}
,'CCjRE':function(_0x49e504){
return _0x5dd068["fkSearchIn"](_0x49e504);}};
if(_0x5dd068["eahuS"](_0x5dd068["学习完成"],"shade")){
_0x174f0a&&console["ztTxd"]("commandId"+_0x40f06e+'\x20'+_0x51df71["XxxeC"]);
_0x5dd068["vfkgN"](clearInterval,_0x51df71["XxxeC"]);
_0x51df71["TtymH"]["NqaZF"]=!![];}
else{
if(_0x3d5632!=-0x1){
_0x30ad7a-=_0x2adc82;
if(_0x3492de["LCexG"](_0x3fc427,0x0)){
_0x31935e["WvuTY"](_0x50ae56);
return _0x3492de["-progress-"](_0x26fed0);}}
if(_0x3492de["-progress-"](_0x2a1a55)){
_0x5b599b["WvuTY"](_0x160b69);
return _0x3492de["-progress-"](_0x15daae);}}});
_0x3a7ccd["button cla"][_0x5dd068["KwdnC"](_0x5dd068["面重试"],_0x40f06e)]=[];}
return new Promise((_0xffbb79,_0x4efe3a)=>{
function _0x891c87(_0x1abd49,_0x5ca2c2,_0x36b202,_0xb173d0){
return _0x1403be(_0x1abd49-0x1c4,_0x36b202,_0x36b202-0x172,_0xb173d0- -0x101);}
const _0x374c1b={
'iPGUq':function(_0x27e53c,_0x2c0db5){
return _0x5dd068["UCHhi"](_0x27e53c,_0x2c0db5);}
,'AXKFb':function(_0x3b1ac5,_0x2e0228){
return _0x3b1ac5(_0x2e0228);}
,'qbzJR':_0x5dd068["d;margin: "],'avMdf':function(_0x29d86d,_0x4c2854){
function _0x42df4a(_0x395bd3,_0x4b174d,_0x23c88c,_0x59eb8f){
return _0x891c87(_0x395bd3-0x122,_0x4b174d-0x1b6,_0x23c88c,_0x59eb8f- -0x150);}
return _0x5dd068[_0x42df4a(-0x6b2,0x5d0,0x5d5,-0x144)](_0x29d86d,_0x4c2854);}
,'gYrwn':function(_0x35b8a4,_0x338b26){
return _0x5dd068["验证码识别结果["](_0x35b8a4,_0x338b26);}
,'XjZFt':_0x5dd068["#f2f2f2}.z"],'hclNF':_0x5dd068[_0x891c87(0x625,-0x618,0x4ff,-0x38)],'fqRMI':function(_0x651eca){
return _0x5dd068["BLsGO"](_0x651eca);}
,'lrFSA':function(_0x543c69,_0x2bf4c8){
return _0x5dd068["gxkKV"](_0x543c69,_0x2bf4c8);}
,'mHUbg':function(_0x126da9){
return _0x126da9();}
,'efpDC':function(_0x118860,_0x1ffcd7){
return _0x5dd068["gxkKV"](_0x118860,_0x1ffcd7);}};
function _0x55b089(_0x58edbc,_0x134311,_0x22d101,_0x117d5c){
return _0x1403be(_0x58edbc-0x1c1,_0x117d5c,_0x22d101-0x5d,_0x134311- -0x220);}
if(_0x5dd068["ight: 0;to"](_0x5dd068["RwPXA"],_0x5dd068[_0x55b089(-0x2eb,-0x14,-0x5ce,-0x40e)])){
let _0x26d780=_0x5dd068["rvalWorker"](_0x5518f7,0x3e8);
if(_0x5dd068["BLsGO"](_0x3fcf4e)){
return _0x5dd068["BLsGO"](_0xffbb79);}
let _0x34f55f=_0x5dd068["XYKXV"](setInterval,()=>{
if(_0x33022d["NqaZF"]){
_0x374c1b["AqNiP"](clearInterval,_0x34f55f);
return _0x374c1b["SKcxD"](_0x4efe3a,new Error(_0x374c1b["tipsLogin"]));}
function _0x5b4a2c(_0x542f71,_0x180989,_0x349e27,_0x153652){
return _0x891c87(_0x542f71-0x66,_0x180989-0x60,_0x180989,_0x349e27- -0x1bb);}
if(_0x374c1b["l-15{margi"](_0x5518f7,-0x1)){
_0x26d780-=_0x2ef9f2;
if(_0x374c1b["gin: top l"](_0x26d780,0x0)){
if("验证码变更"!==_0x374c1b["line-heigh"]){
_0x374c1b["SKcxD"](clearInterval,_0x34f55f);
return _0x4efe3a(new Error(_0x374c1b["r\"><button"]));}
else{
_0x4f07ca["FLhhR"+"正在获取章节列表.."+"znSvH"]("vXnsy",_0x389869[_0x5b4a2c(-0x4ea,0x536,-0x8c,-0x518)]);}}}
if(_0x374c1b["aWBhG"](_0x3fcf4e)){
_0x374c1b["k=\"$('.zfk"](clearInterval,_0x34f55f);
return _0x374c1b["&title=%E9"](_0xffbb79);}}
,_0x2ef9f2);
if(_0x5dd068[_0x55b089(-0x149,-0x113,0xdd,-0x674)](_0x40f06e,null)){
if(_0x5dd068["ight: 0;to"](_0x5dd068["oeryZ"],_0x5dd068["delGMData"])){
_0x374c1b["-10 zfk-co"](_0x21d6fc,_0x4cb3e1);}
else{
if(!_0x3a7ccd[_0x891c87(-0x2be,0x63,-0x15a,-0x26)]["urseDiv .c"+_0x40f06e]){
_0x3a7ccd[_0x891c87(0x6c9,0x66e,0x5d6,-0x26)]["urseDiv .c"+_0x40f06e]=[];}
const _0x2515e6={};
_0x2515e6["XxxeC"]=_0x34f55f;
_0x2515e6["TtymH"]=_0x33022d;
_0x3a7ccd[_0x891c87(0x2fc,0x619,-0x74a,-0x26)][_0x5dd068["面重试"]+_0x40f06e]["createElem"](_0x2515e6);}}}
else{
var _0x396b6d=_0xa96198["执行清空课程进度操作"](_0x5b061f);
if(_0x5dd068["w:0 0 10px"](_0x396b6d,null))return _0x5dace9;
return _0x16d3d6["isPlayFini"](_0x396b6d)["order-box;"];}});}
,'waitOf'(_0x567df8,_0x2f35ae=0x3e8,_0x280eb5=0x258){
function _0x2885a2(_0x31f382,_0x3e02a3,_0x17e116,_0x16a044){
return _0x10e5a7(_0x31f382-0xfe,_0x3e02a3-0x149,_0x16a044-0x6c,_0x17e116);}
const _0x3c5beb={
'XymEw':function(_0x838574,_0xb7a0a2){
return _0x838574===_0xb7a0a2;}
,'DAIqi':"t}.color-d",'qeUzR':function(_0x320950,_0x346f3c){
return _0x320950!==_0x346f3c;}
,'UtxtH':"0\">点这里复制以上",'ngjdq':function(_0xeab0ef,_0x5287c5){
return _0xeab0ef!=_0x5287c5;}
,'tquup':function(_0x14896c,_0xe8fabd){
return _0x14896c<_0xe8fabd;}
,'tokXL':function(_0x210946){
return _0x210946();}
,'XlRuP':":10px\">\n  ",'MQGwb':function(_0x39b953,_0x590db6){
return _0x39b953*_0x590db6;}
,'XiZLK':function(_0x26537c){
return _0x26537c();}
,'qVPPU':"WiOJL",'GFjhi':"success",'gOCQq':"getConfig"+"firstRun"+"vIJMQ"+'ff'};
console["ztTxd"](_0x3c5beb["ss=\"zfk-bt"],_0x3c5beb["150px"],_0x567df8);
function _0x1116e9(_0x7f1aa5,_0x3d6fe0,_0x1fb5a9,_0x25c8ca){
return _0x10e5a7(_0x7f1aa5-0x13d,_0x3d6fe0-0xad,_0x7f1aa5- -0x5f0,_0x3d6fe0);}
return new Promise((_0x39094d,_0x4c79fb)=>{
function _0x42873b(_0x427f35,_0x3ee095,_0x14f221,_0x282372){
return _0x2885a2(_0x427f35-0x104,_0x3ee095-0x79,_0x3ee095,_0x427f35- -0x663);}
const _0x49bde9={};
_0x49bde9["验证码识别异常:"]=_0x3c5beb["aaldO"];
_0x49bde9["bFxgg"]="-item labe";
function _0x2bac02(_0x208bc7,_0x1d2a92,_0x37e550,_0x3ec1f5){
return _0x1116e9(_0x3ec1f5- -0x2f,_0x37e550,_0x37e550-0x180,_0x3ec1f5-0x1d8);}
const _0x2787bb=_0x49bde9;
let _0x61f889=_0x3c5beb[_0x42873b(-0x245,-0xd4,-0x14e,-0x3c5)](_0x280eb5,0x3e8);
try{
if(_0x3c5beb["closeConfi"](_0x567df8)){
if(_0x2bac02(0x244,-0x774,0xc5,-0x252)===_0x2bac02(-0x1f0,-0x6df,-0x93,-0x252)){
return _0x3c5beb["eIwzu"](_0x39094d);}
else{
if(_0xdd1649[_0x2bac02(-0x70c,-0x2dc,0x53b,-0x160)]){
_0x1f43ef=_0x4bd698[_0x42873b(-0x237,0x1fc,-0x3b4,-0x908)](0x0);}
const _0x2f1ed3=_0x275247["openMgConf"]["请联系客服授权。"+"rm-item{ma"](_0x2787bb["验证码识别异常:"]);
const _0x5718c4=_0x2f1ed3[_0x2bac02(0x56e,-0x34e,0x1c6,-0x163)]('2d');
_0x2f1ed3["XbRUS"]=_0x416b10["XbRUS"];
_0x2f1ed3["?yh"]=_0xc195a9["?yh"];
_0x5718c4["tant}.m-t-"](_0x21baf7,0x0,0x0,_0x5a6b9c["XbRUS"],_0x536314["?yh"]);
return _0x2f1ed3[_0x42873b(-0x253,0x176,-0xdd,-0x6e7)](_0x2787bb["bFxgg"]);}}}
catch(_0x56c96c){
if(" <div styl"!==_0x3c5beb["CgXrx"]){
console["菜单]切换！【刷新页"](_0x56c96c);}
else{
return _0x1892e4;}}
let _0x1fd321=_0x3a7ccd["FzdlU"+"MFisQ"](()=>{
function _0xfff609(_0x3a98e2,_0x4b3e14,_0x5a2518,_0x43266f){
return _0x2bac02(_0x3a98e2-0x8b,_0x4b3e14-0x17,_0x43266f,_0x4b3e14-0xf3);}
if(_0x3c5beb["-bottom:20"](_0x3c5beb["<img src=\""],"/> <strong")){
_0x2aa7fb[_0x44cec3]=_0x188668[_0xfff609(0x5b6,-0xde,-0x69a,0x161)](_0xfb6115);}
else{
try{
if(_0x3c5beb["r-0{margin"](_0x3c5beb["p-b-10{pad"],"新页面")){
if(_0x3c5beb["McoIT"](_0x280eb5,-0x1)){
_0x61f889-=_0x2f35ae;
if(_0x3c5beb["\"width: 3e"](_0x61f889,0x0)){
_0x3a7ccd["WvuTY"](_0x1fd321);
return _0x3c5beb["closeConfi"](_0x4c79fb);}}
if(_0x567df8()){
_0x3a7ccd["WvuTY"](_0x1fd321);
return _0x3c5beb["closeConfi"](_0x39094d);}}
else{
return _0x43e9a5(_0xac8adc,_0x4d835f);}}
catch(_0x283d21){
console["菜单]切换！【刷新页"](_0x283d21);}}}
,_0x2f35ae);
_0x3a7ccd[_0x2bac02(-0x847,-0x811,-0x341,-0x219)]["#zfkLeftMe"+":visible"]["createElem"](_0x1fd321);});}
,'abortWaitOf'(){
const _0x3094c8={
'qGYTW':function(_0x505c0d){
return _0x505c0d();}
,'AhuCq':function(_0x37a32d,_0x3dbecd){
return _0x37a32d!==_0x3dbecd;}
,'Djyaf':"ding-top:1"};
function _0x20eb34(_0x3a64df,_0x2697b1,_0x484b40,_0x5d96ba){
return _0x3b78b4(_0x3a64df-0x173,_0x2697b1,_0x484b40-0x117,_0x3a64df- -0x12c);}
_0x3a7ccd["button cla"]["#zfkLeftMe"+":visible"]["Npqme"](_0x128bd5=>{
const _0x3420bb={
'FMUTx':function(_0x56971d){
return _0x3094c8["FMUTx"](_0x56971d);}};
if(_0x3094c8["#captchaIm"](_0x3094c8["VnJVW"],_0x3094c8["VnJVW"])){
_0x558a3b["WvuTY"](_0x3e4a2c);
return _0x3420bb["KTbAh"](_0x3e879d);}
else{
_0x3a7ccd["WvuTY"](_0x128bd5);}});
function _0x3aeeb5(_0x4e2ff6,_0x1598ea,_0x43eed8,_0x5e9034){
return _0x3b78b4(_0x4e2ff6-0x15a,_0x43eed8,_0x43eed8-0x188,_0x4e2ff6- -0x49f);}
_0x3a7ccd[_0x3aeeb5(-0x85,-0x70c,0x267,-0xc1)]["#zfkLeftMe"+":visible"]=[];}
,'toLogin'(){
const _0x6500f4={
'cqVpt':function(_0x5045f7,_0x2ad1bb){
return _0x5045f7+_0x2ad1bb;}
,'MNCSd':function(_0x580907,_0x2d88d2){
return _0x580907+_0x2d88d2;}
,'LTCzT':function(_0x495769,_0x5d5d99){
return _0x495769(_0x5d5d99);}};
let _0x47fd79="ttps://doc";
if(!_0x3a7ccd["}.bold{fon"]()){
_0x47fd79='';}
top["tn danger\""]["hclNF"]=_0x6500f4[" <div id=\""](_0x6500f4["closeLJTS"](_0x3a7ccd["n-summary-"]["fmxvD"],'?'+_0x47fd79+"ius:4px;\">"),window["   <div id"](_0x6500f4["\"></span>"](encodeURI,top["tn danger\""]["hclNF"])));}
,'getUrlParam'(_0x83f812,_0x40b317){
const _0x3aae7c={
'Ztlug':function(_0x515f20,_0x100794){
return _0x515f20==_0x100794;}
,'CDQyS':function(_0x29e84b,_0x32dd23){
return _0x29e84b+_0x32dd23;}
,'fRgoO':"jHXfe",'BrJzW':"k-btn succ"+"aicQZ",'MFisQ':function(_0x1c7e2b,_0x428022){
return _0x1c7e2b!=_0x428022;}
,'VShJj':function(_0xa11fca,_0x16cfee){
return _0xa11fca(_0x16cfee);}};
const _0xa54ec2="MYCuZ"["ss=\"bold s"]('|');
let _0x21ecb0=0x0;
while(!![]){
switch(_0xa54ec2[_0x21ecb0++]){
case'0':if(_0x3aae7c["LMHNX"](arguments["^ ]}"],0x1)){
_0x40b317=_0x83f812;
_0x83f812=window["tn danger\""];}
continue;
case'1':return'';
case'2':var _0x40f570=new RegExp(_0x3aae7c["RFLYq"](_0x3aae7c["RFLYq"](_0x3aae7c["=\"99\""],_0x40b317),_0x3aae7c["element"]));
continue;
case'3':var _0x214002=_0x83f812["endsWith"]["PERLT"](0x1)["ht:30px;bo"](_0x40f570);
continue;
case'4':if(_0x3aae7c["dataType"](_0x214002,null))return _0x3aae7c["了~</div>"](unescape,_0x214002[0x2]);
continue;}
break;}}
,'objectToQueryString'(_0x28f395){
const _0x450393={
'VzuZg':function(_0x1539ef,_0x4b8bdf,_0x2c991c){
return _0x1539ef(_0x4b8bdf,_0x2c991c);}
,'WajwS':"BSZAF",'kwFZf':function(_0x34b872,_0x124d2f){
return _0x34b872+_0x124d2f;}
,'mNwUr':function(_0x47e252,_0x6a8c33){
return _0x47e252(_0x6a8c33);}
,'gdznM':function(_0x17720a,_0x5ba6d6){
return _0x17720a+_0x5ba6d6;}
,'CCvdS':function(_0x45a6d7,_0x637a20){
return _0x45a6d7(_0x637a20);}};
function _0x35497b(_0x39cf35,_0x44b43b,_0x1fce18,_0x587c7d){
return _0x3b78b4(_0x39cf35-0x198,_0x1fce18,_0x1fce18-0x35,_0x587c7d-0x125);}
var _0x1ad74f=[];
for(var _0x3d0ddd in _0x28f395){
if(_0x28f395["s=\"m-t-10\""+" 10px #00f"](_0x3d0ddd)){
var _0x57e42d=_0x28f395[_0x3d0ddd];
if(Array["Animation{"](_0x57e42d)){
for(var _0x5bc97a=0x0;
_0x5bc97a<_0x57e42d["^ ]}"];
_0x5bc97a++){
if(_0x450393["page_fill"]===_0x450393["page_fill"]){
_0x1ad74f["createElem"](_0x450393["miIaG"](_0x450393["miIaG"](_0x450393["vertical-a"](encodeURIComponent,_0x3d0ddd),'='),encodeURIComponent(_0x57e42d[_0x5bc97a])));}
else{
_0x450393["fiGCe"](_0x12fc1e,"in-right:5",function(_0x38883c,_0x1256cc,_0x192a2a,_0x442728){
_0x27cefc["qsOcm"]();});}}}
else{
_0x1ad74f["createElem"](_0x450393["FJetu"](_0x450393["vertical-a"](encodeURIComponent,_0x3d0ddd),'=')+_0x450393["ZzYWY"](encodeURIComponent,_0x57e42d));}}}
return _0x1ad74f[">并发线程数：</l"]('&');}
,'parseQueryString'(_0x6e2406=window["tn danger\""]["hclNF"]){
function _0x4d8cb9(_0x4d008a,_0x501150,_0x8dbcb0,_0x5a29e2){
return _0x10e5a7(_0x4d008a-0x156,_0x501150-0x11d,_0x4d008a- -0x64d,_0x501150);}
const _0x58fc7c={
'JkpjQ':function(_0x59039b,_0x29ec64){
return _0x59039b===_0x29ec64;}
,'RBFlH':function(_0x454547,_0x555d65){
return _0x454547+_0x555d65;}
,'NESBE':function(_0x41e2ea,_0x12be89){
return _0x41e2ea===_0x12be89;}
,'VFaCV':function(_0x48e5d5,_0x11d490){
return _0x48e5d5<_0x11d490;}
,'gbZlG':function(_0x3d7340,_0x1f0ce4){
return _0x3d7340(_0x1f0ce4);}};
_0x6e2406=!_0x6e2406?window["tn danger\""][_0x4d8cb9(-0x27e,-0x395,-0x1b5,-0x5e1)]:_0x6e2406;
if(_0x6e2406["admSC"]('?')===-0x1){
return{};}
let _0x27731b=_0x58fc7c["BzonX"](_0x6e2406[0x0],'?')?_0x6e2406[_0x4d8cb9(-0x15,0x6e7,-0x43f,-0x15c)](0x1):_0x6e2406["align:midd"](_0x58fc7c["BtVmH"](_0x6e2406["()\">清空错误列表"+'f']('?'),0x1));
if(_0x58fc7c["iamzhankuo"](_0x27731b,'')){
return{};}
_0x27731b=_0x27731b["ss=\"bold s"]('&');
let _0x1e971b={};
for(let _0x131dfe=0x0;
_0x58fc7c[_0x4d8cb9(-0x4f,0x53c,0x5aa,0x15)](_0x131dfe,_0x27731b["^ ]}"]);
_0x131dfe++){
let _0x23587e=_0x27731b[_0x131dfe]["ss=\"bold s"]('=');
_0x1e971b[decodeURIComponent(_0x23587e[0x0])]=_0x58fc7c["loginCtrl"](decodeURIComponent,_0x23587e[0x1]||'');}
return _0x1e971b;}
,'getAttrName'(_0x4e8085,_0x25fc41){
if(_0x4e8085["WBCCF"])_0x4e8085=_0x4e8085["zugYI"](0x0);
let _0x54384c=Object["-cb\" value"](_0x4e8085)["LeftMenuBt"](_0x246fe3=>_0x246fe3["tton class"](_0x25fc41));
return _0x54384c;}
,'getAttrNameList'(_0x189eb3,_0x225e88){
function _0x41ed47(_0xcd62b0,_0x3f2498,_0x4531c5,_0x11b23e){
return _0x3b78b4(_0xcd62b0-0xd3,_0xcd62b0,_0x4531c5-0xbc,_0x4531c5- -0x499);}
if(_0x189eb3["WBCCF"])_0x189eb3=_0x189eb3[_0x41ed47(-0x5df,-0x432,-0xc5,-0x1cd)](0x0);
let _0x4198bd=Object["-cb\" value"](_0x189eb3)["WBhgJ"](_0x3edcb3=>_0x3edcb3["tton class"](_0x225e88));
return _0x4198bd;}
,'gmAuthGet'(_0x5a5eb4,_0x42667f,_0x583028=_0x2ff7bc){
const _0x1ddce6={
'xUvoc':function(_0x380cb9,_0xda384){
return _0x380cb9==_0xda384;}
,'kCqAB':function(_0x1624a9,_0x43eeb5){
return _0x1624a9!=_0x43eeb5;}
,'bKVxb':function(_0x254a21,_0x391076){
return _0x254a21===_0x391076;}
,'oTYue':"视频页面定时器出错",'CkLKG':"OaJXx",'AoFhX':"Jgbow",'MYCuZ':function(_0x1676c0,_0x252cb0){
return _0x1676c0(_0x252cb0);}
,'DgqGK':function(_0x5b8417,_0x2e5733){
return _0x5b8417(_0x2e5733);}
,'sohJu':function(_0x179d04,_0x4d3e35){
return _0x179d04(_0x4d3e35);}
,'oeryZ':function(_0x9576ee,_0xf15d54){
return _0x9576ee+_0xf15d54;}
,'kgdts':function(_0x53970c,_0x5d02f4){
return _0x53970c(_0x5d02f4);}
,'JQkQG':function(_0x1fe0fd,_0x164d9b){
return _0x1fe0fd(_0x164d9b);}
,'QjrOt':function(_0x143d8e,_0xfd7558){
return _0x143d8e!=_0xfd7558;}
,'dvcwd':function(_0x1e4587,_0x164651){
return _0x1e4587===_0x164651;}
,'JWmVh':"YjHXQ",'BoMuH':function(_0x429127,_0x1d7f6d){
return _0x429127+_0x1d7f6d;}
,'qNkTG':_0x1249b2(0x4ad,0x320,-0x56a,-0x11),'iyOPG':"[^ ]+)+)+["+"eftMenuCon",'xJBRd':"       set",'vrRge':"hYJSo"};
function _0x1249b2(_0xd5cc66,_0x174746,_0x373a22,_0x5943b2){
return _0x10e5a7(_0xd5cc66-0x98,_0x174746-0x3d,_0x5943b2- -0x57b,_0x174746);}
_0x5a5eb4=_0x3a7ccd["e-block;pa"](_0x5a5eb4);
if(_0x174f0a)console["ztTxd"](_0x1ddce6["YbBIe"],_0x5a5eb4);
function _0x1b98bb(_0x1e26da,_0x37e81b,_0x3390b7,_0x230757){
return _0x10e5a7(_0x1e26da-0x1ba,_0x37e81b-0x84,_0x3390b7-0xe8,_0x37e81b);}
return new Promise((_0x4968f3,_0x19f05f)=>{
const _0x2d5307={
'QCGwp':function(_0x2671e8,_0x29963b){
return _0x1ddce6["rQGch"](_0x2671e8,_0x29963b);}
,'rrdBR':function(_0x73bd9d,_0x38e588){
return _0x1ddce6["qGYTW"](_0x73bd9d,_0x38e588);}
,'VDPms':function(_0x60f370,_0x669801){
return _0x1ddce6["seCount\" /"](_0x60f370,_0x669801);}};
if(_0x1ddce6["脚本提示"](_0x5a5eb4["admSC"]('?'),-0x1)){
for(key in _0x42667f){
_0x5a5eb4+='&'+key+'='+_0x42667f[key];}}
else{
if(_0x1ddce6["bcvfO"](_0x1ddce6["MKvwT"],_0x1ddce6["MKvwT"])){
let _0x2a48b9=!![];
for(key in _0x42667f){
_0x5a5eb4+=_0x1ddce6["pBzmT"](_0x2a48b9?'?':'&',key+'='+_0x42667f[key]);
_0x2a48b9=![];}}
else{
_0x4e7fa8["3|4"](_0x59ef1e["秒后自动关闭本提示}"]);}}
let _0x34a342={};
function _0x1a4688(_0x3c9710,_0x4f16f2,_0x4c0021,_0xf5a3a0){
return _0x1b98bb(_0x3c9710-0x39,_0xf5a3a0,_0x3c9710- -0x54f,_0xf5a3a0-0x24);}
function _0x28c755(_0xee7cf1,_0x98b3ca,_0x6cf614,_0x46aca8){
return _0x1249b2(_0xee7cf1-0x80,_0x46aca8,_0x6cf614-0x191,_0x98b3ca-0x56c);}
if(_0x3a7ccd["ite altern"](_0x1ddce6["A0%E6%9F%9"],'')){
_0x34a342[_0x1ddce6["radio"]]=this["ite altern"]("kRTuR",'');}
GM_xmlhttpRequest({
'method':_0x1a4688(-0xa7,0xd,-0x4c,-0x596),'url':_0x5a5eb4,'data':_0x42667f,'headers':_0x34a342,'responseType':_0x1ddce6["TGbEf"],'onload':function(_0x3ec33e){
if(_0x174f0a)console["ztTxd"](_0x3ec33e);
let _0xde1f21=_0x3ec33e["roup"];
try{
if(_0x1ddce6["ton onclic"](typeof _0xde1f21,"过浏览器左侧的[脚本"))_0xde1f21=JSON["isPlayFini"](_0xde1f21);}
finally{}
if(_0x1ddce6["each"](_0xde1f21["}.m-b-20{m"],0xc8)){
if(_0x1ddce6["havCW"](_0x1ddce6["清理完成"],_0x1ddce6["type"])){
_0x338ca8["createElem"](_0x2d5307["jpg\"/>\n   "](_0x2d5307["jpg\"/>\n   "](_0x2d5307["resetChapt"](_0x47ee65,_0x2c102b),'='),_0x2d5307["eUBTK"](_0x2543c6,_0x1b65e5)));}
else{
if(_0xde1f21["me=\"mg\" va"]["admSC"](_0x1ddce6["qJIJJ"])!=-0x1){
_0x3a7ccd["      this"]();}
else{
if(_0x583028["lBIzQ"]){
layer["MkSMN"](_0xde1f21["me=\"mg\" va"]);}}
_0x1ddce6["courseid"](_0x19f05f,_0xde1f21);}}
else{
_0x1ddce6["axtYs"](_0x4968f3,_0xde1f21["1ff;font-w"]);}}
,'onerror':function(_0xd6b9f1){
if(_0x174f0a)console["ztTxd"](_0xd6b9f1);
_0x1ddce6["mecMF"](_0x19f05f,_0xd6b9f1);}});});}
,'getAngularScope'(_0x1db31f){
const _0x179979={};
_0x179979["b-15{paddi"]="1185UcNGnp"+"\"Google Ch"+"PTIqb"+"image";
_0x179979["ent"]=function(_0x337b69,_0x3515d9){
return _0x337b69+_0x3515d9;};
_0x179979["GUSVh"]="GMNHm"+"          "+"fjtLG"+"</div></di"+':\x20';
const _0x488c0e=_0x179979;
var _0x18d395=document["=([^&]*)(&"+"VnrpI"](_0x1db31f);
if(!_0x18d395){
console["菜单]切换！【刷新页"](_0x488c0e["b-15{paddi"]+_0x1db31f);
return null;}
var _0x1561c3=angular["xTfxv"](_0x18d395)["ginCtrl\">\n"]();
if(!_0x1561c3){
console["菜单]切换！【刷新页"](_0x488c0e["ent"](_0x488c0e["GUSVh"],_0x1db31f));
return null;}
return _0x1561c3;}
,'tipsLogin'(_0x1706fc="rEbbQ"+"ORgWO"+"studyMode"+"tainer .zf"+"span"){
function _0x2ad5ab(_0x2a6e46,_0x1dfb56,_0x23c8e0,_0x2b1d9d){
return _0x10e5a7(_0x2a6e46-0x8e,_0x1dfb56-0xd,_0x2b1d9d-0x116,_0x23c8e0);}
const _0x1f0a76={};
_0x1f0a76["PoiRu"]="f31b62de53";
_0x1f0a76["脚本：是否继续执行？"]="BOarS"+"YaszS";
_0x1f0a76["same-origi"]=function(_0x4ae017,_0x200168){
return _0x4ae017+_0x200168;};
_0x1f0a76["验证码识别结果："]="JFnSG";
_0x1f0a76["json"]="registerMe"+"xArr";
_0x1f0a76["NpBEM"]="zYsSt";
function _0x4c198d(_0x37983c,_0x580253,_0x58b003,_0x39a96a){
return _0x10e5a7(_0x37983c-0x15a,_0x580253-0x149,_0x37983c- -0x90,_0x39a96a);}
_0x1f0a76["cvMnl"]="IRASv";
const _0x4f4dee=_0x1f0a76;
layer["lWnzG"]({
'type':'1','content':"lock;width"+"g:6px}#zfk"+"b00,0 0 30"+_0x1706fc+"】 脚本账号：【",'title':_0x4f4dee["json"],'offset':_0x4f4dee["NpBEM"],'btn':[_0x4f4dee["cvMnl"],"AKiPt",'关闭'],'yes':function(_0x3e55d2){
if("getTotalTi"!==_0x4f4dee["PoiRu"]){
layer[": center;c"](_0x3e55d2);
_0x3a7ccd["button cla"]["dNFjO"+"ourse"]=layer["MkSMN"](_0x4f4dee["脚本：是否继续执行？"]);
_0x3a7ccd["over{opaci"]();}
else{
_0x35790e[": center;c"](_0x2e3266);
_0xe5f53b(!![]);}}
,'btn2':function(_0x323032){
if(_0x3a7ccd["}.bold{fon"]()){
_0x3a7ccd["3|4"](_0x4f4dee["same-origi"](_0x4f4dee["验证码识别结果："],_0x3a7ccd["}.bold{fon"]()["秒后自动关闭本提示}"]));
return;}
window["lWnzG"]("nDiCl"+"m>\n    </d"+"UTVOr"+"d=\"zfk-cle");
return![];}
,'btn2function'(_0x1b50aa){
layer[": center;c"](_0x1b50aa);}});}
,'gmAuthPost'(_0x511b63,_0x55dbd0={}
,_0x57e8e1=_0x442f3d){
const _0x322524={
'zQbte':"downSucces",'tVjgE':function(_0x19b50d,_0x37f481){
return _0x19b50d(_0x37f481);}
,'ZDTLi':"m class=\"z",'vARVG':function(_0x246498,_0x2997cb){
return _0x246498+_0x2997cb;}
,'oLWLC':function(_0x374465,_0x4059a0){
return _0x374465===_0x4059a0;}
,'TUCii':function(_0x52487a,_0x600979){
return _0x52487a(_0x600979);}
,'DnVGd':function(_0x4a264a,_0x4cd75e){
return _0x4a264a(_0x4cd75e);}
,'PLpoM':function(_0xcb3671,_0x450ca1){
return _0xcb3671!==_0x450ca1;}
,'cvMnl':".class-car",'gIlAv':"sUserName"+"dHduK"+"ge(null)\n "+'h/','jZQHM':function(_0x2b67d7,_0x2ec888){
return _0x2b67d7===_0x2ec888;}
,'YjxGA':"POST",'dqsSc':function(_0x2639e2,_0x3e645f){
return _0x2639e2==_0x3e645f;}
,'yuIse':"Jgbow",'IXbDa':function(_0x12d15c,_0x4ba766){
return _0x12d15c!=_0x4ba766;}
,'FLhhR':"\"zfk-stu-i",'RWrCn':function(_0x5c54eb,_0xeb568){
return _0x5c54eb!==_0xeb568;}
,'UceVL':"/yh/user/m",'aJSzS':"put[type=t",'hsHSt':"all",'TQYof':function(_0x3a9a1b,_0x5e084f){
return _0x3a9a1b!==_0x5e084f;}
,'McCQu':"习大量账号的客户使用",'KPoSK':"    进度：0/",'XTsOo':"serializeA",'niNyh':"=\"margin:5",'FzsPD':function(_0x1caee1,_0x45972b){
return _0x1caee1(_0x45972b);}
,'bydoH':"AVYxB",'ehFsD':"zYsSt",'rISeW':"dWnvp",'WsDsS':"page_top",'KmpDB':"ze:13px;\" ",'yerSu':"       set",'LccMb':"ant}.p-t-2",'iGdzQ':"x;border:0"+"请求完成",'EdPkq':"[^ ]+)+)+["+"eftMenuCon",'huXBq':"kRTuR"};
_0x511b63=_0x3a7ccd["e-block;pa"](_0x511b63);
if(_0x174f0a)console["ztTxd"](_0x322524["iv class=\""],_0x511b63);
const _0x38ae4b={};
_0x38ae4b["rszGy"+'pe']=_0x322524["PtCBa"];
let _0x5bc37a=_0x38ae4b;
if(_0x3a7ccd["ite altern"]("kRTuR",'')){
_0x5bc37a[_0x322524["-box}#zfkL"]]=this["ite altern"](_0x322524["生效</div>\n "],'');}
function _0x207cad(_0x3b546b,_0xa73d6a,_0x34d2ff,_0x142fbb){
return _0x3b78b4(_0x3b546b-0xae,_0xa73d6a,_0x34d2ff-0x1ba,_0x142fbb- -0x19b);}
return new Promise((_0x4d7bdc,_0x484904)=>{
function _0x26913c(_0x1e991b,_0x2aa0d0,_0x1475e7,_0x2d1a66){
return _0x207cad(_0x1e991b-0x171,_0x2aa0d0,_0x1475e7-0xe0,_0x1475e7- -0x4b5);}
const _0x2132a4={
'hGLsv':function(_0x5cdb7a,_0x1b229e){
return _0x322524["sUlLA"](_0x5cdb7a,_0x1b229e);}
,'lgHzA':_0x322524["闭窗口"],'TtymH':_0x322524["message"]};
function _0x1d1454(_0x3e75e3,_0x4c6220,_0x21cc42,_0x58f41b){
return _0x207cad(_0x3e75e3-0xfe,_0x21cc42,_0x21cc42-0xe3,_0x4c6220-0x62);}
if(_0x322524["forEach"](_0x322524["x;overflow"],_0x322524["vent,'"])){
let _0x54d85b=_0x3f19b9["ite altern"](_0x322524["wQigQ"],0x0);
let _0xff2ef7=_0x3758a0[_0x26913c(-0x6c9,0x573,-0xa2,0xf9)][_0x54d85b];
_0x322524["#split#"](_0x1ca119,_0x322524["ick=\"zfk.p"])["UEqHh"]("LLyeT"+"sNsvZ"+"px 0 20px;"+_0x26913c(-0x968,-0x785,-0x299,-0x5b1)+"PwADh"+"\">是否确认清空选中"+"IZyTS"+"rse-cb').p"+"-right:0!i"+"proxy"+"ckground:r"+"/label>\n  "+"on> "+"准备切换下一个账号"+"font-size:"+"是否秒过</labe"+"tor"+"Lyynh"+"本账号！"+_0x26913c(-0x2ad,-0x573,-0x60,-0x703)+"ign:middle"+"zfk-form-i"+"vJerr"+_0x322524["号】【密码】两列）<"](_0x54d85b,0x1)+'、'+_0xff2ef7['账号']+'（'+_0xff2ef7['密码']+("adUCx"+"sholv"+"constructo"+_0x26913c(0x16f,0x3ba,-0x21e,-0x673)));}
else{
_0x322524["#logout-bt"](GM_xmlhttpRequest,{
'method':_0x322524["e;font-siz"],'url':_0x511b63,'data':JSON["ursewares/"](_0x55dbd0),'headers':_0x5bc37a,'responseType':_0x322524[_0x26913c(-0x522,-0x31f,-0x66,-0x49d)],'onload':function(_0xd3c4f4){
const _0x469671={
'Xjmfm':function(_0x17061f,_0x33f5b6){
return _0x322524["GQrfo"](_0x17061f,_0x33f5b6);}
,'hOYcC':function(_0xd810ec,_0x2180f1){
return _0xd810ec<_0x2180f1;}
,'ZrDRx':function(_0x27db1f,_0x3adcec){
return _0x322524["QwDLc"](_0x27db1f,_0x3adcec);}
,'dAgOx':function(_0x26b296,_0x3b2f8c){
return _0x322524["UtfiV"](_0x26b296,_0x3b2f8c);}
,'tJCzl':function(_0x89bd13,_0x3410ab){
return _0x322524["pected num"](_0x89bd13,_0x3410ab);}
,'ndyMD':_0x322524["KmgEq"],'OpSwD':_0x322524["UCvMA"]};
if(_0x174f0a)console["ztTxd"](_0xd3c4f4);
let _0x3326df=_0xd3c4f4[_0x5cde60(-0x1f5,0x238,-0x422,-0x55b)];
try{
if(_0x322524["forEach"]("dfWZF",_0x322524["2|1|0|6|5|"])){
_0x40e58c+="ofzvH"+_0x5aff76+"】 脚本账号：【";}
else{
if(_0x322524["bottom:1px"](typeof _0x3326df,"过浏览器左侧的[脚本"))_0x3326df=JSON["isPlayFini"](_0x3326df);}}
finally{}
if(_0x3326df[_0x5cde60(-0x63,0x215,0xd2,0x32c)]["admSC"](_0x322524["OsAWo"])!=-0x1){
_0x3a7ccd["      this"]();
return;}
function _0x5cde60(_0x1029eb,_0x18c640,_0x5467f9,_0x4b6a4a){
return _0x1d1454(_0x1029eb-0x1e9,_0x1029eb- -0x546,_0x4b6a4a,_0x4b6a4a-0x99);}
function _0x5098d9(_0x2d49fc,_0x1b1711,_0x382e06,_0x3da7d1){
return _0x1d1454(_0x2d49fc-0xbb,_0x382e06- -0x4f8,_0x2d49fc,_0x3da7d1-0x16d);}
if(_0x322524["name1"](_0x3326df["}.m-b-20{m"],0xc8)){
if("\"zfk-stu-i"===_0x322524[_0x5098d9(-0x432,0x44,-0x65,0x36f)]){
if(_0x57e8e1["lBIzQ"]){
if(_0x322524["【未登录】脚本需要付"](_0x322524["aJSzS"],_0x322524["a2c645a064"])){
if(_0x3326df[_0x5cde60(-0x63,0x471,0x4df,0x11e)]["tton class"](_0x322524[_0x5cde60(-0x1ca,-0x7d3,-0x69b,0x12b)])){
if(_0x322524["sUlLA"](_0x322524["100px"],_0x322524["2054958426"])){
_0x3a7ccd["BoMuH"+'h']();
_0x3a7ccd[_0x5098d9(-0x619,-0x6f8,-0x217,0x30c)]["kSXzU"+'x']=layer["lWnzG"]({
'type':'1','content':"lock;width"+_0x5098d9(-0x284,-0x4e9,-0xbe,0x4c7)+"b00,0 0 30"+_0x3326df[_0x5098d9(0x21,-0x111,-0x15,-0x42f)]+"】 脚本账号：【",'icon':0x3,'title':"89b7f07aff",'offset':"zYsSt",'btn':[_0x3a7ccd[_0x5098d9(-0x2b0,-0x686,-0x40,-0x1c3)]()?_0x322524["MZZJM"]:"foVBR","accList",_0x322524[_0x5098d9(0x16b,-0x65e,-0x16f,0x32f)]],'yes':function(_0x4aa072){
if(_0x3a7ccd["}.bold{fon"]()){
_0x3a7ccd["response"]();
return;}
function _0x1a3f6d(_0x593fc8,_0x2da1e1,_0x22c307,_0x5ad9af){
return _0x5098d9(_0x2da1e1,_0x2da1e1-0x19b,_0x22c307-0xcd,_0x5ad9af-0x13e);}
_0x3a7ccd[_0x1a3f6d(0x4c8,-0x2d2,-0x98,0x298)]();}
,'btn2':function(_0x5a788f){
const _0x3c5d72={
'ttIsE':function(_0x4effbb,_0x1a312b){
return _0x2132a4["r .stuBox{"](_0x4effbb,_0x1a312b);}};
if(_0x3a7ccd["}.bold{fon"]()){
if(_0x2132a4["r .stuBox{"](_0x2132a4["adding:10p"],_0x2132a4["adding:10p"])){
if(_0x3c5d72["hBhss"](_0x2566af["00!importa"+'e'],_0x120d17)){
if(_0xa7e64f)_0x5d2196+="KyvuP"+'v>';
_0x153ebe+="lock;width"+"QvRAn"+"btn"+"tted grey;"+"我知道了"+"class=\"zfk"+"sQSjN"+_0x1e7bba["00!importa"+'e']+("DGJbb"+"ICtEz"+"ear-course"+"ppGIN"+'>');
_0x5744df=_0x287b31["00!importa"+'e'];}
_0x3cb0ad+="olumn;\">\n "+"margin: 10"+'-'+_0x1b054b+("CUXKb"+"TIPhQ"+"tail")+_0x511ed5["pWphO"]+("JYiDy"+"{box-shado"+"bJxyj"+"checkLogon"+"ijkwO");}
else{
_0x3a7ccd["response"]();
return;}}
_0x3a7ccd["SSLvs"]();}
,'btn3':function(_0x58bf45){
const _0x5e287c={
'atNUC':function(_0x58ce09,_0x560bad){
return _0x469671["IQxUG"](_0x58ce09,_0x560bad);}
,'NgqlQ':function(_0x4317a5,_0x269ae8){
return _0x4317a5+_0x269ae8;}
,'GWGvm':function(_0x3ff567,_0x843afc){
return _0x3ff567===_0x843afc;}
,'vEorN':function(_0x1a91ff,_0x236722){
return _0x469671["xAfMf"](_0x1a91ff,_0x236722);}
,'BsHyX':function(_0x1bc88f,_0x54d6bb){
return _0x469671["lIkQG"](_0x1bc88f,_0x54d6bb);}
,'FkppZ':function(_0x19bb96,_0x18100d){
return _0x469671["rgin: 0;\n\""](_0x19bb96,_0x18100d);}};
if(_0x469671["No Angular"](_0x469671["runByUrl"],_0x469671["runByUrl"])){
_0x8ee3fd=!_0x510de3?_0x1fd9e9["tn danger\""]["hclNF"]:_0x4af08f;
if(_0x5bd68d["admSC"]('?')===-0x1){
return{};}
let _0x44ad27=_0x5e287c["Djyaf"](_0x3bbca4[0x0],'?')?_0x12b2d3["PERLT"](0x1):_0x13ee11["align:midd"](_0x5e287c["FibaK"](_0x40d935["()\">清空错误列表"+'f']('?'),0x1));
if(_0x5e287c["IJLvb"](_0x44ad27,'')){
return{};}
_0x44ad27=_0x44ad27["ss=\"bold s"]('&');
let _0x3e5711={};
for(let _0x1fdf8e=0x0;
_0x5e287c["lNZPW"](_0x1fdf8e,_0x44ad27["^ ]}"]);
_0x1fdf8e++){
let _0x66e548=_0x44ad27[_0x1fdf8e]["ss=\"bold s"]('=');
_0x3e5711[_0x5e287c["bZZuJ"](_0x39cc02,_0x66e548[0x0])]=_0x5e287c["yFEdz"](_0x569c47,_0x66e548[0x1]||'');}
return _0x3e5711;}
else{
let _0x4948fe=_0x3a7ccd["}.bold{fon"]();
if(_0x4948fe){
if(_0x4948fe["n-summary-"]){
top["lWnzG"](_0x3a7ccd["}.bold{fon"]()["n-summary-"]);}
else{
_0x3a7ccd["3|4"](_0x4948fe["秒后自动关闭本提示}"]);}
return;}
top["lWnzG"](_0x469671["mHUbg"]);
return![];}}});}
else{
_0x2fbc6a[_0x5cde60(-0x110,0x537,0x13,0x2ae)]();
return;}}
else{
const _0x466d2e={};
_0x466d2e["zfk.setCli"]="zYsSt";
layer["MkSMN"](_0x3326df[_0x5098d9(0x3c8,-0x49e,-0x15,-0x5a2)],_0x466d2e,function(){
_0x3a7ccd["SSLvs"]();});}}
else{
if(_0x55d0ef)_0x1a8e5e["ztTxd"](_0x2b35d3);}}
_0x322524["UtfiV"](_0x484904,_0x3326df);}
else{
_0x6d6576[": center;c"](_0x37889d[_0x5cde60(-0x265,-0x8c4,-0x546,-0x88b)]["jmSxY"+'x']);
_0x27cb08[": center;c"](_0x350d4a[_0x5cde60(-0x265,0x166,-0x2e5,-0x2fc)]["kSXzU"+'x']);
const _0xc9e362={};
_0xc9e362["gdvoP"]='1';
_0xc9e362["zfk.setCli"]=_0x2132a4["RvFhq"];
_0xc9e362["pWphO"]=".zfk-ctrl-";
_0xc9e362["set=utf-8,"]="lock;width"+_0x5098d9(0x1f8,0x4cb,-0xbe,0xde)+"NxMsC"+"tipsMsg2"+"+ this + \""+_0x5098d9(-0x314,-0x18b,-0x15d,-0x65f)+"jcWtH";
_0x2fe77d["lWnzG"](_0xc9e362);}}
else{
_0x322524["#logout-bt"](_0x4d7bdc,_0x3326df["1ff;font-w"]);}}
,'onerror':function(_0x2dfa8d){
if(_0x174f0a)console["ztTxd"](_0x2dfa8d);
_0x484904(_0x2dfa8d);}});}});}
,'gmAuthDownScore'(_0x309d0c,_0x301eb6=!![]){
function _0x25f521(_0x53bc3c,_0x1641e2,_0x232b1f,_0x4cd2c7){
return _0x10e5a7(_0x53bc3c-0xbb,_0x1641e2-0x132,_0x1641e2- -0x1b2,_0x232b1f);}
const _0x17e9bb={
'nzHyf':"DhsZf"+'s','uTFPY':function(_0x5f16eb,_0x9eb19e){
return _0x5f16eb(_0x9eb19e);}
,'qCYKO':function(_0x56ae8d,_0x111096){
return _0x56ae8d===_0x111096;}
,'KTbAh':function(_0x2ad66e,_0xcba375){
return _0x2ad66e(_0xcba375);}
,'sqEPD':"0|1",'MOsSu':"UFxLJ",'tXwBH':function(_0x1f2f84,_0x4fe37e){
return _0x1f2f84!==_0x4fe37e;}
,'JQMtv':"kQyDG",'sKNIK':"载）</button",'wQigQ':function(_0x2db12c,_0x402ed4){
return _0x2db12c!==_0x402ed4;}};
function _0x2b5bb1(_0x1d9d11,_0x2e6b8d,_0x13d5aa,_0x434bdb){
return _0x10e5a7(_0x1d9d11-0x146,_0x2e6b8d-0x179,_0x1d9d11- -0x41e,_0x13d5aa);}
return new Promise((_0x25c479,_0x131272)=>{
function _0x5d3fc8(_0x13d47b,_0x2c764c,_0x27c0a8,_0x188e6b){
return _0x2b5bb1(_0x2c764c-0x4a2,_0x2c764c-0x1b8,_0x27c0a8,_0x188e6b-0x158);}
function _0x117f72(_0x52faf4,_0x49822e,_0x1461c3,_0x46f612){
return _0x25f521(_0x52faf4-0xf8,_0x1461c3- -0x24d,_0x49822e,_0x46f612-0x156);}
const _0x11db8e={
'DhPGt':_0x17e9bb["UMAvT"],'QOWRF':function(_0x5e601d,_0x1b84bf){
return _0x17e9bb["yxedN"](_0x5e601d,_0x1b84bf);}
,'NUfAF':function(_0x1545b0,_0x14b99e){
return _0x17e9bb[": flex; ju"](_0x1545b0,_0x14b99e);}
,'mUKHZ':function(_0x367b40,_0x1ed4a8){
return _0x17e9bb["jQbNJ"](_0x367b40,_0x1ed4a8);}
,'JZUdB':_0x17e9bb[":20px!impo"],'PhBNm':_0x17e9bb["lfVZS"]};
if(_0x17e9bb["JbjmA"](_0x17e9bb["ffcc;}20%{"],"kQyDG")){
_0x494d93["eight:20px"](_0x11db8e["sqEPD"],_0x26e44d);
return _0x11db8e["html"](_0x5cb751,!![]);}
else{
if(_0x3a7ccd["/course/"]()||_0x27ea34){
return _0x17e9bb["jQbNJ"](_0x25c479,!![]);}
if(_0x17e9bb["JbjmA"](typeof _0x3a7ccd["button cla"][".csv"+'s'],"XMLHttpReq")&&_0x3a7ccd["button cla"][".csv"+'s']["UHcmn"](_0x309d0c)&&_0x3a7ccd["button cla"][".csv"+"0px!import"]==_0x3a7ccd["kgdts"+'e']()){
if(_0x17e9bb["JbjmA"](_0x17e9bb["owrNo"],_0x17e9bb["owrNo"])){
_0x38db2b["BJfLh"]("IMcPq"+"abel>\n    ")["YjxGA"](_0x453acf=>{
_0x2e658b["x;\">"]();});}
else{
return _0x17e9bb["jQbNJ"](_0x25c479,!![]);}}
else if(_0x17e9bb["setSkipBtn"](typeof _0x3a7ccd["button cla"]["nuBtnUl li"],"XMLHttpReq")&&_0x3a7ccd["button cla"]["nuBtnUl li"]["UHcmn"](_0x309d0c)){
return _0x131272(![]);}
var _0x257c11=_0x3a7ccd["kgdts"+'e']();
if(!_0x257c11){
_0x3a7ccd["AwnXS"+"TQYof"]();
return;}
_0x257c11=_0x257c11["color:#000"]();
const _0x433f1d={};
_0x433f1d["lBIzQ"]=_0x301eb6;
_0x3a7ccd["ght:30px;b"]("p('"+"pointer;ba",{
'id':_0x309d0c,'key':_0x257c11,'fx':_0x3a7ccd["}.bold{fon"]()?'1':'0'}
,_0x433f1d)["YjxGA"](_0x53e98e=>{
function _0xe26412(_0x3f06cc,_0x45dce8,_0xdb9300,_0x32a957){
return _0x117f72(_0x3f06cc-0xc3,_0x32a957,_0x3f06cc- -0x21e,_0x32a957-0x7c);}
if(_0x11db8e["PPOXn"](_0x11db8e["不执行学习操作。如需"],_0x11db8e["\"padding-l"])){
if(_0x5e389c!="m-b-0{marg"){
return;}
_0x521223[_0xe26412(-0xc7,0x177,-0x4b7,-0x1c9)+'d']();
if(_0x11db8e["PPOXn"](_0x2383b4["在，请检查导入模板："],_0x10ed6d)){
_0x4c9d7b["       >"]();
_0x1e74ff["xOdCm"+"查看授权信息"]();}
_0x356c6f["CXcud"](_0x205085[_0xe26412(-0x24e,0x4e,-0x175,0x2bd)]);}
else{
if(_0x3a7ccd[_0xe26412(-0x217,0x33b,-0x390,-0x72d)]){
if(!_0x3a7ccd["button cla"][".csv"+'s']){
if("hYsZr"==="hYsZr"){
_0x3a7ccd["button cla"][".csv"+'s']=[];}
else{
_0x42962b["createElem"](_0x11db8e["fBFKQ"](_0x208cff,_0x16891b));}}
_0x3a7ccd["button cla"][".csv"+'s']["createElem"](_0x309d0c);
_0x3a7ccd["button cla"][".csv"+"0px!import"]=_0x257c11;}
_0x11db8e[_0xe26412(-0x122,-0x698,-0x47f,-0x5a0)](_0x25c479,!![]);}}
,_0x2b566e=>{
if(!_0x3a7ccd[_0x1fabfe(-0x491,0x55b,-0x1a6,-0x9e)]["nuBtnUl li"]){
_0x3a7ccd["button cla"]["nuBtnUl li"]=[];}
function _0x1fabfe(_0x4437e2,_0x7c6c3b,_0xb636c8,_0x29786e){
return _0x117f72(_0x4437e2-0xad,_0x7c6c3b,_0xb636c8- -0x1ad,_0x29786e-0x183);}
_0x3a7ccd[_0x1fabfe(-0x560,-0x1c1,-0x1a6,-0x3cc)]["nuBtnUl li"]["createElem"](_0x309d0c);
_0x131272(_0x2b566e);});}});}
,'alertMsg'(_0x418262,_0x367023=0x0){
const _0x4da3e4={};
_0x4da3e4["ton\" oncli"]=function(_0x2f4b34,_0x4dcfed){
return _0x2f4b34+_0x4dcfed;};
_0x4da3e4["left:5px!i"]="gYrwn";
_0x4da3e4["15{padding"]="zYsSt";
const _0x3c3b1e=_0x4da3e4;
layer["lWnzG"]({
'type':'1','content':"lock;width"+"g:6px}#zfk"+"b00,0 0 30"+_0x418262+"】 脚本账号：【",'title':_0x3c3b1e["ton\" oncli"](_0x3c3b1e["left:5px!i"],_0x367023==0x0?'':'（'+(_0x367023/0x3e8)["VxKWt"](0x2)+("请重新进入该课件进行"+'）')),'offset':_0x3c3b1e["15{padding"],'time':_0x367023,'btn':'关闭'});}
,'tipsMsg'(_0x1f7360,_0x23ea44=0xbb8){
const _0x3b8bf7={};
_0x3b8bf7[".roll-call"]="zYsSt";
const _0xd4378c=_0x3b8bf7;
const _0x383211={};
_0x383211["zfk.setCli"]=_0xd4378c[".roll-call"];
_0x383211["oTYue"]=_0x23ea44;
layer["error"](_0x1f7360,_0x383211);}
,'tipsMsg2'(_0x729f9,_0x488bf8=0xbb8){
const _0x2daed3={};
_0x2daed3["jeZPF"]="zYsSt";
const _0x3a6f5e=_0x2daed3;
const _0x101940={};
_0x101940["zfk.setCli"]=_0x3a6f5e["jeZPF"];
_0x101940["oTYue"]=_0x488bf8;
_0x101940["lgHzA"]=0x0;
layer["error"](_0x729f9,_0x101940);}
,'confirmMsg'(_0x162e53="fk-form in",_0x3272d5={}){
const _0x2db772={};
_0x2db772["resize"]=function(_0xf8be41,_0x5189e3){
return _0xf8be41+_0x5189e3;};
function _0x27529f(_0x2cd1ad,_0x5c2ed2,_0x7ff237,_0x6ed41f){
return _0x10e5a7(_0x2cd1ad-0x1b6,_0x5c2ed2-0x19,_0x2cd1ad-0x10,_0x6ed41f);}
_0x2db772["p-t-15{pad"]="gYrwn";
_0x2db772["pwd"]=function(_0x4549fb,_0x158c6d){
return _0x4549fb==_0x158c6d;};
_0x2db772["e:14px;col"]=function(_0x17b514,_0x39bc6e){
return _0x17b514/_0x39bc6e;};
_0x2db772["Product De"]="zYsSt";
_0x2db772["nput id=\"z"]=function(_0x589346,_0x3ab754){
return _0x589346!==_0x3ab754;};
_0x2db772["dgMLc"]="hBgKC";
const _0x4b848b=_0x2db772;
let _0x4801a2={
'title':_0x4b848b["p-t-15{pad"],'btn':['确定','关闭'],'fun1'(_0x1be09c){
const _0x42f9c4={
'RBKzN':function(_0x1cbf76,_0x4a734f){
return _0x4b848b["resize"](_0x1cbf76,_0x4a734f);}
,'zJYOI':_0x4b848b["p-t-15{pad"],'uVuMH':function(_0x53d879,_0x2eb913){
return _0x4b848b["pwd"](_0x53d879,_0x2eb913);}
,'MZZJM':function(_0x23c51a,_0x4a4357){
return _0x4b848b["e:14px;col"](_0x23c51a,_0x4a4357);}
,'uqpla':_0x4b848b["Product De"]};
if(_0x4b848b["nput id=\"z"](_0x4b848b["dgMLc"],_0x4b848b["dgMLc"])){
_0x3e2bbf["lWnzG"]({
'type':'1','content':"lock;width"+"g:6px}#zfk"+"b00,0 0 30"+_0x321b66+"】 脚本账号：【",'title':_0x42f9c4["openDoc"](_0x42f9c4["[name=\""],_0x42f9c4["put type=\""](_0x551b84,0x0)?'':'（'+_0x42f9c4["准备登录学员【"](_0x31e55f,0x3e8)["VxKWt"](0x2)+("请重新进入该课件进行"+'）')),'offset':_0x42f9c4["  <div cla"],'time':_0x48de4a,'btn':'关闭'});}
else{
layer[": center;c"](_0x1be09c);}}
,'fun2'(){}
,'fun3'(){}};
Object["BMrGM"](_0x4801a2,_0x3272d5);
const _0x17516f={};
_0x17516f["gdvoP"]='1';
_0x17516f["set=utf-8,"]="lock;width"+"g:6px}#zfk"+"b00,0 0 30"+_0x162e53+"】 脚本账号：【";
_0x17516f["pWphO"]=_0x3272d5["pWphO"];
_0x17516f["zfk.setCli"]=_0x4b848b["Product De"];
_0x17516f["使用说明"]=_0x4801a2["使用说明"];
_0x17516f["ursor:poin"]=_0x4801a2["nVZNn"];
_0x17516f["Yinmp"]=_0x4801a2["px;font-si"];
_0x17516f["XYNmZ"]=_0x4801a2["or:red;\">如"];
layer["lWnzG"](_0x17516f);}
,'flattenObjectList'(_0x513e83,_0x388c34){
function _0x58ecc3(_0x145ba0,_0x44925d,_0x5e6d19,_0x16fb2b){
return _0x10e5a7(_0x145ba0-0x113,_0x44925d-0x37,_0x44925d- -0x19d,_0x145ba0);}
const _0x35bc0b={
'LMHNX':"videoBase6",'QYvsf':function(_0x279a7e,_0x564902){
return _0x279a7e(_0x564902);}};
const _0x38d968=[];
function _0x1d8f57(_0x435a2e){
if(_0x35bc0b["mDZwX"]===_0x35bc0b["mDZwX"]){
if(!_0x435a2e)return;
for(const _0x129b00 of _0x435a2e){
const _0x116674={
..._0x129b00};
const _0x7d0514=_0x116674;
delete _0x7d0514[_0x388c34];
_0x38d968["createElem"](_0x7d0514);
if(Array["Animation{"](_0x129b00[_0x388c34])){
_0x35bc0b["AoFhX"](_0x1d8f57,_0x129b00[_0x388c34]);}}}
else{
if(_0x34d1ec["WBCCF"])_0x185533=_0x201429["zugYI"](0x0);
let _0x59ffa3=_0x4bd32e["-cb\" value"](_0x4c037e)["WBhgJ"](_0x48cfa4=>_0x48cfa4["tton class"](_0x9a34af));
return _0x59ffa3;}}
_0x35bc0b["AoFhX"](_0x1d8f57,_0x513e83);
return _0x38d968;}
,'checkLogin'(){
function _0x10acb9(_0x8d3695,_0x22027d,_0x64f5c3,_0x363f61){
return _0x3b78b4(_0x8d3695-0x59,_0x64f5c3,_0x64f5c3-0x1ca,_0x8d3695-0xf5);}
const _0x5ab62a={
'dfWZF':".bg-defaul",'pBRiy':function(_0x67be9e,_0x3193a0){
return _0x67be9e(_0x3193a0);}
,'XuQzx':function(_0x2c8a62){
return _0x2c8a62();}
,'zYQlU':function(_0xfc97e9,_0x4da5b4){
return _0xfc97e9!=_0x4da5b4;}
,'GgjjX':"p('"+"lLzrf"};
return new Promise((_0x51a1f0,_0x44ebdf)=>{
const _0x50869e={
'weeWH':_0x5ab62a["ipContaine"],'HEQGB':"parse",'OubBA':function(_0xecfe98,_0x2d29e2){
return _0x5ab62a["清理WaitOf："](_0xecfe98,_0x2d29e2);}
,'kHTaP':function(_0x38a335,_0x19edde){
return _0x38a335!==_0x19edde;}
,'bzvXI':function(_0x4a960b){
return _0x5ab62a["page_login"](_0x4a960b);}};
function _0x5d9a85(_0x58479a,_0x50a154,_0x5c631e,_0x59152d){
return _0x10acb9(_0x59152d- -0x2,_0x50a154-0x155,_0x58479a,_0x59152d-0x8c);}
function _0x18b590(_0x50b062,_0x5d4315,_0x8f51dc,_0x392c45){
return _0x10acb9(_0x8f51dc- -0x391,_0x5d4315-0x172,_0x50b062,_0x392c45-0x161);}
if(_0x5ab62a["GWGvm"](typeof _0x3a7ccd["button cla"]["NdEjt"+"BExwq"],"XMLHttpReq")){
if(_0x3a7ccd["button cla"]["NdEjt"+"BExwq"]){
return _0x5ab62a["清理WaitOf："](_0x51a1f0,!![]);}
else{
return _0x5ab62a["page_login"](_0x44ebdf);}}
_0x3a7ccd["ght:30px;b"](_0x5ab62a["#00ffcc,0 "])["YjxGA"](_0x4221a1=>{
const _0x2be60d={};
function _0xca6f40(_0x553872,_0x35f94d,_0x28de26,_0x4a36e4){
return _0x18b590(_0x4a36e4,_0x35f94d-0x29,_0x28de26-0x391,_0x4a36e4-0x134);}
_0x2be60d["or:red}.zf"]=_0x50869e["*/*"];
const _0x5a4eaa=_0x2be60d;
function _0x46d271(_0x494984,_0x3a038a,_0x59f7e1,_0x7c6966){
return _0x5d9a85(_0x3a038a,_0x3a038a-0x71,_0x59f7e1-0x161,_0x59f7e1- -0x642);}
if(_0x4221a1){
if("parse"===_0x50869e["fhKCf"]){
_0x3a7ccd["button cla"]["NdEjt"+"BExwq"]=!![];
return _0x50869e["desk.com/d"](_0x51a1f0,!![]);}
else{
_0x434270(()=>{
_0x360984["=([^&]*)(&"+"VnrpI"](_0x5a4eaa["or:red}.zf"])["查看脚本说明文档"]();}
,0x3e8);}}}
,_0x12d073=>{
function _0x1cbffd(_0x315348,_0xb7c49e,_0x59dad2,_0x221da3){
return _0x5d9a85(_0x315348,_0xb7c49e-0x1c9,_0x59dad2-0xe9,_0xb7c49e- -0x6ff);}
if(_0x50869e["iv style=\""]("XuQzx","XuQzx")){
_0x555cce["button cla"]["#zfkLeftMe"+":visible"]["Npqme"](_0xcab494=>{
_0x4b5264["WvuTY"](_0xcab494);});
_0xa00e8f[_0x1cbffd(-0x2eb,-0x1f2,-0x543,0x202)]["#zfkLeftMe"+":visible"]=[];}
else{
_0x3a7ccd[_0x1cbffd(0x50d,-0x1f2,0xc2,0x4a3)]["NdEjt"+"BExwq"]=![];
return _0x50869e[" 20px #fff"](_0x44ebdf);}});});}
,'fullUrl'(_0x3bee5f,_0x4b267d=''){
const _0x5cacc0={};
_0x5cacc0["nVqHb"]=function(_0x21e23c,_0x35fc07){
return _0x21e23c==_0x35fc07;};
_0x5cacc0["DImlJ"]="XMLHttpReq";
_0x5cacc0["jTCkY"]=" <label><i";
_0x5cacc0["width"]=function(_0x182eea,_0x23ce4c){
return _0x182eea!==_0x23ce4c;};
_0x5cacc0["BvKWj"]="MoHbc";
_0x5cacc0["ZrDRx"]="yqTer";
_0x5cacc0[" >\n       "]=function(_0x3c08d5,_0x29117a){
return _0x3c08d5+_0x29117a;};
const _0x4241c3=_0x5cacc0;
if(!_0x4b267d)_0x4b267d=_0x3a7ccd["n-summary-"]["dJwPp"];
if(!_0x3bee5f["tton class"](_0x4241c3["jTCkY"])){
if(_0x4241c3["width"](_0x4241c3["BvKWj"],_0x4241c3["ZrDRx"])){
return _0x4241c3[" >\n       "](_0x4b267d,_0x3bee5f);}
else{
if(_0x4241c3["nVqHb"](typeof _0x35150c,_0x4241c3["DImlJ"]))return null;
return _0xfa6bc3["LeftMenuBt"](_0x3bc97f=>_0x3bc97f['id']==_0xc9f33["seMdx"]['id']);}}
return _0x3bee5f;}
,'getConfig'(){
const _0x5eaa15={};
_0x5eaa15["createInte"]="下图所示：</p>\n";
_0x5eaa15[_0x112df5(-0x1fb,0x184,-0x3b3,-0x3b2)]="weeWH"+";border-ra"+"zlOjK";
const _0x30e9ec=_0x5eaa15;
let _0x24a36c=GM_getValue(_0x30e9ec["createInte"],{});
const _0x521700={};
function _0xd9668b(_0xd142ce,_0x5a70ee,_0x1c5c44,_0x1d01b0){
return _0x10e5a7(_0xd142ce-0x8d,_0x5a70ee-0x1ac,_0x5a70ee- -0x4de,_0xd142ce);}
_0x521700['bs']=0x1;
_0x521700[_0xd9668b(0x649,-0xd9,0x553,-0x85)]='1';
_0x521700['mg']='2';
function _0x112df5(_0x8d4b18,_0x261ccb,_0x3e1ceb,_0x1ed8f5){
return _0x10e5a7(_0x8d4b18-0x11c,_0x261ccb-0x135,_0x8d4b18- -0x62c,_0x1ed8f5);}
_0x521700["t:30px;box"+'t']=0x4;
_0x521700["gDqoq"+'t']=0x5;
_0x521700[" solid #dc"+"ttkTh"]=_0x30e9ec[_0x112df5(-0x1fb,-0x2ad,0x165,-0x321)];
let _0x22127b=_0x521700;
_0x24a36c=Object["BMrGM"](_0x22127b,_0x24a36c);
return _0x24a36c;}
,'setConfig'(_0x469f31,_0x5b58ef=''){
const _0x2a828d={};
_0x2a828d[";v=\"148\", "]=function(_0x2d50ac,_0x5ebdd6){
return _0x2d50ac+_0x5ebdd6;};
_0x2a828d["5{margin-t"]="rdStyle";
_0x2a828d["VkUzY"]="下图所示：</p>\n";
const _0x22462e=_0x2a828d;
_0x174f0a&&console["ztTxd"](_0x22462e[";v=\"148\", "](_0x22462e["5{margin-t"],_0x5b58ef),JSON["ursewares/"](_0x469f31));
GM_setValue(_0x22462e["VkUzY"],_0x469f31);}
,'fullUrl'(_0x401b42,_0xffd8dc=''){
const _0x1ee626={};
_0x1ee626["IVBNg"]=" <label><i";
const _0x1ff242=_0x1ee626;
if(!_0xffd8dc)_0xffd8dc=_0x3a7ccd["n-summary-"]["dJwPp"];
if(!_0x401b42["tton class"](_0x1ff242["IVBNg"])){
return _0xffd8dc+_0x401b42;}
return _0x401b42;}
,'matchUrl'(_0x4d40a4,_0x3dcaa8="r .zfkLeft",_0x2cdac6=location["hclNF"]){
const _0x1d1b54={};
_0x1d1b54[" | 失败："]=function(_0x359687,_0x4feded){
return _0x359687==_0x4feded;};
_0x1d1b54["l-containe"]="r .zfkLeft";
_0x1d1b54["qCYKO"]=function(_0xd5a193,_0x561fd5){
return _0xd5a193!=_0x561fd5;};
function _0x1ada60(_0x3612c8,_0x214310,_0x11b357,_0x4f5272){
return _0x10e5a7(_0x3612c8-0x8f,_0x214310-0x90,_0x214310- -0x50a,_0x3612c8);}
_0x1d1b54["join"]="NlwGm";
const _0x982561=_0x1d1b54;
let _0x4bcc19=![];
switch(_0x3dcaa8){
case'eq':_0x4bcc19=_0x982561[" | 失败："](_0x4d40a4,_0x2cdac6);
break;
case _0x982561[_0x1ada60(-0x554,-0x100,0x1b1,-0x4fa)]:_0x4bcc19=_0x982561["qCYKO"](_0x2cdac6["admSC"](_0x4d40a4),-0x1);
break;
case "LWjvd":_0x4bcc19=_0x2cdac6["tton class"](_0x4d40a4);
break;
case _0x982561[_0x1ada60(-0x5b6,-0x109,-0x20b,0x5dc)]:_0x4bcc19=_0x2cdac6["cUVtb"](_0x4d40a4);
break;}
return _0x4bcc19;}
,'getPromiseWithAbort'(_0x4f7614){
let _0x385ca3={};
let _0x2d501a=new Promise(function(_0x5a68ae,_0x5e0c81){
_0x385ca3["callRegist"]=_0x5e0c81;});
_0x385ca3["left;displ"]=Promise["AGLUU"]([_0x4f7614,_0x2d501a]);
return _0x385ca3;}
,'page_yhwelcome'(){
const _0x3437a6={};
_0x3437a6["==="]="FSoRw"+"ooqbN";
const _0x3124bd=_0x3437a6;
console["ztTxd"](_0x3124bd["==="],"getConfig"+"sohJu"+"und-color:"+"LeftMenuCo");
var _0x3d010a=sessionStorage["执行清空课程进度操作"]("kRTuR");
this["eight:20px"]("kRTuR",_0x3d010a);
this["eight:20px"]("fmxvD",{
'login':!![],'time':_0x3a7ccd["秒过</label>"]()});}
,'gmGet'(_0x54a965,_0x975a58){
function _0x27bfe6(_0x58a8e2,_0x3fe83a,_0x1e31c3,_0x185f25){
return _0x10e5a7(_0x58a8e2-0x81,_0x3fe83a-0xf7,_0x3fe83a- -0x31e,_0x1e31c3);}
function _0x31b6ca(_0x56b806,_0x59bd7b,_0x409789,_0x2fc835){
return _0x10e5a7(_0x56b806-0x19e,_0x59bd7b-0x1b4,_0x409789- -0x661,_0x59bd7b);}
const _0x21dc70={
'zKoET':function(_0x1f128d,_0x527c64,_0x43d189){
return _0x1f128d(_0x527c64,_0x43d189);}
,'VGMjY':"MCSGm",'USmOO':function(_0x2d5e3e,_0x1e87fc){
return _0x2d5e3e(_0x1e87fc);}
,'tovko':"zYsSt",'JDOdd':"ound for t",'GFAZp':"hYJSo",'lNZPW':function(_0x36ff0d,_0x413c68){
return _0x36ff0d!=_0x413c68;}
,'xiazw':function(_0x3a6cc3,_0x2c962c){
return _0x3a6cc3===_0x2c962c;}
,'EsfXs':"evziF",'xklFK':function(_0x406709,_0x1c3036){
return _0x406709!==_0x1c3036;}
,'vgkKV':"AEfxm",'WlKep':function(_0x27c5ad,_0x508135){
return _0x27c5ad+_0x508135;}};
if(_0x174f0a)console["ztTxd"](_0x21dc70[_0x31b6ca(-0x4e,0x5d1,-0x27,-0x3d8)],_0x54a965);
if(_0x21dc70[_0x31b6ca(-0x667,-0x656,-0xde,-0x11d)](_0x54a965["admSC"]('?'),-0x1)){
if(_0x21dc70["XRdWv"]("evziF",_0x21dc70["GZNmy"])){
for(key in _0x975a58){
_0x54a965+='&'+key+'='+_0x975a58[key];}}
else{
_0x1b47e6["菜单]切换！【刷新页"](_0x311c1d);}}
else{
let _0x2bb7e9=!![];
for(key in _0x975a58){
if(_0x21dc70["iyccC"](_0x21dc70["px;box-siz"],"FqXRw")){
_0x54a965+=_0x21dc70["hyaSv"](_0x2bb7e9?'?':'&',key+'='+_0x975a58[key]);
_0x2bb7e9=![];}
else{
let _0x419342=_0x21dc70["JlxUN"](_0x17ea3f,_0x21dc70["    </ul>\n"],{});
const _0x5136c0={};
_0x5136c0["tsnIO"]='0';
_0x5136c0[_0x31b6ca(0x5b3,0xc5,-0xc7,0x156)]=[];
let _0xd9536a=_0x5136c0;
_0x419342=_0x5f3c3a["BMrGM"](_0xd9536a,_0x419342);
return _0x419342;}}}
return new Promise((_0x59a72e,_0x32dac8)=>{
function _0x33cd9c(_0x53763c,_0x150706,_0x162829,_0x47e4bd){
return _0x31b6ca(_0x53763c-0x103,_0x53763c,_0x150706-0xc2,_0x47e4bd-0x1ae);}
function _0x2bba0f(_0x445747,_0x447679,_0x34e4bb,_0x575d62){
return _0x27bfe6(_0x445747-0x4d,_0x34e4bb-0xb6,_0x445747,_0x575d62-0x9);}
if(_0x21dc70["downYZM"]!=="cQwYZ"){
_0x21dc70["ggqVF"](GM_xmlhttpRequest,{
'method':"zugYI",'url':_0x54a965,'data':_0x975a58,'headers':{}
,'responseType':"       set",'onload':function(_0x2a5f4f){
let _0x392855=_0x2a5f4f[_0x4ca49e(-0x2a2,-0x1be,0x4a2,-0x160)];
if(_0x174f0a)console["ztTxd"](_0x392855);
function _0x4ca49e(_0x2cb59f,_0x1ae99e,_0x49c477,_0x20b050){
return _0x33cd9c(_0x49c477,_0x20b050- -0x37,_0x49c477-0x78,_0x20b050-0x1d5);}
_0x59a72e(_0x392855);}
,'onerror':function(_0x3789b3){
if(_0x174f0a)console["ztTxd"](_0x3789b3);
_0x21dc70["ggqVF"](_0x32dac8,_0x3789b3);}});}
else{
const _0x13017f={};
_0x13017f["zfk.setCli"]=_0x21dc70["    <span "];
_0x3752f2["MkSMN"](_0x50d372["me=\"mg\" va"],_0x13017f);
return;}});}
,'gmPost'(_0x305e55,_0x255061,_0x1d77df=_0x4d4e72){
const _0x1a80a4={
'spLcB':function(_0xadb0cb,_0x21f6e9){
return _0xadb0cb==_0x21f6e9;}
,'tiGWQ':"过浏览器左侧的[脚本",'NCxmp':function(_0x43927f,_0x12f09f){
return _0x43927f!=_0x12f09f;}
,'zQlUX':"zYsSt",'bnxxb':"261377crHcBv"+_0x5a6586(-0x7e8,-0x14f,-0x48,-0x854)+"wiRzU",'fSDEI':function(_0x4ceec,_0x883cc4){
return _0x4ceec===_0x883cc4;}
,'yTNCx':"gdznM",'rvCya':function(_0x2e0c13,_0x2c29a9){
return _0x2e0c13(_0x2c29a9);}
,'oQujW':"ze:13px;\" ",'jjZpl':"ant}.p-t-2"};
function _0x2dba80(_0x1a62b5,_0x3ec51d,_0x13b62c,_0xe72e5d){
return _0x10e5a7(_0x1a62b5-0x16,_0x3ec51d-0x1e6,_0x1a62b5- -0x32e,_0xe72e5d);}
_0x305e55=_0x3a7ccd["e-block;pa"](_0x305e55);
if(_0x174f0a)console["ztTxd"](_0x1a80a4["info\"  onc"],_0x305e55);
function _0x5a6586(_0x52a916,_0x45c930,_0x5ee100,_0x27033f){
return _0x3b78b4(_0x52a916-0xd7,_0x27033f,_0x5ee100-0x9a,_0x45c930- -0x655);}
return new Promise((_0x22366a,_0x2de85e)=>{
const _0x1f2baa={
'BSZAF':function(_0x122db8,_0x15600d){
return _0x1a80a4["nCzQg"](_0x122db8,_0x15600d);}
,'Ctrqt':_0x1a80a4["vgHhR"],'xukVX':function(_0x3680a4,_0x820af8){
return _0x1a80a4["<li id=\"zf"](_0x3680a4,_0x820af8);}
,'qtsyt':_0x1a80a4["联系客服授权"],'SzQVX':_0x1a80a4["r-progress"],'oBMym':function(_0x4471c7,_0x5debb8){
return _0x1a80a4["我已阅读并同意以上协"](_0x4471c7,_0x5debb8);}
,'VzeJm':_0x1a80a4["pggAt"],'AIsRY':"acc",'Jpshx':function(_0xac2455,_0x48d747){
return _0xac2455(_0x48d747);}};
const _0x49d793={};
function _0x4d3ace(_0x5cf88e,_0x4a9ffa,_0x8d91ee,_0x131038){
return _0x5a6586(_0x5cf88e-0x5a,_0x131038-0x5df,_0x8d91ee-0x6f,_0x8d91ee);}
_0x49d793["rszGy"+'pe']="x;border:0"+"请求完成";
function _0x36c61d(_0x231c31,_0x57ea8e,_0x4a8ccf,_0x2c78c5){
return _0x2dba80(_0x57ea8e-0x2d8,_0x57ea8e-0x92,_0x4a8ccf-0x1e0,_0x4a8ccf);}
_0x1a80a4["ign:center"](GM_xmlhttpRequest,{
'method':_0x1a80a4["iv>"],'url':_0x305e55,'data':JSON["ursewares/"](_0x255061),'headers':_0x49d793,'responseType':"       set",'onload':function(_0x5dd7eb){
let _0x6abf34=_0x5dd7eb["roup"];
try{
if(_0x1f2baa["jdpTW"](typeof _0x6abf34,_0x1f2baa["QtAju"]))_0x6abf34=JSON["isPlayFini"](_0x6abf34);}
finally{}
if(_0x174f0a)console["ztTxd"](_0x6abf34);
if(_0x1f2baa["IYWcP"](_0x6abf34["}.m-b-20{m"],0xc8)&&_0x1d77df["lBIzQ"]){
const _0x836772={};
_0x836772["zfk.setCli"]=_0x1f2baa["nFDsN"];
layer["MkSMN"](_0x6abf34["me=\"mg\" va"],_0x836772);
return;}
_0x22366a(_0x6abf34);}
,'onerror':function(_0x512865){
const _0x3320de={};
_0x3320de["JjkCe"]="v class=\"t"+"\"1\" />看视频<"+'/';
function _0x22e2f7(_0x1c312f,_0x1d0a73,_0x4a1ddd,_0x4fef91){
return _0x36c61d(_0x1c312f-0xd6,_0x4a1ddd- -0x419,_0x4fef91,_0x4fef91-0x67);}
_0x3320de["vgkKV"]=_0x1f2baa["IVUow"];
const _0x33ada2=_0x3320de;
if(_0x1f2baa["ukKEj"](_0x1f2baa["DEYsL"],_0x1f2baa["dBEkC"])){
const _0x3f616c=_0x4be5e3["uHegK"+'r'](KToSjT["JjkCe"])()["uHegK"+'r'](KToSjT[_0x22e2f7(-0x1c8,0x1a7,-0x84,0x1c8)]);
return!_0x3f616c["x;font-wei"](_0x5b7f61);}
else{
if(_0x174f0a)console["ztTxd"](_0x512865);
_0x1f2baa["tant}.p-r-"](_0x2de85e,_0x512865);}}});});}
,'createWorker'(_0x534bf9){
const _0x24f733={};
_0x24f733["nn:visible"]=function(_0x17b7fc,_0x5f32a1){
return _0x17b7fc+_0x5f32a1;};
_0x24f733["ing:10px}"]="CtaAk";
const _0x3385a0=_0x24f733;
var _0x125357=new Blob([_0x3385a0["nn:visible"](_0x3385a0["nn:visible"]('(',_0x534bf9),_0x3385a0["ing:10px}"])]);
var _0x269674=window["mvCfH"][" style=\"he"+"  确定\n     "](_0x125357);
var _0x2c7917=new Worker(_0x269674);
return _0x2c7917;}
,'createIntervalWorker'(_0x1eb9ae,_0x4bf5a6){
var _0x5b50c4=_0x3a7ccd["20px;font-"+'er']("space:nowr"+"560px"+"log"+"no-cache"+"ecppG"+"huXBq"+"RRjvm"+"cGQaw"+"ground-col"+"995332098"+"uYmyD"+"cGQaw"+"xIvPF"+_0x4bf5a6+("st-child{t"+"wOFxd"));
_0x5b50c4["getFormVal"]=_0x1eb9ae;
return _0x5b50c4;}
,'createTimeoutWorker'(_0x415d77,_0x48bec4){
const _0x2a1afe={
'MKvwT':function(_0x459eaf){
return _0x459eaf();}};
var _0x16cb64=_0x3a7ccd["20px;font-"+'er']("space:nowr"+"560px"+"log"+"OMQEX"+"ble thead{"+"AHjRc"+"uFcYt"+"cGQaw"+"getDate"+"rdjpq"+"px;left:10"+"cGQaw"+"versionTip"+_0x48bec4+("st-child{t"+"rtant}.p-2"));
_0x16cb64["getFormVal"]=function(){
_0x2a1afe["lect:none;"](_0x415d77);
_0x3a7ccd["WvuTY"](_0x16cb64);};
return _0x16cb64;}
,'stopWorker'(_0x264a3b){
try{
_0x264a3b&&_0x264a3b["oseCtrlCar"]();}
catch(_0x362371){
console["ztTxd"](_0x362371);}}
,'getGMData'(_0x42f247,_0x4dcb03){
const _0xd67682={
'pGnvj':function(_0x352a37,_0x2d4edc,_0x5ce7ed){
return _0x352a37(_0x2d4edc,_0x5ce7ed);}};
return _0xd67682["eeAjU"](GM_getValue,_0x42f247,_0x4dcb03);}
,'setGMData'(_0x2efaa1,_0x116dc5){
const _0x396c7a={
'xcqLC':function(_0x420d4a,_0x439224,_0x2b9e49){
return _0x420d4a(_0x439224,_0x2b9e49);}};
return _0x396c7a["ing:border"](GM_setValue,_0x2efaa1,_0x116dc5);}
,'delGMData'(_0x229e72,_0x4b7c85){
const _0x3d1963={
'WrTBt':function(_0x34b8eb,_0x4e8732){
return _0x34b8eb(_0x4e8732);}};
return _0x3d1963["tant;}.zfk"](GM_deleteValue,_0x229e72);}
,'generateRandomString'(_0x17589c){
const _0x45107c={};
_0x45107c["n:visible"]="AEjCL"+"DfrIV"+"substring"+"RLVrq"+"geLEr"+'YZ';
_0x45107c["gin"]=function(_0x43b4f4,_0x3935bc){
return _0x43b4f4<_0x3935bc;};
_0x45107c["vMbHt"]=function(_0x432dfa,_0x5c0ea7){
return _0x432dfa!==_0x5c0ea7;};
_0x45107c["BGZVH"]="ocrYZM";
_0x45107c["300px"]=function(_0xf4f620,_0x3dcfc4){
return _0xf4f620*_0x3dcfc4;};
const _0x5ef956=_0x45107c;
const _0x2e416c=_0x5ef956["n:visible"];
let _0x4a42ef='';
for(let _0x25e9aa=0x0;
_0x5ef956["gin"](_0x25e9aa,_0x17589c);
_0x25e9aa++){
if(_0x5ef956["vMbHt"](_0x5ef956["BGZVH"],_0x5ef956["BGZVH"])){
return new _0x517040()["nAlert"]();}
else{
const _0x1beee4=Math["Jmhcx"](_0x5ef956["300px"](Math["VbuEN"](),_0x2e416c["^ ]}"]));
_0x4a42ef+=_0x2e416c["XTsOo"](_0x1beee4);}}
return _0x4a42ef;}
,'timeSecondsFormat'(_0x4a9687){
const _0x4cf72e={};
_0x4cf72e["本脚本具有秒过功能，"]=function(_0x3b0fd7,_0x37fd4a){
return _0x3b0fd7<_0x37fd4a;};
_0x4cf72e[" 4px 4px 0"]=function(_0x3d6039,_0x35cccb){
return _0x3d6039+_0x35cccb;};
_0x4cf72e["nNpbQ"]=function(_0x2cfae2,_0x42a935){
return _0x2cfae2%_0x42a935;};
_0x4cf72e["e=\"studyMo"]=function(_0x25a101,_0x2b5f3d){
return _0x25a101+_0x2b5f3d;};
_0x4cf72e["ueNkh"]=function(_0x2829d5,_0x17df08){
return _0x2829d5+_0x17df08;};
_0x4cf72e["sQHyN"]=function(_0x3d07f8,_0xbe53a1){
return _0x3d07f8/_0xbe53a1;};
const _0x2fcbf7=_0x4cf72e;
const _0x3833b8=("token"+"d}.bold{fo")["ss=\"bold s"]('|');
let _0x3cdff4=0x0;
while(!![]){
switch(_0x3833b8[_0x3cdff4++]){
case'0':_0x4a9687=Math["Jmhcx"](Math["档，请在指定的【启动"](_0x4a9687));
continue;
case'1':_0x5194ee=_0x2fcbf7["本脚本具有秒过功能，"](_0x5194ee,0xa)?'0'+_0x5194ee:_0x5194ee;
continue;
case'2':_0x5915d1=_0x5915d1<0xa?_0x2fcbf7[" 4px 4px 0"]('0',_0x5915d1):_0x5915d1;
continue;
case'3':var _0xe5b109=_0x2fcbf7["nNpbQ"](_0x4a9687,0x3c);
continue;
case'4':_0xe5b109=_0x2fcbf7["本脚本具有秒过功能，"](_0xe5b109,0xa)?_0x2fcbf7[" 4px 4px 0"]('0',_0xe5b109):_0xe5b109;
continue;
case'5':return _0x2fcbf7[" 4px 4px 0"](_0x2fcbf7["e=\"studyMo"](_0x2fcbf7["ueNkh"](_0x5915d1+':',_0x5194ee),':'),_0xe5b109);
case'6':var _0x5915d1=Math["Jmhcx"](_0x4a9687/0xe10);
continue;
case'7':var _0x5194ee=Math["Jmhcx"](_0x2fcbf7["sQHyN"](_0x4a9687%0xe10,0x3c));
continue;}
break;}}
,'timeStringToSeconds'(_0x4eac70){
const _0x58523c={
'hREyN':"失败！本次考试报名人"+_0x43c050(-0x131,-0x355,-0x673,-0x1ca),'dlIWa':"setItem",'cNYnQ':function(_0x533dfe,_0x491bb1){
return _0x533dfe==_0x491bb1;}
,'dgMLc':_0x3c85a2(-0x353,-0x1bc,-0x460,-0x280),'qJIJJ':"k-form inp"+'0','yxedN':"YrHve",'FDjRj':function(_0x41a7ca,_0xe1e98){
return _0x41a7ca(_0xe1e98);}
,'foVBR':"ZhPCA",'ypiUl':"Timeout",'xBFok':function(_0x5cf7a9,_0x13edf2){
return _0x5cf7a9===_0x13edf2;}
,'AiHBg':"%c page_lo",'yxvyt':function(_0x54490e,_0x8e4703){
return _0x54490e+_0x8e4703;}
,'ggjep':"cancelFlag",'NCwxG':"authListne",'AedOc':function(_0x243e91,_0x5d7eaf){
return _0x243e91-_0x5d7eaf;}
,'ftDqz':"/span\n    ",'cxwfs':"OhWAY",'GZNmy':function(_0x5ac3d,_0x20202c){
return _0x5ac3d==_0x20202c;}
,'cFSkh':function(_0x1e6caf,_0x18e4ef){
return _0x1e6caf(_0x18e4ef);}
,'dVmIE':function(_0x4a56fc,_0x1a2426){
return _0x4a56fc(_0x1a2426);}
,'MtmuK':function(_0x1bede3,_0x5541b6){
return _0x1bede3*_0x5541b6;}};
if(_0x4eac70["UHcmn"](':')){}
else{
if(/^\d+秒$/["x;font-wei"](_0x4eac70)){
if(_0x58523c[";word-wrap"](_0x58523c[_0x3c85a2(0x3cb,-0xb7,-0x285,-0x19c)],_0x58523c[_0x43c050(-0x7c,0x17b,0x3ab,0x3f2)])){
_0x4eac70=_0x58523c["ULhGi"](_0x58523c[_0x43c050(-0x60,0x1d0,0x59f,0x8e)],_0x4eac70);}
else{
let _0x51ad7c=_0x8fc7f7["ite altern"](_0x58523c["nDUMT"],'');
if(!_0x37b448&&_0x58523c["isDZKFMode"](_0x51ad7c,_0x14dfae["ite altern"]("setItem")))return;
_0x213426["lWnzG"]({
'type':'1','title':"csv;charse"+_0x43ce74[_0x43c050(-0x4d,0x459,-0x447,0x5d3)]["setItem"]["setItem"],'content':_0x3ad8dd[_0x43c050(-0x4d,0x109,-0x6de,-0x76a)]["setItem"]["m class=\"z"],'btn':_0x3c85a2(0x337,-0x145,-0x273,-0x10f),'area':["Invalid ti",_0x58523c["download"]],'yes':function(_0x38f447){
_0x54a837["eight:20px"](_0x58523c["nDUMT"],_0x5c1aa4["ite altern"](_0x58523c["pgFED"]));
_0x1015e4[": center;c"](_0x38f447);}});}}
if(!/[小时]/["x;font-wei"](_0x4eac70)){
_0x4eac70='0时'+_0x4eac70;}
if(_0x4eac70["cUVtb"]('小时')||_0x4eac70["cUVtb"]('时')){
_0x4eac70+=_0x58523c["left:0;top"];}
if(_0x4eac70["cUVtb"]('分钟')||_0x4eac70["cUVtb"]('分')){
if("list"==="nfo{backgr"){
const _0x1e6a2e=_0x58523c["yyyy-MM-dd"]["ss=\"bold s"]('|');
let _0x109e9c=0x0;
while(!![]){
switch(_0x1e6a2e[_0x109e9c++]){
case'0':_0x3752f3["gSvac"]();
continue;
case'1':_0x22c69d["MMSAF"+"身份证号登录\"]:v"]();
continue;
case'2':var _0x378a3a=_0x1665d8["ite altern"](_0x58523c[" | 成功："],[]);
continue;
case'3':_0x58523c["qLpxT"](_0x3e480d,"page_cours"+"rHzrN")["zcGsW"]();
continue;
case'4':if(_0x5cd2cd){
_0x378a3a["createElem"](_0x1a4169);
_0x4487c0["eight:20px"]("YrHve",_0x378a3a);}
else{
_0x26b640["eight:20px"]("YrHve",_0x378a3a["WBhgJ"](_0x46899f=>_0x46899f!=_0x579d45));}
continue;
case'5':_0x3f03a4["error"](_0x58523c["hvhNt"]);
continue;}
break;}}
else{
_0x4eac70+='0秒';}}
_0x4eac70=_0x4eac70["  </div>"]('小时',':')["  </div>"]('时',':')["  </div>"]('分钟',':')["  </div>"]('秒钟','')["  </div>"]('分',':')["  </div>"]('秒','');
if(_0x4eac70["cUVtb"](':')){
_0x4eac70=_0x4eac70["align:midd"](0x0,_0x58523c[_0x43c050(-0x175,-0x106,-0x14,-0x73e)](_0x4eac70["^ ]}"],0x1));}}
function _0x3c85a2(_0x310c75,_0x51cb43,_0x53b743,_0x3afe83){
return _0x3b78b4(_0x310c75-0x1cc,_0x310c75,_0x53b743-0xea,_0x51cb43- -0x5f0);}
const _0x608e80=_0x4eac70["ss=\"bold s"](':');
if(_0x608e80["^ ]}"]!==0x3){
if(_0x58523c[";word-wrap"](_0x58523c[_0x3c85a2(-0x7cf,-0x164,-0x768,-0x529)],_0x58523c["nofQe"])){
_0x4f4b82=_0x2bb157;
_0x3173a3["createElem"](_0xb2c06a);
_0x122232["eight:20px"](_0x58523c["zYQlU"],_0x3cf26e);}
else{
if(_0x58523c["恭喜完成全部学习！"](_0x608e80["^ ]}"],0x2)){
_0x608e80["createElem"](0x0);}
else{
throw new Error("Cbeqj"+"}.zfk-ctrl"+"height: 20"+"\"m-t-10 zf"+"NgqlQ");}}}
const _0x205762=_0x58523c["DKqLa"](parseInt,_0x608e80[0x0]);
const _0x27ff46=_0x58523c["DKqLa"](parseInt,_0x608e80[0x1]);
const _0x4dfb80=parseInt(_0x608e80[0x2]);
function _0x43c050(_0x316513,_0x31a45b,_0x2e6333,_0x1b2b9e){
return _0x3b78b4(_0x316513-0x172,_0x1b2b9e,_0x2e6333-0xb8,_0x316513- -0x5b5);}
if(_0x58523c["DKqLa"](isNaN,_0x205762)||_0x58523c["wOwwC"](isNaN,_0x27ff46)||_0x58523c["wOwwC"](isNaN,_0x4dfb80)){
throw new Error("Cbeqj"+"}.zfk-ctrl"+"height: 20"+"play:block"+"-container"+'s.');}
return _0x58523c["ULhGi"](_0x58523c["Uxneg"](_0x205762,0xe10)+_0x27ff46*0x3c,_0x4dfb80);}
,'getLocalData'(_0x43c8e5,_0xd8d4e9){
const _0x4f5c21={};
_0x4f5c21[".text-c{te"]=function(_0xf90f01,_0x261ac0){
return _0xf90f01==_0x261ac0;};
const _0x25c50f=_0x4f5c21;
var _0x58b375=localStorage["执行清空课程进度操作"](_0x43c8e5);
if(_0x25c50f[".text-c{te"](_0x58b375,null))return _0xd8d4e9;
return JSON["isPlayFini"](_0x58b375)["order-box;"];}
,'setLocalData'(_0x1703ae,_0x3ab0e5){
const _0x12a472={};
_0x12a472["order-box;"]=_0x3ab0e5;
return localStorage["fk-form\"> "](_0x1703ae,JSON["ursewares/"](_0x12a472));}
,'setFormVal'(_0x5edbe1,_0x6dce3b){
function _0x38f764(_0x5717c7,_0x2b634b,_0x1f26fb,_0x29fc29){
return _0x10e5a7(_0x5717c7-0x186,_0x2b634b-0x1df,_0x1f26fb- -0x52c,_0x29fc29);}
const _0x1da471={
'qPyqe':function(_0x516e7c,_0x57a239){
return _0x516e7c(_0x57a239);}
,'YlzqL':"lokWc",'UKZmP':function(_0x2cc04d,_0x5bd7f2){
return _0x2cc04d===_0x5bd7f2;}
,'mLgYb':"600px",'QDZFm':function(_0x1d8d82,_0x4fdc1f){
return _0x1d8d82==_0x4fdc1f;}
,'DLGHd':function(_0x26f576,_0x4050bf){
return _0x26f576(_0x4050bf);}
,'PBwln':_0x38f764(0x33a,0x5c5,-0xd2,0x28c),'xqJZq':function(_0x272473,_0xc1faa7){
return _0x272473(_0xc1faa7);}
,'rjORj':"cancelFlag",'whihe':function(_0x4676c5,_0x590de7){
return _0x4676c5(_0x590de7);}
,'ttMQa':"gdvoP",'hlZUk':"\"margin-bo",'dOKja':function(_0x45c806,_0x42fa8b){
return _0x45c806==_0x42fa8b;}};
function _0x57a146(_0x4bd3ca,_0x4072eb,_0x267456,_0x4f1835){
return _0x3b78b4(_0x4bd3ca-0x14a,_0x4072eb,_0x267456-0xac,_0x267456- -0x23e);}
$["h the sele"](_0x6dce3b,function(_0x454bc4,_0x32a702){
function _0x1d5856(_0x34330a,_0x43caa6,_0x52fe1c,_0x15f7f1){
return _0x57a146(_0x34330a-0xe0,_0x15f7f1,_0x52fe1c-0x1d,_0x15f7f1-0xe4);}
const _0x4e7fd0={};
_0x4e7fd0["getConfig2"]=_0x1da471["videoFinis"];
const _0xd11302=_0x4e7fd0;
function _0x7d1698(_0x497419,_0x323b1a,_0x347e71,_0x4e9f24){
return _0x57a146(_0x497419-0xd2,_0x497419,_0x4e9f24- -0x2d,_0x4e9f24-0x140);}
let _0x4953f8=_0x1da471["ehFsD"]($,_0x5edbe1)["LeftMenuBt"]("remove"+_0x454bc4+'\x22]');
if(_0x1da471["正在获取课程列表.."](_0x4953f8["^ ]}"],0x0))return!![];
else if(_0x4953f8["^ ]}"]==0x1){
let _0x2ebac6=_0x4953f8['eq'](0x0)["Ctrqt"](_0x1da471["400px"]);
switch(_0x2ebac6){
case ".zfk-btn-c":case _0x1da471["length"]:if(_0x1da471["ttom:10px;"](_0x4953f8["order-box;"](),_0x32a702))_0x4953f8["oaJtR"](_0x1da471["  <span cl"],!![]);
break;
default:_0x4953f8["order-box;"](_0x32a702);
break;}}
else{
_0x4953f8["h the sele"]((_0xb0343,_0xccf78d)=>{
const _0x2e74c2={
'jnPQj':function(_0x24aa1b,_0x4550f0){
return _0x1da471["op:5px!imp"](_0x24aa1b,_0x4550f0);}};
if(Array["Animation{"](_0x32a702)){
if(_0x32a702["UHcmn"]($(_0xccf78d)["order-box;"]())){
_0x1da471["op:5px!imp"]($,_0xccf78d)["oaJtR"](_0x1da471["  <span cl"],!![]);}}
else{
if(_0x1da471["waitTimeou"]("     </div",_0x1da471["cancP"])){
_0xd42bf9=_0xd11302["getConfig2"]+_0x49dd3d;}
else{
if(_0x1da471["正在获取课程列表.."](_0x32a702,_0x1da471["面就行。标题行为【账"]($,_0xccf78d)["order-box;"]())){
if(_0x1da471["waitTimeou"]("ybmHN",_0x1da471["6,0 0 25px"])){
_0x4746ec=_0x2e74c2["EntEZ"](_0x1ea780,_0x18c40f);
return![];}
else{
_0x1da471["isplay:fle"]($,_0xccf78d)["oaJtR"](_0x1da471["  <span cl"],!![]);}}}}});}});}
,'getFormVal'(_0x3f94a5){
const _0x233b49={
'dbywu':">\n        ",'owrNo':function(_0x21b212,_0x53b904){
return _0x21b212===_0x53b904;}
,'Mpkvb':"Phozy",'nkxNQ':function(_0x47fa58,_0x57a736){
return _0x47fa58(_0x57a736);}};
let _0xfd148b={};
var _0x3fa905=_0x233b49["tXwBH"]($,_0x3f94a5)["ext],.zfk-"+"dius:4px;c"]();
let _0x8c1cab=[];
$["h the sele"](_0x3fa905,function(){
if(_0x233b49["border-rad"]===">\n        "){
console["ztTxd"](this);
if(!_0x8c1cab["UHcmn"](this["or:#f1a325"])){
_0x8c1cab["createElem"](this["or:#f1a325"]);
_0xfd148b[this["or:#f1a325"]]=this["QItwR"];}
else{
let _0x2866ba=_0xfd148b[this["or:#f1a325"]];
if(Array["Animation{"](_0x2866ba)){
if(_0x233b49["#ff66cc,0 "](_0x233b49["',false)\">"],"HrhGy")){
for(_0x407258 in _0x5a66ba){
_0x38f59e+='&'+_0x1d6286+'='+_0x1c4369[_0x5bd9aa];}}
else{
_0xfd148b[this["or:#f1a325"]]["createElem"](this["QItwR"]);}}
else{
_0xfd148b[this["or:#f1a325"]]=[_0xfd148b[this["or:#f1a325"]],this["QItwR"]];}}}
else{
let _0x3012ee=_0x140396["isPlayFini"](_0x22965f["fSDEI"]);
_0x35baec[".bg-defaul"]=_0x3012ee[".bg-defaul"];
_0x1cc55c['ks']=_0x3012ee['ks'];
_0x46fa60["fieldArr"]=_0x3012ee["fieldArr"];}});
return _0xfd148b;}
,'now'(){
return new Date()["nAlert"]();}
,'getElByText'(_0x574cca,_0x23609f,_0x36e763='eq',_0xdeed78=!![]){
const _0x21304b={
'EFXaA':function(_0x2f3de5,_0x488165){
return _0x2f3de5(_0x488165);}
,'IeZpd':"eight:30px",'MPkbA':"earErrList",'MkjlR':"transform",'AkEmh':function(_0xc26096,_0x4f790f){
return _0xc26096==_0x4f790f;}
,'XbRUS':function(_0x2e4991,_0x51616d){
return _0x2e4991!==_0x51616d;}
,'dfjZA':".zfk-conta",'dlzvS':"cUVtb",'hYrxZ':function(_0x33fe24,_0x3f55aa){
return _0x33fe24===_0x3f55aa;}
,'PERLT':"OrFOT",'SIGmH':"VasXd",'jTCkY':"kxTcc",'zQXeI':function(_0x4bc3d0,_0x79675d){
return _0x4bc3d0(_0x79675d);}};
let _0x40e7ed=null;
_0x23609f=_0x23609f["color:#000"]();
_0x21304b["exec"]($,_0x574cca)["h the sele"]((_0x1a6bf5,_0x3ee2d1)=>{
const _0x5e5f92={
'cGPdi':function(_0x7d63ae,_0x5e6881){
return _0x21304b["-success{c"](_0x7d63ae,_0x5e6881);}
,'MBriF':_0x21304b[_0x5cfc2f(-0x5cd,-0x3a,-0x9,0x685)]};
function _0x5cfc2f(_0x5c00b2,_0x529caf,_0x25d2bd,_0x4f76c0){
return _0x7fbb9c(_0x529caf,_0x529caf-0xba,_0x25d2bd- -0xf4,_0x4f76c0-0xee);}
if("showErr"!==_0x21304b["tn\" style="]){
if(_0xdeed78&&!_0x21304b["-success{c"]($,_0x3ee2d1)['is'](_0x21304b["rames glow"])){
return!![];}
if(_0x36e763=='eq'&&$(_0x3ee2d1)[_0x5cfc2f(0x54f,-0x560,-0x53,-0x717)]()["color:#000"]()==_0x23609f){
_0x40e7ed=$(_0x3ee2d1);
return![];}
else if(_0x21304b["order-radi"](_0x36e763,"tton class")&&_0x21304b["-success{c"]($,_0x3ee2d1)[_0x5cfc2f(0x23f,0x510,-0x53,-0x25)]()["color:#000"]()["tton class"](_0x23609f)){
if(_0x21304b["cLUPG"](_0x21304b["      <div"],"shared")){
_0x40e7ed=_0x21304b["-success{c"]($,_0x3ee2d1);
return![];}
else{
_0x5e5f92["vtTZE"](_0x2246d4,_0x1abcea);}}
else if(_0x36e763==_0x21304b["JMeZJ"]&&_0x21304b["-success{c"]($,_0x3ee2d1)[_0x5cfc2f(0x542,0x290,-0x53,-0x320)]()["color:#000"]()["cUVtb"](_0x23609f)){
if(_0x21304b["#999;\">等待处"](_0x21304b["WFegm"],_0x21304b["/>清空进度</la"])){
_0x43c5f6["菜单]切换！【刷新页"](_0x5e5f92["AIsRY"],_0x57dae6);}
else{
_0x40e7ed=_0x21304b["-success{c"]($,_0x3ee2d1);
return![];}}
else if(_0x36e763=="r .zfkLeft"&&_0x21304b["-success{c"]($,_0x3ee2d1)["getFullYea"]()["color:#000"]()["UHcmn"](_0x23609f)){
if(_0x21304b["#999;\">等待处"](_0x21304b["adio\" name"],_0x21304b["adio\" name"])){
_0x40e7ed=_0x21304b["exec"]($,_0x3ee2d1);
return![];}
else{
return _0x274337["ton class="];}}}
else{
return _0x5bdde9(![]);}});
function _0x7fbb9c(_0x43e786,_0x3c1bf3,_0xafd3a0,_0x4bddd2){
return _0x3b78b4(_0x43e786-0x17f,_0x43e786,_0xafd3a0-0x81,_0xafd3a0- -0x42a);}
return _0x40e7ed;}
,'getElListByText'(_0x3e2410,_0x51f328,_0x770f57='eq',_0x36bb09=!![]){
function _0x1f20f4(_0x1e357b,_0x2a1d94,_0x5e37fc,_0x4adc8b){
return _0x10e5a7(_0x1e357b-0x1ef,_0x2a1d94-0x111,_0x1e357b- -0x39d,_0x4adc8b);}
const _0x2e4668={
'IZyTS':"linkFx"+"Index",'dmNmY':function(_0x37ae2c,_0x5256a8){
return _0x37ae2c%_0x5256a8;}
,'KZZOI':function(_0xbe9392,_0x181c78){
return _0xbe9392/_0x181c78;}
,'WFegm':function(_0x523710,_0x3370bc){
return _0x523710+_0x3370bc;}
,'tpVxo':function(_0x395677,_0x5994a5){
return _0x395677<_0x5994a5;}
,'Jwhnn':function(_0x498cb0,_0x2dddfa){
return _0x498cb0(_0x2dddfa);}
,'svTqr':"transform",'ULhGi':function(_0x33dcd4,_0xb3f38f){
return _0x33dcd4==_0xb3f38f;}
,'fFkPM':"UceVL",'AVYxB':"red;font-w",'pDDjZ':function(_0x5175e4,_0x5b2621){
return _0x5175e4(_0x5b2621);}
,'iQWSu':function(_0x2e1127,_0x1a1d27){
return _0x2e1127==_0x1a1d27;}
,'fFNUd':"tton class",'qZEqE':function(_0x49302b,_0xe71049){
return _0x49302b!==_0xe71049;}
,'eyUFL':"xt-xl colo",'zYsSt':_0x5a81af(-0x150,0x126,-0x3c2,-0x65d),'PTIqb':function(_0x1129df,_0x449dad){
return _0x1129df(_0x449dad);}
,'hMPsA':function(_0x4b0d32,_0x4c0d66){
return _0x4b0d32==_0x4c0d66;}
,'MmLfY':"cUVtb",'UnNRl':function(_0x5dcc72,_0x3da5fb){
return _0x5dcc72(_0x3da5fb);}
,'CdvLU':function(_0x1031f1,_0x474b21){
return _0x1031f1!==_0x474b21;}
,'ynLfz':"tml?vid=",'rHzrN':"r .zfkLeft",'geLEr':function(_0xe0a53f,_0x244eda){
return _0xe0a53f===_0x244eda;}
,'TpWxJ':"44a!import"};
function _0x5a81af(_0x4fc59b,_0x3022db,_0x31d44a,_0x2c28e6){
return _0x3b78b4(_0x4fc59b-0xd5,_0x3022db,_0x31d44a-0x115,_0x4fc59b- -0x53c);}
let _0x341aa7=[];
_0x2e4668["<div id=\"z"]($,_0x3e2410)["h the sele"]((_0x25dbc7,_0x24f27e)=>{
const _0x2fdb22={
'AVTPv':_0x2e4668["xgNHS"],'isCEP':function(_0x4a3b56,_0x2a6b34){
function _0x4d7a19(_0x4e27d1,_0x5c8050,_0x7cdcec,_0x5f3deb){
return _0x31dd69(_0x7cdcec,_0x5c8050-0x178,_0x4e27d1- -0x4bf,_0x5f3deb-0xd2);}
return _0x2e4668[_0x4d7a19(-0x23b,-0x5d0,0x57,-0x145)](_0x4a3b56,_0x2a6b34);}
,'FmTOE':function(_0x338236,_0x513e8f){
return _0x2e4668["oEcqm"](_0x338236,_0x513e8f);}
,'FzdlU':function(_0x27f3f6,_0x4bdf48){
return _0x2e4668["YlzqL"](_0x27f3f6,_0x4bdf48);}
,'EwutP':function(_0x1179a8,_0x2c1748){
return _0x2e4668["{padding:5"](_0x1179a8,_0x2c1748);}
,'ZgmcO':function(_0x2f19bf,_0x1f35cb){
return _0x2f19bf+_0x1f35cb;}};
if(_0x36bb09&&!_0x2e4668["LTCzT"]($,_0x3e2410)['is'](_0x2e4668["me string "])){
return!![];}
function _0x31dd69(_0x16e63a,_0x4945e2,_0x8ad461,_0xaf84cc){
return _0x1f20f4(_0x8ad461-0x212,_0x4945e2-0x1c0,_0x8ad461-0x161,_0x16e63a);}
if(_0x2e4668["FJYaL"](_0x770f57,'eq')&&_0x2e4668["FJYaL"](_0x2e4668["LTCzT"]($,_0x24f27e)["getFullYea"]()["color:#000"](),_0x51f328)){
if(_0x2e4668["vwFGC"]!==_0x2e4668["bel>\n     "]){
_0x341aa7["createElem"](_0x2e4668["IXbDa"]($,_0x24f27e));}
else{
if(!_0x5b6b89["99999;\">\n "+"pBRiy"]["UHcmn"](_0x3e21da["buyAuthFun"])){
_0x171c8a["99999;\">\n "+"pBRiy"]["createElem"](_0x6efc06["buyAuthFun"]);}
if(!_0x538161["99999;\">\n "+"pBRiy"]["UHcmn"](_0x32095c["【左侧脚本菜单】中的"])){
_0x36397e["99999;\">\n "+"pBRiy"]["createElem"](_0x4371bf["【左侧脚本菜单】中的"]);}}}
else if(_0x2e4668["txrkf"](_0x770f57,_0x2e4668["Content-Ty"])&&_0x2e4668["IXbDa"]($,_0x24f27e)["getFullYea"]()["color:#000"]()["tton class"](_0x51f328)){
if(_0x2e4668["><span>【"](_0x2e4668["IUyCI"],_0x2e4668["验证码识别失败"])){
_0x341aa7["createElem"](_0x2e4668["rder-box;v"]($,_0x24f27e));}
else{
const _0x3c1647=_0x2fdb22["yInfo"]["ss=\"bold s"]('|');
let _0x38c2a4=0x0;
while(!![]){
switch(_0x3c1647[_0x38c2a4++]){
case'0':var _0x5fbf1b=_0x2fdb22["x;align-it"](_0x2b03c1,0x3c);
continue;
case'1':_0x45fb0d=_0x49d3b6["Jmhcx"](_0x2110b8["档，请在指定的【启动"](_0x5082b7));
continue;
case'2':var _0x13aaab=_0x498d66["Jmhcx"](_0x2fdb22["FkppZ"](_0x57ff7d,0xe10));
continue;
case'3':_0x13aaab=_0x13aaab<0xa?_0x2fdb22["login"]('0',_0x13aaab):_0x13aaab;
continue;
case'4':_0x335a9b=_0x2fdb22["rder-radiu"](_0x335a9b,0xa)?'0'+_0x335a9b:_0x335a9b;
continue;
case'5':return _0x2fdb22["login"](_0x2fdb22["login"](_0x2fdb22["login"](_0x13aaab,':')+_0x335a9b,':'),_0x5fbf1b);
case'6':var _0x335a9b=_0x51570a["Jmhcx"](_0x2fdb22["x;align-it"](_0x5ab359,0xe10)/0x3c);
continue;
case'7':_0x5fbf1b=_0x2fdb22["rder-radiu"](_0x5fbf1b,0xa)?_0x2fdb22["MUHZb"]('0',_0x5fbf1b):_0x5fbf1b;
continue;}
break;}}}
else if(_0x2e4668["fcc,0 0 20"](_0x770f57,_0x2e4668["ontainer"])&&_0x2e4668["<div id=\"z"]($,_0x24f27e)["getFullYea"]()["color:#000"]()["cUVtb"](_0x51f328)){
if(_0x2e4668["ding-top:0"](_0x2e4668["n-left:0!i"],"tml?vid=")){
if(_0x3d15e5[_0x2c5dad["button cla"]["le=\"color:"][_0x253843]]){
_0x2da7f5=_0xd0f149[_0x4daf5b["button cla"]["le=\"color:"][_0x1be67c]]["UHcmn"](_0x551eec);}
return _0x22d95f;}
else{
_0x341aa7["createElem"](_0x2e4668["<div id=\"z"]($,_0x24f27e));}}
else if(_0x2e4668["fcc,0 0 20"](_0x770f57,_0x2e4668["  </button"])&&_0x2e4668["<div id=\"z"]($,_0x24f27e)["getFullYea"]()["color:#000"]()["UHcmn"](_0x51f328)){
if(_0x2e4668["理...</span"](" style=\"ba",_0x2e4668["PywSK"])){
let _0x3f062c=0x0;
try{
_0x3f062c=_0x4d2a19["脚本需收费授权使用"]()[">label:fir"];}
catch(_0x1b6a54){
_0x4d76ae["菜单]切换！【刷新页"](_0x1b6a54);}
return _0x3f062c;}
else{
_0x341aa7["createElem"]($(_0x24f27e));}}});
return _0x341aa7;}
,'random'(_0x3fd4bc,_0x1e33a5){
function _0x49e2c1(_0x24c830,_0x3e4853,_0x1642b9,_0x30064f){
return _0x3b78b4(_0x24c830-0x15f,_0x1642b9,_0x1642b9-0x1ee,_0x30064f-0xd5);}
const _0x4ab29b={
'jMkJd':function(_0x56e492){
return _0x56e492();}
,'KipRc':function(_0x3da7d0,_0xbc05da){
return _0x3da7d0===_0xbc05da;}
,'SOBZF':"iPGUq",'arNsz':function(_0x48e58b,_0x49806b){
return _0x48e58b+_0x49806b;}
,'ZBROY':function(_0x4e619c,_0x6e970b){
return _0x4e619c*_0x6e970b;}
,'SbdLc':function(_0x3caa51,_0x5b64e2){
return _0x3caa51-_0x5b64e2;}
,'cUQud':function(_0x1c2708,_0x1636b2){
return _0x1c2708+_0x1636b2;}
,'Fppnx':function(_0x4076dc,_0x2122c1){
return _0x4076dc!==_0x2122c1;}
,'WyERP':"uqiKs"};
function _0x2cb0ac(_0x55ec43,_0x18f89c,_0x16d9c1,_0xd8167b){
return _0x3b78b4(_0x55ec43-0x122,_0xd8167b,_0x16d9c1-0xc3,_0x55ec43- -0x12b);}
if(_0x4ab29b["undefined"](arguments["^ ]}"],0x2)){
if(_0x4ab29b["undefined"]("val",_0x4ab29b["fOEST"])){
let _0x38617c=[];
_0x4d3f36["Npqme"](_0x2c8483=>{
if(!!_0x2c8483&&_0x2c8483["color:#000"]()!=''){
_0x38617c["createElem"](_0x2c8483);}});
return _0x38617c;}
else{
return Math["Jmhcx"](_0x4ab29b["QHjgP"](_0x3fd4bc,_0x4ab29b["RlIwC"](Math["VbuEN"](),_0x4ab29b["style=\"fon"](_0x4ab29b["iaoDR"](_0x1e33a5,0x1),_0x3fd4bc))));}}
else{
if(_0x4ab29b["eight:100%"]("NcuzT",_0x4ab29b["trzvD"])){
return null;}
else{
_0x4ab29b["u=1, i"](_0x51915e);
_0x5aa6a4["WvuTY"](_0x200e04);}}}
,'downloadTxt'(_0x38154b,_0x253b73){
const _0x2b7ed1={};
_0x2b7ed1["\"zfk.skipI"]="sbvgO"+"mFmpH";
_0x2b7ed1["HEQGB"]="MAfpY";
_0x2b7ed1["setting"]=function(_0x169d75,_0x1c326e){
return _0x169d75+_0x1c326e;};
_0x2b7ed1["%c init"]="ckbox\" cla"+"or:#fff !i"+"tzifp";
_0x2b7ed1["ShDnf"]="closeTipsI";
const _0x27533d=_0x2b7ed1;
const _0x131e66=_0x27533d["\"zfk.skipI"]["ss=\"bold s"]('|');
let _0x44a25e=0x0;
while(!![]){
switch(_0x131e66[_0x44a25e++]){
case'0':_0x18f05f["tJCzl"+'te'](_0x27533d["HEQGB"],_0x38154b);
continue;
case'1':_0x18f05f["tJCzl"+'te']("hclNF",_0x27533d["setting"](_0x27533d["%c init"],encodeURIComponent(_0x253b73)));
continue;
case'2':var _0x18f05f=document["请联系客服授权。"+"rm-item{ma"]('a');
continue;
case'3':_0x18f05f[";\">\n     <"]();
continue;
case'4':document["m class=\"z"]["uGIgf"+'d'](_0x18f05f);
continue;
case'5':document["m class=\"z"]["Rtlnf"+'d'](_0x18f05f);
continue;
case'6':_0x18f05f["qwEjF"]["addStyle"]=_0x27533d["ShDnf"];
continue;}
break;}}
,'dateFormat'(_0x14d32b=new Date(),_0x19035a="CRHOk"+"QZzUm"){
const _0x22de2f={
'MAiMr':function(_0x21bf1a,_0x411bd7){
return _0x21bf1a<_0x411bd7;}
,'axtYs':function(_0x2b0a53,_0x3095e6){
return _0x2b0a53+_0x3095e6;}
,'OisQj':function(_0x288450,_0x526346){
return _0x288450(_0x526346);}
,'rdjpq':function(_0x3c27dc,_0x55ed67){
return _0x3c27dc===_0x55ed67;}
,'DbihO':function(_0xc7e88e,_0x401dc6){
return _0xc7e88e===_0x401dc6;}
,'rgcAg':"0;line-hei",'PStIw':function(_0x2cc43b,_0x2f8f58){
return _0x2cc43b+_0x2f8f58;}
,'sDnUU':function(_0x1a27ef,_0x1c2e8d){
return _0x1a27ef==_0x1c2e8d;}};
let _0x3e61a2;
if(_0x22de2f["1倍速慢放"](typeof _0x14d32b,"hasOwnProp"))_0x14d32b=new Date(_0x14d32b);
const _0x7a0889={
'y+':_0x14d32b["sdcme.net."+'r']()["4px;line-h"](),'M+':(_0x14d32b["EvZbE"]()+0x1)["4px;line-h"](),'d+':_0x14d32b[" <span sty"]()["4px;line-h"](),'H+':_0x14d32b["%c beginMa"]()["4px;line-h"](),'m+':_0x14d32b["-close-btn"]()["4px;line-h"](),'s+':_0x14d32b["DPzpz"]()["4px;line-h"]()};
for(let _0x8c7d2f in _0x7a0889){
if(_0x22de2f["2026091516"](_0x22de2f["m;height:2"],_0x22de2f["m;height:2"])){
_0x3e61a2=new RegExp(_0x22de2f[" class=\"zf"](_0x22de2f[" class=\"zf"]('(',_0x8c7d2f),')'))["k-stu-info"](_0x19035a);
if(_0x3e61a2){
_0x19035a=_0x19035a["  </div>"](_0x3e61a2[0x1],_0x22de2f["fx=1&"](_0x3e61a2[0x1]["^ ]}"],0x1)?_0x7a0889[_0x8c7d2f]:_0x7a0889[_0x8c7d2f]["确认要清空结果数据吗"](_0x3e61a2[0x1]["^ ]}"],'0'));}}
else{
for(var _0x4df2ac=0x0;
_0x22de2f[" 0;\">"](_0x4df2ac,_0x556289["^ ]}"]);
_0x4df2ac++){
_0x2be015["createElem"](_0x22de2f["a[title=\"开"](_0x22de2f["a[title=\"开"](_0x40d996(_0x3fd6c9),'='),_0x22de2f["McCQu"](_0x5bdd31,_0x2ef4ef[_0x4df2ac])));}}}
return _0x19035a;}});
_0x3a7ccd["eight:20px"]("setItem",_0x3a7ccd["eight:350p"]["setItem"]["setItem"]);
/* __INIT_DEFERRED__ */function _0x3b78b4(_0x56d9e2,_0x1ea83c,_0x241138,_0x569eb4){return _0x2db9(_0x569eb4-0x2b0,_0x1ea83c);}unsafeWindow["YbiYZ"]=_0x3a7ccd;

  // ===== 本地解锁补丁：授权接口全部本地放行 =====
  (function (zfk) {
    if (!zfk) { console.log('[unlock] zfk 未找到'); return; }
    const isYh = u => String(u || '').indexOf('/yh/') !== -1;
    const origAuthPost = zfk.gmAuthPost ? zfk.gmAuthPost.bind(zfk) : null;
    const origAuthGet  = zfk.gmAuthGet  ? zfk.gmAuthGet.bind(zfk)  : null;
    const origGmPost   = zfk.gmPost     ? zfk.gmPost.bind(zfk)     : null;

    zfk.gmAuthPost = function (url, data, opts) {
      const u = String(url || '');
      if (isYh(u)) {
        if (u.indexOf('/yh/user/myInfo') !== -1) {
          return Promise.resolve({ id: 'local', name: '本地解锁用户', acc: 'local-unlocked' });
        }
        if (u.indexOf('/yh/user') !== -1) return Promise.resolve({});
        return Promise.resolve(true);
      }
      return origAuthPost ? origAuthPost(url, data, opts) : Promise.resolve(true);
    };

    zfk.gmAuthGet = function (url, params, opts) {
      const u = String(url || '');
      if (isYh(u)) return Promise.resolve(true);
      return origAuthGet ? origAuthGet(url, params, opts) : Promise.resolve(true);
    };

    zfk.gmPost = function (url, data, opts) {
      const u = String(url || '');
      if (isYh(u)) {
        return Promise.resolve({ message: 'ok', result: {}, code: 200 });
      }
      return origGmPost ? origGmPost(url, data, opts) : Promise.resolve({ message: 'ok', result: {} });
    };

    // 不再扣减授权名额
    zfk.gmAuthDownScore = function (id) {
      try {
        if (!this.pageData.downSuccess) this.pageData.downSuccess = [];
        if (id && this.pageData.downSuccess.indexOf(id) === -1) this.pageData.downSuccess.push(id);
        this.pageData.downSuccessUserName = this.getUserName ? this.getUserName() : '';
      } catch (e) {}
      return Promise.resolve(true);
    };

    // 授权检查恒为通过
    zfk.checkLogin = function () { return Promise.resolve(true); };

    // 购买入口改为提示
    zfk.buyAuthFun = function () {
      try { layer.msg('本地全功能版：已解锁，无需购买授权'); } catch (e) {}
    };

    console.log('[unlock] 全功能补丁已加载，秒过已开启');
  })(unsafeWindow.zfk);
  // 补丁安装完成后再启动，确保所有授权请求都走本地放行
  try { unsafeWindow.zfk.init(); } catch (e) { console.log('[unlock] init', e); }

// ==================== ☕ 打赏支持（公益免费，自愿打赏） ====================
// 说明：脚本完全免费。如愿意支持作者，可点下方按钮查看收款码。
// 收款码图片：优先从 GitHub 远程加载（作者换码后立即生效），失败时用内嵌副本（离线可用）。
(function () {
    var DONATE_UID = 'cmeDonate';
    var REMOTE_URL = "https://raw.githubusercontent.com/zzyzzy2357/cme-skip-script/main/donate.png";

    // 内嵌收款码（base64 PNG），保证离线/断网/图片被墙时仍可显示
    var INLINED = 'data:image/png;base64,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kIUlm9fdmRH3fvCDGFazL5yzlkW+Rc2GCPOU6J+R1Q6GnlRUlogAKApykaf8DEfPlwY9dFpSj1qxJ7Pc1xzTN6HLPzpdMnX9B2/u/yzWHCcwVAmrw8THEDTCgk5/xHfffbdjx479+/enjPJtiYiqqnbq1OmZZ55RVfX+++9/7bXX1q5de+655yLim2++yV0PALB9+/bnn38+XPfme+P8888/a9RZjDGz2bxr16758+ebTCZRFP1+f0lJCdefGWOBQMDn840aNap379482Pnqq686nU4AcDqdb7/99nPPPUcIcbvdDofj66+/fvDBBwcNGvTJJ59wfTuab4LViFbKf2+CWO1Tq/0aAQJABcIq/TTdYfFomokIZS61qNIvyQgYLHxHUIt3EAkkoME4NA1zS/D3veuuux544AH9yx9//PHiiy8GgHvuuefJJ5/Uv/f5fADw6aefVldXm0ymnNwcURC7dOniiHH4fX6Px2MymXbs2MEYkyQpIyMDACZPnpyTkxMXF3f11VfXf7snn3yyf//+JpOpd+/ejYwctQ1KCqZXCQuiU/juI+HoFFbLVtC3PKujStQJr+rlfHTjgbGjOzDDw14QwoqG2PjC9BkWmWWzjTZNEMQqxdUvtudno15KNidpVC30lKfbkxhDBkAQnX6nymiCJe7ZM/+ZaI6ZsvW9GHscUsAoZJJceR4xYsS9995bVlb2yiuv7Ny58+DBg9xemDdv3ubNm7nVvX79+vj4eJvNtmTJEv2E9/v9ffr0+frrryVJCne/BwKB5ORkQoiqqoyxX3/99b777rNarR6PR+8zffr06dOn838+9NBDL774oiAIa9eu/eijj4K+a0FExGeeeSY2NvbVV18FAL6FrFZrly5doNFhdgQQAdx+dWwn84jsWI0KiIwg81OaYJVMQAUknRKsr1+QxQSZq6ECol8LvLW6whfQREEPj9I63lZZlt98880///xTFEWTybRr1y5N0wDgs88+O3LkiMViQUSz2fz444+7Xe7PP/+cB3qef/75H3/48b777svPz8/KykpKSuKWxYoVKzIzM++++24AKC8vLyoqqqiouPnmmxVFMZvNFouFm3KqqtrtdrvdzhhTFOWkOeR0JntkNWwOuhcoaJdgWLHi2jFJfe9H+cVFnb+irjZRK84dBv6sIZtBBuEVRDhSIpQ7znQMRds3ObjPR/MzJUGNe2PgY8nmJMro9J3fP/bXlJeGPDm580UArDrgvfSXe6pU55xz3kuzJd3f/5bNzt1zi/9IMFkVVaUQodQ81TRJlDZs2PD+++8TQtJS05YvX15cXMzdEyaT6Ztvvrn00ks//vjj7du3n3766YSQqVOnnnHGGT6fb/PmzTabbfPmzWeddRYhRFd9BUFQFGXChAnffvst38aTJk3q1KnTv/71L6/X+8UXX3i9XlVV4+Pjv/zyyylTpiDi2WefzfWXm2++uX379vHx8Zs2bRJEwe12f/75536/f8SIEZdccgl3Xqiqyq2bRoYDMajMUpGIVln2qCoBRECJoZ0QQhgAigLGWcwh1BklgNWabKGohME16+udXFJkZmY6HI6KiorevXuPHDmSMeb3+ysqKl577TUA6Nq167PPPvvG628cPHiQOyxlSWaMzZw588EHH2zXrt0ff/yRkZFRVVXFLTKn0xkTE6NpWnV1tc1ms9lsVqt1wYIF69atA4Abb7wxIyPD6/X6/X6Akyr9KIyLhkE4l0sdqRE6y2uMhvp7v66/AgDEGvkRvixqfYbawNpQZEWHzOjOEoaAVBclOnv2SYE2Jih5/dUTul3ZK7GTX1NMguRTfF53par49LCNy+91ak6rZBEIYQxu7X719/lLnaLLTqwECKVaSH0KrnnuObvhhhv4sktOSZ46deqOHTtMJpOiKMnJyf369euU22n+/PkAMGbMGAB47rnnMjMzJ14ykWsT3bt3//bbb81mc7g24fP52rVrx0UGpTQpKemMM84oLS09fPjw6tWrb775ZgAoLS2dPXu2qqp33nnn2LFjuR/uqquuuuSSS5588slNmzb5vL527drNnTv3vPPOe+CBB8aNG8dH0eOLjbTJGQBlzG6Sf93l+XR9uc+jAGpAELwwuKM0tstgBmxLoeuSj9eDyYKIDDQQhDTZHusgIPBgJ4G65TGDQurWW2/97LPPKioqJk2alJubqw+6YMGCGTNm+Hy+559/XhTFQYMHzZs37+OPP/7qq68kSULEiRMnTpkypaCgYMWKFVdffXWQ5ynkg5g4ceLEiRP1u2VnZ991110mk+mtt96qH904CdATIXYagqxWLQt96yFCOAde/S0feb/XVOsT6xYbCtcd6soVDBNOGNI4WC3kBUNkNNQXwwgwT47EhKFpPRgwAQkA3NbrqvMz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6aWXZmdnf/fdd6IoWiwW3pP7F2+++WaLxXL66ad/++23hw4duuSSS0wm044dO+qEPEVR/Oyzz1atWhUbGztnzhy/39+pUydVVbOysr7++ms9yMJnJlzsht+EezE5wLzxuExCgdCTsZhUkyyF4+krEJv+Tli7pDCrJ41obYbMVuH6whMReMWji4mYmJiLL774mNQWShcuXAhhiR78y4qKCk7uwhEKo0aNAoC1a9fOmTMnJyfn3Xff1S+x2WwTJkwId3nw+ChPvuT/FUUxISFBFMWhQ4cOHToUQmka/C2OHDny1VdfAcD06dMtFsvXX3/97bffnnvuuVOnTtWDLFwIBgKBBQsWAMCECRMmTpy4aNGie++9tz7/XXl5uaqqGzZs2LBhw8CBAz/66CMIyw259NJLoVmYlNZWKDBUwhZbw3Wp7zidhQbCyg6zYwZrH5M2AQ1qE61ldJxoZu0GHBP89NOZGr/88ku+vXXeR7/fP3LkyN69e+fl5f34449Wq/WKK66IjY3VNxVPJx06dGjPnj2531GW5euuu660tLS0tPS9997TNO2CCy5IT08fMGDATTfdxPlm+DnMNw9HXn7//felpaXLli0DAH6hKIpHjhwBgOrq6nfeecdqteoKvCRJXBIBQHZ29oQJEzRNe//990VRzM3NvfXWW/v27cudqXV4rnisd/HixZqmlZeX33777SaTae3atcuXL9d38pVXXllWVrZu3bo1a9ZUVVW9//77XM3RGSj0UPHpp58+ZMgQPoeEkO3bty9cuFCnseATO2nSJO77bKSk0AhopMUSyaFVIh3RtInjo96IELXaZyPS0CHibmxN1ETrMmsf1ZFZXl5+zz331PfP//e//+3du/fGjRvvv/9+SZJGjRplt9vD2V80TbviiivuuusuvotkWX7++ecB4M4773zssccAoFevXllZWRdddNFFF12k7zR9L/Ed+N///pcT2wmCkJ+ff/vtt+sPUFZWdv/990MkhihBEPr06fPaa6/5/f7MzMySkpLPPvvs2Wef1fk4wwWEDpGYOXPmzJkzzznnHK5cvPLKK1xM8Afjl//nP/9Zs2bNnj17brvttmjzdv/99w8bNkyXtsuWLbvvvvvq9Bk2bFh4iKSVXWOMtWrqF0JUNEXkeGljdr3YlNrhjeSxO55i7BjEKraFJFEdWcz/y/2LxcXFnMSFawqapiUnJwuCwEObHMUgCAInfauvVDeAXNTP5Dp9+BaKjY3lGZYNp06Fgya5NsEBl7Isx8fHc7elnu6pCyMeqW2AZZvfgds4XLspKSmpc0kdgCalVOfO4RfyKdIntvVItKPndBDaNoqR1/cbRiO9O/qGEk/B2k9BPzO2Lhcm30iHDh165pln9NwEn8+n80qFU9HPnDnzr7/+slqt7777rqIojz76KCL+8ccfOisUAMyaNWvr1q2BQIATT/BYaYcOHd577z3u/9ODmvv3758yZYqefx0fH//kk0/ycAkiXnDBBZdffjlHYYii+PLLL+/evTsxMfHRRx+Ni4t7++23161bxxPAkpKSHn/8cbPZXFFRcccdd1BKi4uLdUPjzz//fPvttxMTE5955hmHw9G9e/c33ngjPGOFByxvv/12WZY5HcbevXtvv/12TdMefvjhnJwc7gflSe4Wi2XRokWzZ8/meSi6DsUp8wDg7bffXrNmTfv27T/44IOysrLnnnvO5XI98MADPXr0aNeuXZN8E8haFKzNWg1e1WKuVPGkde22Zg3RxltT5eXlH3zwQcNZHgDw+++///7778OHD3/ppZcAID4+vj5Hy8qVK1euXFnny+nTp4cnm/OtUlxcHO4U5KhHi8XCYVHdunULv2TatGl8N95yyy1Wq/Wbb77Rj+iEhATugFyyZIlOTqGrD7t27ZoxY4bVauUp7RkZGXfffXedx/vll1/++c9/6v8sKip67733AOCBBx4QBCHcXcqfc+bMmXXuwPkmAGDu3Lm//PLL5MmTn3vuOb/f//LLL7tcruuuu+60005rqgtTaEFamlYFax/fPMXjLyaw7UgKFhZqaX1mbVEUrVZrIBDIzMwcMGCArpnXWdNc10hLS/vuu+8CgYDFYnG5XP3798/MzAwEAosXL66urua7JSkpadiwYYqiLFu2zOl0rl69Oi4uLhAIjBo1SrfPZVnmwKTRo0fb7faYmBieATFy5EiHw9G5c2eegbZ8+XLGWM+ePVNSUmJiYjj9TP/+/QVBOHz48F9//VVVVfX555+bTKbDhw9PnDhRVdUlS5ZwA4QxZjabBUFITEzkJ39JScmyZcskSRoxYgR3rPBssQkTJlit1q1bt27dulVn7ly0aFFeXp6OSeVxzSNHjlx88cXcJhIEYeXKlaWlpdu3b//5558VRenZs2dsbGy7du3mzJlTXl7OSfe///77AwcOjBw5Mi4urkmYF9qCpYbbXq1pPHZtom5OZ41sj1zoilcArAPWqu+OaJL5c/wDlW1FaHHzXlXV4cOH85SHBtqCBQvOPfdc/Z8PPfQQT53o06cP56FWFKVv374cVtCzZ8+Kioq33nrrrbfeAoDFixePHDmSb06urlNK33///Y4dO+o35F5P3o4cOTJx4kQAWLVq1cCBA/Xvn3rqKQD47LPPrrnmmuLi4quvvhoAxo0bN2/ePMZYTk6O0+nkxgu3DrgBgohbtmzhT7tjxw590w4cOHDu3LkA8NJLLz388MO6J6K+3gEAd9xxx5w5c/R/jho1avHixbNnz549ezYAfPnll5dffvmHH354ySWX6OoDf9qNGzfGxcXxd2+kmGix8x5bo5wP1tUX9HzQWpEGDG3hKFs++q4XaxgijmpIROxZP3v9qM7UFjc6TghYu9EZX7GxsZxFnp+T1dXVPH8hnNuyurpaVVWPxxMXF8fXut/v9/l8PGc8nBvG5/M5nU6Xy8WPYk6oq3v46rTDhw/Hx8fz4lr80FZV1Ww22+12QRAkSeLmBgdWeb1e7iMwm80cMKqjsCilHLhptVpjY2M59wQ/zymllZWVXGTExcVZrVafz1dZWWkymTjsintVNU3jKSoc9xEbG2symaqrq/1+vyAICQkJXq/XZrPxYgI8g5bfX6cF5rPHWQJFUeSQTc6v02bIbFoLrF1/V4Z2IBcWNfRWYecoNs59gLXA2sfFzMAGA6Un0oXZ+kYHV7A7derEy2FwD2JBQcHYsWOLioqmT58+fvx4vkUJIVOmTJk2bdrYsWO3bNmiwxkTExPDnf/cKbhmzRqeVVlUVMQVBy4mOGkNv5afq4h42WWXcTnCRY8oih6P5+abb37uued4Tx3pWFxcPG7cuMLCwvfff//CCy/U3ROcV2r58uV9+/Y1mUyzZ8/OyMh49NFHn376aU5OVVpaytl0+/Xrt337do/Hc/3112/btu2FF1648cYbufkAALfccss111yzY8eO8847T9O0L774YsCAAVOmTHnllVcGDhz47bff+ny+mJgYQsiBAwfGjh3LHRnhFBUcaXLRRRedffbZxcXF55xzDnffcA7ONgbWZq1qV+DRyo6fON/EcWHjbjHkU5sxOnjFrfAAYUFBQUVFha4LQAhbWVpaWlJSEt5Z10e43sG3rsfjOXDgQP2wa1xcnF77S6elKSwsrP9IBQUF/G78Gfh/KaVHjhypqKgwm82iKOpxR74D9UETEhKSk5NLS0t5kgh3wR4+fJgrRGlpaYFAoLCwsLy8XAw13i0xMTExMVGnw+7UqVNiYmJqaioA2Gw2HqrgLRAIHDx4sD46m2sN/D7x8fHHokG0OFi7lb2UOkC4rUU62pa7pg0ZHVzr1nUBzkzjcrn4bvn1118/+OADs9ncq1evb775Jj8/f/LkyVyV4HAs3goKCgRBuO666yZMmOByubgKoKqqzWb78MMPf/nlF0T817/+lZqayvd8bGzsjBkzCCFPP/30/v37U1JSXnzxRa5WeDwezsGfnZ396aefqqratWtX7jLgSSIvv/zyd999t3XrVv7M3PfZt2/fhx56SNO0hIQExtj/+3//74ILLuCFCKurqx977DGn02k2m3kRQK7IfPTRRytWrNCrnHG1oqysjI913333tWvX7q+//hIEYevWrf/4xz8qKyvPP//866+/vl27djNmzBBF8Zlnntm+fftll112zTXXeDyeFStW6Lkebrfb7XbraSkn3KPX8E9+qjJrn6yxz4aZtfXKqq0Z6ahTXyMmJoYjoLnxv379ep4r8eqrr15yySU//PBDRCgkb7179+ZOx/C2fv36X375hRDy008/6V9mZ2e/+eab3GepKEogEOBkVuEtPj7+2muvDf8nfzAemtVlHNdKUlJSJk2aBGGox2HDhun/fOCBBxRFqaio4EKNWwErVqxYsWJFtHcJf9rCwsKPP/6YS7d//OMfSUlJkydPBoDp06dv3769f//+PCnm448/Di8scixNxRYKRyCACKC2gkuuhf2A4skc+4zm9T0RzNrYOHR2RUXFDz/8oAcCvV7v1Vdf7XQ6s7OzAaB///5XXXUVY6xr166qqrZr1+6aa67hlXXcbjcPNCLihRdeKElSdnY21/AXLFjA451Wq3XNmjVcM58wYQLX+bkwmj59OmNsxIgRvXv3TkxMdLlcFovl119/zcvL69+//8CBA8vLy7///nsdYe33+6+++mrOAWOxWHbs2LF06VKHw3HhhRciYlJS0rRp00RRnDhxot1uX7p06Y4dO7j6EAgErr766urq6u7du4c7ZYYNG9ajRw/uhrRYLOvXr+eoLa5bXXzxxUlJSX6/XyfU1jQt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Q0NDeZ4fOnTo7t27fXx89u3bV7ly5ezsbF9f3y+++OKHH34A1sa5c+deeumlc+fOKcW+yhFZG5c5VygPMOGAC5XUpxJnEwXJ2qViZ4NcqvNVXs5NFEUQjzGZTNCMzMrKgrYo3GBhN8qwokajAQ8LZRIB46QgKqfRaAA7gN8qvwYswGKxCIIA+yctLc1kMiUmJup0OuVhAJo4vQODdq787fz58+vWrfvcc89dunSpWbNmdevWnT59+ksvveTp6bl48eJz5841aNCgatWqs2bNSklJoZRqtdqoqKg7d+4gB810+vTp3bt37927t9lsbtOmzaVLl37++ee5c+f2798frMAmTJjQokULs9m8ePFiCHZbtmxp2LAhIJonTpzYsmXLp59+evv27cWLF48ePXrlypVr1669c+fO+++/HxgYqFKpRo8eHRQUVHy9idJ30nAJXQg9iVbDrgsTZUPWLt5hoB9vt9uDg4P/+eefjIyMXr16gdp9XFxcbGzsv//+C8xoSECgIaoc0KKU/v333+Hh4ZByP3jw4O+//5YdPWRMAYStLl68SAjJysr6888/KaWtW7euUaOGXNfARrpx48a1a9cePHjgtI8oiuKtW7fS09P9/f2Dg4NnzZrVunXrkJCQpk2bqtVqyAKgnJk8ebKvr2+DBg1sNtvmzZvj4+OBJ5qWlqZWq0NDQyEb+uWXX3bs2AGM7KSkpA0bNsybN2/8+PE9e/bs2bPn5cuXvby83nzzTR8fn+effz46Olqr1dasWbNHjx7PPfccpXTnzp1z585NTEycNGnS+fPnx44de+zYsWvXrjVp0uTo0aN3794VBGHQoEEQJsqLsjZD/++thsv7KiPexEPtfGAbV6tWbdu2bQihzZs39+jRw8fH586dO+7u7v369bt3796OHTt27NjxUAanUkXm9OnTIHJXxLpy5QoI1V2/fj00NFSJifI8v3nz5o8//rgwMw6EUGRkZEZGRqNGjaKjo318fP78888///zz3r17v/76a8uWLUG/F6jfGzZs6NKlC0LozJkzSNHNXb9+/cWLFwuWYL179z527JhGo/H29oYMq0ePHrGxsQ0bNjx//vyff/4p800WLVoUGhpqNBpr1aqFMQ4KCvr++++HDx8uSRIMgIHo5uzZsz/77DOlD/tjVB57VJiAPX3mgPxT6CDKytGEqCiKME9hNpu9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mJ19BBmr0rn8iEs7HSwPzphnSyq2sNMtX/iuf4rJ2i6WpYGZjhs3boCphMxrLtp7xm6363S6nTt3VqpUafbs2R999BHP8zabTaVSrVy5smnTpiqVCpoXML4Fu5cxtmrVqgYNGri5uYmiWLdu3ZMnTxJCJkyYcOvWrcqVK0OfYujQoSdPngTBmKpVqx4/flytVr/yyisnT54EmIAxNnny5KVLl8bHxw8dOtRisYwbNy4lJeW1116DQcykpKRx48aNGDEClPJXrVqFMV63bl1QUBBYEK9evdrd3R1sBAwGQ0BAQEZGhsFguHr16owZM3744QfIKVauXLlixYqjR4+q1erx48cnJiaq1er58+cfOHBg3rx5M2fOHDZsGOju63Q6tVr97rvvMsZ8fHyWLVum1+t5npckqXLlyiaTyWg0ltSqQyKIVpC1S7chWt6LDiBrlxe9CUEQrl27VqJnVqlUgDLkm92w2WyFPRWlNCQkBKahABBp0KABwJAxMTHx8fEwuJ2SkgIDJrDq1auHEFJOYWOMr127NmTIkJiYmJMnT2q12l9++WXfvn0bN27s379/+/bt3d3dt2zZ8s477zRt2vTixYt//fUXIQTC061bt9asWdO3b9/bt29rtdqWLVtmZmZGRUW1a9fO39///v3758+f37Vr19WrV0Gf6syZM1FRUSaTqXXr1pTSf/75p2fPnjVq1Jg7d+62bdvsdnulSpWaNm0aFxd36NChmJiYffv2tW3b9uuvv46Pj09KSkIIHT58mDHWrl07wEpRueAnlAOyNi6lMFFEiVGsH+aFTVxMtZLJ2i7OJpT0Krvd3rJly2HDhlmt1sLIgjqd7uLFi999951sFA43SUmS5syZExsbGxwcvGLFikuXLi1YsECr1U6YMCE4OHjdunUHDhwghECzYPv27X/99ZdOp4NA87///U+v11ut1jFjxhBCYmJigIshCAIYCMrtVdm543//+9+zzz67YsWKOXPmwKv36tWrV69e3t7effr0+fHHH6EYuXnzZsOGDfft28dxXKNGjZKSknx9fTmO69evH2OsSZMm+/fvnzBhAgyAIITq169//fr1zp07792718vLCyS2VCoVAB979+7t0aPHxYsXAbDgeX7nzp2nTp1KTEz89ddfJ0+eLAjCG2+8AUbEo0aNAgkPgDPBT6Tc6GszFylrg2ouzqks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';

    var overlayId = DONATE_UID + '-overlay';
    var imgSrc = INLINED;
    var remoteTried = false;

    function buildDialog() {
        var old = document.getElementById(overlayId);
        if (old) old.remove();

        var overlay = document.createElement('div');
        overlay.id = overlayId;
        overlay.style.cssText = [
            'position:fixed', 'inset:0', 'z-index:2147483647',
            'background:rgba(0,0,0,0.55)', 'display:flex',
            'align-items:center', 'justify-content:center',
            'padding:16px', 'box-sizing:border-box'
        ].join(';');

        var box = document.createElement('div');
        box.style.cssText = [
            'background:#fff', 'border-radius:12px', 'padding:16px 16px 12px',
            'max-width:340px', 'width:100%', 'max-height:92vh', 'overflow:auto',
            'box-shadow:0 12px 40px rgba(0,0,0,0.35)', 'text-align:center',
            'font-family:Arial,\u5fae\u8f6f\u96c5\u9ed1,sans-serif', 'color:#333',
            'box-sizing:border-box'
        ].join(';');

        var h = document.createElement('div');
        h.textContent = '\u2615 \u6253\u8d4f\u652f\u6301';
        h.style.cssText = 'font-size:17px;font-weight:bold;margin-bottom:4px;';

        var sub = document.createElement('div');
        sub.textContent = '\u672c\u811a\u672c\u5b8c\u5168\u514d\u8d39\uff0c\u6253\u8d4f\u5b8c\u5168\u81ea\u613f';
        sub.style.cssText = 'font-size:12px;color:#888;margin-bottom:10px;';

        var img = document.createElement('img');
        img.id = DONATE_UID + '-img';
        img.alt = '\u6253\u8d4f\u7801';
        img.src = imgSrc;
        img.style.cssText = 'width:100%;max-width:280px;height:auto;border-radius:8px;display:block;margin:0 auto;';

        var tip = document.createElement('div');
        tip.textContent = '\u957f\u6309\u6216\u53f3\u952e\u56fe\u7247\u53ef\u4fdd\u5b58\uff0c\u5fae\u4fe1/\u652f\u4ed8\u5b9d\u626b\u7801\u5373\u53ef';
        tip.style.cssText = 'font-size:11px;color:#999;margin-top:8px;line-height:1.5;';

        var close = document.createElement('button');
        close.textContent = '\u5173\u95ed';
        close.style.cssText = [
            'margin-top:12px', 'width:100%', 'padding:8px', 'border:none',
            'border-radius:6px', 'background:#4CAF50', 'color:#fff',
            'font-size:13px', 'cursor:pointer'
        ].join(';');

        function hide() { overlay.remove(); }
        close.addEventListener('click', hide);
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) hide();
        });
        document.addEventListener('keydown', function esc(e) {
            if (e.key === 'Escape') { hide(); document.removeEventListener('keydown', esc); }
        });

        box.appendChild(h);
        box.appendChild(sub);
        box.appendChild(img);
        box.appendChild(tip);
        box.appendChild(close);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        return img;
    }

    // 首次打开时尝试远程图；成功则替换，失败静默回退到内嵌副本
    function open() {
        var img = buildDialog();
        if (remoteTried || !REMOTE_URL) return;
        remoteTried = true;
        var probe = new Image();
        probe.onload = function () {
            if (probe.naturalWidth > 0) {
                img.src = REMOTE_URL;
                imgSrc = REMOTE_URL;
            }
        };
        probe.src = REMOTE_URL + '?t=' + Date.now();
    }

    try { window.__DONATE_OPEN__ = open; } catch (e) {}
    try {
        if (typeof GM_registerMenuCommand === 'function') {
            GM_registerMenuCommand('\u2615 \u6253\u8d4f\u652f\u6301\uff08\u6253\u8d4f\u7801\uff09', open);
        }
    } catch (e) {}

    // 页面内入口：右下角小按钮（不影响脚本原有界面；戏剧性弹窗交给上面的 open）
    function mountEntryButton() {
        if (window.self !== window.top) return;
        if (document.getElementById(DONATE_UID + '-entry')) return;
        var btn = document.createElement('div');
        btn.id = DONATE_UID + '-entry';
        btn.textContent = '\u2615';
        btn.title = '\u6253\u8d4f\u652f\u6301\uff08\u811a\u672c\u5b8c\u5168\u514d\u8d39\uff0c\u81ea\u613f\u6253\u8d4f\uff09';
        btn.style.cssText = [
            'position:fixed', 'right:18px', 'bottom:18px', 'width:44px', 'height:44px',
            'border-radius:50%', 'background:#FFC107', 'color:#5D4037',
            'display:flex', 'align-items:center', 'justify-content:center',
            'font-size:22px', 'cursor:pointer', 'z-index:2147483000',
            'box-shadow:0 4px 14px rgba(0,0,0,0.25)', 'user-select:none',
            'transition:transform .15s ease'
        ].join(';');
        btn.addEventListener('mouseenter', function () { btn.style.transform = 'scale(1.1)'; });
        btn.addEventListener('mouseleave', function () { btn.style.transform = 'scale(1)'; });
        btn.addEventListener('click', function (e) { e.stopPropagation(); open(); });
        document.body.appendChild(btn);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountEntryButton, { once: true });
    } else {
        mountEntryButton();
    }
})();
// ==================== 打赏模块结束 ====================

})();
