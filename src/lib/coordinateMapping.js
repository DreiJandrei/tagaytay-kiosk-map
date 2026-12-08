// ==========================================================
// COORDINATE MAPPING DATA - SECURE FRONTEND ONLY
// ==========================================================
// Lahat ng puwesto ng kwarto, istruktura at ruta sa mapa. Hindi ito nasa
// database — nasa database lang ang teksto ng bawat tanggapan.
//
// Galing ang mga sukat sa plano ng bawat palapag na ibinigay ng City Hall
// (Disyembre 2026). Sa bawat palapag, pinalaki nang pantay ang larawan at
// inilagay ang gitna ng gusali sa (715, 674), ang gitna ng kahon. Ang kwartong
// may pahilis na gilid ay may `clipPath` (hugis) at `--lb-*` (kahon ng
// pangalan, buo sa loob ng hugis). Isang bagay lang ang dapat tandaan kapag
// binago ang puwesto ng kwarto: dapat dumaan pa rin ang ruta sa pagitan ng mga
// kwarto, hindi sa ibabaw nila.
//
// ANG RUTA. May sariling linya ang bawat tanggapan at bawat paraan ng pag-akyat,
// kaya ito ang pinakadiretsong daan mula roon — hindi dumaraan sa iisang
// sangandaan ng palapag, na nagdudulot ng paliko-likong ruta. Sa Ground Floor,
// `pathData` mula sa kiosk ("YOU ARE HERE"). Sa itaas, `routes` na may tig-isang
// linya para sa elevator, hagdan, at (sa 2nd Floor) escalator.

