// Le premier nombre est celui imprimé sur la fiche. La position dans chaque
// liste correspond exactement à la page physique du fichier PDF fourni.
const titresParPdf = [
`1 Documents du pilote et de l’aéronef
2 Règles de vol VFR
3 Espaces aériens
4 Altitudes, niveaux et calages
5 Priorités et règles de circulation
6 Aérodrome, piste et signalisation
7 Services ATS et fréquences
8 Phraséologie de base
9 Préparation du vol
10 Responsabilités du pilote et culture de sécurité
11 Instruments de vol de base
14 Masse et centrage
16 Navigation à l’estime et repères visuels
17 Cartes aéronautiques et symboles
13 Vent, turbulence et cisaillement
18 Radio, transpondeur et équipements
19 Facteurs humains et sécurité
12 Météorologie de base
20 Procédures anormales et urgences
15 Performances au décollage et à l’atterrissage`,
`21 Moteur à pistons et hélice
22 Circuit carburant et alimentation moteur
23 Circuit électrique et équipements essentiels
24 Commandes de vol et axes de l’aéronef
25 Portance, traînée et les quatre forces
26 Décrochage et vrille
27 Virages, inclinaison et facteur de charge
28 Volets, compensateur et configurations
29 Instruments moteur et surveillance
30 Aides radio à la navigation et GNSS
31 Visite prévol et inspection extérieure
32 Mise en route, roulage et essais moteur
33 Décollage et montée initiale
34 Tour de piste et intégration
35 Approche stabilisée et atterrissage
36 Remise de gaz et atterrissage interrompu
37 Terrain non contrôlé et auto-information
38 Vent de travers au décollage et à l’atterrissage
39 Passagers, briefing et sécurité en cabine
40 Prise de décision aéronautique et gestion des risques`,
`47 Transit VFR et pénétration d’espaces contrôlés
43 Altimétrie, QNH, QFE et niveaux de vol
41 Espaces aériens et classes
46 Départ VFR d’un aérodrome contrôlé
42 Services ATS et organismes
44 Minima VMC et règles VFR
49 VAC, AIP, SUP AIP et NOTAM
45 Phraséologie radio VFR : les bases
50 Plan de vol VFR, log et déroutement
48 Arrivée VFR et intégration sur aérodrome contrôlé
51 Masses d’air, fronts et types de nuages
52 Pression atmosphérique, isobares et formation du vent
53 Brouillard, brume et visibilité en VFR
54 Orages, cumulonimbus et phénomènes dangereux
55 Turbulence, cisaillement du vent et rafales
56 METAR : structure, codes et lecture rapide
57 TAF : prévisions, groupes et interprétation
58 Préparation météo complète d’un vol VFR
59 Masse et centrage : principes et calcul pratique
60 Performances au décollage et à l’atterrissage`,
`51 Masses d’air, fronts et types de nuages
52 Pression atmosphérique, isobares et formation du vent
53 Brouillard, brume et visibilité en VFR
54 Orages, cumulonimbus et phénomènes dangereux
55 Turbulence, cisaillement du vent et rafales
56 METAR : structure, codes et lecture rapide
57 TAF : prévisions, groupes et interprétation
58 Préparation météo complète d’un vol VFR
59 Masse et centrage : principes et calcul pratique
60 Performances au décollage et à l’atterrissage
61 VOR, DME et radiales
62 GPS, carte mobile et conscience de la situation
63 Cap, route, dérive et correction de vent
64 Navigation estimée, journal de navigation et recalage
65 Panne radio en VFR
66 Panne moteur après décollage
67 Panne moteur en campagne et atterrissage forcé
68 Incendie, fumée et évacuation d’urgence
69 Pitot, statique et pannes d’instruments
70 Givrage, contamination et décision de renoncer`,
`71 Transpondeur, modes A/C/S et codes d’urgence
72 Zones P, R, D, TMZ et RMZ
73 Facteurs humains, fatigue et charge de travail
74 Désorientation spatiale et illusions visuelles
75 Circuit d’aérodrome non contrôlé et auto-information
76 Vent de travers : décollage et atterrissage
77 Turbulence de sillage et séparation
78 Prévention des collisions et balayage visuel
79 Prise de décision aéronautique et gestion du risque
80 Vol en montagne, relief et sécurité
81 Gestion du carburant, autonomie et réserves VFR
82 Visite prévol : inspection extérieure et intérieure
83 Mise en route, roulage et point fixe
84 Aérodrome contrôlé : intégration, circuit et départ
85 Remise de gaz et approche interrompue
86 Lire une carte VAC, l’AIP et la carte OACI
87 NOTAM, SUP AIP et information prévol
88 Sécurité piste, circulation au sol et incursions
89 Passagers, briefing sécurité et responsabilité du commandant de bord
90 Organiser un vol réussi : synthèse pilote privé`,
`100 Progression pilote, entraînement et sécurité continue
97 Mayday, Pan Pan et phraséologie d’urgence
93 Performances au décollage
94 Performances à l’atterrissage
92 Choix de piste, QFU et composante de vent
96 Panne électrique, alternateur et batterie
95 Montée, descente et gestion des paliers
99 Surveillance moteur et paramètres en vol
91 QNH, QFE, calage altimétrique et niveaux de vol
98 Orages, CB et évitement météo`,
`101 Types d’aérodromes et leurs caractéristiques
102 Services ATS, AFIS et auto-information
103 Fréquences radio et écoute en tour de piste
104 Intégration en circuit d’aérodrome non contrôlé
105 Lire une carte VAC d’aérodrome
106 Piste, QFU, balisage et marquages au sol
107 NOTAM, horaires et informations prévol
108 Choisir un aérodrome de dégagement
109 Particularités de terrain : herbe, pente, longueur et obstacles
110 Choisir, préparer et utiliser un aérodrome
111 Préparation d’un vol VFR
112 Calculer cap, dérive, temps et vitesse sol
113 Carburant, autonomie et réserves
114 Journal de navigation et points tournants
115 Navigation visuelle à l’estime
116 Utiliser le VOR et le DME en VFR
117 GPS / GNSS en navigation VFR
118 Déroutement et aérodrome de dégagement en vol
119 Se recaler en vol et retrouver sa position
120 Conduire une navigation VFR`,
`1 Guide pratique METAR & TAF
4 Codes et phénomènes météo fréquents
6 Comprendre la structure d’un TAF
2 Décoder le vent et la visibilité
8 Analyser un TAF pour la décision VFR
10 Synthèse finale : briefing météo METAR & TAF
5 Exemple complet de METAR commenté
3 Nuages, plafond, température et QNH
7 TAF : groupes, tendances et évolutions
9 Croiser METAR et TAF`
];

