/*
 * Second batch of picture questions: zoom out, flags and cities, as in questions-pictures.js.
 * Each picture was checked for text that gives the answer away; `focus` picks where the
 * zoom starts.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const WHAT = T("What is this?", "Vad är det här?", "¿Qué es esto?");
  const FLAG = T("Which country's flag is this?", "Vilket lands flagga är det här?", "¿De qué país es esta bandera?");
  const CITY = T("Which city is this?", "Vilken stad är det här?", "¿Qué ciudad es esta?");
  const base = { points: 3 };
  const zoom = (id, cat, level, wiki, answer, focus, more = {}) =>
    ({ ...base, id: `zoom-${id}`, cat, type: "zoom", level, prompt: WHAT, wiki, answer, focus, ...more });
  const flag = (id, level, file, answer, more = {}) =>
    ({ ...base, id: `flag-${id}`, cat: "geo", type: "flag", level, prompt: FLAG, file, answer, ...more });
  const city = (id, level, wiki, answer, focus, more = {}) =>
    ({ ...base, id: `city-${id}`, cat: "geo", type: "city", level, prompt: CITY, wiki, answer, focus, ...more });

  window.QUESTIONS.push(
    // ───────────── Zoom out ─────────────
    zoom("peacock", "nature", 2, "Indian_peafowl", T("Peacock", "Påfågel", "Pavo real"), [0.55, 0.3]),
    zoom("ladybird", "nature", 1, "Coccinellidae", T("Ladybird", "Nyckelpiga", "Mariquita"), [0.3, 0.5]),
    zoom("avocado", "food", 2, "Avocado", T("Avocado", "Avokado", "Aguacate"), [0.6, 0.42],
      { note: T("Avocados come from Mexico; the word comes from the Nahuatl āhuacatl.", "Avokadon kommer från Mexiko; ordet kommer från nahuatlns āhuacatl.", "El aguacate viene de México; la palabra, del náhuatl āhuacatl.") }),
    zoom("tiger", "nature", 1, "Tiger", T("Tiger", "Tiger", "Tigre"), [0.3, 0.5]),
    zoom("flamingo", "nature", 2, "Flamingo", T("Flamingo", "Flamingo", "Flamenco"), [0.62, 0.42],
      { note: T("They are pink from the shrimp and algae they eat.", "De är rosa av räkorna och algerna de äter.", "Son rosados por los camarones y algas que comen.") }),
    zoom("lemon", "food", 2, "Lemon", T("Lemon", "Citron", "Limón amarillo"), [0.85, 0.5]),
    zoom("broccoli", "food", 2, "Broccoli", T("Broccoli", "Broccoli", "Brócoli"), [0.3, 0.25]),
    zoom("football", "sport", 2, "Ball_(association_football)", T("Football", "Fotboll", "Balón de fútbol"), [0.4, 0.45]),
    zoom("pretzel", "food", 2, "Pretzel", T("Pretzel", "Kringla (pretzel)", "Pretzel"), [0.6, 0.5]),
    zoom("taco", "food", 1, "Taco", T("Tacos", "Tacos", "Tacos"), [0.35, 0.5]),
    zoom("starfish", "nature", 2, "Starfish", T("Starfish", "Sjöstjärna", "Estrella de mar"), [0.76, 0.24]),
    zoom("snowflake", "science", 3, "Snowflake", T("Snowflake", "Snöflinga", "Copo de nieve"), [0.5, 0.5],
      { note: T("A real snow crystal, photographed through a microscope.", "En riktig snökristall, fotograferad genom mikroskop.", "Un cristal de nieve real, fotografiado con microscopio.") }),
    zoom("giraffe", "nature", 2, "Giraffe", T("Giraffe", "Giraff", "Jirafa"), [0.5, 0.42]),
    zoom("watermelon", "food", 2, "Watermelon", T("Watermelon", "Vattenmelon", "Sandía"), [0.42, 0.5]),
    zoom("honeycomb", "nature", 2, "Honeycomb", T("Honeycomb", "Vaxkaka (bikaka)", "Panal"), [0.4, 0.4]),
    zoom("koala", "nature", 2, "Koala", T("Koala", "Koala", "Koala"), [0.45, 0.5]),
    zoom("axolotl", "nature", 3, "Axolotl", T("Axolotl", "Axolotl", "Ajolote"), [0.72, 0.5],
      { note: T("It only lives wild in the canals of Xochimilco, Mexico City, and can regrow its legs.", "Den lever vild bara i kanalerna i Xochimilco i Mexico City och kan få tillbaka förlorade ben.", "Solo vive silvestre en los canales de Xochimilco y puede regenerar sus patas.") }),
    zoom("owl", "nature", 1, "Owl", T("Owl", "Uggla", "Búho"), [0.5, 0.2]),
    zoom("corn", "food", 1, "Corn_on_the_cob", T("Corn on the cob", "Majskolv", "Elote"), [0.5, 0.5]),
    zoom("snail", "nature", 2, "Snail", T("Snail", "Snigel (snäcka)", "Caracol"), [0.4, 0.4]),

    // ───────────── Flags ─────────────
    flag("japan", 1, "Flag_of_Japan.svg", T("Japan", "Japan", "Japón")),
    flag("germany", 1, "Flag_of_Germany.svg", T("Germany", "Tyskland", "Alemania")),
    flag("italy", 1, "Flag_of_Italy.svg", T("Italy", "Italien", "Italia")),
    flag("usa", 1, "Flag_of_the_United_States.svg", T("USA", "USA", "Estados Unidos")),
    flag("china", 1, "Flag_of_the_People's_Republic_of_China.svg", T("China", "Kina", "China")),
    flag("uk", 1, "Flag_of_the_United_Kingdom.svg", T("United Kingdom", "Storbritannien", "Reino Unido")),
    flag("switzerland", 1, "Flag_of_Switzerland.svg", T("Switzerland", "Schweiz", "Suiza")),
    flag("norway", 1, "Flag_of_Norway.svg", T("Norway", "Norge", "Noruega")),
    flag("finland", 1, "Flag_of_Finland.svg", T("Finland", "Finland", "Finlandia")),
    flag("denmark", 1, "Flag_of_Denmark.svg", T("Denmark", "Danmark", "Dinamarca"),
      { note: T("The Dannebrog is said to be the oldest national flag still in use.", "Dannebrog sägs vara den äldsta nationsflaggan som fortfarande används.", "Se dice que el Dannebrog es la bandera nacional más antigua aún en uso.") }),
    flag("spain", 1, "Flag_of_Spain.svg", T("Spain", "Spanien", "España")),
    flag("ireland", 2, "Flag_of_Ireland.svg", T("Ireland", "Irland", "Irlanda"),
      { note: T("Green, white, orange – Côte d'Ivoire has the same colours the other way round.", "Grönt, vitt, orange – Elfenbenskusten har samma färger åt andra hållet.", "Verde, blanco, naranja; Costa de Marfil tiene los mismos colores al revés.") }),
    flag("netherlands", 2, "Flag_of_the_Netherlands.svg", T("Netherlands", "Nederländerna", "Países Bajos")),
    flag("australia", 2, "Flag_of_Australia.svg", T("Australia", "Australien", "Australia"),
      { note: T("New Zealand's flag looks similar, but its stars are red and there are four, not six.", "Nya Zeelands flagga är lik, men dess stjärnor är röda och fyra, inte sex.", "La de Nueva Zelanda se parece, pero sus estrellas son rojas y son cuatro, no seis.") }),
    flag("new-zealand", 2, "Flag_of_New_Zealand.svg", T("New Zealand", "Nya Zeeland", "Nueva Zelanda")),
    flag("chile", 2, "Flag_of_Chile.svg", T("Chile", "Chile", "Chile")),
    flag("colombia", 2, "Flag_of_Colombia.svg", T("Colombia", "Colombia", "Colombia")),
    flag("cuba", 2, "Flag_of_Cuba.svg", T("Cuba", "Kuba", "Cuba")),
    flag("egypt", 2, "Flag_of_Egypt.svg", T("Egypt", "Egypten", "Egipto")),
    flag("morocco", 2, "Flag_of_Morocco.svg", T("Morocco", "Marocko", "Marruecos")),
    flag("vietnam", 2, "Flag_of_Vietnam.svg", T("Vietnam", "Vietnam", "Vietnam")),
    flag("ukraine", 1, "Flag_of_Ukraine.svg", T("Ukraine", "Ukraina", "Ucrania")),
    flag("peru", 2, "Flag_of_Peru.svg", T("Peru", "Peru", "Perú")),
    flag("thailand", 3, "Flag_of_Thailand.svg", T("Thailand", "Thailand", "Tailandia")),
    flag("guatemala", 3, "Flag_of_Guatemala.svg", T("Guatemala", "Guatemala", "Guatemala"),
      { note: T("The bird in the middle is a quetzal, which is also the name of the money.", "Fågeln i mitten är en quetzal, som också är namnet på valutan.", "El ave del centro es un quetzal, que también da nombre a la moneda.") }),

    // ───────────── Which city? ─────────────
    city("sydney", 1, "Sydney_Opera_House", T("Sydney", "Sydney", "Sídney"), [0.45, 0.4]),
    city("san-francisco", 1, "Golden_Gate_Bridge", same("San Francisco"), [0.5, 0.3]),
    city("singapore", 2, "Marina_Bay_Sands", T("Singapore", "Singapore", "Singapur"), [0.5, 0.35]),
    city("rome", 1, "Rome", T("Rome", "Rom", "Roma"), [0.5, 0.5]),
    city("lisbon", 3, "Lisbon", T("Lisbon", "Lissabon", "Lisboa"), [0.5, 0.6]),
    city("edinburgh", 3, "Edinburgh", T("Edinburgh", "Edinburgh", "Edimburgo"), [0.68, 0.48]),
    city("copenhagen", 2, "Nyhavn", T("Copenhagen", "Köpenhamn", "Copenhague"), [0.3, 0.5]),
    city("havana", 3, "Havana", T("Havana", "Havanna", "La Habana"), [0.65, 0.55]),
    city("buenos-aires", 2, "Buenos_Aires", same("Buenos Aires"), [0.85, 0.4]),
    city("moscow", 1, "Saint_Basil's_Cathedral", T("Moscow", "Moskva", "Moscú"), [0.5, 0.4]),
    city("athens", 2, "Acropolis_of_Athens", T("Athens", "Aten", "Atenas"), [0.55, 0.35]),
    city("florence", 2, "Florence", T("Florence", "Florens", "Florencia"), [0.62, 0.62]),
    city("kyoto", 3, "Kyoto", T("Kyoto", "Kyoto", "Kioto"), [0.6, 0.45]),
    city("chicago", 2, "Chicago", same("Chicago"), [0.5, 0.4]),
    city("gothenburg", 2, "Gothenburg", T("Gothenburg", "Göteborg", "Gotemburgo"), [0.4, 0.3]),
    city("budapest", 2, "Hungarian_Parliament_Building", same("Budapest"), [0.5, 0.45]),
    city("berlin", 1, "Brandenburg_Gate", T("Berlin", "Berlin", "Berlín"), [0.5, 0.3]),
    city("reykjavik", 2, "Hallgrímskirkja", T("Reykjavík", "Reykjavik", "Reikiavik"), [0.4, 0.35]),
    city("agra", 2, "Taj_Mahal", same("Agra"), [0.5, 0.45],
      { note: T("The Taj Mahal is in Agra, about 200 km from Delhi.", "Taj Mahal ligger i Agra, ungefär 20 mil från Delhi.", "El Taj Mahal está en Agra, a unos 200 km de Delhi.") }),
    city("guadalajara", 3, "Guadalajara", same("Guadalajara"), [0.6, 0.5])
  );
})();
