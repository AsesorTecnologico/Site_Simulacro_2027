// ============================================================
// ESTRUCTURA DE DATOS PARA SIMULACROS 2027
// ============================================================
// Cada simulacro contiene grados, y cada grado contiene las 7 etapas
// con sus respectivos enlaces de Drive.
//
// NOTA: Reemplaza los "#" con los enlaces reales de Google Drive.
// ============================================================

const ETAPAS = [
  "BORRADORES",
  "PDF PARA PRIMER FILTRO",
  "PRIMER FILTRO DOCENTE",
  "PDF PARA SEGUNDO FILTRO",
  "SEGUNDO FILTRO DOCENTE",
  "PDF PARA FILTRO FINAL",
  "FILTRO FINAL DOCENTE"
];

const GRADOS = [
  "1º GRADO",
  "2º GRADO",
  "3º GRADO",
  "4º GRADO",
  "5º GRADO",
  "5º PRE"
];

const SIMULACROS = [
  "SIMULACRO I",
  "SIMULACRO II",
  "SIMULACRO III",
  "SIMULACRO IV"
];

// ============================================================
// FUNCIÓN AUXILIAR PARA CREAR ESTRUCTURA VACÍA
// ============================================================
function crearEstructuraVacia() {
  const estructura = {};
  SIMULACROS.forEach(sim => {
    estructura[sim] = {};
    GRADOS.forEach(grado => {
      estructura[sim][grado] = {};
      ETAPAS.forEach(etapa => {
        estructura[sim][grado][etapa] = null; // Aquí van los enlaces de Drive
      });
    });
  });
  return estructura;
}

// ============================================================
// ESTRUCTURA DE DATOS PRINCIPAL
// ============================================================
// Reemplaza los valores null con las URLs de Google Drive.
// Ejemplo:
//   "BORRADORES": "https://drive.google.com/drive/folders/XXXXX",
// ============================================================

const dataSimulacros = crearEstructuraVacia();

// ============================================================
// EJEMPLO DE LLENADO (descomenta y edita para agregar enlaces)
// ============================================================

// ============================================================
// ENLACES DE DRIVE — SIMULACROS 2027
// Reemplaza cada "#" con la URL real de Google Drive.
// ============================================================