// Titre, thème, numéro du PDF et intervalle de pages inclusif.
const parcours = [
 ['Les règles du vol à vue','Réglementation',1,1,10],
 ['Les fondamentaux du pilote','Pilotage',1,11,20],
 ['L’avion et les phases du vol','Technique',2,1,20],
 ['Espace aérien et météo VFR','Préparation',3,1,20],
 ['Navigation et situations dégradées','Navigation',4,1,20],
 ['Facteurs humains et sécurité du vol','Sécurité',5,1,20],
 ['Performances et suivi du vol','Performances',6,1,10],
 ['Choisir et utiliser un aérodrome','Aérodromes',7,1,10],
 ['Conduire une navigation VFR','Navigation',7,11,20],
 ['Guide pratique METAR & TAF','Bonus météo',8,1,10]
];

// Fiche imprimée | question | bonne réponse | deux distracteurs | explication.
const quizParModule = [
`1|Quel document établit l’identité administrative de l’avion ?|Le certificat d’immatriculation|Le certificat médical|Le carnet de vol du pilote|Le certificat d’immatriculation identifie l’aéronef et son immatriculation.
2|Que signifie VFR ?|Règles de vol à vue|Règles de vol aux instruments|Service de contrôle régional|VFR désigne les règles de vol à vue.
4|Quel instrument utilise un calage de pression pour indiquer une altitude ?|L’altimètre|Le tachymètre|Le compas|L’altimètre barométrique utilise la pression statique et le calage choisi.
8|Pourquoi employer une phraséologie commune ?|Pour réduire les ambiguïtés radio|Pour mesurer la portée d’une antenne|Pour identifier les nuages|Un vocabulaire partagé facilite la compréhension des messages.
9|Quel élément fait partie de la préparation du vol ?|L’étude de la météo et de la route|La seule couleur du fuselage|Le nombre de pages du carnet|La préparation rapproche la route prévue des conditions et des informations disponibles.`,
`11|Quel instrument indique le taux de montée ou de descente ?|Le variomètre|L’anémomètre|Le compas|Le variomètre indique une vitesse verticale.
14|Que décrit le centrage ?|La position du centre de gravité|La direction du vent|La position de la piste|La répartition des masses détermine la position du centre de gravité.
16|À quoi sert un repère visuel identifié au sol ?|À vérifier la position estimée|À mesurer la pression d’huile|À déterminer la masse|Un repère reconnu sur la carte permet de comparer position observée et estimée.
13|Que désigne un cisaillement du vent ?|Une variation du vent sur une courte distance|Une couche de brouillard uniforme|Une absence de vent|Le cisaillement correspond à une variation de vitesse ou de direction du vent dans l’espace.
19|Quel effet la fatigue peut-elle avoir ?|Une baisse de vigilance|Une hausse de la visibilité|Une modification du centrage|La fatigue réduit les ressources disponibles pour surveiller et décider.`,
`21|Quel est le rôle de l’hélice ?|Transformer la puissance mécanique en traction|Mesurer le vent|Indiquer le cap|Le moteur entraîne l’hélice qui produit une force propulsive.
24|Autour de quel axe se produit le roulis ?|L’axe longitudinal|L’axe vertical|L’axe transversal|Le roulis est une rotation autour de l’axe longitudinal de l’avion.
25|Quelle force s’oppose au mouvement dans l’air ?|La traînée|La portance|Le poids dans tous les cas|La traînée est dirigée à l’opposé du déplacement relatif à l’air.
29|Que mesure un tachymètre moteur ?|Un régime de rotation|Une pression d’huile|Une température d’échappement|Le régime est exprimé en tours par minute.
39|Quel sujet appartient au briefing des passagers ?|L’utilisation des ceintures|Le calcul des radiales VOR|La codification des fronts|Le briefing présente les équipements et consignes de sécurité en cabine.`,
`42|Quel organisme est associé au contrôle d’approche ?|APP|TWR|ACC|APP désigne l’approche, TWR la tour et ACC le centre de contrôle régional.
45|Que permet l’indicatif dans un message radio ?|D’identifier le correspondant|De mesurer la visibilité|De déterminer la masse|L’indicatif indique à qui s’adresse le message ou qui l’émet.
49|Quel document rassemble les informations aéronautiques durables d’un État ?|L’AIP|Le METAR|Le TAF|L’AIP est la publication d’information aéronautique.
52|Que relie une isobare sur une carte météo ?|Des points de même pression|Des points de même altitude|Des points de même température|Une isobare relie les points ayant la même pression.
59|Deux chargements ont la même masse. Quel paramètre peut encore différer ?|Le centrage|L’immatriculation|L’envergure|La répartition du chargement peut déplacer le centre de gravité.`,
`51|Qu’est-ce qu’un front météorologique ?|Une zone de transition entre deux masses d’air|Une ligne de même pression|Un axe de piste|Un front sépare des masses d’air aux caractéristiques différentes.
53|Quel phénomène réduit la visibilité près du sol ?|Le brouillard|La déclinaison magnétique|La dérive|Le brouillard réduit la visibilité par des gouttelettes ou cristaux en suspension.
61|Quelle grandeur fournit le DME ?|Une distance oblique à la station|Un cap magnétique|Une température|Le DME mesure la distance oblique entre l’aéronef et la station.
63|Que décrit la route suivie ?|La direction du déplacement au sol|La direction du nez uniquement|La position du centre de gravité|Sous l’effet du vent, le cap et la route au sol peuvent différer.
69|Quelle pression est recueillie par le tube de Pitot ?|La pression totale|La pression d’huile|La pression de carburant|Le circuit anémométrique compare la pression totale à la pression statique.`,
`73|Que désigne la charge de travail ?|Les ressources mobilisées par les tâches à accomplir|La masse des bagages|La quantité de carburant|Une accumulation de tâches peut dépasser les capacités d’attention.
74|Quel piège correspond à une illusion visuelle ?|Une perception trompeuse de la situation|Une fuite hydraulique|Une panne de batterie|Les repères visuels peuvent conduire à une interprétation erronée.
77|Quel phénomène persiste dans le sillage d’une aile portante ?|Des tourbillons|Un front chaud|Une onde radio|La production de portance s’accompagne de tourbillons de sillage.
78|Quel est le but du balayage visuel extérieur ?|Détecter les autres aéronefs|Régler le QNH|Calculer l’autonomie|Le balayage visuel contribue à la détection du trafic.
81|Que représente l’autonomie en carburant ?|Une durée de vol disponible|Une vitesse sol|Une altitude maximale|L’autonomie relie carburant utilisable et consommation.`,
`92|Que représente la composante de vent de travers ?|La part du vent perpendiculaire à l’axe de piste|La part du vent parallèle à l’axe|La vitesse verticale de l’avion|La décomposition distingue les composantes longitudinale et transversale.
93|Où trouver les performances propres à un modèle d’avion ?|Dans son manuel de vol|Dans une carte VAC seule|Dans un message radio de position|Le manuel de vol fournit les données et les conditions applicables à l’appareil.
94|Quelle caractéristique de la piste influence la distance d’atterrissage ?|L’état de sa surface|Le nom de la commune|La couleur de la tour|L’état de surface influe sur le freinage et la distance nécessaire.
96|Quel composant stocke de l’énergie électrique ?|La batterie|L’altimètre|La prise statique|La batterie constitue une réserve d’énergie électrique.
100|À quoi sert un débriefing après le vol ?|Identifier les acquis et les points à travailler|Calculer la pression atmosphérique|Changer l’immatriculation|Le retour sur l’expérience guide la prochaine séance d’entraînement.`,
`102|Quel service fournit l’AFIS ?|Le service d’information de vol d’aérodrome|Le contrôle régional|La maintenance de piste|L’AFIS fournit des informations aux équipages sur l’aérodrome et ses abords.
105|Quelle carte décrit l’environnement de l’approche à vue d’un aérodrome ?|La carte VAC|Une carte d’isobares|Une carte des fuseaux horaires|La VAC rassemble les éléments utiles à l’approche et à l’utilisation à vue du terrain.
106|À quoi se rapporte le QFU ?|À l’orientation magnétique de la piste|Au niveau de carburant|À la température de piste|Le QFU indique l’orientation magnétique de la piste dans le sens d’utilisation.
107|Où vérifier une fermeture temporaire publiée ?|Dans les NOTAM pertinents|Dans le carnet moteur|Sur le seul indicateur de cap|Les NOTAM diffusent notamment des modifications temporaires importantes.
109|Quel ensemble décrit des particularités de terrain ?|Pente, revêtement, longueur et obstacles|Pression d’huile et régime|Masse à vide et centrage|Ces caractéristiques entrent dans l’étude de l’adéquation du terrain.`,
`112|Pour une distance donnée, quelle vitesse détermine le temps de parcours au sol ?|La vitesse sol|La vitesse verticale|La vitesse de rotation de l’hélice|Le temps de parcours est la distance divisée par la vitesse sol avec des unités cohérentes.
113|Quelle donnée relie carburant utilisable et autonomie ?|La consommation horaire|La latitude|Le QFU|À consommation donnée, la quantité utilisable permet d’estimer une durée.
114|À quoi sert le journal de navigation ?|À suivre les étapes, les repères et les temps|À certifier la navigabilité|À mesurer le vent directement|Le journal organise les données prévues et le suivi de la progression.
115|Comment vérifier une position estimée en navigation visuelle ?|Comparer la carte aux repères identifiés|Lire uniquement le compte-tours|Observer uniquement l’horloge|Des repères reconnus permettent de confronter estimation et position observée.
118|Qu’est-ce qu’un déroutement ?|Une modification du trajet vers une destination de remplacement|Un réglage du compas|Un changement de fréquence seul|Le déroutement adapte la navigation à une solution de repli.`,
`1|Quelle est la différence entre un METAR et un TAF ?|Observation et prévision respectivement|Deux observations successives|Deux cartes de pression|Le METAR décrit des conditions observées, le TAF des conditions prévues.
2|Dans le groupe 23012KT, que signifie 12KT ?|Un vent de 12 nœuds|Une visibilité de 12 kilomètres|Une température de 12 degrés|KT indique les nœuds. Le nombre qui précède donne ici la vitesse du vent.
3|Dans un METAR, que représente Q1016 ?|Un QNH de 1 016 hPa|Une visibilité de 1 016 mètres|Une base nuageuse de 1 016 pieds|Le groupe Q suivi de quatre chiffres indique le QNH en hectopascals.
7|Dans un TAF, quelle évolution annonce TEMPO ?|Des fluctuations temporaires|Une observation passée|Une nouvelle piste en service|TEMPO introduit des conditions temporaires pendant une période définie.
9|Pourquoi comparer un METAR récent au TAF correspondant ?|Pour confronter les conditions observées à la prévision|Pour calculer le centrage|Pour identifier l’immatriculation|La comparaison porte sur le même lieu et la période pertinente afin de suivre l’évolution météo.`
];

window.PLAN_DE_VOL = {
  version: 'bibliotheque-v1',
  modules: parcours.map(([title, theme, pdf, first, last], index) => {
    const sections = titresParPdf[pdf - 1].split('\n').map((entry, i) => {
      const space = entry.indexOf(' ');
      return { number: Number(entry.slice(0, space)), title: entry.slice(space + 1), page: i + 1 };
    }).slice(first - 1, last).sort((a, b) => a.number - b.number);
    const questions = quizParModule[index].split('\n').map((entry, i) => {
      const [source, prompt, right, wrong1, wrong2, why] = entry.split('|');
      return { id: 'q' + (i + 1), prompt, options: [right, wrong1, wrong2], correct: 0,
        justification: why + ' (Fiche ' + source + ', p. ' + sections.find(s => s.number === Number(source)).page + ' du PDF.)' };
    });
    return { id: 'm' + (index + 1), title, theme, pdf, first, last, sections, questions, bonus: pdf === 8 };
  })
};
