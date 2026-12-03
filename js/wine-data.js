// Shared wine knowledge for the Discover tools.
// One place to correct a fact: every Discover tool reads from WINE_DATA.
// Scales run 1 (low) to 5 (high). They describe the typical style, not every bottle.
// "tryNext" lists wines to explore if you like this one, each with a short reason.
window.WINE_DATA = {
  scales: {
    body: { label: "Body", low: "Light", high: "Full" },
    tannin: { label: "Tannin (grip)", low: "Soft", high: "Grippy" },
    acidity: { label: "Acidity (freshness)", low: "Gentle", high: "Zippy" },
    sweetness: { label: "Sweetness", low: "Dry", high: "Sweet" }
  },
  // quiz: true = shown in "If You Like This, Try That" (red and white grapes only).
  // Every grape and style is available in "Compare Two Wines".
  // Wines without a hand-written "tryNext" get their three suggestions from the
  // closest style (same colour, nearest on the four scales) when the page loads.
  groups: [
    { id: "red", label: "Reds", quiz: true },
    { id: "white", label: "Whites", quiz: true },
    { id: "other", label: "Sparkling, fortified & orange", quiz: false }
  ],
  wines: [
    {
      id: "cabernet-sauvignon", name: "Cabernet Sauvignon", group: "red",
      body: 5, tannin: 5, acidity: 3, sweetness: 1,
      flavors: ["Blackcurrant", "Cedar", "Dark chocolate"],
      where: [["California", "california.html"], ["Washington", "washington.html"], ["Australia", "australia.html"]],
      tryNext: [
        { id: "syrah", why: "Just as bold, but with more dark fruit and pepper and a little less grip." },
        { id: "touriga-nacional", why: "Portugal's bold, structured red with a similar dark, concentrated feel." },
        { id: "merlot", why: "A softer, plummier step down if Cabernet feels like a lot." }
      ]
    },
    {
      id: "pinot-noir", name: "Pinot Noir", group: "red",
      body: 2, tannin: 2, acidity: 4, sweetness: 1,
      flavors: ["Cherry", "Raspberry", "Earthy mushroom"],
      where: [["California", "california.html"], ["Germany (Spätburgunder)", "germany.html"], ["Italy (Pinot Nero)", "italy.html"], ["New Zealand", "new-zealand.html"]],
      tryNext: [
        { id: "zweigelt", why: "Austria's juicy, light red with the same cherry-bright feel." },
        { id: "mencia", why: "Light and fresh with red fruit and a savory edge, from Spain and Portugal." },
        { id: "sangiovese", why: "Still medium-bodied and food-friendly, with more acidity and a savory cherry note." }
      ]
    },
    {
      id: "syrah", name: "Syrah / Shiraz", group: "red",
      body: 4, tannin: 4, acidity: 3, sweetness: 1,
      flavors: ["Blackberry", "Black pepper", "Smoke"],
      where: [["California", "california.html"], ["Washington", "washington.html"], ["Australia (Shiraz)", "australia.html"]],
      tryNext: [
        { id: "cabernet-sauvignon", why: "The classic bold red, if you love the weight of Syrah." },
        { id: "saperavi", why: "Georgia's inky, deep red with dark fruit and a bold finish." },
        { id: "nero-davola", why: "Sicily's sunny red with ripe dark fruit and a peppery edge." }
      ]
    },
    {
      id: "merlot", name: "Merlot", group: "red",
      body: 3, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Plum", "Black cherry", "Mocha"],
      where: [["California", "california.html"], ["Washington", "washington.html"], ["Australia", "australia.html"]],
      tryNext: [
        { id: "garnacha", why: "Ripe, round and easy to drink, with strawberry and spice." },
        { id: "tempranillo", why: "Medium-bodied and smooth, especially in the Crianza style." },
        { id: "cabernet-sauvignon", why: "Step up to more structure when you want something bolder." }
      ]
    },
    {
      id: "zinfandel", name: "Zinfandel / Primitivo", group: "red",
      body: 4, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Jammy blackberry", "Baking spice", "Dried fig"],
      where: [["California (Zinfandel)", "california.html"], ["Italy (Primitivo)", "italy.html"]],
      tryNext: [
        { id: "nero-davola", why: "Ripe, sun-soaked southern Italian red with a similar generous fruit." },
        { id: "garnacha", why: "Warm, juicy and spicy, with a softer touch." },
        { id: "syrah", why: "A bolder, peppery cousin to Zinfandel's jammy style." }
      ]
    },
    {
      id: "tempranillo", name: "Tempranillo", group: "red",
      body: 3, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Red cherry", "Leather", "Vanilla and spice"],
      where: [["Spain (Rioja & beyond)", "spain.html"], ["Portugal (Tinta Roriz / Aragonez)", "portugal.html"]],
      tryNext: [
        { id: "sangiovese", why: "Another food-loving, cherry-and-leather red from the Mediterranean." },
        { id: "garnacha", why: "Spain's other great red, a bit fruitier and softer." },
        { id: "mencia", why: "A fresher, more aromatic Spanish red." }
      ]
    },
    {
      id: "garnacha", name: "Garnacha / Grenache", group: "red",
      body: 3, tannin: 2, acidity: 2, sweetness: 1,
      flavors: ["Strawberry", "Raspberry", "Warm spice"],
      where: [["Spain (Garnacha)", "spain.html"], ["California (Grenache)", "california.html"], ["Washington (Grenache)", "washington.html"], ["Italy (Cannonau)", "italy.html"], ["Australia (Grenache)", "australia.html"]],
      tryNext: [
        { id: "pinot-noir", why: "Also red-fruited and smooth, but lighter and more savory." },
        { id: "merlot", why: "Round, soft and plummy with the same easy-going style." },
        { id: "tempranillo", why: "A little more structure and savory spice." }
      ]
    },
    {
      id: "sangiovese", name: "Sangiovese", group: "red",
      body: 3, tannin: 4, acidity: 5, sweetness: 1,
      flavors: ["Sour cherry", "Tomato leaf", "Dried herbs"],
      where: [["Italy (Chianti, Brunello & more)", "italy.html"]],
      tryNext: [
        { id: "tempranillo", why: "Medium-bodied, savory and great with dinner, like Sangiovese." },
        { id: "nebbiolo", why: "Italy's more serious, grippy red, with the same high acidity." },
        { id: "pinot-noir", why: "Lighter, with similar red cherry fruit and freshness." }
      ]
    },
    {
      id: "nebbiolo", name: "Nebbiolo", group: "red",
      body: 4, tannin: 5, acidity: 5, sweetness: 1,
      flavors: ["Rose petal", "Tar", "Cherry"],
      where: [["Italy (Piedmont)", "italy.html"]],
      tryNext: [
        { id: "sangiovese", why: "Same high acidity and savory cherry, a bit more approachable and often cheaper." },
        { id: "aglianico", why: "Italy's other big, age-worthy red, from the south." },
        { id: "pinot-noir", why: "Shares the perfumed, earthy character at a lighter weight." }
      ]
    },
    {
      id: "aglianico", name: "Aglianico", group: "red",
      body: 5, tannin: 5, acidity: 4, sweetness: 1,
      flavors: ["Black plum", "Smoke", "Dark chocolate"],
      where: [["Southern Italy", "italy.html"]],
      tryNext: [
        { id: "nebbiolo", why: "Italy's other structured, long-lived red." },
        { id: "cabernet-sauvignon", why: "A similarly bold, tannic red." },
        { id: "saperavi", why: "Deep, dark and powerful, with great acidity." }
      ]
    },
    {
      id: "nero-davola", name: "Nero d'Avola", group: "red",
      body: 4, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Black cherry", "Plum", "Sweet spice"],
      where: [["Sicily, Italy", "italy.html"]],
      tryNext: [
        { id: "zinfandel", why: "Generous ripe fruit with a similar sunny warmth." },
        { id: "syrah", why: "A peppery, dark-fruited red with more grip." },
        { id: "kotsifali", why: "Another sun-ripened Mediterranean island red." }
      ]
    },
    {
      id: "touriga-nacional", name: "Touriga Nacional", group: "red",
      body: 5, tannin: 5, acidity: 3, sweetness: 1,
      flavors: ["Blueberry", "Violet", "Dark chocolate"],
      where: [["Portugal (Douro & Dão)", "portugal.html"]],
      tryNext: [
        { id: "cabernet-sauvignon", why: "A familiar bold red with similar structure." },
        { id: "syrah", why: "Dark, floral and full, with a peppery touch." },
        { id: "touriga-franca", why: "Its partner grape in the Douro, a little softer and more floral." }
      ]
    },
    {
      id: "saperavi", name: "Saperavi", group: "red",
      body: 5, tannin: 4, acidity: 4, sweetness: 1,
      flavors: ["Blackberry", "Pomegranate", "Smoke"],
      where: [["Georgia (the country)", "georgia.html"]],
      tryNext: [
        { id: "syrah", why: "Dark, inky and full-bodied, a familiar landing spot." },
        { id: "aglianico", why: "Big, dark and fresh, with a long finish." },
        { id: "alicante-bouschet", why: "Another inky, deeply colored red, from Portugal's Alentejo." }
      ]
    },
    {
      id: "zweigelt", name: "Zweigelt", group: "red",
      body: 2, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Sour cherry", "Blackberry", "White pepper"],
      where: [["Austria", "austria.html"]],
      tryNext: [
        { id: "pinot-noir", why: "Light, bright and cherry-driven, with a bit more depth." },
        { id: "mencia", why: "Fresh and fruity, with an herbal lift." },
        { id: "garnacha", why: "Juicy red fruit with a touch more warmth." }
      ]
    },
    {
      id: "kotsifali", name: "Kotsifali / Mandilaria", group: "red",
      body: 3, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Ripe cherry", "Dried herbs", "Spice"],
      where: [["Crete", "crete.html"]],
      tryNext: [
        { id: "nero-davola", why: "Another warm, spicy island red." },
        { id: "garnacha", why: "Ripe red fruit and soft spice." },
        { id: "sangiovese", why: "Savory, herby and good with food." }
      ]
    },
    {
      id: "mencia", name: "Mencía", group: "red",
      body: 3, tannin: 2, acidity: 4, sweetness: 1,
      flavors: ["Red berries", "Violet", "Crushed stone"],
      where: [["Spain", "spain.html"], ["Portugal (as Jaen)", "portugal.html"]],
      tryNext: [
        { id: "pinot-noir", why: "Light, perfumed and fresh, with a savory side." },
        { id: "zweigelt", why: "Bright and juicy, easy on the grip." },
        { id: "tempranillo", why: "A little fuller, with more oak spice." }
      ]
    },
    {
      id: "chardonnay", name: "Chardonnay", group: "white",
      body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Apple", "Butter", "Toasted oak"],
      where: [["California", "california.html"], ["Washington", "washington.html"], ["Italy", "italy.html"], ["Australia", "australia.html"], ["New Zealand", "new-zealand.html"]],
      tryNext: [
        { id: "vidiano", why: "Crete's rounder white with peach and a creamy feel." },
        { id: "semillon", why: "Waxy and rich as it ages, with citrus lift." },
        { id: "pinot-grigio", why: "A lighter, cleaner white if Chardonnay feels heavy." }
      ]
    },
    {
      id: "sauvignon-blanc", name: "Sauvignon Blanc", group: "white",
      body: 2, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Grapefruit", "Cut grass", "Passion fruit"],
      where: [["New Zealand", "new-zealand.html"], ["California", "california.html"], ["Italy", "italy.html"], ["Australia", "australia.html"]],
      tryNext: [
        { id: "albarino", why: "Zesty and citrusy, with a salty sea-breeze note." },
        { id: "vermentino", why: "Crisp, herbal and bright." },
        { id: "assyrtiko", why: "Even more mineral and lemony, with a bit more weight." }
      ]
    },
    {
      id: "riesling", name: "Riesling", group: "white",
      body: 2, tannin: 1, acidity: 5, sweetness: 2,
      flavors: ["Lime", "Green apple", "Petrol (when aged)"],
      where: [["Germany", "germany.html"], ["Washington", "washington.html"], ["Austria", "austria.html"], ["Australia", "australia.html"]],
      tryNext: [
        { id: "albarino", why: "Aromatic, peachy and fresh, always dry." },
        { id: "sauvignon-blanc", why: "Another zippy, high-acid white." },
        { id: "gruner-veltliner", why: "Austria's zippy, food-friendly white with citrus and a peppery lift." }
      ]
    },
    {
      id: "albarino", name: "Albariño", group: "white",
      body: 2, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Peach", "Lemon", "Sea salt"],
      where: [["Spain", "spain.html"], ["Portugal (Alvarinho)", "portugal.html"]],
      tryNext: [
        { id: "sauvignon-blanc", why: "Equally zesty, with more grassy, tropical notes." },
        { id: "vermentino", why: "Coastal, citrusy and a little salty." },
        { id: "assyrtiko", why: "Mineral and briny, with more weight." }
      ]
    },
    {
      id: "assyrtiko", name: "Assyrtiko", group: "white",
      body: 3, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Lemon", "Wet stone", "Sea spray"],
      where: [["Crete", "crete.html"]],
      tryNext: [
        { id: "albarino", why: "Salty and citrusy, a little lighter." },
        { id: "vermentino", why: "Coastal and herbal, with a similar freshness." },
        { id: "riesling", why: "Bone-dry versions share the same razor-sharp acidity." }
      ]
    },
    {
      id: "vermentino", name: "Vermentino", group: "white",
      body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lime", "Green herbs", "Almond"],
      where: [["Italy", "italy.html"], ["Australia", "australia.html"]],
      tryNext: [
        { id: "sauvignon-blanc", why: "Crisp and lively, with more tropical fruit." },
        { id: "albarino", why: "Peachy, salty and super refreshing." },
        { id: "pinot-grigio", why: "A softer, simpler white for easy sipping." }
      ]
    },
    {
      id: "pinot-grigio", name: "Pinot Grigio", group: "white",
      body: 2, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Pear", "Lemon", "Almond"],
      where: [["Italy", "italy.html"], ["Germany (Pinot Gris / Grauburgunder)", "germany.html"], ["New Zealand (Pinot Gris)", "new-zealand.html"]],
      tryNext: [
        { id: "vermentino", why: "More character and herbal lift, still light and crisp." },
        { id: "sauvignon-blanc", why: "Livelier and more aromatic." },
        { id: "chardonnay", why: "A step up in richness and body." }
      ]
    },
    {
      id: "semillon", name: "Sémillon", group: "white",
      body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lemon", "Lanolin", "Toast (when aged)"],
      where: [["Australia (Hunter Valley)", "australia.html"], ["Washington", "washington.html"]],
      tryNext: [
        { id: "chardonnay", why: "Rounder and richer, a natural next step." },
        { id: "riesling", why: "Lime-bright, and also ages beautifully." },
        { id: "vidiano", why: "Waxy, textured and peachy." }
      ]
    },
    {
      id: "vidiano", name: "Vidiano", group: "white",
      body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Peach", "Apricot", "Herbs"],
      where: [["Crete", "crete.html"]],
      tryNext: [
        { id: "chardonnay", why: "Similar roundness and stone fruit." },
        { id: "assyrtiko", why: "Crete's other star white, more mineral and zesty." },
        { id: "semillon", why: "Textured and waxy, with citrus lift." }
      ]
    },
    {
      id: "prosecco", name: "Prosecco / Glera", group: "other",
      body: 1, tannin: 1, acidity: 3, sweetness: 2,
      flavors: ["Green apple", "Pear", "White flowers"],
      where: [["Italy", "italy.html"]],
      tryNext: [
        { id: "cava", why: "Drier and crisper, made with the same bubbly spirit." },
        { id: "pinot-grigio", why: "Light, fresh and easy, without the bubbles." },
        { id: "riesling", why: "Aromatic and fruity, with more zing." }
      ]
    },
    {
      id: "cava", name: "Cava", group: "other",
      body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lemon", "Green apple", "Toasted bread"],
      where: [["Spain", "spain.html"]],
      tryNext: [
        { id: "prosecco", why: "Fruitier, softer bubbles." },
        { id: "albarino", why: "Crisp and citrusy, without the fizz." },
        { id: "chardonnay", why: "A fuller white that can also show toasty, creamy notes." }
      ]
    },
    {
      id: "madeira", name: "Madeira", group: "other",
      body: 4, tannin: 1, acidity: 5, sweetness: 3,
      flavors: ["Caramel", "Roasted nuts", "Dried apricot"],
      where: [["Portugal (Madeira island)", "portugal.html"]],
      tryNext: [
        { id: "port", why: "Another famous Portuguese fortified wine, richer and fruitier." },
        { id: "orange-wine", why: "Nutty, oxidative notes with a savory edge." },
        { id: "riesling", why: "The same lip-smacking acidity, in a lighter wine." }
      ]
    },
    {
      id: "port", name: "Port", group: "other",
      body: 5, tannin: 3, acidity: 2, sweetness: 5,
      flavors: ["Blackberry jam", "Chocolate", "Caramel (Tawny)"],
      where: [["Portugal (Douro)", "portugal.html"]],
      tryNext: [
        { id: "madeira", why: "Nuttier and tangier, in a range from dry to sweet." },
        { id: "touriga-nacional", why: "One of Port's key grapes, in dry table-wine form." },
        { id: "zinfandel", why: "Jammy, high-alcohol and rich, but dry." }
      ]
    },
    {
      id: "orange-wine", name: "Orange wine", group: "other",
      body: 3, tannin: 3, acidity: 4, sweetness: 1,
      flavors: ["Dried apricot", "Tea", "Orange peel"],
      where: [["Georgia (qvevri wines)", "georgia.html"]],
      tryNext: [
        { id: "saperavi", why: "Georgia's famous red, also made in clay qvevri." },
        { id: "riesling", why: "Aromatic and fresh, a gentler white to bridge into orange wine." },
        { id: "madeira", why: "Nutty, savory and complex, for adventurous sippers." }
      ]
    },
    {
      id: "pedro-ximenez", name: "Pedro Ximénez (PX)", group: "other",
      body: 5, tannin: 1, acidity: 2, sweetness: 5,
      flavors: ["Raisin", "Fig", "Molasses"],
      where: [["Spain (sherry & Montilla-Moriles)", "spain.html"]]
    },
    {
      id: "sercial", name: "Sercial (Madeira)", group: "other",
      body: 3, tannin: 1, acidity: 5, sweetness: 2,
      flavors: ["Lemon peel", "Almond", "Salted caramel"],
      where: [["Portugal (Madeira)", "portugal.html"]]
    },
    {
      id: "bual", name: "Bual / Boal (Madeira)", group: "other",
      body: 4, tannin: 1, acidity: 5, sweetness: 4,
      flavors: ["Toffee", "Roasted nuts", "Dried fruit"],
      where: [["Portugal (Madeira)", "portugal.html"]]
    },

    /* ---------- More red grapes (every red grape mentioned on the site) ---------- */
    { id: "cabernet-franc", name: "Cabernet Franc", group: "red", body: 4, tannin: 4, acidity: 4, sweetness: 1,
      flavors: ["Raspberry", "Bell pepper", "Graphite"],
      where: [["California", "california.html"], ["Washington", "washington.html"], ["Italy (Bolgheri blends)", "italy.html"]] },
    { id: "mourvedre", name: "Mourvèdre / Monastrell", group: "red", body: 4, tannin: 4, acidity: 3, sweetness: 1,
      flavors: ["Blackberry", "Meaty", "Dried herbs"],
      where: [["California", "california.html"], ["Washington", "washington.html"], ["Spain (Monastrell)", "spain.html"], ["Australia", "australia.html"]] },
    { id: "malbec", name: "Malbec", group: "red", body: 4, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Plum", "Blackberry", "Violet"],
      where: [["Boldness chart (this page)", "#how-will-i-know"]] },
    { id: "gamay", name: "Gamay", group: "red", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Red cherry", "Cranberry", "Violet"],
      where: [["Boldness chart (this page)", "#how-will-i-know"]] },
    { id: "tannat", name: "Tannat", group: "red", body: 5, tannin: 5, acidity: 4, sweetness: 1,
      flavors: ["Blackberry", "Black pepper", "Tobacco"],
      where: [["Boldness chart (this page)", "#how-will-i-know"]] },
    { id: "petite-sirah", name: "Petite Sirah", group: "red", body: 5, tannin: 5, acidity: 3, sweetness: 1,
      flavors: ["Blueberry", "Black pepper", "Dark chocolate"],
      where: [["California", "california.html"], ["Boldness chart (this page)", "#how-will-i-know"]] },
    { id: "barbera", name: "Barbera", group: "red", body: 3, tannin: 2, acidity: 5, sweetness: 1,
      flavors: ["Sour cherry", "Plum", "Licorice"],
      where: [["Italy (Piedmont)", "italy.html"], ["California", "california.html"]] },
    { id: "dolcetto", name: "Dolcetto", group: "red", body: 3, tannin: 3, acidity: 2, sweetness: 1,
      flavors: ["Plum", "Black cherry", "Almond"],
      where: [["Italy (Piedmont)", "italy.html"]] },
    { id: "montepulciano", name: "Montepulciano", group: "red", body: 4, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Black cherry", "Plum", "Spice"],
      where: [["Italy (Abruzzo & the Marche)", "italy.html"]] },
    { id: "gaglioppo", name: "Gaglioppo", group: "red", body: 3, tannin: 4, acidity: 3, sweetness: 1,
      flavors: ["Red cherry", "Dried herbs", "Spice"],
      where: [["Italy (Calabria)", "italy.html"]] },
    { id: "sagrantino", name: "Sagrantino", group: "red", body: 5, tannin: 5, acidity: 3, sweetness: 1,
      flavors: ["Blackberry", "Spice", "Tobacco"],
      where: [["Italy (Umbria)", "italy.html"]] },
    { id: "lambrusco", name: "Lambrusco", group: "red", body: 2, tannin: 2, acidity: 4, sweetness: 2,
      flavors: ["Red berries", "Violet", "Light fizz"],
      where: [["Italy (Emilia-Romagna)", "italy.html"]] },
    { id: "negroamaro", name: "Negroamaro", group: "red", body: 4, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Black cherry", "Dried fig", "Earth"],
      where: [["Italy (Puglia)", "italy.html"]] },
    { id: "nerello-mascalese", name: "Nerello Mascalese", group: "red", body: 3, tannin: 4, acidity: 4, sweetness: 1,
      flavors: ["Red cherry", "Smoke", "Volcanic earth"],
      where: [["Italy (Etna, Sicily)", "italy.html"]] },
    { id: "frappato", name: "Frappato", group: "red", body: 2, tannin: 2, acidity: 4, sweetness: 1,
      flavors: ["Strawberry", "Red cherry", "Rose"],
      where: [["Italy (Sicily)", "italy.html"]] },
    { id: "nero-di-troia", name: "Nero di Troia", group: "red", body: 4, tannin: 4, acidity: 3, sweetness: 1,
      flavors: ["Black cherry", "Violet", "Spice"],
      where: [["Italy (Puglia)", "italy.html"]] },
    { id: "cesanese", name: "Cesanese", group: "red", body: 3, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Red cherry", "Spice", "Earth"],
      where: [["Italy (Lazio)", "italy.html"]] },
    { id: "piedirosso", name: "Piedirosso", group: "red", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Red berries", "Pepper", "Volcanic earth"],
      where: [["Italy (Campania)", "italy.html"]] },
    { id: "pelaverga", name: "Pelaverga", group: "red", body: 2, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Strawberry", "White pepper", "Spice"],
      where: [["Italy (Piedmont)", "italy.html"]] },
    { id: "ruche", name: "Ruchè", group: "red", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Rose", "Red berries", "Spice"],
      where: [["Italy (Piedmont)", "italy.html"]] },
    { id: "monica", name: "Monica", group: "red", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Red cherry", "Herbs", "Spice"],
      where: [["Italy (Sardinia)", "italy.html"]] },
    { id: "carignan", name: "Carignan / Cariñena", group: "red", body: 4, tannin: 4, acidity: 4, sweetness: 1,
      flavors: ["Red plum", "Dried herbs", "Spice"],
      where: [["Italy (Carignano, Sardinia)", "italy.html"], ["Spain (Priorat)", "spain.html"]] },
    { id: "lagrein", name: "Lagrein", group: "red", body: 4, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Blackberry", "Violet", "Dark chocolate"],
      where: [["Italy (Alto Adige)", "italy.html"]] },
    { id: "schiava", name: "Schiava", group: "red", body: 1, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Strawberry", "Almond", "Light spice"],
      where: [["Italy (Alto Adige)", "italy.html"]] },
    { id: "teroldego", name: "Teroldego", group: "red", body: 4, tannin: 3, acidity: 4, sweetness: 1,
      flavors: ["Black cherry", "Wild berries", "Spice"],
      where: [["Italy (Trentino)", "italy.html"]] },
    { id: "schioppettino", name: "Schioppettino", group: "red", body: 3, tannin: 3, acidity: 4, sweetness: 1,
      flavors: ["Black pepper", "Wild berries", "Spice"],
      where: [["Italy (Friuli)", "italy.html"]] },
    { id: "refosco", name: "Refosco", group: "red", body: 4, tannin: 4, acidity: 4, sweetness: 1,
      flavors: ["Blackberry", "Plum", "Herbs"],
      where: [["Italy (Friuli)", "italy.html"]] },
    { id: "lacrima", name: "Lacrima", group: "red", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Violet", "Rose petal", "Blackberry"],
      where: [["Italy (the Marche)", "italy.html"]] },
    { id: "corvina", name: "Corvina", group: "red", body: 3, tannin: 2, acidity: 4, sweetness: 1,
      flavors: ["Sour cherry", "Almond", "Spice"],
      where: [["Italy (Valpolicella)", "italy.html"]] },
    { id: "blaufrankisch", name: "Blaufränkisch", group: "red", body: 3, tannin: 3, acidity: 4, sweetness: 1,
      flavors: ["Blackberry", "Black pepper", "Cherry"],
      where: [["Austria", "austria.html"], ["Germany (Lemberger)", "germany.html"]] },
    { id: "st-laurent", name: "St. Laurent", group: "red", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Black cherry", "Plum", "Spice"],
      where: [["Austria", "austria.html"]] },
    { id: "pinot-meunier", name: "Pinot Meunier / Schwarzriesling", group: "red", body: 2, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Red cherry", "Earthy spice", "Cranberry"],
      where: [["Germany (Schwarzriesling)", "germany.html"]] },
    { id: "baga", name: "Baga", group: "red", body: 4, tannin: 5, acidity: 5, sweetness: 1,
      flavors: ["Blackberry", "Tar", "Earth"],
      where: [["Portugal (Bairrada)", "portugal.html"]] },
    { id: "castelao", name: "Castelão", group: "red", body: 3, tannin: 3, acidity: 3, sweetness: 1,
      flavors: ["Raspberry", "Plum", "Herbs"],
      where: [["Portugal (Setúbal)", "portugal.html"]] },
    { id: "touriga-franca", name: "Touriga Franca", group: "red", body: 4, tannin: 4, acidity: 3, sweetness: 1,
      flavors: ["Blackberry", "Floral", "Spice"],
      where: [["Portugal (Douro)", "portugal.html"]] },
    { id: "alicante-bouschet", name: "Alicante Bouschet", group: "red", body: 5, tannin: 4, acidity: 3, sweetness: 1,
      flavors: ["Blackberry", "Plum", "Earth"],
      where: [["Portugal (Alentejo)", "portugal.html"]] },
    { id: "graciano", name: "Graciano", group: "red", body: 4, tannin: 4, acidity: 5, sweetness: 1,
      flavors: ["Cherry", "Violet", "Spice"],
      where: [["Portugal (grape-names table)", "portugal.html"]] },
    { id: "bobal", name: "Bobal", group: "red", body: 4, tannin: 3, acidity: 4, sweetness: 1,
      flavors: ["Black cherry", "Plum", "Spice"],
      where: [["Spain (Manchuela)", "spain.html"]] },
    { id: "tintilla", name: "Tintilla de Rota", group: "red", body: 4, tannin: 2, acidity: 3, sweetness: 3,
      flavors: ["Dark fruit", "Sweet and smooth", "Spice"],
      where: [["Spain (Rota, Cádiz)", "spain.html"]] },
    { id: "liatiko", name: "Liatiko", group: "red", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Dried cherry", "Herbs", "Spice"],
      where: [["Crete", "crete.html"]] },

    /* ---------- More white grapes (every white grape mentioned on the site) ---------- */
    { id: "gruner-veltliner", name: "Grüner Veltliner", group: "white", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Green apple", "White pepper", "Lime"],
      where: [["Austria", "austria.html"]] },
    { id: "welschriesling", name: "Welschriesling", group: "white", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Green apple", "Lemon", "White flowers"],
      where: [["Austria", "austria.html"]] },
    { id: "pinot-blanc", name: "Pinot Blanc / Weissburgunder", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Apple", "Pear", "Almond"],
      where: [["Austria", "austria.html"], ["Germany", "germany.html"]] },
    { id: "silvaner", name: "Silvaner", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Green apple", "Herbs", "Stone"],
      where: [["Germany (Franken)", "germany.html"]] },
    { id: "gewurztraminer", name: "Gewürztraminer", group: "white", body: 4, tannin: 1, acidity: 2, sweetness: 2,
      flavors: ["Lychee", "Rose petal", "Ginger"],
      where: [["Italy (Alto Adige)", "italy.html"]] },
    { id: "viognier", name: "Viognier", group: "white", body: 4, tannin: 1, acidity: 2, sweetness: 1,
      flavors: ["Peach", "Apricot", "Honeysuckle"],
      where: [["California", "california.html"], ["Portugal", "portugal.html"]] },
    { id: "roussanne", name: "Roussanne", group: "white", body: 4, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Pear", "Honey", "Herbal tea"],
      where: [["California", "california.html"]] },
    { id: "malvasia", name: "Malvasia", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 2,
      flavors: ["Peach", "Honeysuckle", "Almond"],
      where: [["Italy", "italy.html"], ["Crete", "crete.html"], ["Portugal (Malmsey)", "portugal.html"]] },
    { id: "trebbiano", name: "Trebbiano", group: "white", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lemon", "Green apple", "Almond"],
      where: [["Italy", "italy.html"]] },
    { id: "garganega", name: "Garganega", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Almond", "Pear", "Citrus"],
      where: [["Italy (Soave)", "italy.html"]] },
    { id: "verdicchio", name: "Verdicchio", group: "white", body: 3, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Lemon", "Almond", "Herbs"],
      where: [["Italy (the Marche)", "italy.html"]] },
    { id: "turbiana", name: "Turbiana", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lemon", "Almond", "Mineral"],
      where: [["Italy (Lugana)", "italy.html"]] },
    { id: "greco", name: "Greco", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Peach", "Apricot", "Mineral"],
      where: [["Italy (Campania & Calabria)", "italy.html"]] },
    { id: "fiano", name: "Fiano", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Hazelnut", "Pear", "Honey"],
      where: [["Italy (Campania)", "italy.html"]] },
    { id: "falanghina", name: "Falanghina", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Pear", "Citrus", "White flowers"],
      where: [["Italy (Campania)", "italy.html"]] },
    { id: "vernaccia", name: "Vernaccia", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Almond", "Lemon", "Mineral"],
      where: [["Italy (San Gimignano & Sardinia)", "italy.html"]] },
    { id: "verduzzo", name: "Verduzzo Friulano", group: "white", body: 3, tannin: 2, acidity: 3, sweetness: 4,
      flavors: ["Honey", "Apricot", "Nutty"],
      where: [["Italy (Friuli)", "italy.html"]] },
    { id: "pecorino", name: "Pecorino", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Citrus", "Herbs", "Pear"],
      where: [["Italy (Abruzzo)", "italy.html"]] },
    { id: "arneis", name: "Arneis", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Pear", "Almond", "White flowers"],
      where: [["Italy (Piedmont)", "italy.html"]] },
    { id: "cortese", name: "Cortese", group: "white", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lime", "Green apple", "Almond"],
      where: [["Italy (Gavi)", "italy.html"]] },
    { id: "grillo", name: "Grillo", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Citrus", "Peach", "Sea salt"],
      where: [["Italy (Sicily)", "italy.html"]] },
    { id: "grecanico", name: "Grecanico", group: "white", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Citrus", "Apple", "Almond"],
      where: [["Italy (Sicily)", "italy.html"]] },
    { id: "carricante", name: "Carricante", group: "white", body: 3, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Lemon", "Sea salt", "Volcanic stone"],
      where: [["Italy (Etna, Sicily)", "italy.html"]] },
    { id: "bellone", name: "Bellone", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Peach", "Apple", "Almond"],
      where: [["Italy (Lazio)", "italy.html"]] },
    { id: "grechetto", name: "Grechetto", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Pear", "Almond", "Herbs"],
      where: [["Italy (Umbria & Emilia-Romagna)", "italy.html"]] },
    { id: "friulano", name: "Friulano", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Almond", "Pear", "Herbs"],
      where: [["Italy (Friuli)", "italy.html"]] },
    { id: "albana", name: "Albana", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 2,
      flavors: ["Apricot", "Honey", "Almond"],
      where: [["Italy (Romagna)", "italy.html"]] },
    { id: "moscato", name: "Moscato / Muscat (Zibibbo)", group: "white", body: 2, tannin: 1, acidity: 3, sweetness: 4,
      flavors: ["Peach", "Orange blossom", "Grapey"],
      where: [["Italy (Asti & Pantelleria)", "italy.html"]] },
    { id: "rkatsiteli", name: "Rkatsiteli", group: "white", body: 3, tannin: 2, acidity: 4, sweetness: 1,
      flavors: ["Apricot", "Quince", "Honey"],
      where: [["Georgia", "georgia.html"]] },
    { id: "mtsvane", name: "Mtsvane", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Peach", "Green apple", "Flowers"],
      where: [["Georgia", "georgia.html"]] },
    { id: "kisi", name: "Kisi", group: "white", body: 3, tannin: 2, acidity: 3, sweetness: 1,
      flavors: ["Peach", "Apricot", "Flowers"],
      where: [["Georgia", "georgia.html"]] },
    { id: "chinuri", name: "Chinuri", group: "white", body: 2, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Green apple", "Citrus", "Mineral"],
      where: [["Georgia", "georgia.html"]] },
    { id: "tsolikouri", name: "Tsolikouri / Tsitska", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Citrus", "Peach", "Herbs"],
      where: [["Georgia (Imereti)", "georgia.html"]] },
    { id: "loureiro", name: "Loureiro", group: "white", body: 2, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Lime", "Orange blossom", "Peach"],
      where: [["Portugal (Vinho Verde)", "portugal.html"]] },
    { id: "arinto", name: "Arinto", group: "white", body: 2, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Lemon", "Green apple", "Mineral"],
      where: [["Portugal", "portugal.html"]] },
    { id: "verdelho", name: "Verdelho", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Citrus", "Peach", "Honey"],
      where: [["Portugal (Azores, Alentejo & Madeira)", "portugal.html"]] },
    { id: "airen", name: "Airén", group: "white", body: 2, tannin: 1, acidity: 2, sweetness: 1,
      flavors: ["Peach", "Apple", "Flowers"],
      where: [["Spain (La Mancha)", "spain.html"]] },
    { id: "macabeo", name: "Macabeo / Viura", group: "white", body: 2, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Green apple", "Citrus", "Almond"],
      where: [["Spain (Penedès)", "spain.html"]] },
    { id: "xarello", name: "Xarel·lo", group: "white", body: 3, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Apple", "Lemon", "Herbs"],
      where: [["Spain (Penedès)", "spain.html"]] },
    { id: "parellada", name: "Parellada", group: "white", body: 1, tannin: 1, acidity: 4, sweetness: 1,
      flavors: ["Green apple", "Lemon", "Flowers"],
      where: [["Spain (Penedès)", "spain.html"]] },
    { id: "hondarrabi-zuri", name: "Hondarrabi Zuri", group: "white", body: 2, tannin: 1, acidity: 5, sweetness: 1,
      flavors: ["Lemon", "Green apple", "Sea salt"],
      where: [["Spain (Basque Country)", "spain.html"]] },
    { id: "garnacha-blanca", name: "Garnacha Blanca", group: "white", body: 3, tannin: 1, acidity: 2, sweetness: 1,
      flavors: ["Pear", "Fennel", "Stone fruit"],
      where: [["Spain (Somontano)", "spain.html"]] },
    { id: "palomino", name: "Palomino", group: "white", body: 2, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Green apple", "Almond", "Chalk"],
      where: [["Spain (sherry country)", "spain.html"]] },
    { id: "dafni", name: "Dafni", group: "white", body: 2, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Bay leaf", "Citrus", "Herbs"],
      where: [["Crete", "crete.html"]] },
    { id: "vilana", name: "Vilana", group: "white", body: 2, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Lemon", "Pear", "Flowers"],
      where: [["Crete", "crete.html"]] },
    { id: "thrapsathiri", name: "Thrapsathiri", group: "white", body: 3, tannin: 1, acidity: 3, sweetness: 1,
      flavors: ["Peach", "Citrus", "Herbs"],
      where: [["Crete", "crete.html"]] }
  ]
};