export const coordinateMapping = {
  // Ground Floor: bagong plano (Nobyembre 2026). Ang kiosk ay nasa lobby, sa
  // itaas ng Information Desk. Tatlong daan mula roon:
  //   • pataas sa gitnang pasilyo (x 977) — Tolentino Hall at ang mga kwarto
  //     sa magkabilang gilid nito;
  //   • pakaliwa sa bukana sa pader (y 881), tapos sa pasilyo sa ilalim ng
  //     PIO at ng hagdan (y 760) — PIO, Cultural Hall, hagdan, Canteen;
  //   • sa lobby mismo — Information Desk, Guard Post, elevator, escalator.
  1: {
    // Nasa ilalim ng Comfort Room ang elevator; sa pagitan ng dalawang pinto
    // humihinto ang linya.
    "elevator-up": {
      pathData: "M 977 940 L 977 760 L 1082 760 L 1082 711",
      style: { display: 'none' },
      isDirectionOnly: true,
      title: "Elevator to Upper Floors",
      badge: "Vertical Transport"
    },
    // Paakyat pakanan ang hagdan: papasok sa kaliwang dulo, tapos pakanan ang lakad.
    "stairs-up": {
      pathData: "M 977 940 L 977 881 L 850 881 L 850 760 L 378 760 L 378 694 L 440 694",
      style: { display: 'none' },
      isDirectionOnly: true,
      title: "Stairs to Upper Floors",
      badge: "Vertical Transport"
    },
    "tolentino-hall": {
      pathData: "M 977 940 L 977 396",
      style: { width: 393, height: 288, left: 748, top: 105 }, cssClass: "theme-amber"
    },
    "cultural-hall": {
      // Sa ilalim ng hall ang pasok, sa pagitan nito at ng hagdan.
      pathData: "M 977 940 L 977 881 L 850 881 L 850 760 L 720 760 L 720 627 L 548 627 L 548 596",
      style: { width: 391, height: 197, left: 353, top: 398 }, cssClass: "theme-cyan"
    },
    // Nasa labas ng gusali: lalabas sa pinto sa kaliwang pader.
    "canteen": {
      pathData: "M 977 940 L 977 881 L 850 881 L 850 760 L 175 760 L 175 983",
      style: { width: 157, height: 267, left: 97, top: 984 }, cssClass: "theme-blue"
    },
    // Patayo ang pangalan ng dalawang PIO (labelVertical) — makikitid sila.
    "pio-1": {
      pathData: "M 977 940 L 977 881 L 850 881 L 850 760 L 780 760 L 780 733",
      style: { width: 66, height: 272, left: 748, top: 460, fontSize: '12px' }, cssClass: "theme-purple",
      mapLabel: "Public Information Office (A)", labelVertical: true
    },
    "pio-2": {
      pathData: "M 977 940 L 977 881 L 850 881 L 850 733",
      style: { width: 71, height: 110, left: 816, top: 622, fontSize: '12px' }, cssClass: "theme-purple",
      mapLabel: "Public Information Office (B)", labelVertical: true
    },
    "csu-office": {
      pathData: "M 977 940 L 977 427 L 946 427",
      style: { width: 127, height: 64, left: 818, top: 395, fontSize: '12px' }, cssClass: "theme-teal"
    },
    "barangay-affairs": {
      pathData: "M 977 940 L 977 505 L 946 505",
      style: { width: 127, height: 84, left: 818, top: 463, fontSize: '12px' }, cssClass: "theme-teal"
    },
    "tourism-office": {
      pathData: "M 977 940 L 977 584 L 946 584",
      style: { width: 127, height: 65, left: 818, top: 552, fontSize: '12px' }, cssClass: "theme-teal"
    },
    "breastfeeding-room": {
      pathData: "M 977 940 L 977 434 L 1009 434",
      style: { width: 141, height: 73, left: 1010, top: 398, fontSize: '12px' }, cssClass: "theme-cyan"
    },
    "control-unit": {
      pathData: "M 977 940 L 977 532 L 1009 532",
      style: { width: 141, height: 114, left: 1010, top: 475 }, cssClass: "theme-cyan"
    },
    // Sa itaas ang pinto, galing sa maikling pasilyo sa ilalim ng Control Room.
    "restroom-cr": {
      pathData: "M 977 940 L 977 610 L 1078 610 L 1078 630",
      style: { width: 140, height: 56, left: 1010, top: 631, fontSize: '12px' }, cssClass: "theme-gray", isDirectionOnly: true
    },
    "info-desk": {
      pathData: "M 977 940 L 977 987",
      style: { width: 119, height: 161, left: 948, top: 988, fontSize: '12px' }, cssClass: "theme-blue"
    },
    "guard": {
      pathData: "M 977 940 L 1162 940 L 1162 1069",
      style: { width: 119, height: 82, left: 1103, top: 1070, fontSize: '12px' }, cssClass: "theme-indigo"
    },
  },
  2: {
    "city-eng": {
      routes: { elevator: "M 1028 601 L 1028 667 L 681 667 L 681 535 L 238 535 L 238 500", stairs: "M 625 601 L 681 601 L 681 535 L 238 535 L 238 500", escalator: "M 853 756 L 828 756 L 828 667 L 681 667 L 681 535 L 238 535 L 238 500" },
      style: { left: 111, top: 214, width: 247, height: 283 }, cssClass: ""
    },
    "housing": {
      routes: { elevator: "M 1028 601 L 1028 667 L 681 667 L 681 535 L 430 535 L 430 500", stairs: "M 625 601 L 681 601 L 681 535 L 430 535 L 430 500", escalator: "M 853 756 L 828 756 L 828 667 L 681 667 L 681 535 L 430 535 L 430 500" },
      style: { left: 374, top: 214, width: 111, height: 283 }, cssClass: "", labelVertical: true
    },
    "bac": {
      routes: { elevator: "M 1028 601 L 1028 667 L 681 667 L 681 535 L 554 535 L 554 500", stairs: "M 625 601 L 681 601 L 681 535 L 554 535 L 554 500", escalator: "M 853 756 L 828 756 L 828 667 L 681 667 L 681 535 L 554 535 L 554 500" },
      style: { left: 501, top: 214, width: 103, height: 283 }, cssClass: "", labelVertical: true
    },
    "planning": {
      routes: { elevator: "M 1028 601 L 1028 667 L 887 667 L 887 434 L 734 434 L 734 405", stairs: "M 625 601 L 681 601 L 681 434 L 734 434 L 734 405", escalator: "M 853 756 L 828 756 L 828 667 L 887 667 L 887 434 L 734 434 L 734 405" },
      style: { left: 620, top: 214, width: 225, height: 189 }, cssClass: ""
    },
    "zoning": {
      routes: { elevator: "M 1028 601 L 1028 667 L 887 667 L 887 434 L 923 434 L 923 405", stairs: "M 625 601 L 681 601 L 681 434 L 923 434 L 923 405", escalator: "M 853 756 L 828 756 L 828 667 L 887 667 L 887 434 L 923 434 L 923 405" },
      style: { left: 861, top: 214, width: 125, height: 189 }, cssClass: ""
    },
    "back-ext": {
      routes: { elevator: "M 1028 601 L 1028 667 L 887 667 L 887 434 L 1048 434 L 1048 405", stairs: "M 625 601 L 681 601 L 681 434 L 1048 434 L 1048 405", escalator: "M 853 756 L 828 756 L 828 667 L 887 667 L 887 434 L 1048 434 L 1048 405" },
      style: { left: 1000, top: 214, width: 93, height: 189, fontSize: '12px' }, cssClass: ""
    },
    // Sa itaas ang pinto ng CR; ang nasa ilalim nito ay ang harap ng elevator.
    "restroom-cr-2": {
      routes: { elevator: "M 1028 601 L 1028 667 L 887 667 L 887 434 L 1028 434 L 1028 470", stairs: "M 625 601 L 681 601 L 681 434 L 1028 434 L 1028 470", escalator: "M 853 756 L 828 756 L 828 667 L 887 667 L 887 434 L 1028 434 L 1028 470" },
      style: { left: 928, top: 472, width: 201, height: 89 }, cssClass: "", isDirectionOnly: true
    },
    "library": {
      routes: { elevator: "M 1028 601 L 1028 667 L 721 667 L 721 903", stairs: "M 625 601 L 721 601 L 721 903", escalator: "M 853 756 L 828 756 L 828 667 L 721 667 L 721 903" },
      style: { left: 629, top: 905, width: 183, height: 136 }, cssClass: ""
    },
  },
  3: {
    "budget-office": {
      routes: { elevator: "M 707 561 L 707 657 L 558 657 L 558 388 L 606 388 L 606 370", stairs: "M 382 1188 L 440 1188 L 440 972 L 558 972 L 558 388 L 606 388 L 606 370" },
      style: { width: 352, height: 245, left: 517, top: 120 }, cssClass: ""
    },
    "internal-audit": {
      routes: { elevator: "M 707 561 L 707 657 L 980 657 L 980 390 L 940 390 L 940 370", stairs: "M 382 1188 L 440 1188 L 440 972 L 558 972 L 558 657 L 980 657 L 980 390 L 940 390 L 940 370" },
      style: { width: 127, height: 245, left: 876, top: 120 }, cssClass: "", labelVertical: true
    },
    "treasure-office": {
      routes: { elevator: "M 707 561 L 707 657 L 961 657 L 961 592 L 1004 592", stairs: "M 382 1188 L 440 1188 L 440 972 L 558 972 L 558 657 L 961 657 L 961 592 L 1004 592" },
      style: { width: 298, height: 595, left: 1007, top: 120 }, cssClass: ""
    },
    "building-official": {
      routes: { elevator: "M 707 561 L 707 657 L 513 657", stairs: "M 382 1188 L 440 1188 L 440 972 L 558 972 L 558 674 L 513 674" },
      style: { width: 295, height: 434, left: 217, top: 413 }, cssClass: ""
    },
    "accounting-office": {
      routes: { elevator: "M 707 561 L 707 657 L 801 657 L 801 718", stairs: "M 382 1188 L 440 1188 L 440 972 L 558 972 L 558 657 L 801 657 L 801 718" },
      style: { width: 391, height: 346, left: 610, top: 720 }, cssClass: ""
    },
    "restroom-cr-3": {
      routes: { elevator: "M 707 561 L 707 657 L 558 657 L 558 388 L 707 388 L 707 411", stairs: "M 382 1188 L 440 1188 L 440 972 L 558 972 L 558 388 L 707 388 L 707 411" },
      style: { width: 191, height: 118, left: 610, top: 413 }, cssClass: "", isDirectionOnly: true
    },
  },
  4: {
    "const-north": {
      routes: { elevator: "M 703 565 L 703 653 L 558 653 L 558 393 L 604 393 L 604 372", stairs: "M 380 1191 L 454 1191 L 454 965 L 558 965 L 558 393 L 604 393 L 604 372" },
      style: { width: 477, height: 248, left: 515, top: 116 }, cssClass: ""
    },
    "const-east": {
      routes: { elevator: "M 703 565 L 703 653 L 956 653 L 956 602 L 996 602", stairs: "M 380 1191 L 454 1191 L 454 965 L 558 965 L 558 653 L 956 653 L 956 602 L 996 602" },
      style: { width: 308, height: 602, left: 1000, top: 116 }, cssClass: ""
    },
    "const-west": {
      routes: { elevator: "M 703 565 L 703 653 L 508 653", stairs: "M 380 1191 L 454 1191 L 454 965 L 558 965 L 558 677 L 508 677" },
      style: { width: 294, height: 437, left: 212, top: 417 }, cssClass: ""
    },
    "const-south": {
      routes: { elevator: "M 703 565 L 703 653 L 944 653 L 944 853", stairs: "M 380 1191 L 454 1191 L 454 965 L 558 965 L 558 653 L 944 653 L 944 853" },
      style: { width: 382, height: 209, left: 610, top: 857 }, cssClass: ""
    },
    "restroom-cr-4": {
      routes: { elevator: "M 703 565 L 703 653 L 558 653 L 558 393 L 703 393 L 703 412", stairs: "M 380 1191 L 454 1191 L 454 965 L 558 965 L 558 393 L 703 393 L 703 412" },
      style: { width: 191, height: 118, left: 606, top: 417 }, cssClass: "", isDirectionOnly: true
    },
  },
  5: {
    "hr-office": {
      routes: { elevator: "M 654 646 L 654 746 L 489 746 L 489 452 L 542 452 L 542 430", stairs: "M 878 850 L 963 850 L 963 451 L 911 451 L 911 425" },
      style: { width: 531, height: 276, left: 445, top: 147 }, cssClass: ""
    },
    "admin-office": {
      routes: { elevator: "M 654 646 L 654 746 L 963 746 L 963 687 L 978 687", stairs: "M 878 850 L 963 850 L 963 687 L 978 687" },
      style: { width: 345, height: 676, left: 983, top: 147 }, cssClass: ""
    },
    "legal-office": {
      routes: { elevator: "M 654 646 L 654 746 L 440 746", stairs: "M 878 850 L 963 850 L 963 746 L 440 746" },
      style: { width: 330, height: 481, left: 107, top: 482 }, cssClass: ""
    },
    "const-south-5": {
      routes: { elevator: "M 654 646 L 654 746 L 498 746 L 498 967", stairs: "M 878 850 L 922 850 L 922 967" },
      style: { width: 868, height: 231, left: 107, top: 974 }, cssClass: ""
    },
    "restroom-cr-5": {
      routes: { elevator: "M 654 646 L 654 746 L 489 746 L 489 452 L 654 452 L 654 477", stairs: "M 878 850 L 963 850 L 963 451 L 654 451 L 654 476" },
      style: { width: 213, height: 131, left: 546, top: 482 }, cssClass: "", isDirectionOnly: true
    },
  },
  6: {
    // Pahilis ang ibabang-kaliwang sulok; sa kanang pader ang pinto.
    "wedding-hall": {
      routes: { elevator: "M 865 458 L 865 596 L 581 596", stairs: "M 1162 717 L 1282 717 L 1282 596 L 581 596" },
      style: { left: 103, top: 209, width: 471, height: 1010, clipPath: 'polygon(0.0% 0.0%, 100.0% 0.0%, 100.0% 100.0%, 76.0% 100.0%, 0.0% 67.0%)', '--lb-l': '0.0%', '--lb-t': '0.0%', '--lb-w': '100.0%', '--lb-h': '67.0%' }, cssClass: ""
    },
    "conference-hall": {
      routes: { elevator: "M 865 458 L 865 596 L 1231 596 L 1231 897", stairs: "M 1162 717 L 1231 717 L 1231 897" },
      style: { left: 590, top: 899, width: 728, height: 327 }, cssClass: ""
    },
    "restroom-cr-6": {
      routes: { elevator: "M 865 458 L 865 596 L 654 596 L 654 199 L 865 199 L 865 240", stairs: "M 1162 717 L 1282 717 L 1282 199 L 865 199 L 865 240" },
      style: { left: 723, top: 243, width: 282, height: 171 }, cssClass: "", isDirectionOnly: true
    },
  },
  7: {
    // Pahilis ang ibabang-kaliwang gilid; ang pinto ay sa kanang pader, sa tapat ng pasilyo.
    "mayor-main": {
      routes: { elevator: "M 915 417 L 915 551 L 638 551", stairs: "M 1189 681 L 1255 681 L 1255 551 L 638 551" },
      style: { left: 105, top: 167, width: 1073, height: 647, clipPath: 'polygon(0.0% 0.0%, 100.0% 0.0%, 100.0% 30.7%, 49.3% 30.7%, 49.3% 86.4%, 40.1% 100.0%, 0.0% 37.1%)', '--lb-l': '18.4%', '--lb-t': '30.7%', '--lb-w': '30.9%', '--lb-h': '35.0%' }, cssClass: ""
    },
    // Pahilis ang kaliwang gilid, nakaharap sa bukas na sahig.
    "waiting-area": {
      routes: { elevator: "M 915 417 L 915 551 L 686 551 L 686 874", stairs: "M 1189 681 L 1255 681 L 1255 777 L 686 777 L 686 874" },
      style: { left: 653, top: 849, width: 259, height: 315, clipPath: 'polygon(24.3% 0.0%, 100.0% 0.0%, 100.0% 100.0%, 0.0% 24.8%)', '--lb-l': '33.9%', '--lb-t': '5.2%', '--lb-w': '66.1%', '--lb-h': '43.5%' }, cssClass: "", isDirectionOnly: true
    },
    "mayor-receiving": {
      routes: { elevator: "M 915 417 L 915 551 L 1240 551 L 1240 847", stairs: "M 1189 681 L 1240 681 L 1240 847" },
      style: { left: 927, top: 849, width: 393, height: 335 }, cssClass: ""
    },
  },
};

