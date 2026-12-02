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
  groups: [
    { id: "red", label: "Reds" },
    { id: "white", label: "Whites" },
    { id: "other", label: "Sparkling, fortified & orange" }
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
      where: [["California", "california.html"], ["Germany (Spätburgunder)", "germany.html"], ["New Zealand", "new-zealand.html"]],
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
      where: [["Washington", "washington.html"], ["Australia", "australia.html"]],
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
      where: [["Washington", "washington.html"], ["Australia", "australia.html"]],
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
      where: [["Spain (Rioja & beyond)", "spain.html"]],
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
      where: [["Spain (Garnacha)", "spain.html"], ["Australia (Grenache)", "australia.html"]],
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
        { id: "port", why: "The same grape in a sweet, fortified form." }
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
        { id: "orange-wine", why: "Georgia's other famous style, made in clay qvevri." }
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
      where: [["California", "california.html"], ["Australia", "australia.html"]],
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
      where: [["New Zealand", "new-zealand.html"], ["California", "california.html"]],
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
      where: [["Germany", "germany.html"], ["Austria", "austria.html"], ["Australia", "australia.html"]],
      tryNext: [
        { id: "albarino", why: "Aromatic, peachy and fresh, always dry." },
        { id: "sauvignon-blanc", why: "Another zippy, high-acid white." },
        { id: "cava", why: "Crisp, citrusy and refreshing, with bubbles." }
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
      where: [["Italy", "italy.html"]],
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
      where: [["Australia (Hunter Valley)", "australia.html"]],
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
    }
  ]
};
