document.addEventListener('DOMContentLoaded', () => {
    const collageContainer = document.getElementById('collage-container');
    const body = document.body;

    // Array de rutas a tus imágenes. Asegúrate de que estas rutas sean correctas.
    const imagePaths = [
                "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a1.png?v=1750757825669",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a3.png?v=1750757828477",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a6.png?v=1750757831578",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a7.png?v=1750757832279",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a8.png?v=1750757832920",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a9.png?v=1750757834005",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a10.png?v=1750757836498",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a11.png?v=1750757837359",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a12.png?v=1750757838282",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a13.png?v=1750757839450",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a15.png?v=1750757840884",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a16.png?v=1750757842202",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a14.png?v=1750757840284",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a17.png?v=1750757842904",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a18.png?v=1750757844652",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a19.png?v=1750757845923",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a20.png?v=1750757847884",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a21.png?v=1750757848174",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a22.png?v=1750757848742",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a23.png?v=1750757849560",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a24.png?v=1750757850483",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a26.png?v=1750757854160",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a25.png?v=1750757851390",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a27.png?v=1750757855040",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a28.png?v=1750757855820",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a29.png?v=1750757856642",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a30.png?v=1750757858433",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a32.png?v=1750757859939",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a33.png?v=1750757860859",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a34.png?v=1750757863131",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a35.png?v=1750757863802",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a36.png?v=1750757866437",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a37.png?v=1750757867029",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a39.png?v=1750757868778",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a40.png?v=1750757869776",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a41.png?v=1750757869880",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a42.JPG?v=1750757871087",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a43.png?v=1750757873397",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a44.png?v=1750757873912",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a45.png?v=1750757874760",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a46.png?v=1750757875288",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a47.png?v=1750757876466",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a48.png?v=1750757877279",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a49.png?v=1750757879127",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a50.png?v=1750757879759",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a51.png?v=1750757881462",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/aa.png?v=1750757882124",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/aa1.png?v=1750757882823",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/as.png?v=1750757890969",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b1.png?v=1750757891721",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b2.png?v=1750757892745",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b3.png?v=1750757893240",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b5.png?v=1750757895141",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b6.png?v=1750757896034",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b7.png?v=1750757896803",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b17.png?v=1750757909064",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b16.png?v=1750758000520",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b12.png?v=1750758002417",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b13.png?v=1750758003581",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b14.png?v=1750758004764",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b15.png?v=1750758005687",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b9.png?v=1750758009252",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b10.png?v=1750758011860",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/b11.png?v=1750758012619",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c4.png?v=1750758018052",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c4.png?v=1750758018052",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c.40.png?v=1750758019194",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c6.png?v=1750758020068",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c1.png?v=1750758020826",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c2.png?v=1750758022136",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c7.png?v=1750758023408",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c11.png?v=1750758025785",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c10.png?v=1750758026999",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c9.png?v=1750758028330",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c8.png?v=1750758029901",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c12.png?v=1750758030670",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c13.png?v=1750758031655",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c14.png?v=1750758033194",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c15.png?v=1750758033801",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c16.png?v=1750758036341",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c20.png?v=1750758037095",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c22.png?v=1750758039062",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c21.png?v=1750758038220",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c18.png?v=1750758041138 ",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c19.png?v=1750758042197",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c23.png?v=1750758043685",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c24.png?v=1750758049856",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c25.png?v=1750758050390",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c26.png?v=1750758050587",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c27.png?v=1750758050719",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c28.png?v=1750758051611",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c30.png?v=1750758053142",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c31.png?v=1750758053728",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c32.png?v=1750758055635",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c33.png?v=1750758056638",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d5.png?v=1750758071401",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d9.png?v=1750758071722",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d10.png?v=1750758072036",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d7.png?v=1750758072223",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d8.png?v=1750758073877",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d6.JPG?v=1750758075226",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/aa2.png?v=1750758080936",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/rfde.JPG?v=1750758081666",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/aa.JPG?v=1750758082714",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/66.png?v=1750765796646",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a1.png?v=1750765798308",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c.png?v=1750765800118",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturefewmjjkkj.png?v=1750765806625",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturefewmjjkkj.png?v=1750765806625",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/CDGSEWD.png?v=1750765814517",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cfghjk.png?v=1750765815554",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/dgds.png?v=1750765859202",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/dgdsss.png?v=1750765859733",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/csdf.png?v=1750765816859",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cvbnm.png?v=1750765824523",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/CSVC.png?v=1750765818478",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cxvcb.png?v=1750765847694",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/DFwd.png?v=1750765849822",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Dsfd.png?v=1750765859400",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fd.png?v=1750765859481",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fd3.3.png?v=1750765859601",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fddf.png?v=1750765861548",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fdsa.png?v=1750765865800",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fdsaCSAD.png?v=1750765869600",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fdsaSBA.png?v=1750765871530",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fdsaSC.png?v=1750765873187",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/ffffffff.png?v=1750765875336",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/hhgfds.png?v=1750765877351",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/hnj.png?v=1750765878936",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/qaw.png?v=1750765880212",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/vrdesw.png?v=1750765885300",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/vrdeswzz.png?v=1750765890415",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/vrdeswdbds.png?v=1750765887877",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/yy.png?v=1750765894438",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/WEFWEF.png?v=1750765892441",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/WEFWEF.png?v=1750765892441",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/yy78875.png?v=1750765896009",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/yyvbnm%2C.png?v=1750765898301",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Zafdaws.png?v=1750765899429",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/zdxcb.png?v=1750765901598",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/ZVAZSVD.png?v=1750765903002",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/zdxcb.png?v=1750765901598",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/xcf.png?v=1750771610176",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/xc8.png?v=1750771612709",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/xc5.png?v=1750771614585",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/xc%2B.png?v=1750771616385",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/xc.png?v=1750771618551",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/ws.png?v=1750771621371",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/SDAZSXDCV.png?v=1750771622418",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/jhgfd.png?v=1750771623725",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/fd.JPG.png?v=1750771625656",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/dddssASQ.png?v=1750771627999",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/ddds.png?v=1750771632359",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/ddd.png?v=1750771635842",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cexsza.png?v=1750771637610",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cexsz54.png?v=1750771644409",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cexsz5.png?v=1750771648244",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cexsz.png?v=1750771650975",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cc98.png?v=1750771652391",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cc.png?v=1750771654938",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cc%2B9.png?v=1750771658378",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/cc96.png?v=1750771659823",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturexgtyuio.png?v=1750771662701",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturex25.png?v=1750771670413",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturex.png?v=1750771672141",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturew4%2B9.png?v=1750771680315",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturew.png?v=1750771683087",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/6.png?v=1750771684802",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/56.png?v=1750771686476",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a4.png?v=1750771688405",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a48.png?v=1750771691505",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/afsdfgh.png?v=1750771694021",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturex.JPG.png?v=1750771703175",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturewwdqw.png?v=1750771712908",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/Capturewnmj.png?v=1750771718226",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c32.png?v=1750772427760",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c32K.png?v=1750772392805",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c19.png?v=1750771765795",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c22.png?v=1750771768455",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/c23.png?v=1750771771415",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a20.png?v=1750771802849",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a45.png?v=1750771810430",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a49.png?v=1750772166428",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a50.png?v=1750771816747",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a13.png?v=1750772029882",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/a15.png?v=1750771824235",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d5.png?v=1750771839389",
    "https://cdn.glitch.global/fd742026-0874-4546-9949-fe25b287942f/d5.png?v=1750771839389",


        // Añade todas tus rutas de imágenes aquí
    ];

    // La constante 'blinkingImagePath' y la lógica de parpadeo se han eliminado.

    const activeImages = new Set();

    function getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function createImageElement(src) {
        const img = document.createElement('img');
        img.src = src;
        img.classList.add('collage-image');
        img.style.zIndex = getRandomNumber(1, 15);
        collageContainer.appendChild(img);
        return img;
    }

    function setRandomPosition(imgElement) {
        if (imgElement.naturalWidth === 0) {
            imgElement.onload = () => {
                const maxX = collageContainer.offsetWidth - imgElement.offsetWidth;
                const maxY = collageContainer.offsetHeight - imgElement.offsetHeight;
                imgElement.style.left = `${getRandomNumber(0, Math.max(0, maxX))}px`;
                imgElement.style.top = `${getRandomNumber(0, Math.max(0, maxY))}px`;
            };
        } else {
            const maxX = collageContainer.offsetWidth - imgElement.offsetWidth;
            const maxY = collageContainer.offsetHeight - imgElement.offsetHeight;
            imgElement.style.left = `${getRandomNumber(0, Math.max(0, maxX))}px`;
            imgElement.style.top = `${getRandomNumber(0, Math.max(0, maxY))}px`;
        }
    }

    function changeBackgroundColor() {
        const whiteColor = 'rgb(240, 240, 240)';
        const blackColor = 'rgb(0, 0, 0)';
        const currentColor = window.getComputedStyle(body).backgroundColor;

        let nextColorChangeTime;

        if (currentColor === blackColor) {
            body.style.backgroundColor = whiteColor;
            nextColorChangeTime = getRandomNumber(500, 700); // Duración para el blanco
        } else {
            body.style.backgroundColor = blackColor;
            nextColorChangeTime = getRandomNumber(3000, 4000); // Duración para el negro
        }
        
        setTimeout(changeBackgroundColor, nextColorChangeTime);
    }

    function toggleCursor() {
        const cursorOptions = ['help', 'wait'];
        const currentCursor = body.style.cursor;
        let newCursor = '';

        if (currentCursor === 'help') {
            newCursor = 'wait';
        } else {
            newCursor = 'help';
        }
        
        body.style.cursor = newCursor;

        const nextCursorChangeTime = getRandomNumber(2000, 7000); // Entre 0.3 y 1 segundo
        setTimeout(toggleCursor, nextCursorChangeTime);
    }

    function manageImageCycle() {
        const imageToShowPath = imagePaths[getRandomNumber(0, imagePaths.length - 1)];
        let imageElement = null;

        const existingImages = Array.from(collageContainer.children);
        let foundExisting = false;
        for (const img of existingImages) {
            if (img.src.includes(imageToShowPath) && !activeImages.has(img)) {
                imageElement = img;
                foundExisting = true;
                break;
            }
        }

        if (!foundExisting) {
            imageElement = createImageElement(imageToShowPath);
        }

        activeImages.add(imageElement);

        setRandomPosition(imageElement);
        imageElement.style.opacity = 1;

        const visibleTime = getRandomNumber(500, 2000);
        setTimeout(() => {
            imageElement.style.opacity = 0;

            const hiddenTime = getRandomNumber(200, 900);
            setTimeout(() => {
                activeImages.delete(imageElement);
            }, hiddenTime);
        }, visibleTime);

        const nextAppearanceTime = getRandomNumber(100, 500);
        setTimeout(manageImageCycle, nextAppearanceTime);
    }

    // Inicia todos los ciclos
    manageImageCycle();
    changeBackgroundColor();
    toggleCursor(); 
});

