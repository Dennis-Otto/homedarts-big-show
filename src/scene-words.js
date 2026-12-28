/*
 * What the big surprises say, in the words of HomeDarts: a scene in the hall tells the same joke as the drawing of the card. Each is
 * in English, German, Spanish, French and Dutch, and "|" begins a new line.
 */
const WORDS = {
  // crack
  crack_1: ["Good as new.", "Geht noch.", "Como nuevo.", "Comme neuf.", "Kan nog net."],
  crack_2: ["Still good.", "Geht immer noch.", "Aún aguanta.", "Ça tient encore.", "Kan nog steeds."],
  crack_3: [
    "No picture.|No sound.|No points.",
    "Kein Bild.|Kein Ton.|Kein Treffer.",
    "Sin imagen.|Sin sonido.|Sin puntos.",
    "Pas d’image.|Pas de son.|Pas de points.",
    "Geen beeld.|Geen geluid.|Geen punten.",
  ],
  // search
  search_missing: ["MISSING", "VERMISST", "SE BUSCAN", "DISPARUES", "VERMIST"],
  search_poster_1: ["Last seen:|nowhere near.", "Zuletzt gesehen:|daneben.", "Última pista:|fuera.", "Dernière trace :|à côté.", "Laatst gezien:|ernaast."],
  search_poster_2: [
    "Still missing.|Reward: 1 cookie",
    "Immer noch weg.|Finderlohn: Keks",
    "Aún sin rastro.|Premio: galleta.",
    "Toujours rien.|Prime : biscuit.",
    "Nog steeds weg.|Beloning: koekje",
  ],
  search_poster_3: [
    "The big search.|Everybody helps.",
    "Große Suche.|Alle helfen mit.",
    "Gran búsqueda.|Ayudan todos.",
    "Grande battue.|Tous ensemble.",
    "Grote zoekactie.|Iedereen helpt.",
  ],
  search_1: ["Go fish!", "Mau-Mau!", "¡Última carta!", "Bataille !", "Laatste kaart!"],
  search_2: ["We live|here now.", "Wir wohnen|jetzt hier.", "Ahora vivimos|aquí.", "On habite ici,|maintenant.", "Wij wonen|nu hier."],
  search_3: ["Who are we|looking for?", "Wen suchen wir|eigentlich?", "¿Y a quién|buscamos?", "Au fait,|on cherche qui ?", "Wie zoeken we|eigenlijk?"],
  // tumbleweed
  tumbleweed: ["180|{left} miles", "180|noch {left} km", "180|faltan {left} km", "180|encore {left} km", "180|nog {left} km"],
  // hundred
  hundred_1: ["* felt like it", "* gefühlt", "* o eso parecía", "* ressenti", "* gevoelsmatig"],
  hundred_2: ["** felt even more like it", "** noch mehr gefühlt", "** ahora más todavía", "** très, très ressenti", "** nog meer gevoeld"],
  hundred_3: ["*** getting closer", "*** langsam wird es echt", "*** ya casi, casi", "*** ça se rapproche", "*** het begint erop te lijken"],
  hundred_best: ["Your best so far!", "Dein Bester bis jetzt!", "¡Tu mejor turno!", "Ta meilleure volée !", "Jouw beste tot nu toe!"],
  // news
  news_title: ["BREAKING NEWS", "EILMELDUNG", "ÚLTIMA HORA", "FLASH SPÉCIAL", "EXTRA NIEUWS"],
  news_who: ["Somebody", "Jemand", "Alguien", "Quelqu’un", "Iemand"],
  news_T: ["treble {n}", "Triple-{n}", "triple {n}", "triple {n}", "triple {n}"],
  news_D: ["double {n}", "Doppel-{n}", "doble {n}", "double {n}", "dubbel {n}"],
  news_B: ["bullseye", "Bullseye", "bull", "bull", "bull"],
  news_head_1: ["{name} hits it!", "{name} trifft!", "¡{name} acierta!", "{name} touche !", "{name} raakt iets!"],
  news_head_2: ["{name} did it again!", "{name} trifft schon wieder!", "¡{name} acierta otra vez!", "{name} récidive !", "{name} raakt wéér iets!"],
  news_head_3: ["{name} can’t stop!", "{name} hört nicht auf!", "¡{name} no para!", "{name} ne s’arrête plus !", "{name} is niet te stoppen!"],
  news_end_1: ["Police investigate.", "Polizei ermittelt.", "La policía investiga.", "La police enquête.", "Politie onderzoekt."],
  news_end_2: [
    "Witness: “I saw it all.”",
    "Zeuge: „Ich hing nur da.“",
    "Testigo: «Lo vi todo.»",
    "Témoin : « J’ai tout vu. »",
    "Getuige: ‘Ik hing daar maar.’",
  ],
  news_end_3: ["Reporter under arrest.", "Reporter auch verhaftet.", "Reportero detenido.", "Le reporter est arrêté.", "Verslaggever ook opgepakt."],
  news_tape: ["DO NOT CROSS", "BITTE NICHT BETRETEN", "NO PASAR", "NE PAS FRANCHIR", "NIET BETREDEN"],
  news_1: ["Neighbours in shock", "Nachbarn unter Schock", "Vecinos en shock", "Voisins sous le choc", "Buren in shock"],
  news_2: ["Experts call it luck", "Experten: „Zufall“", "Expertos: «Pura suerte»", "Experts : « Un hasard »", "Experts: ‘Toeval’"],
  news_3: ["Wall sighs with relief", "Wand atmet auf", "La pared respira", "Le mur respire", "Muur haalt opgelucht adem"],
  // doors
  doors_busy: ["Occupied!", "Besetzt!", "¡Ocupado!", "Occupé !", "Bezet!"],
  doors_sleeps: ["Shhh!", "Pssst!", "¡Chsss!", "Chuuut !", "Ssst!"],
  doors_here: ["Over here!", "Hier drüben!", "¡Aquí, aquí!", "Par ici !", "Hierzo!"],
  doors_gone: ["Moved.|Too quiet here.", "Umgezogen.|Kam nie wer.", "Me mudé.|Nadie venía.", "Déménagé.|Trop calme.", "Verhuisd.|Kwam nooit wie."],
  // ambulance
  ambulance_van: ["DART RESCUE", "DART-RETTUNG", "SOS DARDOS", "SOS FLÉCHETTES", "DARTREDDING"],
  ambulance_house: ["DART CLINIC", "DART-KLINIK", "CLÍNICA DE DARDOS", "CLINIQUE À FLÉCHETTES", "DARTKLINIEK"],
  ambulance_1: [
    "Diagnosis:|the dart is sulking.",
    "Diagnose:|Dart beleidigt.",
    "Diagnóstico:|dardo ofendido.",
    "Diagnostic :|fléchette vexée.",
    "Diagnose:|pijl beledigd.",
  ],
  ambulance_2: [
    "Second opinion:|still sulking.",
    "Zweite Meinung:|immer noch beleidigt.",
    "Segunda opinión:|sigue ofendido.",
    "Deuxième avis :|toujours vexée.",
    "Second opinion:|nog steeds beledigd.",
  ],
  ambulance_3: ["Final report:|cured!", "Abschlussbericht:|geheilt!", "Informe final:|¡curado!", "Bilan final :|guérie !", "Eindverslag:|genezen!"],
  ambulance_cup: ["For very|brave throwing", "Für tapferes|Werfen", "Al dardo|más valiente", "Pour lancer|courageux", "Voor dapper|gooien"],
  // slide
  slide_1: [
    "It’s all downhill|from here.",
    "Ab hier|geht’s bergab.",
    "A partir de aquí,|cuesta abajo.",
    "À partir d’ici,|ça descend.",
    "Vanaf hier|gaat het bergaf.",
  ],
  slide_2: [
    "Still going down.|Now wetter.",
    "Weiter bergab.|Jetzt mit Wasser.",
    "Sigue bajando.|Ahora, mojado.",
    "Ça descend encore.|Mais mouillé.",
    "Nog steeds bergaf.|Nu met water.",
  ],
  slide_3: [
    "Distance: 0|Style: 10",
    "Weite: 0,0 Meter.|Haltung: sehr gut.",
    "Distancia: cero.|Estilo: divino.",
    "Distance : zéro.|Style : parfait.",
    "Afstand: nul.|Stijl: prachtig.",
  ],
  // tightrope
  tightrope_snap: ["SNAP!", "SCHNAPP!", "¡ÑAM!", "CLAC !", "HAP!"],
  tightrope_1: ["Fine. Then|the salad.", "Dann eben|Salat.", "Pues nada,|ensalada.", "Bon, alors|une salade.", "Dan maar|een salade."],
  tightrope_2: ["After you.", "Nach dir.", "Tú primero.", "Après toi.", "Na jou."],
  tightrope_2_too: ["No, no,|after you.", "Nein, nein,|nach dir.", "No, no,|tú primero.", "Non, non,|après toi.", "Nee, nee,|na jou."],
  tightrope_3: ["Kitchen|closed.", "Küche|geschlossen.", "Cocina|cerrada.", "Cuisine|fermée.", "Keuken|gesloten."],
  tightrope_menu: ["Today: last life", "Heute: letztes Leben", "Hoy: la última vida", "Ce soir : dernière vie", "Vandaag: laatste leven"],
  // breakfast
  breakfast_1: [
    "Ordered: 180.|Delivered: 26.",
    "Bestellt: 180.|Geliefert: 26.",
    "Pedido: 180.|Servido: 26.",
    "Commandé : 180.|Servi : 26.",
    "Besteld: 180.|Geleverd: 26.",
  ],
  breakfast_2: ["The usual?", "Das Übliche?", "¿Lo de siempre?", "Comme d’habitude ?", "Zoals altijd?"],
  breakfast_3: ["Only 26|per person, please.", "Bitte nur 26|pro Person.", "Solo 26|por persona.", "26 par personne,|pas plus.", "Maar 26|per persoon, graag."],
  // overtake
  overtake_1: ["3 miles an hour.|Good enough.", "Tempo 3.|Reicht.", "A 3 por hora.|Suficiente.", "3 à l’heure.|Ça suffit.", "3 per uur.|Genoeg."],
  overtake_2: ["With the turbo:|4 miles an hour.", "Mit Turbo:|Tempo 4.", "Con turbo:|a 4 por hora.", "Avec le turbo :|4 à l’heure.", "Met turbo:|4 per uur."],
  overtake_3: ["Won|by an eye.", "Gewonnen um|eine Augenlänge.", "¡Ganado|por un ojo!", "Gagné|d’un œil.", "Gewonnen met|één ooglengte."],
  // terminal
  terminal_card: ["Your card,|please!", "Karte,|bitte!", "¡Tarjeta,|por favor!", "Votre|carte !", "Uw kaart,|graag!"],
  terminal_checks: ["Just a|moment …", "Wird|geprüft …", "Un|momento …", "Je|vérifie …", "Even|kijken …"],
  terminal_1: [
    "DECLINED.|Too many|points.",
    "ABGELEHNT.|Zu viele|Punkte.",
    "DENEGADA.|Demasiados|puntos.",
    "REFUSÉE.|Trop de|points.",
    "GEWEIGERD.|Te veel|punten.",
  ],
  terminal_2: ["Too much.|But|tasty!", "Zu viel.|Aber|lecker!", "Te pasas.|Pero|¡qué rico!", "C’est trop.|Mais|miam !", "Te veel.|Maar wel|lekker!"],
  terminal_prints: ["Printing …", "Drucke …", "Imprimo …", "J’imprime …", "Ik print …"],
  terminal_bye: ["Come back|soon!", "Komm bald|wieder!", "¡Vuelve|pronto!", "Reviens|vite !", "Kom snel|terug!"],
  terminal_3: [
    "RECEIPT|1st dart|too much|2nd dart|cancelled|3rd dart|cancelled|Way there|0|Way back|0|Applause|0|TOTAL|0|Thank you!",
    "KASSENBON|1. Dart|zu viel|2. Dart|entfällt|3. Dart|entfällt|Hinweg|0|Rückweg|0|Applaus|0|SUMME|0|Vielen Dank!",
    "RECIBO|Dardo 1|de más|Dardo 2|anulado|Dardo 3|anulado|Ida|0|Vuelta|0|Aplausos|0|TOTAL|0|¡Gracias!",
    "TICKET|1re fléchette|trop|2e fléchette|annulée|3e fléchette|annulée|Aller|0|Retour|0|Bravos|0|TOTAL|0|Merci !",
    "KASSABON|1e pijl|te veel|2e pijl|vervalt|3e pijl|vervalt|Heenweg|0|Terugweg|0|Applaus|0|TOTAAL|0|Bedankt!",
  ],
  // flood
  flood_1: ["Too deep|for me.", "Mir ist das|zu tief.", "Esto me|cubre.", "Trop profond|pour moi.", "Te diep|voor mij."],
  flood_2: ["Quack.", "Quak.", "Cuac.", "Coin.", "Kwak."],
  flood_2_too: [
    "That means:|too much|again.",
    "Das heißt:|schon wieder|zu viel.",
    "Traducción:|otra vez|de más.",
    "Traduction :|encore|trop.",
    "Vertaling:|alweer|te veel.",
  ],
  flood_3: ["Looking for points …", "Suche Punkte …", "Buscando puntos …", "Cherche points …", "Zoekt punten …"],
  flood_3_none: ["None found.", "Keine gefunden.", "Ninguno.", "Aucun.", "Niets gevonden."],
  // phoenix
  phoenix_1: ["A phoenix.|Nearly.", "Ein Phönix.|Fast.", "Un fénix.|Casi.", "Un phénix.|Presque.", "Een feniks.|Bijna."],
  phoenix_2: ["No phoenix.|But on fire.", "Kein Phönix.|Aber on fire.", "Fénix, no.|Pero ardo.", "Pas un phénix.|Mais en feu.", "Geen feniks.|Wel on fire."],
  phoenix_3: ["Smoke alarm|works fine.", "Rauchmelder|funktioniert.", "La alarma|funciona.", "L'alarme|fonctionne.", "Rookmelder|doet het."],
  // lift
  lift_1: ["Ground floor.", "Erdgeschoss.", "Planta baja.", "Rez-de-chaussée.", "Begane grond."],
  lift_short: ["Ground fl…", "Erdge…", "Planta b…", "Rez-de-ch…", "Begane gr…"],
  lift_2: ["Basement.", "Keller.", "Sótano.", "Sous-sol.", "Kelder."],
  lift_3: ["Australia.", "Australien.", "Australia.", "Australie.", "Australië."],
  // shop
  shop_1: ["We don’t|want any.", "Wir kaufen|nichts.", "No queremos|nada.", "On n’achète|rien.", "Wij kopen|niets."],
  shop_2: ["The pizza, yes.|You, no.", "Die Pizza ja.|Du nicht.", "La pizza, sí.|Tú, no.", "La pizza, oui.|Toi, non.", "De pizza wel.|Jij niet."],
  shop_3: ["Way out:|the window.", "Ausgang:|Fenster.", "Salida:|la ventana.", "Sortie :|la fenêtre.", "Uitgang:|het raam."],
  // bonus
  bonus_1: ["Every tenth one|is free.", "Der zehnte Einser|ist gratis.", "El décimo uno,|gratis.", "Le dixième 1|est offert.", "De tiende één|is gratis."],
  bonus_2: ["The usual?", "Das Übliche?", "¿Lo de siempre?", "Comme|d’habitude ?", "Zoals altijd?"],
  bonus_3: ["Customer|of the month.", "Kunde|des Monats.", "Cliente|del mes.", "Client|du mois.", "Klant|van de maand."],
  // snores
  snores_1: ["Please do|not wake.", "Bitte nicht|wecken.", "No despertar,|por favor.", "Ne pas|réveiller.", "Niet wakker|maken."],
  snores_2: ["Five more|minutes.", "Noch fünf|Minuten.", "Cinco|minutos más.", "Encore cinq|minutes.", "Nog vijf|minuten."],
  snores_3: ["Good night.", "Gute Nacht.", "Buenas noches.", "Bonne nuit.", "Welterusten."],
  // cobwebs
  cobwebs_1: ["Still alive.", "Er lebt noch.", "Sigue vivo.", "Toujours en vie.", "Hij leeft nog."],
  cobwebs_2: ["No rush.", "Keine Eile.", "Sin prisa.", "Rien ne presse.", "Geen haast."],
  cobwebs_3: ["I think …|now.", "Ich glaube …|jetzt.", "Creo que …|ya.", "Je crois …|que là.", "Volgens mij …|nu."],
  // video
  var_title: ["VAR CHECK", "VAR PRÜFT", "REVISIÓN VAR", "VAR EN COURS", "VAR KIJKT"],
  var_no_1: ["NO HIT", "KEIN TREFFER", "NO ENTRA", "PAS DEDANS", "NIET RAAK"],
  var_no_2: ["STILL NO HIT", "IMMER NOCH NICHT", "SIGUE SIN ENTRAR", "TOUJOURS PAS", "NOG STEEDS NIET"],
  var_no_3: ["THE WIRE SAYS NO", "DER DRAHT SAGT NEIN", "EL ALAMBRE DICE NO", "LE FIL DIT NON", "DE DRAAD ZEGT NEE"],
  var_why_1: ["By a wire.", "Um einen Draht.", "Por un alambre.", "À un fil près.", "Op een draadje na."],
  var_why_2: ["Not even in slow motion.", "Auch in Zeitlupe nicht.", "Ni a cámara lenta.", "Même au ralenti.", "Ook niet in slow motion."],
  var_why_3: ["It was there.", "Er war dabei.", "Estaba allí.", "Il était là.", "Die was erbij."],
  // chair
  chair_sign: ["{n} ahead", "{n} voraus", "{n} de ventaja", "{n} d’avance", "{n} voor"],
  chair_1: [
    "Wake me when|you catch up.",
    "Weckt mich, wenn|ihr so weit seid.",
    "Despertadme cuando|lleguéis hasta aquí.",
    "Réveillez-moi quand|vous serez là.",
    "Maak me wakker|als jullie er zijn.",
  ],
  chair_2: [
    "Anybody still|back there?",
    "Ist da hinten|noch jemand?",
    "¿Queda alguien|ahí atrás?",
    "Il y a encore|quelqu’un derrière ?",
    "Is daar achter|nog iemand?",
  ],
  chair_3: ["Just five more|minutes …", "Nur noch|fünf Minuten …", "Cinco minutitos|más…", "Encore cinq|petites minutes…", "Nog vijf|minuutjes …"],
  // notice
  notice_letter: ["NOTICE", "KÜNDIGUNG", "RENUNCIA", "DÉMISSION", "ONTSLAG"],
  notice_1: ["I quit.", "Ich kündige.", "Lo dejo.", "Je démissionne.", "Ik stop ermee."],
  notice_2: ["This time|I mean it.", "Diesmal|wirklich.", "Esta vez|va en serio.", "Cette fois,|c’est sérieux.", "Deze keer|echt."],
  notice_3: [
    "Without me, there|are only two of you.",
    "Ohne mich seid ihr|nur noch zu zweit.",
    "Sin mí, solo|quedáis dos.",
    "Sans moi, vous|n’êtes plus que deux.",
    "Zonder mij zijn|jullie met z’n tweeën.",
  ],
  // duel
  duel_1: [
    "One of you has to|hit something today.",
    "Einer muss heute|noch treffen.",
    "Hoy alguno tendrá|que acertar.",
    "Il faudra bien que|l’un de vous touche.",
    "Eén van jullie moet|vandaag nog raken.",
  ],
  duel_2: [
    "Two aim.|Nobody hits.",
    "Zwei zielen.|Keiner trifft.",
    "Dos apuntan.|Nadie acierta.",
    "Deux visent.|Personne ne touche.",
    "Twee mikken.|Niemand raakt.",
  ],
  duel_3: ["Shall we just|be friends?", "Wollen wir uns|vertragen?", "¿Y si hacemos|las paces?", "Et si on faisait|la paix ?", "Zullen we het|goedmaken?"],
  duel_bang: ["BANG", "PENG", "PUM", "PAN", "PANG"],
  // award
  award_place: ["PLACE {n} OF {n}", "PLATZ {n} VON {n}", "PUESTO {n} DE {n}", "PLACE {n} SUR {n}", "PLAATS {n} VAN {n}"],
  award_3: ["Bronze!", "Bronze!", "¡Bronce!", "Du bronze !", "Brons!"],
  award_more: ["Almost bronze!", "Fast Bronze!", "¡Casi bronce!", "Presque du bronze !", "Bijna brons!"],
  award_2nd: ["Small, but all yours.", "Klein, aber deiner.", "Pequeña, pero tuya.", "Petite, mais à toi.", "Klein, maar van jou."],
  award_3rd: ["“I’d like to thank the wall.”", "„Ich danke der Wand.“", "«Doy las gracias a la pared.»", "« Je remercie le mur. »", "‘Ik bedank de muur.’"],
};

const LANGUAGES = ["en", "de", "es", "fr", "nl"];
export const sceneWords = (language) => {
  const n = Math.max(0, LANGUAGES.indexOf(String(language).slice(0, 2)));
  return (key) => WORDS[key][n];
};