// Ang lahat ng hindi tanggapan sa bawat palapag.
//   look          — 'drawn': guhit na plano (navy na kwarto, kulay-abong sahig,
//                   maitim na pader)
//   frame         — kahon sa paligid ng buong plano, may header na `header` ang
//                   taas; sa gitna ng header dapat ang `caption`. Iisa ang laki
//                   sa lahat ng palapag, para hindi gumagalaw ang kahon sa paglipat
//   floor / blank — sahig ng gusali, at ang mga bakanteng puting bahagi (rect na
//                   x/y/w/h, o `d` kapag pahilis ang gilid). Sa 2nd–7th, ang puti
//                   sa ilalim ng Comfort Room ang harap ng elevator
//   walk          — daan sa labas ng gusali (Ground Floor: papuntang Canteen)
//   soft          — manipis na kulay-abong pader (paligid ng CR at elevator, at
//                   ang marka ng pinto sa ilalim ng mga kwarto)
//   wall / box    — panlabas na pader. Sa Ground Floor, ang puwang sa ilalim,
//                   sa pagitan ng Information Desk at Guard Post, ang pinto ng
//                   main entrance; nasa tapat nito ang `entrance`. Ang puwang
//                   sa kaliwang pader ang daan papuntang Canteen
//   walls         — pader ng mga kwarto (mapp.pdf); ang puwang sa linya ang pinto,
//                   at doon pumapasok ang ruta ng bawat tanggapan
//   caption       — kung saan nakasulat ang pangalan ng palapag
//   kiosk         — kinatatayuan ng bisita (Ground Floor lang)
//   arrivals      — kung saan nakalagay ang pin sa bawat paraan ng pag-akyat
//   passThrough   — linya sa palapag na dinaraanan lang, hanggang sa pag-akyat
//                   sa kasunod na hagdan. 2nd: mula sa malapad na hagdan papunta
//                   sa hagdan sa ilalim ng Mini Library. 4th: mula sa hagdan sa
//                   sulok papunta sa hagdan sa gitna. Sa 3rd, 5th at 6th, doon
//                   din nagpapatuloy ang hagdan — ang pag-akyat lang ang guhit.
export const floorPlans = {
  1: {
    look: 'drawn',
    // Ang kahong kinalalagyan ng buong plano, pati ang Canteen; nasa header
    // nito ang pangalan ng palapag (`caption`).
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 350 100 L 1333 100 L 1333 1162 L 941 1162 L 941 1029 L 745 1029 L 745 794 L 350 794 Z",
    // Daan sa labas, mula sa pinto sa kaliwang pader hanggang sa Canteen.
    walk: "M 350 735 L 150 735 L 150 984 L 200 984 L 200 785 L 350 785 Z",
    blank: [
      { x: 350, y: 100, w: 398, h: 295 },
      { x: 1143, y: 100, w: 190, h: 295 },
      { x: 1152, y: 395, w: 181, h: 339 },
    ],
    wall: "M 350 735 L 350 100 L 1333 100 L 1333 1162 L 1110 1162 M 1060 1162 L 941 1162 L 941 1029 L 745 1029 L 745 794 L 350 794 L 350 785",
    walls: "M 350 395 L 962 395 M 992 395 L 1333 395 M 748 100 L 748 395 M 1143 100 L 1143 395 M 745 395 L 745 734 M 350 597 L 523 597 M 573 597 L 745 597 M 745 460 L 818 460 M 818 395 L 818 620 M 814 460 L 814 733 M 818 460 L 944 460 M 818 549 L 944 549 M 814 620 L 944 620 M 887 620 L 887 733 M 745 733 L 763 733 M 797 733 L 831 733 M 869 733 L 944 733 M 944 395 L 944 844 M 944 919 L 944 1029 M 1010 395 L 1010 590 M 1010 630 L 1010 687 M 1152 395 L 1152 734 M 1010 472 L 1152 472 M 1010 589 L 1152 589 M 1010 631 L 1059 631 M 1097 631 L 1152 631 M 1010 686 L 1152 686 M 1011 734 L 1043 734 M 1118 734 L 1333 734",
    caption: { x: 715, y: 32 },
    kiosk: {"x":977,"y":940},
    escalatorPath: "M 977 940 L 1305 940 L 1305 831 L 1279 831",
    structures: [
      {"type":"stairs","left":406,"top":656,"width":290,"height":77,"arrow":"right"},
      {"type":"elevator","doors":[1042,1084],"top":690,"doorW":38,"doorH":20},
      {"type":"escalator","left":1014,"top":792,"width":264,"height":79,"arrow":"left"},
      {"type":"exit","left":1250,"top":678,"width":78,"height":50},
      {"type":"entrance","left":995,"top":1174,"width":180,"height":30},
    ],
  },
  2: {
    // Plano ng City Hall (Disyembre 2026): hindi parihaba ang gusali — may hiwa sa
    // ibabang-kaliwa at pahilis sa tabi ng hagdan sa ilalim ng Mini Library.
    look: 'drawn',
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 100 205 L 1330 205 L 1330 998 L 924 998 L 783 1143 L 529 1143 L 529 893 L 604 820 L 604 718 L 100 718 Z",
    blank: [
      { d: "M 100 630 L 604 630 L 604 718 L 100 718 Z" },
      { d: "M 1101 205 L 1330 205 L 1330 622 L 1209 622 L 1209 409 L 1101 409 Z" },
      { d: "M 924 797 L 1330 797 L 1330 998 L 924 998 Z" },
      { d: "M 786 465 L 853 465 L 853 622 L 786 622 Z" },
      { d: "M 756 479 L 780 479 L 780 610 L 756 610 Z" },
    ],
    wall: "M 100 205 L 1330 205 L 1330 998 L 924 998 L 783 1143 L 529 1143 L 529 893 L 604 820 L 604 718 L 100 718 Z",
    walls: "M 100 574 L 625 574 M 100 630 L 604 630",
    soft: "M 106 501 L 173 501 M 303 501 L 399 501 M 461 501 L 523 501 M 585 501 L 613 501 M 366 205 L 366 501 M 493 205 L 493 501 M 610 205 L 610 501 M 613 408 L 676 408 M 794 408 L 888 408 M 958 408 L 1020 408 M 1076 408 L 1101 408 M 853 205 L 853 408 M 994 205 L 994 408 M 1101 205 L 1101 409 L 1209 409 L 1209 622 L 1330 622 M 971 465 L 922 465 L 922 623 L 975 623 M 1082 465 L 1209 465 M 1137 467 L 1137 623 L 1082 623 M 783 462 L 856 462 L 856 625 L 783 625 L 783 462 M 751 474 L 783 474 M 751 474 L 751 614 L 783 614 M 853 715 L 1330 715 M 924 998 L 924 797 L 1330 797",
    caption: { x: 715, y: 32 },
    arrivals: {
      elevator: { x: 1028, y: 601 },
      stairs: { x: 625, y: 601 },
      escalator: { x: 853, y: 756 },
    },
    passThrough: "M 625 601 L 681 601 L 681 865 L 580 865 L 580 954",
    structures: [
      {"type":"stairs","arrow":"right","left":156,"top":579,"width":469,"height":43},
      {"type":"stairs-l","arrow":"l","left":548,"top":949,"width":235,"height":166,"arm":64,"foot":59},
      {"type":"escalator","arrow":"left","left":853,"top":721,"width":327,"height":70},
      {"type":"elevator","doors":[985,1031],"top":568,"doorW":40,"doorH":32},
      {"type":"exit","left":1135,"top":567,"width":74,"height":50},
    ],
  },
  3: {
    look: 'drawn',
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 120 112 L 1310 112 L 1310 1236 L 120 1236 Z",
    blank: [
      { d: "M 120 112 L 515 112 L 515 368 L 427 368 L 427 411 L 120 411 Z" },
      { d: "M 427 368 L 513 368 L 513 411 L 427 411 Z" },
      { d: "M 120 411 L 214 411 L 214 852 L 120 852 Z" },
      { d: "M 120 852 L 213 852 L 120 931 Z" },
      { d: "M 1004 716 L 1310 716 L 1310 1236 L 431 1236 L 608 1067 L 1004 1067 Z" },
      { d: "M 608 531 L 804 531 L 804 595 L 608 595 Z" },
      // Bakanteng atrium sa tabi ng hagdan, at ang hagdanang pang-emergency
      // (Fire Exit) sa tabi ng CR.
      { d: "M 259 942 L 418 942 L 418 1118 L 400 1137 L 227 1137 L 227 974 Z" },
      { d: "M 805 411 L 952 411 L 952 594 L 805 594 Z" },
    ],
    wall: "M 120 112 L 1310 112 L 1310 1236 L 120 1236 Z",
    walls: "M 515 112 L 515 368 M 872 112 L 872 368 M 1006 112 L 1006 524 M 1006 657 L 1006 717 M 427 368 L 557 368 M 656 368 L 904 368 M 969 368 L 1006 368 M 427 368 L 427 411 M 120 411 L 512 411 M 214 411 L 214 852 M 510 411 L 510 613 M 510 735 L 510 852 M 120 852 L 512 852 M 120 931 L 213 852 M 1006 716 L 1310 716 M 605 718 L 751 718 M 852 718 L 1004 718 M 608 718 L 608 1067 M 1003 718 L 1003 1067 M 608 1067 L 1004 1067 M 608 1067 L 431 1236 M 609 531 L 801 531",
    soft: "M 655 410 L 606 410 L 606 594 L 655 594 M 758 410 L 952 410 L 952 594 L 758 594 M 805 412 L 805 594",
    caption: { x: 715, y: 32 },
    arrivals: {
      elevator: { x: 707, y: 561 },
      stairs: { x: 382, y: 1188 },
    },
    // Umiikot sa labas ng hagdan at ng atrium: mula sa dulo ng dinatnan
    // (kanan sa ibaba), pakanan, paakyat sa kanan ng atrium, pakaliwa sa
    // itaas nito, at pababa sa simula ng susunod na akyat (itaas ng makitid
    // na bahagi).
    passThrough: "M 382 1188 L 449 1188 L 449 915 L 169 915 L 169 1050",
    structures: [
      {"type":"stairs-l","left":137,"top":1044,"width":245,"height":175,"arm":68,"foot":64,"arrow":"l"},
      {"type":"elevator","doors":[664,710],"top":537,"doorW":40,"doorH":23},
      {"type":"exit","left":824,"top":525,"width":96,"height":66},
    ],
  },
  4: {
    look: 'drawn',
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 117 109 L 1313 109 L 1313 1239 L 117 1239 Z",
    blank: [
      { d: "M 117 109 L 514 109 L 514 415 L 117 415 Z" },
      { d: "M 117 415 L 209 415 L 209 857 L 117 857 Z" },
      { d: "M 117 857 L 209 857 L 117 939 Z" },
      { d: "M 998 718 L 1313 718 L 1313 1239 L 432 1239 L 607 1069 L 998 1069 Z" },
      { d: "M 606 536 L 800 536 L 800 597 L 606 597 Z" },
      // Atrium sa tabi ng hagdan sa sulok, Fire Exit sa tabi ng CR, at ang
      // bakante sa ilalim ng hagdan sa gitna.
      { d: "M 250 939 L 409 939 L 409 1115 L 389 1134 L 218 1134 L 218 971 Z" },
      { d: "M 802 413 L 953 413 L 953 596 L 802 596 Z" },
      { d: "M 617 766 L 893 766 L 893 850 L 617 850 Z" },
    ],
    wall: "M 117 109 L 1313 109 L 1313 1239 L 117 1239 Z",
    walls: "M 514 109 L 514 370 M 997 109 L 997 543 M 997 660 L 997 1069 M 514 370 L 555 370 M 654 370 L 902 370 M 966 370 L 997 370 M 117 415 L 514 415 M 209 415 L 209 857 M 507 415 L 507 616 M 507 738 L 507 854 M 117 854 L 510 854 M 117 939 L 209 857 M 997 718 L 1313 718 M 607 854 L 919 854 M 970 854 L 997 854 M 607 854 L 607 1069 M 607 1069 L 997 1069 M 607 1069 L 432 1239 M 607 534 L 798 534",
    soft: "M 652 413 L 603 413 L 603 596 L 652 596 M 752 413 L 954 413 L 954 596 L 752 596 M 802 415 L 802 596",
    caption: { x: 715, y: 32 },
    arrivals: {
      elevator: { x: 703, y: 565 },
      stairs: { x: 380, y: 1191 },
    },
    passThrough: "M 380 1191 L 450 1191 L 450 898 L 556 898 L 556 736 L 629 736",
    structures: [
      {"type":"stairs","left":605,"top":708,"width":298,"height":56,"arrow":"right"},
      {"type":"stairs-l","left":135,"top":1048,"width":245,"height":174,"arm":68,"foot":62,"arrow":"l"},
      {"type":"elevator","doors":[660,706],"top":541,"doorW":40,"doorH":23},
      {"type":"exit","left":818,"top":522,"width":96,"height":66},
    ],
  },
  5: {
    look: 'drawn',
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 99 139 L 1331 139 L 1331 1209 L 99 1209 Z",
    blank: [
      { d: "M 99 139 L 440 139 L 440 477 L 99 477 Z" },
      { d: "M 979 828 L 1331 828 L 1331 1209 L 979 1209 Z" },
      { d: "M 545 615 L 760 615 L 760 681 L 545 681 Z" },
      // Fire Exit sa tabi ng CR, at ang bakante sa ilalim ng hagdan.
      { d: "M 764 477 L 940 477 L 940 681 L 764 681 Z" },
      { d: "M 567 882 L 879 882 L 879 965 L 567 965 Z" },
    ],
    wall: "M 99 139 L 1331 139 L 1331 1209 L 99 1209 Z",
    walls: "M 440 139 L 440 429 M 440 429 L 489 429 M 598 429 L 876 429 M 947 429 L 979 429 M 979 139 L 979 623 M 979 752 L 979 1209 M 99 477 L 440 477 M 437 477 L 437 704 M 437 841 L 437 968 M 99 968 L 454 968 M 541 968 L 895 968 M 951 968 L 979 968 M 979 828 L 1331 828 M 547 613 L 758 613",
    soft: "M 597 476 L 543 476 L 543 683 L 597 683 M 713 476 L 941 476 L 941 683 L 713 683 M 764 479 L 764 683",
    caption: { x: 715, y: 32 },
    arrivals: {
      elevator: { x: 654, y: 646 },
      stairs: { x: 878, y: 850 },
    },
    // Umiikot sa labas ng hagdan: mula sa kanang dulo (dinatnan), paakyat
    // sa itaas nito, pakaliwa, at pababa papasok sa kaliwang dulo — doon
    // nagsisimula ang susunod na akyat.
    passThrough: "M 878 850 L 913 850 L 913 751 L 507 751 L 507 850 L 569 850",
    structures: [
      {"type":"stairs","left":546,"top":820,"width":332,"height":60,"arrow":"right"},
      {"type":"elevator","doors":[611,657],"top":620,"doorW":40,"doorH":25},
      {"type":"exit","left":786,"top":599,"width":108,"height":73},
    ],
  },
  6: {
    // Mas mababa ang Wedding Hall kaysa sa kanang bahagi; bakanteng piraso sa itaas.
    look: 'drawn',
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 100 206 L 578 206 L 578 118 L 1330 118 L 1330 1230 L 100 1230 Z",
    blank: [
      { d: "M 578 118 L 1330 118 L 1330 171 L 578 171 Z" },
      { d: "M 719 417 L 1013 417 L 1013 511 L 719 511 Z" },
      { d: "M 1013 233 L 1250 233 L 1250 511 L 1013 511 Z" },
      { d: "M 730 762 L 1165 762 L 1165 886 L 730 886 Z" },
    ],
    wall: "M 100 206 L 578 206 L 578 118 L 1330 118 L 1330 1230 L 100 1230 Z",
    walls: "M 578 171 L 1330 171 M 578 206 L 578 541 M 578 720 L 578 1230 M 578 893 L 1192 893 M 1268 893 L 1330 893 M 103 886 L 461 1225 M 1013 233 L 1013 511",
    soft: "M 789 231 L 716 231 L 716 513 L 789 513 M 944 231 L 1250 231 L 1250 513 L 944 513",
    caption: { x: 715, y: 32 },
    arrivals: {
      elevator: { x: 865, y: 458 },
      stairs: { x: 1162, y: 717 },
    },
    passThrough: "M 1162 717 L 1213 717 L 1213 640 L 675 640 L 675 717 L 745 717",
    structures: [
      {"type":"stairs","arrow":"right","left":718,"top":676,"width":444,"height":83},
      {"type":"elevator","doors":[822,868],"top":425,"doorW":40,"doorH":32},
      {"type":"exit","left":1036,"top":399,"width":144,"height":98},
    ],
  },
  7: {
    // Isang malaking kwarto ang Mayor's Office na may pahilis na gilid; bukas na
    // sahig ang ibabang-kaliwa hanggang sa Waiting Area.
    look: 'drawn',
    frame: { x: 56, y: 4, w: 1318, h: 1284, header: 56, r: 18 },
    floor: "M 100 156 L 1330 156 L 1330 1192 L 100 1192 Z",
    blank: [
      { d: "M 1182 156 L 1330 156 L 1330 469 L 1066 469 L 1066 370 L 1182 370 Z" },
      { d: "M 768 373 L 1066 373 L 1066 469 L 768 469 Z" },
    ],
    wall: "M 100 156 L 1330 156 L 1330 1192 L 100 1192 Z",
    walls: "M 634 366 L 1182 366 M 1182 156 L 1182 370 M 634 366 L 634 489 M 634 606 L 634 726 L 536 814 L 105 407 M 1066 370 L 1066 469 L 1330 469 M 714 845 L 1197 845 M 1282 845 L 1330 845 M 919 845 L 919 1192 M 714 845 L 653 927 L 919 1174",
    soft: "M 768 471 L 768 374 L 1066 374 M 768 469 L 837 469 M 992 469 L 1066 469",
    caption: { x: 715, y: 32 },
    arrivals: {
      elevator: { x: 915, y: 417 },
      stairs: { x: 1189, y: 681 },
    },
    structures: [
      {"type":"stairs","arrow":"right","left":748,"top":647,"width":441,"height":68},
      {"type":"elevator","doors":[872,918],"top":384,"doorW":40,"doorH":32},
      {"type":"exit","left":1083,"top":382,"width":116,"height":78},
    ],
  },};

