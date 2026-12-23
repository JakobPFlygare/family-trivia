/*
 * Satellite: name the country from a picture taken from space, by day (Sentinel-2 cloudless
 * 2023 by EOX, CC BY-NC-SA 4.0) or by night (NASA Black Marble, public domain). The pictures live in
 * img/sat/ and are made once by tools/build-sat-pictures.py from `box: [west, south, east, north]`.
 * The pictures show neighbours too, so a pin marks the country (PINS). The second clue is its
 * outline (`land`: its names in the world-atlas borders), the third four options (`wrong` holds
 * the other three).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const PROMPT = {
    day: T("Which country is this?", "Vilket land är det här?", "¿Qué país es este?"),
    night: T("Which country lights up like this at night?", "Vilket land lyser så här på natten?", "¿Qué país se ilumina así de noche?"),
  };
  // Country names in English, Swedish and Spanish.
  const NAMES = {
    Albania: T("Albania", "Albanien", "Albania"), Algeria: T("Algeria", "Algeriet", "Argelia"),
    Angola: T("Angola", "Angola", "Angola"), Argentina: T("Argentina", "Argentina", "Argentina"),
    Australia: T("Australia", "Australien", "Australia"), Bahamas: T("Bahamas", "Bahamas", "Bahamas"),
    Bahrain: T("Bahrain", "Bahrain", "Baréin"), Bangladesh: T("Bangladesh", "Bangladesh", "Bangladés"),
    Barbados: T("Barbados", "Barbados", "Barbados"), Belarus: T("Belarus", "Belarus", "Bielorrusia"),
    Belgium: T("Belgium", "Belgien", "Bélgica"), Botswana: T("Botswana", "Botswana", "Botsuana"),
    Brazil: T("Brazil", "Brasilien", "Brasil"), Brunei: T("Brunei", "Brunei", "Brunéi"),
    Cameroon: T("Cameroon", "Kamerun", "Camerún"), Canada: T("Canada", "Kanada", "Canadá"),
    Chile: T("Chile", "Chile", "Chile"), China: T("China", "Kina", "China"),
    Colombia: T("Colombia", "Colombia", "Colombia"), Comoros: T("Comoros", "Komorerna", "Comoras"),
    "Costa Rica": T("Costa Rica", "Costa Rica", "Costa Rica"), Croatia: T("Croatia", "Kroatien", "Croacia"),
    Cuba: T("Cuba", "Kuba", "Cuba"), Cyprus: T("Cyprus", "Cypern", "Chipre"),
    Denmark: T("Denmark", "Danmark", "Dinamarca"), Egypt: T("Egypt", "Egypten", "Egipto"),
    Ethiopia: T("Ethiopia", "Etiopien", "Etiopía"), Fiji: T("Fiji", "Fiji", "Fiyi"),
    Finland: T("Finland", "Finland", "Finlandia"), France: T("France", "Frankrike", "Francia"),
    Germany: T("Germany", "Tyskland", "Alemania"), Ghana: T("Ghana", "Ghana", "Ghana"),
    Greece: T("Greece", "Grekland", "Grecia"), Grenada: T("Grenada", "Grenada", "Granada"),
    Guatemala: T("Guatemala", "Guatemala", "Guatemala"), Haiti: T("Haiti", "Haiti", "Haití"),
    Iceland: T("Iceland", "Island", "Islandia"), India: T("India", "Indien", "India"),
    Indonesia: T("Indonesia", "Indonesien", "Indonesia"), Iran: T("Iran", "Iran", "Irán"),
    Iraq: T("Iraq", "Irak", "Irak"), Ireland: T("Ireland", "Irland", "Irlanda"),
    Israel: T("Israel", "Israel", "Israel"), Italy: T("Italy", "Italien", "Italia"),
    Jamaica: T("Jamaica", "Jamaica", "Jamaica"), Japan: T("Japan", "Japan", "Japón"),
    Jordan: T("Jordan", "Jordanien", "Jordania"), Kazakhstan: T("Kazakhstan", "Kazakstan", "Kazajistán"),
    Kenya: T("Kenya", "Kenya", "Kenia"), Kuwait: T("Kuwait", "Kuwait", "Kuwait"),
    Kyrgyzstan: T("Kyrgyzstan", "Kirgizistan", "Kirguistán"), Laos: T("Laos", "Laos", "Laos"),
    Lebanon: T("Lebanon", "Libanon", "Líbano"), Libya: T("Libya", "Libyen", "Libia"),
    Madagascar: T("Madagascar", "Madagaskar", "Madagascar"), Malaysia: T("Malaysia", "Malaysia", "Malasia"),
    Maldives: T("Maldives", "Maldiverna", "Maldivas"), Malta: T("Malta", "Malta", "Malta"),
    Mauritius: T("Mauritius", "Mauritius", "Mauricio"), Mexico: T("Mexico", "Mexiko", "México"),
    Mongolia: T("Mongolia", "Mongoliet", "Mongolia"), Mozambique: T("Mozambique", "Moçambique", "Mozambique"),
    Namibia: T("Namibia", "Namibia", "Namibia"), Netherlands: T("Netherlands", "Nederländerna", "Países Bajos"),
    "New Zealand": T("New Zealand", "Nya Zeeland", "Nueva Zelanda"), Nicaragua: T("Nicaragua", "Nicaragua", "Nicaragua"),
    Niger: T("Niger", "Niger", "Níger"), Nigeria: T("Nigeria", "Nigeria", "Nigeria"),
    "North Korea": T("North Korea", "Nordkorea", "Corea del Norte"), Norway: T("Norway", "Norge", "Noruega"),
    Oman: T("Oman", "Oman", "Omán"), Pakistan: T("Pakistan", "Pakistan", "Pakistán"),
    Panama: T("Panama", "Panama", "Panamá"), "Papua New Guinea": T("Papua New Guinea", "Papua Nya Guinea", "Papúa Nueva Guinea"),
    Peru: T("Peru", "Peru", "Perú"), Philippines: T("Philippines", "Filippinerna", "Filipinas"),
    Portugal: T("Portugal", "Portugal", "Portugal"), Qatar: T("Qatar", "Qatar", "Catar"),
    Russia: T("Russia", "Ryssland", "Rusia"), "Saudi Arabia": T("Saudi Arabia", "Saudiarabien", "Arabia Saudí"),
    Seychelles: T("Seychelles", "Seychellerna", "Seychelles"), Singapore: T("Singapore", "Singapore", "Singapur"),
    Somalia: T("Somalia", "Somalia", "Somalia"), "South Africa": T("South Africa", "Sydafrika", "Sudáfrica"),
    "South Korea": T("South Korea", "Sydkorea", "Corea del Sur"), Spain: T("Spain", "Spanien", "España"),
    "Sri Lanka": T("Sri Lanka", "Sri Lanka", "Sri Lanka"), Sudan: T("Sudan", "Sudan", "Sudán"),
    Sweden: T("Sweden", "Sverige", "Suecia"), Switzerland: T("Switzerland", "Schweiz", "Suiza"),
    Syria: T("Syria", "Syrien", "Siria"), Taiwan: T("Taiwan", "Taiwan", "Taiwán"),
    Thailand: T("Thailand", "Thailand", "Tailandia"), "Trinidad and Tobago": T("Trinidad and Tobago", "Trinidad och Tobago", "Trinidad y Tobago"),
    Tunisia: T("Tunisia", "Tunisien", "Túnez"), Turkey: T("Turkey", "Turkiet", "Turquía"),
    Ukraine: T("Ukraine", "Ukraina", "Ucrania"), "United Arab Emirates": T("United Arab Emirates", "Förenade Arabemiraten", "Emiratos Árabes Unidos"),
    "United Kingdom": T("United Kingdom", "Storbritannien", "Reino Unido"), "United States": T("United States", "USA", "Estados Unidos"),
    Uruguay: T("Uruguay", "Uruguay", "Uruguay"), Vietnam: T("Vietnam", "Vietnam", "Vietnam"),
    Yemen: T("Yemen", "Jemen", "Yemen"), Zimbabwe: T("Zimbabwe", "Zimbabwe", "Zimbabue"),
  };
  const n = (s) => {
    if (!NAMES[s]) throw new Error(`questions-countries: no name for ${s}`);
    return NAMES[s];
  };
  // Where the pin points, [lon, lat].
  const PINS = {
    australia: [131.8, -23.1], belgium: [4.7, 50.7], brazil: [-49.4, -12.6], china: [108.1, 32.9], cuba: [-76.5, 20.6],
    cyprus: [33.205, 35.025], denmark: [9.1, 56.1], egypt: [29.5, 26.2], greece: [21.6, 39.8], iceland: [-18.9, 64.7],
    india: [79.2, 22.8], indonesia: [102, -1], iran: [55, 32.4], ireland: [-7.6, 53.1], israel: [34.8, 31],
    italy: [12.6, 42.6], jamaica: [-77.306, 18.139], japan: [138, 36], madagascar: [46.7, -18.2], malta: [14.419, 35.903],
    mauritius: [57.557, -20.312], mexico: [-102, 23.8], namibia: [17.1, -21.2], netherlands: [5.6, 52.4], "new-zealand": [169.4, -45],
    nigeria: [7, 9.1], "north-korea": [126.4, 40], panama: [-80.9, 8.3], philippines: [121.4, 17], qatar: [51.2, 25.2],
    russia: [41.8, 55.6], "saudi-arabia": [45, 23.6], singapore: [103.818, 1.357], somalia: [43.2, 2.7], "south-africa": [23.1, -30.5],
    "south-korea": [127.9, 36.2], spain: [-3.5, 40.2], "sri-lanka": [80.8, 7.2], taiwan: [120.8, 23.5], "trinidad-and-tobago": [-61.243, 10.325],
    turkey: [33.9, 39.3], "united-arab-emirates": [54.5, 23.5], "united-kingdom": [-1.5, 52.5], "united-states": [-98.4, 39.3], vietnam: [105.6, 20.8],
  };
  // Countries whose borders go by another name, or by two, in the border data.
  const LAND = {
    "united-states": ["United States of America"], cyprus: ["Cyprus", "N. Cyprus"], somalia: ["Somalia", "Somaliland"],
  };
  const sat = (kind, id, level, answer, box, wrong, more = {}) => ({
    id: `sat-${kind}-${id}`, cat: "geo", type: "sat", points: 2, level, night: kind === "night",
    prompt: PROMPT[kind], answer: n(answer), options: wrong.map(n), box, pin: PINS[id], land: LAND[id] || [answer], img: `img/sat/${kind}-${id}.jpg`, ...more,
  });

  QUESTIONS.push(
    // ───────────── By day ─────────────
    sat("day", "italy", 1, "Italy", [6.6, 36.6, 18.6, 47.1], ["Greece", "Spain", "Croatia"]),
    sat("day", "iceland", 1, "Iceland", [-24.6, 63.3, -13.4, 66.6], ["Ireland", "Norway", "Finland"]),
    sat("day", "japan", 2, "Japan", [129.5, 31, 146, 45.5], ["South Korea", "Philippines", "Taiwan"]),
    sat("day", "madagascar", 1, "Madagascar", [43, -25.7, 50.6, -11.9], ["Mozambique", "Mauritius", "Sri Lanka"]),
    sat("day", "sri-lanka", 2, "Sri Lanka", [79.5, 5.8, 82, 9.9], ["India", "Maldives", "Bangladesh"]),
    sat("day", "cyprus", 2, "Cyprus", [32.2, 34.5, 34.6, 35.7], ["Greece", "Malta", "Lebanon"]),
    sat("day", "greece", 2, "Greece", [19.3, 34.8, 28.3, 41.8], ["Turkey", "Albania", "Croatia"]),
    sat("day", "denmark", 2, "Denmark", [8, 54.5, 12.8, 57.8], ["Netherlands", "Sweden", "Germany"]),
    sat("day", "united-kingdom", 1, "United Kingdom", [-8.2, 49.9, 1.8, 58.7], ["Ireland", "France", "Denmark"]),
    sat("day", "ireland", 2, "Ireland", [-10.6, 51.4, -5.9, 55.4], ["United Kingdom", "Iceland", "Denmark"]),
    sat("day", "cuba", 2, "Cuba", [-85, 19.8, -74.1, 23.3], ["Jamaica", "Haiti", "Bahamas"]),
    sat("day", "new-zealand", 1, "New Zealand", [166.4, -47.3, 178.6, -34.4], ["Australia", "Papua New Guinea", "Fiji"]),
    sat("day", "egypt", 2, "Egypt", [24.7, 22, 36.9, 31.7], ["Sudan", "Libya", "Saudi Arabia"],
      { note: T("The green line through the desert is the Nile.", "Det gröna strecket genom öknen är Nilen.", "La línea verde que cruza el desierto es el Nilo.") }),
    sat("day", "australia", 1, "Australia", [113, -39.2, 153.7, -10.6], ["Indonesia", "New Zealand", "Papua New Guinea"]),
    sat("day", "taiwan", 2, "Taiwan", [119.9, 21.8, 122.1, 25.4], ["Philippines", "Japan", "South Korea"]),
    sat("day", "jamaica", 3, "Jamaica", [-78.4, 17.7, -76.2, 18.6], ["Cuba", "Haiti", "Trinidad and Tobago"]),
    sat("day", "malta", 3, "Malta", [14.15, 35.78, 14.6, 36.1], ["Cyprus", "Mauritius", "Bahrain"]),
    sat("day", "qatar", 3, "Qatar", [50.7, 24.4, 51.7, 26.2], ["Bahrain", "Kuwait", "United Arab Emirates"]),
    sat("day", "singapore", 3, "Singapore", [103.6, 1.2, 104.1, 1.48], ["Malaysia", "Brunei", "Bahrain"]),
    sat("day", "india", 1, "India", [68, 6.5, 97.5, 35.5], ["Pakistan", "Bangladesh", "Sri Lanka"]),
    sat("day", "turkey", 2, "Turkey", [26, 35.8, 44.8, 42.1], ["Greece", "Iran", "Syria"]),
    sat("day", "somalia", 2, "Somalia", [41, -1.7, 51.4, 12], ["Ethiopia", "Kenya", "Yemen"],
      { note: T("Somalia is the Horn of Africa, the tip pointing into the Indian Ocean.", "Somalia är Afrikas horn, spetsen som pekar ut i Indiska oceanen.", "Somalia es el Cuerno de África, la punta que entra en el océano Índico.") }),
    sat("day", "panama", 3, "Panama", [-83, 7.2, -77.2, 9.7], ["Costa Rica", "Colombia", "Nicaragua"]),
    sat("day", "namibia", 3, "Namibia", [11.7, -29, 25.3, -16.9], ["Botswana", "Angola", "South Africa"],
      { note: T("The orange strip along the coast is the Namib, one of the oldest deserts on Earth.", "Den orange remsan längs kusten är Namiböknen, en av jordens äldsta öknar.", "La franja naranja de la costa es el Namib, uno de los desiertos más antiguos del mundo.") }),
    sat("day", "mexico", 1, "Mexico", [-117.2, 14.5, -86.7, 32.7], ["Guatemala", "Cuba", "Colombia"]),
    sat("day", "philippines", 2, "Philippines", [116.9, 4.6, 126.6, 21.1], ["Indonesia", "Malaysia", "Japan"]),
    sat("day", "indonesia", 2, "Indonesia", [95, -11, 141, 6], ["Philippines", "Malaysia", "Papua New Guinea"]),
    sat("day", "trinidad-and-tobago", 3, "Trinidad and Tobago", [-61.95, 10, -60.5, 11.35], ["Jamaica", "Barbados", "Grenada"]),
    sat("day", "mauritius", 3, "Mauritius", [57.3, -20.55, 57.82, -19.97], ["Seychelles", "Maldives", "Comoros"]),
    sat("day", "netherlands", 2, "Netherlands", [3.3, 50.75, 7.2, 53.6], ["Belgium", "Denmark", "Germany"],
      { note: T("The straight-edged green shapes in the lake are polders: land the Dutch pumped dry.", "De raka gröna formerna i sjön är polder: land som holländarna har pumpat torrt.", "Las formas verdes de bordes rectos en el lago son pólderes: tierra que los neerlandeses secaron.") }),
    sat("day", "south-africa", 2, "South Africa", [16.4, -34.9, 32.9, -22.1], ["Namibia", "Botswana", "Mozambique"]),

    // ───────────── By night ─────────────
    sat("night", "south-korea", 1, "South Korea", [124.2, 33, 130.9, 43], ["North Korea", "Japan", "Taiwan"],
      { note: T("North of the lit South lies North Korea, almost completely dark.", "Norr om det upplysta Sydkorea ligger Nordkorea, nästan helt mörkt.", "Al norte del Sur iluminado está Corea del Norte, casi a oscuras.") }),
    sat("night", "north-korea", 2, "North Korea", [124, 37.5, 131, 43], ["South Korea", "Mongolia", "Japan"],
      { note: T("The one bright dot is Pyongyang; the glow at the bottom is Seoul.", "Den enda ljusa pricken är Pyongyang; skenet längst ner är Seoul.", "El único punto brillante es Pionyang; el resplandor de abajo es Seúl.") }),
    sat("night", "egypt", 1, "Egypt", [24.7, 22, 36.9, 31.7], ["Sudan", "Iraq", "Libya"],
      { note: T("Almost everyone in Egypt lives along the Nile and its delta.", "Nästan alla i Egypten bor längs Nilen och dess delta.", "Casi todos en Egipto viven junto al Nilo y su delta.") }),
    sat("night", "belgium", 2, "Belgium", [2.5, 49.5, 6.4, 51.5], ["Netherlands", "Denmark", "Switzerland"],
      { note: T("Belgium lights its motorways, so the whole road network glows.", "Belgien belyser sina motorvägar, så hela vägnätet lyser.", "Bélgica ilumina sus autopistas, así que toda la red brilla.") }),
    sat("night", "italy", 1, "Italy", [6.6, 36.6, 18.6, 47.1], ["Greece", "Spain", "Croatia"]),
    sat("night", "japan", 1, "Japan", [129.5, 31, 146, 45.5], ["South Korea", "Taiwan", "Philippines"]),
    sat("night", "united-states", 1, "United States", [-125, 24.5, -66.9, 49.4], ["Canada", "Mexico", "Brazil"]),
    sat("night", "india", 2, "India", [68, 6.5, 97.5, 35.5], ["Pakistan", "Bangladesh", "China"]),
    sat("night", "spain", 2, "Spain", [-9.4, 36, 3.3, 43.8], ["Portugal", "France", "Italy"],
      { note: T("Madrid is the bright star right in the middle.", "Madrid är den ljusa stjärnan mitt i bilden.", "Madrid es la estrella brillante justo en el centro.") }),
    sat("night", "united-kingdom", 2, "United Kingdom", [-8.2, 49.9, 1.8, 58.7], ["Ireland", "France", "Netherlands"]),
    sat("night", "iceland", 3, "Iceland", [-24.6, 63.3, -13.4, 66.6], ["Norway", "Ireland", "Finland"]),
    sat("night", "nigeria", 3, "Nigeria", [2.7, 4.3, 14.7, 13.9], ["Ghana", "Cameroon", "Niger"],
      { note: T("Many of the lights in the south are gas flares at the oil fields of the Niger Delta.", "Många av ljusen i söder är gasfacklor vid oljefälten i Nigerdeltat.", "Muchas luces del sur son antorchas de gas en los campos petroleros del delta del Níger.") }),
    sat("night", "saudi-arabia", 2, "Saudi Arabia", [34.5, 16.4, 55.7, 32.2], ["Iran", "Egypt", "Iraq"]),
    sat("night", "israel", 3, "Israel", [34.2, 29.5, 35.9, 33.3], ["Lebanon", "Jordan", "Cyprus"]),
    sat("night", "russia", 2, "Russia", [30, 50, 50, 62], ["Ukraine", "Belarus", "Kazakhstan"],
      { note: T("The star with roads radiating out is Moscow.", "Stjärnan med vägar som strålar ut är Moskva.", "La estrella con carreteras que salen en todas direcciones es Moscú.") }),
    sat("night", "vietnam", 2, "Vietnam", [102.1, 8.4, 109.5, 23.4], ["Thailand", "Laos", "Philippines"]),
    sat("night", "taiwan", 2, "Taiwan", [119.9, 21.8, 122.1, 25.4], ["Philippines", "Japan", "South Korea"]),
    sat("night", "netherlands", 2, "Netherlands", [3.3, 50.75, 7.2, 53.6], ["Belgium", "Denmark", "Germany"]),
    sat("night", "greece", 2, "Greece", [19.3, 34.8, 28.3, 41.8], ["Turkey", "Italy", "Croatia"]),
    sat("night", "turkey", 2, "Turkey", [26, 35.8, 44.8, 42.1], ["Iran", "Greece", "Syria"]),
    sat("night", "iran", 3, "Iran", [44, 25, 63.3, 39.8], ["Iraq", "Pakistan", "Turkey"]),
    sat("night", "brazil", 2, "Brazil", [-74, -33.8, -34.8, 5.3], ["Argentina", "Colombia", "Peru"]),
    sat("night", "mexico", 2, "Mexico", [-117.2, 14.5, -86.7, 32.7], ["Guatemala", "Colombia", "Cuba"]),
    sat("night", "south-africa", 3, "South Africa", [16.4, -34.9, 32.9, -22.1], ["Namibia", "Botswana", "Zimbabwe"]),
    sat("night", "united-arab-emirates", 3, "United Arab Emirates", [51.5, 22.6, 56.4, 26.1], ["Qatar", "Bahrain", "Oman"]),
    sat("night", "china", 2, "China", [73.5, 18, 135, 53.6], ["India", "Russia", "Japan"])
  );
})();
