/*
 * Which city? A satellite picture of the city (Esri World Imagery, fetched as one picture
 * for `sat: [lat, lon, km across]`). Naming it from the picture alone is worth full points;
 * the second clue shows four options (`wrong` holds the other three) for fewer points.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const CITY = T("Which city is this?", "Vilken stad är det här?", "¿Qué ciudad es esta?");
  // City names that differ between the three languages; the rest are the same everywhere.
  const NAMES = {
    "New York": T("New York", "New York", "Nueva York"), Venice: T("Venice", "Venedig", "Venecia"),
    Stockholm: T("Stockholm", "Stockholm", "Estocolmo"), "Cape Town": T("Cape Town", "Kapstaden", "Ciudad del Cabo"),
    Istanbul: T("Istanbul", "Istanbul", "Estambul"), Prague: T("Prague", "Prag", "Praga"),
    Tokyo: T("Tokyo", "Tokyo", "Tokio"), "Mexico City": T("Mexico City", "Mexico City", "Ciudad de México"),
    Paris: T("Paris", "Paris", "París"), London: T("London", "London", "Londres"),
    Sydney: T("Sydney", "Sydney", "Sídney"), Singapore: T("Singapore", "Singapore", "Singapur"),
    Rome: T("Rome", "Rom", "Roma"), Lisbon: T("Lisbon", "Lissabon", "Lisboa"),
    Edinburgh: T("Edinburgh", "Edinburgh", "Edimburgo"), Copenhagen: T("Copenhagen", "Köpenhamn", "Copenhague"),
    Havana: T("Havana", "Havanna", "La Habana"), Moscow: T("Moscow", "Moskva", "Moscú"),
    Athens: T("Athens", "Aten", "Atenas"), Florence: T("Florence", "Florens", "Florencia"),
    Kyoto: T("Kyoto", "Kyoto", "Kioto"), Gothenburg: T("Gothenburg", "Göteborg", "Gotemburgo"),
    Berlin: T("Berlin", "Berlin", "Berlín"), Reykjavík: T("Reykjavík", "Reykjavik", "Reikiavik"),
    "New Orleans": T("New Orleans", "New Orleans", "Nueva Orleans"), Seoul: T("Seoul", "Seoul", "Seúl"),
    Shanghai: T("Shanghai", "Shanghai", "Shanghái"), Osaka: T("Osaka", "Osaka", "Osaka"),
    Helsinki: T("Helsinki", "Helsingfors", "Helsinki"), Oslo: T("Oslo", "Oslo", "Oslo"),
    Vienna: T("Vienna", "Wien", "Viena"), Warsaw: T("Warsaw", "Warszawa", "Varsovia"),
    Munich: T("Munich", "München", "Múnich"), "Saint Petersburg": T("Saint Petersburg", "Sankt Petersburg", "San Petersburgo"),
    Kyiv: T("Kyiv", "Kyiv", "Kiev"), Cairo: T("Cairo", "Kairo", "El Cairo"), Seville: T("Seville", "Sevilla", "Sevilla"),
    Bruges: T("Bruges", "Brygge", "Brujas"), Hamburg: T("Hamburg", "Hamburg", "Hamburgo"),
    Dublin: T("Dublin", "Dublin", "Dublín"), Belgrade: T("Belgrade", "Belgrad", "Belgrado"),
    Kraków: T("Kraków", "Kraków", "Cracovia"), Valletta: T("Valletta", "Valletta", "La Valeta"),
    Tórshavn: T("Tórshavn", "Torshamn", "Tórshavn"), Delhi: T("Delhi", "Delhi", "Delhi"),
    Beijing: T("Beijing", "Peking", "Pekín"), "Hong Kong": T("Hong Kong", "Hongkong", "Hong Kong"),
    "Los Angeles": T("Los Angeles", "Los Angeles", "Los Ángeles"), Bogotá: T("Bogotá", "Bogotá", "Bogotá"),
    "Rio de Janeiro": same("Rio de Janeiro"), "San Juan": T("San Juan (Puerto Rico)", "San Juan (Puerto Rico)", "San Juan (Puerto Rico)"),
    "Abu Dhabi": T("Abu Dhabi", "Abu Dhabi", "Abu Dabi"), Siena: same("Siena"), Montevideo: same("Montevideo"),
  };
  const n = (s) => NAMES[s] || same(s);
  const city = (id, level, answer, sat, wrong, more = {}) =>
    ({ id: `city-${id}`, cat: "geo", type: "city", points: 2, level, prompt: CITY, answer: n(answer), sat, options: wrong.map(n), ...more });

  window.QUESTIONS.push(
    city("new-york", 1, "New York", [40.772, -73.968, 11], ["Chicago", "Boston", "Toronto"]),
    city("venice", 1, "Venice", [45.436, 12.333, 5], ["Amsterdam", "Saint Petersburg", "Copenhagen"]),
    city("rio", 2, "Rio de Janeiro", [-22.955, -43.195, 15], ["Cape Town", "Sydney", "Hong Kong"]),
    city("dubai", 1, "Dubai", [25.115, 55.135, 11], ["Doha", "Abu Dhabi", "Miami"],
      { note: T("Palm Jumeirah, an island made of sand dredged from the sea floor.", "Palm Jumeirah, en ö byggd av sand från havsbotten.", "Palm Jumeirah, una isla hecha con arena del fondo del mar.") }),
    city("stockholm", 1, "Stockholm", [59.327, 18.07, 7], ["Helsinki", "Copenhagen", "Oslo"]),
    city("guanajuato", 3, "Guanajuato", [21.017, -101.256, 3], ["Zacatecas", "Taxco", "Querétaro"]),
    city("amsterdam", 2, "Amsterdam", [52.372, 4.893, 4.5], ["Venice", "Copenhagen", "Bruges"]),
    city("cape-town", 2, "Cape Town", [-33.94, 18.43, 14], ["Rio de Janeiro", "Sydney", "Lisbon"]),
    city("istanbul", 2, "Istanbul", [41.025, 28.985, 9], ["Athens", "Cairo", "Rome"]),
    city("dubrovnik", 3, "Dubrovnik", [42.641, 18.108, 2.5], ["Valletta", "Kotor", "Split"]),
    city("visby", 2, "Visby", [57.638, 18.296, 2.5], ["Tallinn", "Kalmar", "Carcassonne"]),
    city("prague", 2, "Prague", [50.087, 14.415, 5], ["Budapest", "Vienna", "Kraków"]),
    city("barcelona", 2, "Barcelona", [41.392, 2.168, 6], ["Madrid", "Valencia", "Buenos Aires"]),
    city("tokyo", 3, "Tokyo", [35.68, 139.758, 9], ["Seoul", "Shanghai", "Osaka"]),
    city("mexico-city", 3, "Mexico City", [19.423, -99.165, 12], ["Guadalajara", "Bogotá", "Lima"]),
    city("las-vegas", 1, "Las Vegas", [36.115, -115.172, 7], ["Los Angeles", "Phoenix", "Dubai"]),
    city("paris", 1, "Paris", [48.862, 2.315, 8], ["London", "Madrid", "Vienna"]),
    city("london", 2, "London", [51.507, -0.115, 8], ["Paris", "Dublin", "Amsterdam"]),
    city("sydney", 1, "Sydney", [-33.857, 151.215, 7], ["Auckland", "Cape Town", "Vancouver"]),
    city("san-francisco", 1, "San Francisco", [37.795, -122.445, 11], ["Seattle", "Vancouver", "Los Angeles"]),
    city("singapore", 2, "Singapore", [1.284, 103.86, 5], ["Hong Kong", "Dubai", "Kuala Lumpur"]),
    city("rome", 2, "Rome", [41.897, 12.475, 5], ["Florence", "Athens", "Madrid"]),
    city("lisbon", 3, "Lisbon", [38.712, -9.145, 8], ["Porto", "Seville", "Istanbul"]),
    city("edinburgh", 3, "Edinburgh", [55.952, -3.19, 6], ["Dublin", "Glasgow", "Oslo"]),
    city("copenhagen", 3, "Copenhagen", [55.678, 12.585, 7], ["Stockholm", "Amsterdam", "Hamburg"]),
    city("havana", 3, "Havana", [23.135, -82.365, 7], ["San Juan", "Cartagena", "Santo Domingo"]),
    city("buenos-aires", 3, "Buenos Aires", [-34.6, -58.38, 10], ["Montevideo", "Santiago", "Madrid"]),
    city("moscow", 2, "Moscow", [55.752, 37.617, 7], ["Saint Petersburg", "Kyiv", "Warsaw"]),
    city("athens", 2, "Athens", [37.975, 23.73, 5], ["Rome", "Istanbul", "Cairo"]),
    city("florence", 3, "Florence", [43.771, 11.255, 3.5], ["Siena", "Bologna", "Rome"]),
    city("kyoto", 3, "Kyoto", [35.012, 135.76, 8], ["Tokyo", "Osaka", "Beijing"]),
    city("chicago", 2, "Chicago", [41.885, -87.63, 9], ["Toronto", "Cleveland", "Detroit"]),
    city("gothenburg", 3, "Gothenburg", [57.706, 11.96, 7], ["Oslo", "Malmö", "Bergen"]),
    city("budapest", 2, "Budapest", [47.51, 19.05, 7], ["Vienna", "Prague", "Belgrade"]),
    city("berlin", 3, "Berlin", [52.515, 13.385, 7], ["Munich", "Warsaw", "Vienna"]),
    city("reykjavik", 3, "Reykjavík", [64.143, -21.92, 7], ["Oslo", "Tórshavn", "Nuuk"]),
    city("agra", 3, "Agra", [27.172, 78.035, 5], ["Delhi", "Jaipur", "Mumbai"],
      { note: T("The Taj Mahal sits on the bend of the Yamuna, at the top of the picture.", "Taj Mahal ligger vid Yamunas krök, högst upp i bilden.", "El Taj Mahal está en el recodo del Yamuna, arriba en la imagen.") }),
    city("guadalajara", 3, "Guadalajara", [20.675, -103.35, 9], ["Monterrey", "Puebla", "León"]),
    city("new-orleans", 2, "New Orleans", [29.945, -90.08, 9], ["Memphis", "Houston", "Miami"])
  );
})();