// ============================================================
// SIMULACRO I
// ============================================================
// ---------- 1º GRADO ----------
dataSimulacros["SIMULACRO I"]["1º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1wuVTlwms-mOwkZ_K40YtSDZlBY9l8ilu?usp=drive_link";
dataSimulacros["SIMULACRO I"]["1º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1rkaSUOse-d-qtbvNOow1R_NMUDtGFR5D?usp=drive_link";
dataSimulacros["SIMULACRO I"]["1º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1k4tWOd5dbLTa-4qNuL-fepXbBAIob46r?usp=drive_link";
dataSimulacros["SIMULACRO I"]["1º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1YuCqpy0XN-RvtbEBWpyuFHwMkyU0tDOS?usp=drive_link";
dataSimulacros["SIMULACRO I"]["1º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1PhF1KhmH4bgJvGyNVCquDwOMZ3vyfKtt?usp=drive_link";
dataSimulacros["SIMULACRO I"]["1º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1KFxMrWk85wSYzusDJyyQjGiGZOn8dY2J?usp=drive_link";
dataSimulacros["SIMULACRO I"]["1º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1_DcVP95sFlaoEfzRnKEcHCwWa6hAyosQ?usp=drive_link";

// ---------- 2º GRADO ----------
dataSimulacros["SIMULACRO I"]["2º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1v-zhjauU2jBC20EXenqBrCI2pP6VVJlm?usp=drive_link";
dataSimulacros["SIMULACRO I"]["2º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1fjPpxrcFX_g8LS-S_b-gxJb8vX1yAoCX?usp=drive_link";
dataSimulacros["SIMULACRO I"]["2º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1XRbF71MjRhF8WZ2iUUde-FCiZeI4khwT?usp=drive_link";
dataSimulacros["SIMULACRO I"]["2º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1gyc9PhRS0CmTlsCs-e4ZqWKoQY7LUDGl?usp=drive_link";
dataSimulacros["SIMULACRO I"]["2º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1nHEKgQ5tUg2VYmFeza2RUjV7eDsFawgN?usp=drive_link";
dataSimulacros["SIMULACRO I"]["2º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1tTxQHMRjQ9EgpNe_Ei_Q7ahW1cTLbzq7?usp=drive_link";
dataSimulacros["SIMULACRO I"]["2º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1YrXtlrf7T_RggaNAEnyOGSTfiTsagm4q?usp=drive_link";

// ---------- 3º GRADO ----------
dataSimulacros["SIMULACRO I"]["3º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1aYvpwRDnjRdNbQUjeOePDGn8QaPQRPQH?usp=drive_link";
dataSimulacros["SIMULACRO I"]["3º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1fjZapBo3qAwUPXehp6fsu0mwfiw0gjwi?usp=drive_link";
dataSimulacros["SIMULACRO I"]["3º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1Qu35HOPGlVN02tLNt-dwQZGMtGKsrHWT?usp=drive_link";
dataSimulacros["SIMULACRO I"]["3º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1Ber2jofqcYQw92A_-a-4yhrxubwVehn9?usp=drive_link";
dataSimulacros["SIMULACRO I"]["3º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/18Uh-krRFyGpREi5VcvwPZ64vNX2c_9sX?usp=drive_link";
dataSimulacros["SIMULACRO I"]["3º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1AhV9RfhY3n-V9T-e8PhGcCE4Z-aYMnTt?usp=drive_link";
dataSimulacros["SIMULACRO I"]["3º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1UICN36m1pSb3vD2lab_nFAxtzQTwH1a1?usp=drive_link";

// ---------- 4º GRADO ----------
dataSimulacros["SIMULACRO I"]["4º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/14kZNhq16esbyTvuIHprUAcp8xe2HGrci?usp=drive_link";
dataSimulacros["SIMULACRO I"]["4º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1RD7R9w8uBicCGg6Gmv6kt2-9OEX_f1PS?usp=drive_link";
dataSimulacros["SIMULACRO I"]["4º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/12hpyFWbSqmPhty5X6CcthgHfLpCpvAVD?usp=drive_link";
dataSimulacros["SIMULACRO I"]["4º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1p7irrzfKF7aQ02qag7AP7sgQnEYRUdMC?usp=drive_link";
dataSimulacros["SIMULACRO I"]["4º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1kxX5HJO3lIUuhhjuu1_Yw1HkGTHoz_kj?usp=drive_link";
dataSimulacros["SIMULACRO I"]["4º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1_coTgq8JfofQfU6JbGhRebrY1nuRJw5T?usp=drive_link";
dataSimulacros["SIMULACRO I"]["4º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1jmxjYUqASkmVNdcQuIRMaZt8otB7pP5F?usp=drive_link";

// ---------- 5º GRADO ----------
dataSimulacros["SIMULACRO I"]["5º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1wZMRinu8gxGh1xSqsE-3igQrNQKUBFMO?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1EnmdTlE_UovuKAXvzWqsMoof2M70EkQp?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1UMXoXMMqtJ0OdhgdxHEN_5KArw9l7EAJ?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1PyWeJ27GICy26df6kjpbyWFT1d_mJkpv?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1lKQ5g06FgdTje55Q02JPoIXpaB0g5bqz?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1CZPqu2ZNFPcmBMMKrdeWXNUjVz7pptWE?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1FIhRTaFPUKIPGylJ7ftqPMPFidt299_7?usp=drive_link";

// ---------- 5º PRE ----------
dataSimulacros["SIMULACRO I"]["5º PRE"]["BORRADORES"] = "https://drive.google.com/drive/folders/1Saf7nW9zwWPWzipxN0aDC7l5vjY-WvG3?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º PRE"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1scC8EJlyur3dMXogHmPtlYFTwvfFD6Y6?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º PRE"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1CfiNggxRQ6nsH025VetPx8PnUqUWrlBo?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º PRE"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1hiun4Kgqex1gQsu73lwra1ll0p5tr_TK?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º PRE"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1XFObk37B5jaUw0AeogTgeizZ96wZA2ms?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º PRE"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1tfU4muyvq8vtExJmEStC6duSB2mFdCd8?usp=drive_link";
dataSimulacros["SIMULACRO I"]["5º PRE"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1PfihGCHxh6VAWkIsUxm7dYelAiPJwGtn?usp=drive_link";


// ============================================================
// SIMULACRO II
// ============================================================
// ---------- 1º GRADO ----------
dataSimulacros["SIMULACRO II"]["1º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/11KKqb0-wuGZm4Q3r4eER7cQOHgij0GMc?usp=drive_link";
dataSimulacros["SIMULACRO II"]["1º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1gwNByjl8m3KTYTMkTh68kQxEAQMbnez2?usp=drive_link";
dataSimulacros["SIMULACRO II"]["1º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ee4dDqOUwn4M2V4OX-uKzlNx3WOFw0Dr?usp=drive_link";
dataSimulacros["SIMULACRO II"]["1º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1Qldz2nmkkF1E0xCFKpivCFQEsR-McQ_2?usp=drive_link";
dataSimulacros["SIMULACRO II"]["1º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/13BhRc8Hxolt-CbdKoAGqO_HBf5kuMG8P?usp=drive_link";
dataSimulacros["SIMULACRO II"]["1º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1Ho7dILEsc3LXhfq7PWoQbJMqP9_WxFVE?usp=drive_link";
dataSimulacros["SIMULACRO II"]["1º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1Ok6B4VWuTAdesGOPouENt0g0InvJilev?usp=drive_link";

// ---------- 2º GRADO ----------
dataSimulacros["SIMULACRO II"]["2º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1lQxaOlJjWSXH-t7e4eeNjsJrIAlbnHyV?usp=drive_link";
dataSimulacros["SIMULACRO II"]["2º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1r0tREKzEo_h9CxvHsPH3NH3zrR2OP9_u?usp=drive_link";
dataSimulacros["SIMULACRO II"]["2º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1xpmeQpOR4AM8ZIlyr1gNO5JlSc1zRO2d?usp=drive_link";
dataSimulacros["SIMULACRO II"]["2º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1it1OyeOQV6B-ZDhIDmtNMy3ZavVQ9Uro?usp=drive_link";
dataSimulacros["SIMULACRO II"]["2º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1O2kCY4Z1ptTkkmi47wl6Txgk05325biJ?usp=drive_link";
dataSimulacros["SIMULACRO II"]["2º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/10jnBuotl6SCucUyp-X-z0FEdfsr6gDnv?usp=drive_link";
dataSimulacros["SIMULACRO II"]["2º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/12jc9A0WW9_tVyeaWzzacoz5TK8dvWTAc?usp=drive_link";

// ---------- 3º GRADO ----------
dataSimulacros["SIMULACRO II"]["3º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1_XDTGhB36ZBJg49Yayz9C9XkZsjJgj1g?usp=drive_link";
dataSimulacros["SIMULACRO II"]["3º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1kRKF4aSmErDBWF6WIjGWZiw0uh2VUCAf?usp=drive_link";
dataSimulacros["SIMULACRO II"]["3º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1bDcSqPCURbYwkpmtU7fyv0CJqT4otNrC?usp=drive_link";
dataSimulacros["SIMULACRO II"]["3º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1m_DBwAGL714xRX1gkPJ333LJHS1V2NV4?usp=drive_link";
dataSimulacros["SIMULACRO II"]["3º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1sWq_aqTyArfowAts4CPUnPQSc4UEgitq?usp=drive_link";
dataSimulacros["SIMULACRO II"]["3º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1RSVrRY7dFVFWSioJJtZmZbObVdCraVxe?usp=drive_link";
dataSimulacros["SIMULACRO II"]["3º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1VaSxYXz0BH8H30VrEDsBUge8DP3mQlzv?usp=drive_link";

// ---------- 4º GRADO ----------
dataSimulacros["SIMULACRO II"]["4º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1EjQTAB6ra_fQnbg_fmXsVwjNancCWyLx?usp=drive_link";
dataSimulacros["SIMULACRO II"]["4º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1fQn0UXwcRPqZbqMrwLYmvxVZAipv5B_m?usp=drive_link";
dataSimulacros["SIMULACRO II"]["4º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ImTKwf7q3Xzl0hAWjzUdTQ5ert4LOIg9?usp=drive_link";
dataSimulacros["SIMULACRO II"]["4º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1EWlTyHWfSEvBYrI1nLz4xw0CzesNOx1Z?usp=drive_link";
dataSimulacros["SIMULACRO II"]["4º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1Y_d_m61QB_IElqnnxiSNTh1Kn9OfGDnr?usp=drive_link";
dataSimulacros["SIMULACRO II"]["4º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/19-zgRNm4eP_7kEVQzCKrx_3fv7RurBB4?usp=drive_link";
dataSimulacros["SIMULACRO II"]["4º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1khN3Alm0aZnOt-HQUXtIH8h1iLbNSqmy?usp=drive_link";

// ---------- 5º GRADO ----------
dataSimulacros["SIMULACRO II"]["5º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1eKiH6g_pONLicsye2ak4MbP2lskvouEP?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1ZhwhnHGYTG1FuAQZL6DJTzTy-9WMumJl?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/14APTVKqQtk2zG6nDu6uLHlzIJXUO7NGb?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1mhuLud7ac0-Ed9DH6yCjZV7zEmdZ2D7O?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1E97lA25MTYI9Tjwnf3fIRZN2eWxgSfaG?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1iMA78Gv_u-LbsYxjRoGP8nCRO2sjcrcu?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1b-rTAXtw8u9v9X515_NQv-6_ejBhH7xG?usp=drive_link";

// ---------- 5º PRE ----------
dataSimulacros["SIMULACRO II"]["5º PRE"]["BORRADORES"] = "https://drive.google.com/drive/folders/1W1L0bISq6mYXoWlwwPlaVb8X_yJDBVgE?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º PRE"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1jn3zId8bX6heI4laueEz2DqOoM46HFC4?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º PRE"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1XRiPAB0rqbwd2S-kA8KoYKr3FROjeRls?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º PRE"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1NsBk-0nMvK9W6Iz6YErCQoWWk09haA4s?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º PRE"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1uWFUqjWwM4QMgqDM-twOlWdxd4l2AkPb?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º PRE"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1j3-MJ6YDOdyWOxSvncipLhJlM2pxRj0-?usp=drive_link";
dataSimulacros["SIMULACRO II"]["5º PRE"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1GXoapOQPJ-FJIeD1u-QR3_yxHxqLeV1D?usp=drive_link";


// ============================================================
// SIMULACRO III
// ============================================================
// ---------- 1º GRADO ----------
dataSimulacros["SIMULACRO III"]["1º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1ghaOHCwHGo-mwZxTdiY-Z2sa6sH6Ygj0?usp=drive_link";
dataSimulacros["SIMULACRO III"]["1º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/109PbGMkTKeOFuapUrgCOzN_DuSXGBYkc?usp=drive_link";
dataSimulacros["SIMULACRO III"]["1º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ogHhRuFjytgFrF3F5a_oBvDSA3Pc6a0e?usp=drive_link";
dataSimulacros["SIMULACRO III"]["1º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1MIg3Iu5OfJVgKl38P6JABSbLdhFWT0oJ?usp=drive_link";
dataSimulacros["SIMULACRO III"]["1º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1XJiylRGIfpat3YdrCLKHEe4Hd9_UcRks?usp=drive_link";
dataSimulacros["SIMULACRO III"]["1º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1xabP5hxWcdhitZDibrQ1-wYR-5NZOEcd?usp=drive_link";
dataSimulacros["SIMULACRO III"]["1º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1WH58qloAilf3_60f_SPdvvTPmfnNUz2x?usp=drive_link";

// ---------- 2º GRADO ----------
dataSimulacros["SIMULACRO III"]["2º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1i784WCIUKpgLwWDPMAR9zRU107O6JfTU?usp=drive_link";
dataSimulacros["SIMULACRO III"]["2º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1Jhp0exWjK7lbC_6svm4yr-09EAoLxslZ?usp=drive_link";
dataSimulacros["SIMULACRO III"]["2º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1pEEaWd0SNDpVFX7VfAIIsB_PX9fYwpGG?usp=drive_link";
dataSimulacros["SIMULACRO III"]["2º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1cAm8uw6OZRvtd6n2ce9jBzS9t_ei-N13?usp=drive_link";
dataSimulacros["SIMULACRO III"]["2º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1oP29LRnPFb_WAnBRr3l5rdXto8SyoMzi?usp=drive_link";
dataSimulacros["SIMULACRO III"]["2º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1RBCjGPthnGa6Q9_ZonjrtmBxg1S2kjuC?usp=drive_link";
dataSimulacros["SIMULACRO III"]["2º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1GYDOqtvj7gYYK1dFE89VBDIrPax1F_l_?usp=drive_link";

// ---------- 3º GRADO ----------
dataSimulacros["SIMULACRO III"]["3º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1_mwBXpHgMfMVQSihD5F7mYUF65k6GAMa?usp=drive_link";
dataSimulacros["SIMULACRO III"]["3º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/16_Jz3g8RZiGW1dsaGuu9oNGZKbtRcuE9?usp=drive_link";
dataSimulacros["SIMULACRO III"]["3º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ZwFB70XweXDqDKrHp70m1DP65kKrwg5m?usp=drive_link";
dataSimulacros["SIMULACRO III"]["3º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1eVFcI-lsZqKJ1Ztm_72qJe9RQVOhzXko?usp=drive_link";
dataSimulacros["SIMULACRO III"]["3º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/186KAD17oEDRj87JFIfKa6i2bBWdCiCI7?usp=drive_link";
dataSimulacros["SIMULACRO III"]["3º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1a6rImSKiXdLIpE5eeYPeEPMKjgbMKQtg?usp=drive_link";
dataSimulacros["SIMULACRO III"]["3º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1x3ehbxJJ2TMkXhsu06MIxSD-7ZJNLUnU?usp=drive_link";

// ---------- 4º GRADO ----------
dataSimulacros["SIMULACRO III"]["4º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/16wwTLQBU8gSwH77MvlMSQMZV1I_QLN8G?usp=drive_link";
dataSimulacros["SIMULACRO III"]["4º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1rf8U1Zhgb6Lkj8aBr1HoyjA10FJ9liRy?usp=drive_link";
dataSimulacros["SIMULACRO III"]["4º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ZXvFoaT4C4b3MtgYPhE3bPEaJlcjrKgd?usp=drive_link";
dataSimulacros["SIMULACRO III"]["4º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1YfzrN3fUyRhm3BqS2r4vc3w3vngL_thz?usp=drive_link";
dataSimulacros["SIMULACRO III"]["4º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1k-hIyfnQZv9usQqYOCaCRNkLzZi75MAC?usp=drive_link";
dataSimulacros["SIMULACRO III"]["4º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1bKoBLJ3wdY5a7qufLclt_gPbfOS7CN2j?usp=drive_link";
dataSimulacros["SIMULACRO III"]["4º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1KqMTqAg8QHz5XPPrG4Mm-Pa8aSrSKQJn?usp=drive_link";

// ---------- 5º GRADO ----------
dataSimulacros["SIMULACRO III"]["5º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1ppmhRtAFEJLM1DXcOh7RPj3EwyPK0u8e?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1acE0n2DS8n59b2qyPuJoWCmmVB8ARccM?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/14uSQmnHMYDKGzTt23jY0ygKO_x2iTO2P?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/13RYSP57D6VIPHkfKCRu0-UtzmRehGcIP?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1oMJciW_w-xiel9Um1uB0K6-8tIhgdpfK?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1WkiLFEYiUmvOe-AS_xXWZAe3lrcuqz35?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1jpYPJQbGIl3D4QgP10G7GtAkgMpsgYHq?usp=drive_link";

// ---------- 5º PRE ----------
dataSimulacros["SIMULACRO III"]["5º PRE"]["BORRADORES"] = "https://drive.google.com/drive/folders/13Xhb-fSS1n2aYSx3r4IWyEdgBrZx_FOs?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º PRE"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1sxO_sf21OD2j9AM0yrw252_vzZZSAv2k?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º PRE"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1tPN0pMsEolG5V3Vie1cVkJKPO2vRNtaJ?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º PRE"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1ptzX09O6_zpq1QAPHF8jbFWmXSrOXL6e?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º PRE"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ZROZiPyu62jYA4wApXKhQFTiwwwS7s4p?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º PRE"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1hIKSOQkvDrcRC5v9aF_leiny6G-207Pa?usp=drive_link";
dataSimulacros["SIMULACRO III"]["5º PRE"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1WiTkEHCHQ5KKqG5jxR9JNA4BSMUv0zTQ?usp=drive_link";


// ============================================================
// SIMULACRO IV
// ============================================================
// ---------- 1º GRADO ----------
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1HaPY7Gji_xX8mHXh8FTF4Mj1EhRei3IQ?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/15IjLHbpdwuz8vw76QTjLG-37QjxgLi1d?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1hrlg6YzuYVYHeb0dWZYu1AkE_iCUF3jz?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/186hgp3uJOFT20cf0ly3zo2Pxk4LTF6RH?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1-7r3FIlRkelfrSH0ThV5kuBgC5_3UCg1?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1DkpV7VLTIT84SpDdDoPJy4mTnZMdX1xH?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["1º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/17R_uheu-dTuWGuAIHr22GHiJpDQunoii?usp=drive_link";

// ---------- 2º GRADO ----------
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1czMG2otK2LVChp-LrxInNWD7C_J7AHB3?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1U_jp0luuv13z2pUQCw3iR6O3a0CoP96B?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1i3MEdJSxuMtWFiyZG6nfBpFjDohXUEXr?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1BE88GFFiOo4Fdt0plp5Xj5fUs41R8oWO?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1mky9-4typoqf8B-Ns0Q9cmGmdvxeM9nF?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1CHe83ioYW80RLHCvFyoAvFpDAsnSbMVm?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["2º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1Ippo95c-CZliWS7owBIlaXh4s6pxYz13?usp=drive_link";

// ---------- 3º GRADO ----------
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1mk968nYgE8Q3ZLOroGerPxbLaeX9Znsc?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/18XtcbXvwg8PO0jOELLV73QOEWu8RtIZA?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1tdz_Zq5PJYAaiwhqD7RCnK4vjNWKbuJW?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1RK-S0ZYed-jtjRmNdS_fgrzamhOTzU9o?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1Dr9PJKZAzGzNhlfxdzyPDTeun4WVNJ0m?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1OZJXrSSvMEM2rTG5mnHBnSoIzGiNY9mO?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["3º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1bCL4PnGse-swVRrZnQh9lgo2HkJFB-m7?usp=drive_link";

// ---------- 4º GRADO ----------
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1LvY3f6sp4uYAmXmX7He5DS4AfjWpMKql?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1lO8ircgTks4yVvkBPTind_luepNt6PTN?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1_gUPL1A0QUgDrQ9a96zjl7mM4YI3J2oQ?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/1jsC3S0tyG5DkZ-wngFOJ1McohwjmyhWy?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1JPBnBBnuRPZ2KSPtOqieUO-dkaKkrykz?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1p4Wethkl7f6xo04JUGnUQ2XMcpTrlz5_?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["4º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1AqZ2WoOqNJskspuO4pUYc0dxtMv_LHvl?usp=drive_link";

// ---------- 5º GRADO ----------
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["BORRADORES"] = "https://drive.google.com/drive/folders/1UgMA4qjy8ewPOZCcDAeIINbjS6H7IbHR?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/10ORMZGAJBp78V6aI-ETzpXYP8LxY9X-C?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1p0oM4PyWEb8XBZTZ8ZvGgdQM32XLDzxD?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/12qYn2Wr6CT09ZRWLrrmQMI_2PPEN1mWR?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1dp6WkhebOoZbcwWHm4wuYVxgUE3o2Kkh?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/15aDussUbx2KrcY_X1acgAXCQYInUc7AW?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º GRADO"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1BjRYuHoUnUh98PQRTO07S5pdLnGYyo3B?usp=drive_link";

// ---------- 5º PRE ----------
dataSimulacros["SIMULACRO IV"]["5º PRE"]["BORRADORES"] = "https://drive.google.com/drive/folders/1SeKrh_uvv6H6zZZjYdMrPrBL0vb9ju-7?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º PRE"]["PDF PARA PRIMER FILTRO"] = "https://drive.google.com/drive/folders/1QSLM-jnR8z0mOynaKWs3WRJErBdb2-xM?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º PRE"]["PRIMER FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1ARzlLDXFmF16woWmRcWCAD7AQUqVSpBt?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º PRE"]["PDF PARA SEGUNDO FILTRO"] = "https://drive.google.com/drive/folders/10lXAXkKmMgklMdrgtZckKZgm40eFJ34r?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º PRE"]["SEGUNDO FILTRO DOCENTE"] = "https://drive.google.com/drive/folders/1eb0Cp6ef_gHUpdfLxb50yyi4pf-ehxzt?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º PRE"]["PDF PARA FILTRO FINAL"] = "https://drive.google.com/drive/folders/1H3sXr8a75n7UtK_dFLUmgA-vUbPLheqr?usp=drive_link";
dataSimulacros["SIMULACRO IV"]["5º PRE"]["FILTRO FINAL DOCENTE"] = "https://drive.google.com/drive/folders/1AtcP0LKCqmc_M_ZAn4eDK0De120yfL6F?usp=drive_link";


// ============================================================
// LÓGICA DE NAVEGACIÓN
// ============================================================
let currentSimulacro = null;
let currentGrado = null;
let currentEtapa = null;

// ===== SELECCIONAR SIMULACRO =====
function selectSimulacro(simulacro) {
  currentSimulacro = simulacro;
  currentGrado = null;
  currentEtapa = null;

  // Remover active de todos los simulacros
  document.querySelectorAll('#simulacro-group .btn').forEach(b => b.classList.remove('active'));
  // Agregar active al simulacro seleccionado
  const selectedBtn = document.querySelector(`#simulacro-group .btn[onclick="selectSimulacro('${simulacro}')"]`);
  if (selectedBtn) selectedBtn.classList.add('active');

  // Mostrar selector de grado, ocultar etapa y tarjeta
  document.getElementById('grado-wrapper').style.display = 'block';
  document.getElementById('etapa-wrapper').style.display = 'none';
  document.getElementById('main-card').style.display = 'none';

  renderGradoButtons();
  mostrarAlerta(`Simulacro seleccionado: <strong>${simulacro}</strong>`, 'info');
}

// ===== RENDERIZAR BOTONES DE GRADO =====
function renderGradoButtons() {
  const gradoGroup = document.getElementById('grado-group');
  gradoGroup.innerHTML = '';

  GRADOS.forEach(grado => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-grado';
    btn.textContent = grado;
    btn.onclick = () => selectGrado(grado);
    gradoGroup.appendChild(btn);
  });

  // Restaurar grado seleccionado si existe
  if (currentGrado) {
    document.querySelectorAll('#grado-group .btn').forEach(b => b.classList.remove('active'));
    const selectedBtn = document.querySelector(`#grado-group .btn[onclick="selectGrado('${currentGrado}')"]`);
    if (selectedBtn) selectedBtn.classList.add('active');
  }
}

// ===== SELECCIONAR GRADO =====
function selectGrado(grado) {
  currentGrado = grado;
  currentEtapa = null;

  // Remover active de todos los grados
  document.querySelectorAll('#grado-group .btn').forEach(b => b.classList.remove('active'));
  // Agregar active al grado seleccionado
  const selectedBtn = document.querySelector(`#grado-group .btn[onclick="selectGrado('${grado}')"]`);
  if (selectedBtn) selectedBtn.classList.add('active');

  // Mostrar selector de etapa, ocultar tarjeta
  document.getElementById('etapa-wrapper').style.display = 'block';
  document.getElementById('main-card').style.display = 'none';

  renderEtapaButtons();
  mostrarAlerta(`Grado seleccionado: <strong>${grado}</strong>`, 'info');
}

// ===== RENDERIZAR BOTONES DE ETAPA =====
function renderEtapaButtons() {
  const etapaGroup = document.getElementById('etapa-group');
  etapaGroup.innerHTML = '';

  const iconos = {
    "BORRADORES": "📝",
    "PDF PARA PRIMER FILTRO": "📄",
    "PRIMER FILTRO DOCENTE": "✅",
    "PDF PARA SEGUNDO FILTRO": "📄",
    "SEGUNDO FILTRO DOCENTE": "✅",
    "PDF PARA FILTRO FINAL": "📄",
    "FILTRO FINAL DOCENTE": "✅"
  };

  ETAPAS.forEach(etapa => {
    const btn = document.createElement('button');
    btn.className = 'stage-btn';
    btn.innerHTML = `${iconos[etapa] || '📌'} ${etapa}`;
    btn.onclick = () => selectEtapa(etapa);
    etapaGroup.appendChild(btn);
  });

  // Restaurar etapa seleccionada si existe
  if (currentEtapa) {
    document.querySelectorAll('#etapa-group .stage-btn').forEach(b => b.classList.remove('active'));
    const selectedBtn = document.querySelector(`#etapa-group .stage-btn[onclick="selectEtapa('${currentEtapa}')"]`);
    if (selectedBtn) selectedBtn.classList.add('active');
  }
}

// ===== SELECCIONAR ETAPA =====
function selectEtapa(etapa) {
  currentEtapa = etapa;

  // Remover active de todas las etapas
  document.querySelectorAll('#etapa-group .stage-btn').forEach(b => b.classList.remove('active'));
  // Agregar active a la etapa seleccionada
  const selectedBtn = document.querySelector(`#etapa-group .stage-btn[onclick="selectEtapa('${etapa}')"]`);
  if (selectedBtn) selectedBtn.classList.add('active');

  renderResultado();
  document.getElementById('main-card').style.display = 'block';
}

// ===== RENDERIZAR RESULTADO (ENLACE DE DRIVE) =====
function renderResultado() {
  const title = document.getElementById('table-title');
  const resultadoGrid = document.getElementById('resultado-grid');

  const url = dataSimulacros[currentSimulacro]?.[currentGrado]?.[currentEtapa] || null;

  title.textContent = `${currentSimulacro} — ${currentGrado} — ${currentEtapa}`;
  resultadoGrid.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'grade-link-card';

  const label = document.createElement('span');
  label.className = 'grado';
  label.textContent = `📚 ${currentGrado}`;

  const link = document.createElement('a');
  link.className = 'link-btn';

  if (url) {
    link.href = '#';
    link.textContent = '🔗 Abrir en Drive';
    link.onclick = (e) => {
      e.preventDefault();
      window.open(url, '_blank');
    };
    mostrarAlerta(`Acceso disponible: <strong>${currentEtapa}</strong>`, 'success');
  } else {
    link.className += ' sin-enlace';
    link.textContent = '⛔ Sin enlace disponible';
    link.href = '#';
    mostrarAlerta(`Sin enlace para: <strong>${currentEtapa}</strong>`, 'warning');
  }

  card.appendChild(label);
  card.appendChild(link);
  resultadoGrid.appendChild(card);
}

// ============================================================
// ALERTA FLOTANTE (TOAST)
// ============================================================
function mostrarAlerta(mensaje, tipo = 'info') {
  const alertaExistente = document.querySelector('.toast-alerta');
  if (alertaExistente) alertaExistente.remove();

  const alerta = document.createElement('div');
  alerta.className = 'toast-alerta';

  let icono = 'ℹ️';
  let colorFondo = '#3b82f6';
  let colorBorde = '#2563eb';

  if (tipo === 'warning') {
    icono = '⚠️';
    colorFondo = '#f59e0b';
    colorBorde = '#d97706';
  } else if (tipo === 'error') {
    icono = '❌';
    colorFondo = '#ef4444';
    colorBorde = '#dc2626';
  } else if (tipo === 'success') {
    icono = '✅';
    colorFondo = '#10b981';
    colorBorde = '#059669';
  }

  alerta.style.background = colorFondo;
  alerta.style.borderLeftColor = colorBorde;

  alerta.innerHTML = `
    <span style="font-size: 1.8rem; flex-shrink: 0;">${icono}</span>
    <div style="flex: 1;">
      <div style="font-size: 1.1rem; font-weight: 700; margin-bottom: 2px;">NOTIFICACIÓN</div>
      <div style="font-weight: 400; font-size: 0.95rem; opacity: 0.95;">${mensaje}</div>
    </div>
    <button onclick="cerrarAlerta(this)" style="
      background: rgba(255,255,255,0.2);
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    ">✕</button>
  `;

  document.body.appendChild(alerta);

  setTimeout(() => {
    alerta.classList.add('mostrar');
  }, 100);

  const timeoutId = setTimeout(() => cerrarAlerta(alerta), 5000);
  alerta.dataset.timeoutId = timeoutId;

  alerta.addEventListener('click', function (e) {
    if (!e.target.closest('button')) cerrarAlerta(this);
  });
}

function cerrarAlerta(elemento) {
  let alerta = elemento;
  if (elemento.tagName === 'BUTTON') alerta = elemento.closest('.toast-alerta');
  if (!alerta) return;

  if (alerta.dataset.timeoutId) clearTimeout(parseInt(alerta.dataset.timeoutId));

  alerta.classList.remove('mostrar');
  setTimeout(() => {
    if (alerta.parentNode) alerta.remove();
  }, 400);
}