// Saan lumalabas ang bisita sa palapag na ito. Walang escalator lampas sa
// 2nd Floor, kaya elevator ang kapalit nito sa itaas (galing sa lumang QR).
export const arrivalFor = (floor, method) => {
  const plan = floorPlans[floor];
  return plan?.arrivals?.[method] || plan?.arrivals?.elevator || plan?.kiosk || null;
};

// Saan ilalagay ang pin ng palapag sa itaas. Hindi ito dapat nakapatong sa
// linya, kaya sinusukat: sa paligid ng simula ng ruta, ang puwestong hindi
// tumatama sa linya, pinakakaunti ang natatakpan, at hindi humaharang sa mga
// pangalan ng kwarto — iyon ang pinakamabigat, dahil iyon ang binabasa ng bisita.
const PIN_NAME_WEIGHT = 8;
const PIN_DISTANCE_WEIGHT = 8;

const pinOverlap = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l))
  * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));

// Ang gitna ng kahon, kung saan nakasulat ang pangalan.
const nameZone = (cx, cy, w = 150, h = 50) => ({ l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 });

export const pinFor = ({ floor, method, path, label }) => {
  const nums = String(path).match(/-?\d+/g)?.map(Number);
  if (!nums || nums.length < 4) return arrivalFor(floor, method);

  const segments = [];
  for (let i = 0; i + 3 < nums.length; i += 2) {
    segments.push({
      l: Math.min(nums[i], nums[i + 2]), r: Math.max(nums[i], nums[i + 2]),
      t: Math.min(nums[i + 1], nums[i + 3]), b: Math.max(nums[i + 1], nums[i + 3]),
    });
  }

  const plan = floorPlans[floor];
  const covered = [];
  const names = [];
  const addBox = ({ left, top, width, height }) => {
    covered.push({ l: left, t: top, r: left + width, b: top + height });
    names.push(nameZone(left + width / 2, top + height / 2));
  };
  Object.values(coordinateMapping[floor]).forEach((office) => {
    const s = office.style;
    if (s['--lb-w']) {
      // Pahilis na kwarto: ang buong kahon ang tinatakpan, pero nasa sariling
      // kahon (--lb-*) ang pangalan.
      const pct = (v, size) => size * parseFloat(v) / 100;
      covered.push({ l: s.left, t: s.top, r: s.left + s.width, b: s.top + s.height });
      names.push(nameZone(
        s.left + pct(s['--lb-l'], s.width) + pct(s['--lb-w'], s.width) / 2,
        s.top + pct(s['--lb-t'], s.height) + pct(s['--lb-h'], s.height) / 2,
      ));
    } else {
      addBox(s);
    }
  });
  plan.structures.forEach((s) => {
    if (s.type === 'elevator') {
      covered.push({ l: s.doors[0], t: s.top, r: s.doors[1] + s.doorW, b: s.top + s.doorH + 20 });
    } else {
      addBox(s);
    }
  });

  const w = label.length * 8.5 + 40;
  const h = 40;
  const dx = w / 2 + 14;
  const dy = h / 2 + 14;
  const [sx, sy] = nums;
  let best = null;
  [1, 1.8, 2.6].forEach((reach) => {
    [[0, dy], [0, -dy], [dx, 0], [-dx, 0], [dx, dy], [-dx, dy], [dx, -dy], [-dx, -dy]].forEach(([ox, oy]) => {
      const x = sx + ox * reach;
      const y = sy + oy * reach;
      const pin = { l: x - w / 2, r: x + w / 2, t: y - h / 2, b: y + h / 2 };
      const pad = { l: pin.l - 10, r: pin.r + 10, t: pin.t - 10, b: pin.b + 10 };
      if (segments.some((s) => s.r >= pad.l && s.l <= pad.r && s.b >= pad.t && s.t <= pad.b)) return;
      const score = covered.reduce((sum, c) => sum + pinOverlap(pin, c), 0)
        + names.reduce((sum, c) => sum + pinOverlap(pin, c) * PIN_NAME_WEIGHT, 0)
        + Math.hypot(ox * reach, oy * reach) * PIN_DISTANCE_WEIGHT;
      if (!best || score < best.score) best = { x, y, score };
    });
  });
  return best || arrivalFor(floor, method);
};

// Ang buong linyang iguguhit. `office` ay null sa palapag na dinaraanan
// lang ng naghahagdan — doon, ang `passThrough` lang ang lalakarin.
export const routeFor = ({ floor, officeKey, office, method }) => {
  const plan = floorPlans[floor];
  if (!plan) return '';
  if (floor === 1) {
    // Iisa ang key ng elevator at escalator ('elevator-up'), pero magkaiba
    // ang dulo nila sa Ground Floor.
    if (method === 'escalator' && officeKey === 'elevator-up') return plan.escalatorPath;
    return office?.pathData || '';
  }
  if (!office?.routes) return method === 'stairs' ? (plan.passThrough || '') : '';
  // Walang escalator lampas sa 2nd Floor, kaya elevator ang kapalit (lumang QR).
  return office.routes[method] || office.routes.elevator || '';
};

// Pinagsasama ang coordinates at ang teksto mula sa database. Ang `fallback`
// ay ang defaultOfficeData: tumatalon ang initializeDatabase() kapag may laman
// na ang `offices`, kaya ang bagong kwarto ay wala pa roon hangga't hindi
// nase-save o napapatakbo ang supabase/map_update_2026_11.sql.
export const mergeOfficeData = (coords, dbData, fallback = {}) => {
  const merged = {};

  Object.keys(coords).forEach((floor) => {
    merged[floor] = {};
    Object.keys(coords[floor]).forEach((officeKey) => {
      merged[floor][officeKey] = {
        ...coords[floor][officeKey],
        ...(fallback[floor]?.[officeKey] || {}),
        ...(dbData?.[floor]?.[officeKey] || {}),
      };
    });
  });

  return merged;
};
