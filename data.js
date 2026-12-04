const RECIPES = [
  {
    "id": 1,
    "name": "Sunlight Potion",
    "type": "potion",
    "description": "Emits a blinding flash; Ellie can throw it to escape threats and make some creatures flee.",
    "region": "Green Forest",
    "ingredients": [
      "Squishychub Fur Extract",
      "Witchflower Extract",
      "Dried Maple Herb"
    ],
    "processing": "2 Squishychub Fur → Squishychub Fur Extract (Extractor); 2 Witchflower → Witchflower Extract (Extractor); 2 Maple Herb → Dried Maple Herb (Roaster); Brewing: Fire Stage 5; Stir Right",
    "effect": "Emits a blinding flash; Ellie can throw it to escape threats and make some creatures flee.",
    "unlock": "Starter recipe; directly known in the Encyclopedia."
  },
  {
    "id": 2,
    "name": "Sunlight Potion",
    "type": "potion",
    "description": "Emits a blinding flash; Ellie can throw it to escape threats and make some creatures flee.",
    "region": "Cloud Valley",
    "ingredients": [
      "Tail-breathing Croc Water Powder",
      "Moongirth Pollen",
      "Nectar Moth Jelly"
    ],
    "processing": "4 Tail-breathing Croc Water → Tail-breathing Croc Water Powder (Roaster); 2 Moongirth → Moongirth Pollen (Roaster); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Fire Stage 5; Stir Right",
    "effect": "Emits a blinding flash; Ellie can throw it to escape threats and make some creatures flee.",
    "unlock": "Alternative formula used for the second Moon Tears task in Act 2."
  },
  {
    "id": 3,
    "name": "Sunlight Potion",
    "type": "potion",
    "description": "Emits a blinding flash; Ellie can throw it to escape threats and make some creatures flee.",
    "region": "Starlit Cave",
    "ingredients": [
      "Dried Jelly Shell",
      "Shooting Star Seed Powder",
      "Phantom Jellyfish Jelly"
    ],
    "processing": "4 Jelly Shell's Shell → Dried Jelly Shell (Roaster); 2 Shooting Star Seed → Shooting Star Seed Powder (Roaster); 2 Phantom Jellyfish → Phantom Jellyfish Jelly (Mixer); Brewing: Fire Stage 5; Stir Right",
    "effect": "Emits a blinding flash; Ellie can throw it to escape threats and make some creatures flee.",
    "unlock": "Alternative formula used for the third Moon Tears task in Act 3."
  },
  {
    "id": 4,
    "name": "Moon Oil",
    "type": "potion",
    "description": "Gives off soft moonlight.",
    "region": "Quest",
    "ingredients": [
      "Phoenix Feather Powder",
      "Moonflower Water"
    ],
    "processing": "1 Moonflower → Moonflower Water (Extractor); Phoenix Feather Powder is obtained as a special ingredient; Brewing: Fire Stage 1; add Phoenix Feather Powder; Stir Right",
    "effect": "Gives off soft moonlight.",
    "unlock": "Found on the Workbench while cleaning the Witch's Workplace."
  },
  {
    "id": 5,
    "name": "Enhance Intellect Potion",
    "type": "potion",
    "description": "Boosts abilities such as speech, memory, and deduction.",
    "region": "Quest",
    "ingredients": [
      "Bird Flower Water",
      "Dried Pumpkin Terrier Fur"
    ],
    "processing": "4 Bird Flower → Bird Flower Water (Extractor); 4 Pumpkin Terrier Fur → Dried Pumpkin Terrier Fur (Roaster); Brewing: Fire Stage 3; no stirring",
    "effect": "Boosts abilities such as speech, memory, and deduction.",
    "unlock": "Show Diane An Unreadable Memo, then buy the recipe for 15 Luna Coins."
  },
  {
    "id": 6,
    "name": "Moon Tears",
    "type": "potion",
    "description": "Dissolves prickly vines.",
    "region": "Quest",
    "ingredients": [
      "Moonflower Water",
      "Sacred Water"
    ],
    "processing": "1 Moonflower → Moonflower Water (Extractor); Sacred Water is provided by Diane; Brewing: Fire Stage 2; add Sacred Water; Stir Right",
    "effect": "Dissolves prickly vines.",
    "unlock": "Diane gives Ellie Sacred Water during the story quest."
  },
  {
    "id": 7,
    "name": "Dream Recollection Potion",
    "type": "potion",
    "description": "Lets Ellie remember the dreams she has that night.",
    "region": "Quest",
    "ingredients": [
      "Blue Moon Butterfly Extract",
      "Dried Pompom Feather"
    ],
    "processing": "2 Blue Moon Butterfly → Blue Moon Butterfly Extract (Extractor); 4 Pompom's Tail Feather → Dried Pompom Feather (Roaster); Brewing: Fire Stage 3; add ingredients; Stir Left",
    "effect": "Lets Ellie remember the dreams she has that night.",
    "unlock": "The recipe appears during A Strange Dream; buy it from Diane for 10 Luna Coins."
  },
  {
    "id": 8,
    "name": "Firecracker Potion",
    "type": "potion",
    "description": "Makes fireworks.",
    "region": "Quest",
    "ingredients": [
      "Little Mandrake Roast",
      "Roasted One Eye Frog",
      "Baked Tinkle Spider"
    ],
    "processing": "2 Tinkle Spider → Baked Tinkle Spider (Roaster); 2 One Eye Frog → Roasted One Eye Frog (Roaster); 4 Little Mandrake → Little Mandrake Roast (Roaster); Brewing: Fire Stage 3; Stir Right",
    "effect": "Makes fireworks.",
    "unlock": "After giving Kyla the materials to repair the fountain, talk to Diane and buy the recipe for 10 Luna Coins."
  },
  {
    "id": 9,
    "name": "Attention Potion",
    "type": "potion",
    "description": "Temporarily illuminates the spot Ellie points at.",
    "region": "Quest",
    "ingredients": [
      "Tail-breathing Croc Water Powder",
      "Moongirth Pollen",
      "Nectar Moth Jelly"
    ],
    "processing": "4 Tail-breathing Croc Water → Tail-breathing Croc Water Powder (Roaster); 2 Moongirth → Moongirth Pollen (Roaster); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Fire Stage 5; add an ingredient; Stir Right; add ingredients; Stir Left",
    "effect": "Temporarily illuminates the spot Ellie points at.",
    "unlock": null
  },
  {
    "id": 10,
    "name": "MSG Potion",
    "type": "potion",
    "description": "Improves the taste of badly prepared food.",
    "region": "Quest",
    "ingredients": [
      "Dried Raccoon Tail Fur",
      "Nectar Moth Jelly",
      "Cloudbloom Jelly"
    ],
    "processing": "4 Raccoon Tail Fur → Dried Raccoon Tail Fur (Roaster); 2 Nectar Moth → Nectar Moth Jelly (Mixer); 2 Cloudbloom Fruit → Cloudbloom Jelly (Mixer); Brewing: Add ingredients; Fire Stage 4; Stir Right; Fire Stage 1; add an ingredient",
    "effect": "Improves the taste of badly prepared food.",
    "unlock": null
  },
  {
    "id": 11,
    "name": "Weakness Potion",
    "type": "potion",
    "description": "Loosens objects that are firmly stuck in place.",
    "region": "Quest",
    "ingredients": [
      "Moongirth Pollen",
      "Furball Rat Fur Jelly",
      "Cotton Doggy Fluff Jelly"
    ],
    "processing": "2 Moongirth → Moongirth Pollen (Roaster); 2 Furball Rat Fur → Furball Rat Fur Jelly (Mixer); 4 Cotton Doggy Fluff → Cotton Doggy Fluff Jelly (Mixer); Brewing: Add an ingredient; Fire Stage 2; Stir Right; add ingredients",
    "effect": "Loosens objects that are firmly stuck in place.",
    "unlock": null
  },
  {
    "id": 12,
    "name": "Blue Flower Potion",
    "type": "potion",
    "description": "Makes flowers appear.",
    "region": "Quest",
    "ingredients": [
      "Honey Piglet Bubble Powder",
      "Nectar Moth Jelly"
    ],
    "processing": "2 Honey Piglet Bubble → Honey Piglet Bubble Powder (Roaster); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Add ingredients; Stir Left; add an ingredient; Fire Stage 5",
    "effect": "Makes flowers appear.",
    "unlock": "Crafted during Roy's friendship quest, Act 2: Blue Rose Ocean."
  },
  {
    "id": 13,
    "name": "Azure Sea Potion",
    "type": "potion",
    "description": "Produces a potion with a deep blue color.",
    "region": "Quest",
    "ingredients": [
      "Tail-breathing Croc Water Powder",
      "Cloud Gecko Jelly"
    ],
    "processing": "4 Tail-breathing Croc Water → Tail-breathing Croc Water Powder (Roaster); 2 Cloud Gecko → Cloud Gecko Jelly (Mixer); Brewing: Fire Stage 3; add ingredients; Stir Right",
    "effect": "Produces a potion with a deep blue color.",
    "unlock": "Crafted during Roy's friendship quest, Act 2: Blue Rose Ocean."
  },
  {
    "id": 14,
    "name": "Colorful Potion",
    "type": "potion",
    "description": "Can produce any color, chosen at random.",
    "region": "Quest",
    "ingredients": [
      "Tail-breathing Croc Water Powder",
      "Nectar Moth Jelly",
      "Cotton Doggy Fluff Jelly"
    ],
    "processing": "4 Tail-breathing Croc Water → Tail-breathing Croc Water Powder (Roaster); 2 Nectar Moth → Nectar Moth Jelly (Mixer); 4 Cotton Doggy Fluff → Cotton Doggy Fluff Jelly (Mixer); Brewing: Fire Stage 2; add ingredients; Stir Right; add an ingredient",
    "effect": "Can produce any color, chosen at random.",
    "unlock": null
  },
  {
    "id": 15,
    "name": "Polaris Potion",
    "type": "potion",
    "description": "Searches for living creatures.",
    "region": "Quest",
    "ingredients": [],
    "processing": "Brewing: Add an ingredient; Fire Stage 1; add ingredients",
    "effect": "Searches for living creatures.",
    "unlock": null
  },
  {
    "id": 16,
    "name": "Weed Extermination Potion",
    "type": "potion",
    "description": "Removes weeds.",
    "region": "Green Forest",
    "ingredients": [
      "Squishychub Fur Extract",
      "Witchflower Extract"
    ],
    "processing": "2 Squishychub Fur → Squishychub Fur Extract (Extractor); 2 Witchflower → Witchflower Extract (Extractor); Brewing: Fire Stage 4; add ingredients; Stir Left",
    "effect": "Removes weeds.",
    "unlock": "Starter recipe; directly known in the Encyclopedia."
  },
  {
    "id": 17,
    "name": "Nutrition Potion",
    "type": "potion",
    "description": "Provides a large amount of nutrition to its target.",
    "region": "Green Forest",
    "ingredients": [
      "Dried Maple Herb",
      "Bush Bug Extract"
    ],
    "processing": "2 Maple Herb → Dried Maple Herb (Roaster); 2 Bush Bug → Bush Bug Extract (Extractor); Brewing: Add an ingredient; Fire Stage 3; add an ingredient; Stir Right",
    "effect": "Provides a large amount of nutrition to its target.",
    "unlock": "Buy the recipe from Diane for 10 Luna Coins."
  },
  {
    "id": 18,
    "name": "Earmuff Potion",
    "type": "potion",
    "description": "Stops the drinker from hearing noise.",
    "region": "Green Forest",
    "ingredients": [
      "Splash Carrot Juice",
      "Blue Moon Butterfly Extract"
    ],
    "processing": "2 Splash Carrot → Splash Carrot Juice (Extractor); 2 Blue Moon Butterfly → Blue Moon Butterfly Extract (Extractor); Brewing: Fire Stage 1; add an ingredient; Stir Left; add an ingredient",
    "effect": "Stops the drinker from hearing noise.",
    "unlock": "Buy the recipe from Diane for 10 Luna Coins."
  },
  {
    "id": 19,
    "name": "Twinkle-Twinkle Juice",
    "type": "potion",
    "description": "Brightens the surroundings in the dark.",
    "region": "Green Forest",
    "ingredients": [
      "Silver Starbell Pollen Extract",
      "Baked Tinkle Spider"
    ],
    "processing": "2 Silver Starbell Pollen → Silver Starbell Pollen Extract (Extractor); 2 Tinkle Spider → Baked Tinkle Spider (Roaster); Brewing: Add an ingredient; Stir Right; Fire Stage 2; add an ingredient",
    "effect": "Brightens the surroundings in the dark.",
    "unlock": "Buy the Twinkle-Twinkle Juice recipe from Diane for 10 Luna Coins."
  },
  {
    "id": 20,
    "name": "Thundershower Potion",
    "type": "potion",
    "description": "Brings rain.",
    "region": "Cloud Valley",
    "ingredients": [
      "Bellody Flower Juice",
      "Furball Rat Fur Jelly"
    ],
    "processing": "2 Bellbloom → Bellody Flower Juice (Extractor); 2 Furball Rat Fur → Furball Rat Fur Jelly (Mixer); Brewing: Add ingredients; Fire Stage 2; Stir Right",
    "effect": "Brings rain.",
    "unlock": null
  },
  {
    "id": 21,
    "name": "Sticky Hand Potion",
    "type": "potion",
    "description": "Makes Ellie's hands sticky so she can pick up slippery items.",
    "region": "Cloud Valley",
    "ingredients": [
      "Wish Flower Seed Juice",
      "Mole Crown Powder"
    ],
    "processing": "2 Wish Flower Seed → Wish Flower Seed Juice (Extractor); 2 Mole Crown → Mole Crown Powder (Roaster); Brewing: Fire Stage 4; add ingredients; Stir Left",
    "effect": "Makes Ellie's hands sticky so she can pick up slippery items.",
    "unlock": null
  },
  {
    "id": 22,
    "name": "Inflation Potion",
    "type": "potion",
    "description": "Inflates objects such as a flat balloon or ball.",
    "region": "Cloud Valley",
    "ingredients": [
      "Moongirth Pollen",
      "Cloud Gecko Jelly"
    ],
    "processing": "2 Moongirth → Moongirth Pollen (Roaster); 2 Cloud Gecko → Cloud Gecko Jelly (Mixer); Brewing: Fire Stage 1; Stir Right; add ingredients; Stir Left",
    "effect": "Inflates objects such as a flat balloon or ball.",
    "unlock": null
  },
  {
    "id": 23,
    "name": "Diet Potion",
    "type": "potion",
    "description": "Temporarily reduces Ellie's weight without changing her appearance.",
    "region": "Cloud Valley",
    "ingredients": [
      "Cloudbloom Jelly",
      "Nectar Moth Jelly"
    ],
    "processing": "2 Cloudbloom Fruit → Cloudbloom Jelly (Mixer); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Add an ingredient; Fire Stage 2; Stir Left; add an ingredient",
    "effect": "Temporarily reduces Ellie's weight without changing her appearance.",
    "unlock": null
  },
  {
    "id": 24,
    "name": "Weight Increase Potion",
    "type": "potion",
    "description": "Temporarily increases Ellie's weight.",
    "region": "Starlit Cave",
    "ingredients": [
      "Ground Nailer Hair Oil",
      "Fog Fox Tail Fur Powder"
    ],
    "processing": "2 Ground Nailer Head Fur → Ground Nailer Hair Oil (Extractor); 2 Fog Fox Tail Fur → Fog Fox Tail Fur Powder (Roaster); Brewing: Add an ingredient; Fire Stage 3; add an ingredient; Stir Right",
    "effect": "Temporarily increases Ellie's weight.",
    "unlock": null
  },
  {
    "id": 25,
    "name": "Long Throw Potion",
    "type": "potion",
    "description": "Temporarily increases throwing strength.",
    "region": "Starlit Cave",
    "ingredients": [
      "Shooting Star Seed Powder",
      "Phantom Jellyfish Jelly"
    ],
    "processing": "2 Shooting Star Seed → Shooting Star Seed Powder (Roaster); 2 Phantom Jellyfish → Phantom Jellyfish Jelly (Mixer); Brewing: Fire Stage 1; add ingredients; Stir Left",
    "effect": "Temporarily increases throwing strength.",
    "unlock": null
  },
  {
    "id": 26,
    "name": "Warmth Potion",
    "type": "potion",
    "description": "Emits a steady burst of steam where it lands.",
    "region": "Starlit Cave",
    "ingredients": [
      "Roast Fort Rat",
      "Dream Orb Jelly"
    ],
    "processing": "2 Fort Rat → Roast Fort Rat (Roaster); 2 Dream Orb's Orb → Dream Orb Jelly (Mixer); Brewing: Add an ingredient; Stir Right; add an ingredient; Fire Stage 5",
    "effect": "Emits a steady burst of steam where it lands.",
    "unlock": null
  },
  {
    "id": 27,
    "name": "Dark Barrier Potion",
    "type": "potion",
    "description": "Creates a barrier that absorbs light.",
    "region": "Starlit Cave",
    "ingredients": [
      "Duckweed Nectar Juice",
      "Soil Diver Horn Jelly"
    ],
    "processing": "2 Duckweed Nectar → Duckweed Nectar Juice (Extractor); 2 Soil Diver Horn Shard → Soil Diver Horn Jelly (Mixer); Brewing: Add an ingredient; Fire Stage 1; Stir Left; add an ingredient",
    "effect": "Creates a barrier that absorbs light.",
    "unlock": null
  },
  {
    "id": 28,
    "name": "Wish Potion",
    "type": "potion",
    "description": "A one-time story potion brewed from four villagers' keepsakes.",
    "region": "Quest",
    "ingredients": [
      "Theo's Prank Box",
      "Dana's Jar",
      "Clala's Donut Coupon",
      "Bjorn's Wine Bottle"
    ],
    "processing": "Add Theo’s Prank Box, Dana’s Jar, Clala’s Donut Coupon, and Bjorn’s Wine Bottle to the Witch’s Pot and brew.",
    "effect": "A one-time potion needed for a late main story quest.",
    "unlock": "Worked out at the Workbench during a late main story quest; needs one keepsake each from Theo, Dana, Clala and Bjorn."
  },
  {
    "id": 29,
    "name": "Feather Potion",
    "type": "potion",
    "description": "A Green Forest potion made with One Eye Frog roast and Blue Moon Butterfly Extract.",
    "region": "Green Forest",
    "ingredients": [
      "Roasted One Eye Frog",
      "Blue Moon Butterfly Extract"
    ],
    "processing": "2 One Eye Frog → Roasted One Eye Frog (Roaster); 2 Blue Moon Butterfly → Blue Moon Butterfly Extract (Extractor)",
    "effect": null,
    "unlock": null
  },
  {
    "id": 30,
    "name": "Pink Star Juice",
    "type": "potion",
    "description": "A pink glow potion that can attract Pompom and help collect an extra tail feather.",
    "region": "Green Forest",
    "ingredients": [
      "Smile Bubble Extract",
      "Baked Tinkle Spider",
      "Dried Maple Herb"
    ],
    "processing": "2 Smile Bubble → Smile Bubble Extract (Extractor); 2 Tinkle Spider → Baked Tinkle Spider (Roaster); 2 Maple Herb → Dried Maple Herb (Roaster); Brewing: Fire Stage 2; Stir Right",
    "effect": "Makes Ellie glow and attracts Pompom, allowing her to collect Pompom’s Tail Feather twice from a creature.",
    "unlock": "Buy the Twinkle-Twinkle Juice recipe from Diane for 10 Luna Coins."
  },
  {
    "id": 31,
    "name": "Silver Star Juice",
    "type": "potion",
    "description": "A silver glow potion that can attract Pompom and help collect an extra tail feather.",
    "region": "Green Forest",
    "ingredients": [
      "Smile Bubble Extract",
      "Baked Tinkle Spider",
      "Silver Starbell Pollen Extract"
    ],
    "processing": "2 Smile Bubble → Smile Bubble Extract (Extractor); 2 Tinkle Spider → Baked Tinkle Spider (Roaster); 2 Silver Starbell Pollen → Silver Starbell Pollen Extract (Extractor); Brewing: Fire Stage 2; Stir Right",
    "effect": "Makes Ellie glow and attracts Pompom, allowing her to collect Pompom’s Tail Feather twice from a creature.",
    "unlock": "Buy the Twinkle-Twinkle Juice recipe from Diane for 10 Luna Coins."
  },
  {
    "id": 32,
    "name": "Yellow Star Juice",
    "type": "potion",
    "description": "A yellow glow potion that can attract Pompom and help collect an extra tail feather.",
    "region": "Green Forest",
    "ingredients": [
      "Smile Bubble Extract",
      "Baked Tinkle Spider",
      "Bush Bug Extract"
    ],
    "processing": "2 Smile Bubble → Smile Bubble Extract (Extractor); 2 Tinkle Spider → Baked Tinkle Spider (Roaster); 2 Bush Bug → Bush Bug Extract (Extractor); Brewing: Fire Stage 2; Stir Right",
    "effect": "Makes Ellie glow and attracts Pompom, allowing her to collect Pompom’s Tail Feather twice from a creature.",
    "unlock": "Buy the Twinkle-Twinkle Juice recipe from Diane for 10 Luna Coins."
  },
  {
    "id": 33,
    "name": "Reminiscence Potion",
    "type": "potion",
    "description": "Transfers feelings from special items and letters into a book.",
    "region": "Quest",
    "ingredients": [
      "Fog Fox Tail Fur Powder",
      "Water Dragonfly Jelly"
    ],
    "processing": "4 Fog Fox Tail Fur → Fog Fox Tail Fur Powder (Roaster); 2 Water Dragonfly → Water Dragonfly Jelly (Mixer); Brewing: Fire Stage 2; add Water Dragonfly Jelly; Stir Right",
    "effect": "Transfers feelings from precious items or letters into a book for the witch school graduation album.",
    "unlock": "Buy the recipe from Diane during Roy's Act 3 friendship quest, A Wisteria-Scented Letter."
  },
  {
    "id": 34,
    "name": "Item Detection Potion",
    "type": "potion",
    "description": "Finds a chosen nearby item that Ellie knows by sight.",
    "region": "Quest",
    "ingredients": [
      "Shooting Star Seed Powder",
      "Cliff Root Jelly"
    ],
    "processing": "2 Shooting Star Seed → Shooting Star Seed Powder (Roaster); 2 Cliff Root → Cliff Root Jelly (Mixer); Brewing: add Cliff Root Jelly; Fire Stage 4; Stir Right; add Shooting Star Seed Powder",
    "effect": "Finds a chosen item when it is within range and Ellie knows exactly what it looks like.",
    "unlock": "During Clala's Act 3 friendship quest, Clala's Bakery, summon Diane and buy the recipe for 15 Luna Coins."
  },
  {
    "id": 35,
    "name": "Curse-lifting Candy",
    "type": "candy",
    "description": "Relieves a light curse.",
    "region": "Green Forest",
    "ingredients": [
      "Bush Bug Extract",
      "Squishychub Fur Extract"
    ],
    "processing": "2 Bush Bug → Bush Bug Extract (Extractor); 2 Squishychub Fur → Squishychub Fur Extract (Extractor); Brewing: Add ingredients; Fire Stage 3; Stir Left",
    "effect": "Relieves a light curse.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 36,
    "name": "Healing Candy",
    "type": "candy",
    "description": "Heals light wounds such as scratches and small cuts.",
    "region": "Green Forest",
    "ingredients": [
      "Dried Maple Herb",
      "Witchflower Extract"
    ],
    "processing": "2 Maple Herb → Dried Maple Herb (Roaster); 2 Witchflower → Witchflower Extract (Extractor); Brewing: Fire Stage 4; add ingredients; Stir Right",
    "effect": "Heals light wounds such as scratches and small cuts.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 37,
    "name": "Sleepy Candy",
    "type": "candy",
    "description": "Makes the eater drowsy.",
    "region": "Green Forest",
    "ingredients": [
      "Bush Bug Extract",
      "Silver Starbell Pollen Extract"
    ],
    "processing": "2 Bush Bug → Bush Bug Extract (Extractor); 2 Silver Starbell Pollen → Silver Starbell Pollen Extract (Extractor); Brewing: Fire Stage 1; add ingredients; Stir Left",
    "effect": "Makes the eater drowsy.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 38,
    "name": "Sigh Candy",
    "type": "candy",
    "description": "Helps the eater relax and let out a sigh.",
    "region": "Green Forest",
    "ingredients": [
      "Squishychub Fur Extract",
      "Dried Maple Herb"
    ],
    "processing": "2 Squishychub Fur → Squishychub Fur Extract (Extractor); 2 Maple Herb → Dried Maple Herb (Roaster); Brewing: Add an ingredient; Fire Stage 3; add an ingredient; Stir Right",
    "effect": "Helps the eater relax and let out a sigh.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 39,
    "name": "Keen Eye Candy",
    "type": "candy",
    "description": "Improves eyesight and lets Ellie see farther.",
    "region": "Green Forest",
    "ingredients": [
      "Splash Carrot Juice",
      "Silver Starbell Pollen Extract",
      "Roasted One Eye Frog"
    ],
    "processing": "2 Splash Carrot → Splash Carrot Juice (Extractor); 2 Silver Starbell Pollen → Silver Starbell Pollen Extract (Extractor); 2 One Eye Frog → Roasted One Eye Frog (Roaster); Brewing: Fire Stage 4; add ingredients; Stir Right; add an ingredient",
    "effect": "Improves eyesight and lets Ellie see farther.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 40,
    "name": "Workout Candy",
    "type": "candy",
    "description": "Temporarily boosts physical strength.",
    "region": "Green Forest",
    "ingredients": [
      "Witchflower Extract",
      "Dried Maple Herb",
      "Roasted One Eye Frog"
    ],
    "processing": "2 Witchflower → Witchflower Extract (Extractor); 2 Maple Herb → Dried Maple Herb (Roaster); 2 One Eye Frog → Roasted One Eye Frog (Roaster); Brewing: Add ingredients; Stir Left; Fire Stage 5; add an ingredient",
    "effect": "Temporarily boosts physical strength.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 41,
    "name": "Back Scratcher Candy",
    "type": "candy",
    "description": "Relieves itches.",
    "region": "Green Forest",
    "ingredients": [
      "Blue Moon Butterfly Extract",
      "Smile Bubble Extract",
      "Splash Carrot Juice"
    ],
    "processing": "2 Blue Moon Butterfly → Blue Moon Butterfly Extract (Extractor); 2 Smile Bubble → Smile Bubble Extract (Extractor); 2 Splash Carrot → Splash Carrot Juice (Extractor); Brewing: Add ingredients; Fire Stage 4; Stir Left; add an ingredient; Stir Left",
    "effect": "Relieves itches.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 42,
    "name": "Sticky Candy",
    "type": "candy",
    "description": "Has strong adhesive properties and can be melted in a fire before use.",
    "region": "Green Forest",
    "ingredients": [
      "Blue Moon Butterfly Extract",
      "Witchflower Extract",
      "Splash Carrot Juice"
    ],
    "processing": "2 Blue Moon Butterfly → Blue Moon Butterfly Extract (Extractor); 2 Witchflower → Witchflower Extract (Extractor); 2 Splash Carrot → Splash Carrot Juice (Extractor); Brewing: Add an ingredient; Fire Stage 1; add ingredients; Stir Left",
    "effect": "Has strong adhesive properties and can be melted in a fire before use.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 43,
    "name": "Deep Breath Candy",
    "type": "candy",
    "description": "Relieves stress.",
    "region": "Green Forest",
    "ingredients": [
      "Bird Flower Water",
      "Silver Starbell Pollen Extract"
    ],
    "processing": "4 Bird Flower → Bird Flower Water (Extractor); 2 Silver Starbell Pollen → Silver Starbell Pollen Extract (Extractor); Brewing: Add an ingredient; Stir Right; Fire Stage 2; add an ingredient",
    "effect": "Relieves stress.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 44,
    "name": "Cough Candy",
    "type": "candy",
    "description": "Stops coughing and soothes the throat.",
    "region": "Green Forest",
    "ingredients": [
      "Smile Bubble Extract",
      "Dried Pumpkin Terrier Fur",
      "Roasted One Eye Frog"
    ],
    "processing": "2 Smile Bubble → Smile Bubble Extract (Extractor); 4 Pumpkin Terrier Fur → Dried Pumpkin Terrier Fur (Roaster); 2 One Eye Frog → Roasted One Eye Frog (Roaster); Brewing: Fire Stage 2; add ingredients; Stir Right; add an ingredient",
    "effect": "Stops coughing and soothes the throat.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 45,
    "name": "Massage Candy",
    "type": "candy",
    "description": "Eases muscle pain after hard exercise or work.",
    "region": "Green Forest",
    "ingredients": [
      "Dried Pumpkin Terrier Fur",
      "Baked Tinkle Spider"
    ],
    "processing": "4 Pumpkin Terrier Fur → Dried Pumpkin Terrier Fur (Roaster); 2 Tinkle Spider → Baked Tinkle Spider (Roaster); Brewing: Fire Stage 3; add ingredients; Stir Left",
    "effect": "Eases muscle pain after hard exercise or work.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 46,
    "name": "Bugproof Candy",
    "type": "candy",
    "description": "Keeps bugs away.",
    "region": "Green Forest",
    "ingredients": [
      "Bird Flower Water",
      "Squishychub Fur Extract",
      "Dried Maple Herb"
    ],
    "processing": "4 Bird Flower → Bird Flower Water (Extractor); 2 Squishychub Fur → Squishychub Fur Extract (Extractor); 2 Maple Herb → Dried Maple Herb (Roaster); Brewing: Add an ingredient; Fire Stage 2; Stir Right; add ingredients; Stir Left",
    "effect": "Keeps bugs away.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 47,
    "name": "Curse Detection Candy",
    "type": "candy",
    "description": "Detects curses.",
    "region": "Green Forest",
    "ingredients": [
      "Smile Bubble Extract",
      "Bush Bug Extract",
      "Little Mandrake Roast"
    ],
    "processing": "2 Smile Bubble → Smile Bubble Extract (Extractor); 2 Bush Bug → Bush Bug Extract (Extractor); 4 Little Mandrake → Little Mandrake Roast (Roaster); Brewing: Fire Stage 2; add ingredients; Stir Left; add an ingredient",
    "effect": "Detects curses.",
    "unlock": "After showing Aurea the Heavy Leather Bag, talk to Diane to get the recipe."
  },
  {
    "id": 48,
    "name": "Good Luck Candy",
    "type": "candy",
    "description": "Brings good luck.",
    "region": "Green Forest",
    "ingredients": [
      "Witchflower Extract",
      "Baked Tinkle Spider",
      "Dried Pompom Feather"
    ],
    "processing": "2 Witchflower → Witchflower Extract (Extractor); 2 Tinkle Spider → Baked Tinkle Spider (Roaster); 4 Pompom's Tail Feather → Dried Pompom Feather (Roaster); Brewing: Fire Stage 5; add ingredients; Stir Right; add an ingredient; Stir Left",
    "effect": "Brings good luck.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 49,
    "name": "Magic Detection Candy",
    "type": "candy",
    "description": "Makes objects with magic glow faintly blue.",
    "region": "Cloud Valley",
    "ingredients": [
      "Furball Rat Fur Jelly",
      "Nectar Moth Jelly"
    ],
    "processing": "2 Furball Rat Fur → Furball Rat Fur Jelly (Mixer); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Add ingredients; Fire Stage 1; Stir Right",
    "effect": "Makes objects with magic glow faintly blue.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 50,
    "name": "Quack Candy",
    "type": "candy",
    "description": "Makes the eater quack like a duck.",
    "region": "Cloud Valley",
    "ingredients": [
      "Bellody Flower Juice",
      "Furball Rat Fur Jelly"
    ],
    "processing": "2 Bellbloom → Bellody Flower Juice (Extractor); 2 Furball Rat Fur → Furball Rat Fur Jelly (Mixer); Brewing: Fire Stage 4; add ingredients; Stir Left",
    "effect": "Makes the eater quack like a duck.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 51,
    "name": "Babble Candy",
    "type": "candy",
    "description": "Makes the eater talkative.",
    "region": "Cloud Valley",
    "ingredients": [
      "Grass Whistler Juice",
      "Wish Flower Seed Juice"
    ],
    "processing": "2 Grass Whistler → Grass Whistler Juice (Extractor); 2 Wish Flower Seed → Wish Flower Seed Juice (Extractor); Brewing: Add an ingredient; Fire Stage 3; add an ingredient; Fire Stage 3",
    "effect": "Makes the eater talkative.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 52,
    "name": "Cleansing Candy",
    "type": "candy",
    "description": "Creates bubbles that help cleanse.",
    "region": "Cloud Valley",
    "ingredients": [
      "Cloudbloom Jelly",
      "Cloud Gecko Jelly"
    ],
    "processing": "2 Cloudbloom Fruit → Cloudbloom Jelly (Mixer); 2 Cloud Gecko → Cloud Gecko Jelly (Mixer); Brewing: Add ingredients; Fire Stage 2; Stir Right; Stir Left",
    "effect": "Creates bubbles that help cleanse.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 53,
    "name": "Antidote Candy",
    "type": "candy",
    "description": "Treats mild poisoning.",
    "region": "Cloud Valley",
    "ingredients": [
      "Wish Flower Seed Juice",
      "Moongirth Pollen",
      "Furball Rat Fur Jelly"
    ],
    "processing": "2 Wish Flower Seed → Wish Flower Seed Juice (Extractor); 2 Moongirth → Moongirth Pollen (Roaster); 2 Furball Rat Fur → Furball Rat Fur Jelly (Mixer); Brewing: Fire Stage 2; add an ingredient; Fire Stage 1; add ingredients",
    "effect": "Treats mild poisoning.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 54,
    "name": "Anti-rhinorrhea Candy",
    "type": "candy",
    "description": "Eases a runny nose.",
    "region": "Cloud Valley",
    "ingredients": [
      "Bellody Flower Juice",
      "Mole Crown Powder",
      "Cloudbloom Jelly"
    ],
    "processing": "2 Bellbloom → Bellody Flower Juice (Extractor); 2 Mole Crown → Mole Crown Powder (Roaster); 2 Cloudbloom Fruit → Cloudbloom Jelly (Mixer); Brewing: Add ingredients; Fire Stage 4; Stir Right",
    "effect": "Eases a runny nose.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 55,
    "name": "Granny's Wisdom Candy",
    "type": "candy",
    "description": "Grants wisdom.",
    "region": "Cloud Valley",
    "ingredients": [
      "Lunarleaf Hair Juice",
      "Bellody Flower Juice",
      "Cloud Gecko Jelly"
    ],
    "processing": "2 Leafbeaver Hair → Lunarleaf Hair Juice (Extractor); 2 Bellbloom → Bellody Flower Juice (Extractor); 2 Cloud Gecko → Cloud Gecko Jelly (Mixer); Brewing: Add ingredients; Stir Right; Fire Stage 2",
    "effect": "Grants wisdom.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 56,
    "name": "Morale Candy",
    "type": "candy",
    "description": "Motivates the eater.",
    "region": "Cloud Valley",
    "ingredients": [
      "Lunarleaf Hair Juice",
      "Honey Piglet Bubble Powder"
    ],
    "processing": "2 Leafbeaver Hair → Lunarleaf Hair Juice (Extractor); 4 Honey Piglet Bubble → Honey Piglet Bubble Powder (Roaster); Brewing: Fire Stage 5; add ingredients; Stir Left; Fire Stage 5",
    "effect": "Motivates the eater.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 57,
    "name": "Dental Care Candy",
    "type": "candy",
    "description": "Treats tooth decay.",
    "region": "Cloud Valley",
    "ingredients": [
      "Mole Crown Powder",
      "Cloud Gecko Jelly",
      "Nectar Moth Jelly"
    ],
    "processing": "2 Mole Crown → Mole Crown Powder (Roaster); 2 Cloud Gecko → Cloud Gecko Jelly (Mixer); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Add ingredients; Stir Right; Fire Stage 3; add an ingredient",
    "effect": "Treats tooth decay.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 58,
    "name": "Bawl Candy",
    "type": "candy",
    "description": "Makes the eater cry.",
    "region": "Cloud Valley",
    "ingredients": [
      "Wish Flower Seed Juice",
      "Grass Whistler Juice",
      "Cotton Doggy Fluff Jelly"
    ],
    "processing": "2 Wish Flower Seed → Wish Flower Seed Juice (Extractor); 2 Grass Whistler → Grass Whistler Juice (Extractor); 4 Cotton Doggy Fluff → Cotton Doggy Fluff Jelly (Mixer); Brewing: Add ingredients; Fire Stage 1; Stir Left; Fire Stage 4",
    "effect": "Makes the eater cry.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 59,
    "name": "Déjà Vu Candy",
    "type": "candy",
    "description": "Creates a sense of deja vu.",
    "region": "Cloud Valley",
    "ingredients": [
      "Bellody Flower Juice",
      "Cotton Doggy Fluff Jelly"
    ],
    "processing": "2 Bellbloom → Bellody Flower Juice (Extractor); 2 Cotton Doggy Fluff → Cotton Doggy Fluff Jelly (Mixer); Brewing: Fire Stage 2; add an ingredient; Fire Stage 3; add an ingredient; Fire Stage 4",
    "effect": "Creates a sense of deja vu.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 60,
    "name": "Filling Candy",
    "type": "candy",
    "description": "Makes the eater feel full.",
    "region": "Cloud Valley",
    "ingredients": [
      "Honey Piglet Bubble Powder",
      "Furball Rat Fur Jelly",
      "Cloudbloom Jelly"
    ],
    "processing": "4 Honey Piglet Bubble → Honey Piglet Bubble Powder (Roaster); 2 Furball Rat Fur → Furball Rat Fur Jelly (Mixer); 2 Cloudbloom Fruit → Cloudbloom Jelly (Mixer); Brewing: Add ingredients; Stir Right; add an ingredient; Fire Stage 3",
    "effect": "Makes the eater feel full.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 61,
    "name": "Misfortune Candy",
    "type": "candy",
    "description": "Brings a little misfortune.",
    "region": "Cloud Valley",
    "ingredients": [
      "Mole Crown Powder",
      "Dried Raccoon Tail Fur",
      "Nectar Moth Jelly"
    ],
    "processing": "2 Mole Crown → Mole Crown Powder (Roaster); 4 Raccoon Tail Fur → Dried Raccoon Tail Fur (Roaster); 2 Nectar Moth → Nectar Moth Jelly (Mixer); Brewing: Add an ingredient; Fire Stage 2; add an ingredient; Stir Left; add an ingredient",
    "effect": "Brings a little misfortune.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 62,
    "name": "Nice Dream Candy",
    "type": "candy",
    "description": "Gives the eater a pleasant dream that night.",
    "region": "Cloud Valley",
    "ingredients": [
      "Grass Whistler Juice",
      "Moongirth Pollen",
      "Tail-breathing Croc Water Powder"
    ],
    "processing": "2 Grass Whistler → Grass Whistler Juice (Extractor); 2 Moongirth → Moongirth Pollen (Roaster); 4 Tail-breathing Croc Water → Tail-breathing Croc Water Powder (Roaster); Brewing: Fire Stage 1; add an ingredient; Stir Right; add ingredients",
    "effect": "Gives the eater a pleasant dream that night.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 63,
    "name": "Sweet Curse Candy",
    "type": "candy",
    "description": "Makes everything the eater eats taste sweet.",
    "region": "Starlit Cave",
    "ingredients": [
      "Shooting Star Seed Powder",
      "Soil Diver Horn Jelly"
    ],
    "processing": "2 Shooting Star Seed → Shooting Star Seed Powder (Roaster); 2 Soil Diver Horn Shard → Soil Diver Horn Jelly (Mixer); Brewing: Fire Stage 5; add ingredients; Stir Left",
    "effect": "Makes everything the eater eats taste sweet.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 64,
    "name": "Warm Comfort Candy",
    "type": "candy",
    "description": "Spreads warmth through the body.",
    "region": "Starlit Cave",
    "ingredients": [
      "Ground Nailer Hair Oil",
      "Dream Orb Jelly"
    ],
    "processing": "2 Ground Nailer Head Fur → Ground Nailer Hair Oil (Extractor); 2 Dream Orb's Orb → Dream Orb Jelly (Mixer); Brewing: Add ingredients; Fire Stage 2; Stir Right",
    "effect": "Spreads warmth through the body.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 65,
    "name": "Heavy Press Candy",
    "type": "candy",
    "description": "Makes the body feel heavy.",
    "region": "Starlit Cave",
    "ingredients": [
      "Fog Fox Tail Fur Powder",
      "Water Dragonfly Jelly"
    ],
    "processing": "2 Fog Fox Tail Fur → Fog Fox Tail Fur Powder (Roaster); 2 Water Dragonfly → Water Dragonfly Jelly (Mixer); Brewing: Add ingredients; Stir Right; Fire Stage 4",
    "effect": "Makes the body feel heavy.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 66,
    "name": "Don't Move Candy",
    "type": "candy",
    "description": "Slightly stiffens the body.",
    "region": "Starlit Cave",
    "ingredients": [
      "Cliff Root Jelly",
      "Phantom Jellyfish Jelly"
    ],
    "processing": "2 Cliff Root → Cliff Root Jelly (Mixer); 2 Phantom Jellyfish → Phantom Jellyfish Jelly (Mixer); Brewing: Add ingredients; Stir Right; Fire Stage 1",
    "effect": "Slightly stiffens the body.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 67,
    "name": "Foresight Candy",
    "type": "candy",
    "description": "Shows fragments of the future.",
    "region": "Starlit Cave",
    "ingredients": [
      "Duckweed Nectar Juice",
      "Roast Fort Rat",
      "Soil Diver Horn Jelly"
    ],
    "processing": "2 Duckweed Nectar → Duckweed Nectar Juice (Extractor); 2 Fort Rat → Roast Fort Rat (Roaster); 2 Soil Diver Horn Shard → Soil Diver Horn Jelly (Mixer); Brewing: Fire Stage 1; add an ingredient; Fire Stage 5; add ingredients",
    "effect": "Shows fragments of the future.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 68,
    "name": "Cool Head Candy",
    "type": "candy",
    "description": "Relieves headaches.",
    "region": "Starlit Cave",
    "ingredients": [
      "Duckweed Nectar Juice",
      "Ground Nailer Hair Oil",
      "Fog Fox Tail Fur Powder"
    ],
    "processing": "2 Duckweed Nectar → Duckweed Nectar Juice (Extractor); 2 Ground Nailer Head Fur → Ground Nailer Hair Oil (Extractor); 2 Fog Fox Tail Fur → Fog Fox Tail Fur Powder (Roaster); Brewing: Fire Stage 5; add ingredients; Stir Left; Fire Stage 1",
    "effect": "Relieves headaches.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 69,
    "name": "Calm Stomach Candy",
    "type": "candy",
    "description": "Eases an upset stomach.",
    "region": "Starlit Cave",
    "ingredients": [
      "Fog Fox Tail Fur Powder",
      "Dream Orb Jelly",
      "Cliff Root Jelly"
    ],
    "processing": "2 Fog Fox Tail Fur → Fog Fox Tail Fur Powder (Roaster); 2 Dream Orb's Orb → Dream Orb Jelly (Mixer); 2 Cliff Root → Cliff Root Jelly (Mixer); Brewing: Add ingredients; Fire Stage 2; add an ingredient; Stir Right",
    "effect": "Eases an upset stomach.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 70,
    "name": "Light Step Candy",
    "type": "candy",
    "description": "Makes the eater light-footed.",
    "region": "Starlit Cave",
    "ingredients": [
      "Ground Nailer Hair Oil",
      "Shooting Star Seed Powder",
      "Phantom Jellyfish Jelly"
    ],
    "processing": "2 Ground Nailer Head Fur → Ground Nailer Hair Oil (Extractor); 2 Shooting Star Seed → Shooting Star Seed Powder (Roaster); 2 Phantom Jellyfish → Phantom Jellyfish Jelly (Mixer); Brewing: Add ingredients; Fire Stage 3; Stir Left; add an ingredient",
    "effect": "Makes the eater light-footed.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 71,
    "name": "Whisper Candy",
    "type": "candy",
    "description": "Makes the eater speak more softly while being heard more clearly.",
    "region": "Starlit Cave",
    "ingredients": [
      "Dried Jelly Shell",
      "Phantom Jellyfish Jelly"
    ],
    "processing": "4 Jelly Shell's Shell → Dried Jelly Shell (Roaster); 2 Phantom Jellyfish → Phantom Jellyfish Jelly (Mixer); Brewing: Add an ingredient; Stir Right; Fire Stage 4; add an ingredient",
    "effect": "Makes the eater speak more softly while being heard more clearly.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 72,
    "name": "Deep Voice Candy",
    "type": "candy",
    "description": "Makes the eater's voice deeper and more intimidating.",
    "region": "Starlit Cave",
    "ingredients": [
      "Buoyancy Fruit Juice",
      "Shooting Star Seed Powder"
    ],
    "processing": "4 Buoyancy Herb → Buoyancy Fruit Juice (Extractor); 2 Shooting Star Seed → Shooting Star Seed Powder (Roaster); Brewing: Fire Stage 1; add an ingredient; Stir Right; add an ingredient",
    "effect": "Makes the eater's voice deeper and more intimidating.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 73,
    "name": "Sharp Ear Candy",
    "type": "candy",
    "description": "Improves hearing, including faint sounds and distant whispers.",
    "region": "Starlit Cave",
    "ingredients": [
      "Dried Moon Brilliance Tail Scale",
      "Roast Fort Rat",
      "Water Dragonfly Jelly"
    ],
    "processing": "4 Moon Brilliance Tail Scale → Dried Moon Brilliance Tail Scale (Roaster); 2 Fort Rat → Roast Fort Rat (Roaster); 2 Water Dragonfly → Water Dragonfly Jelly (Mixer); Brewing: Fire Stage 2; Stir Left; Fire Stage 4",
    "effect": "Improves hearing, including faint sounds and distant whispers.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 74,
    "name": "Quick Reflex Candy",
    "type": "candy",
    "description": "Increases reaction speed.",
    "region": "Starlit Cave",
    "ingredients": [
      "Duckweed Nectar Juice",
      "Dried Jelly Shell",
      "Cliff Root Jelly"
    ],
    "processing": "2 Duckweed Nectar → Duckweed Nectar Juice (Extractor); 4 Jelly Shell's Shell → Dried Jelly Shell (Roaster); 2 Cliff Root → Cliff Root Jelly (Mixer); Brewing: Add ingredients; Stir Right; add an ingredient; Fire Stage 5",
    "effect": "Increases reaction speed.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 75,
    "name": "Soft Grip Candy",
    "type": "candy",
    "description": "Weakens the fingers for delicate tasks that call for a lighter touch.",
    "region": "Starlit Cave",
    "ingredients": [
      "Buoyancy Fruit Juice",
      "Soil Diver Horn Jelly",
      "Water Dragonfly Jelly"
    ],
    "processing": "4 Buoyancy Herb → Buoyancy Fruit Juice (Extractor); 2 Soil Diver Horn Shard → Soil Diver Horn Jelly (Mixer); 2 Water Dragonfly → Water Dragonfly Jelly (Mixer); Brewing: Fire Stage 1; add an ingredient; Stir Right; add ingredients; Fire Stage 5",
    "effect": "Weakens finger strength for delicate maneuvers where force should be avoided.",
    "unlock": "Directly known in the Encyclopedia."
  },
  {
    "id": 76,
    "name": "Tick Tock Candy",
    "type": "candy",
    "description": "Helps the eater keep a steady rhythm.",
    "region": "Starlit Cave",
    "ingredients": [
      "Roast Fort Rat",
      "Peanut Bat Husk Jelly",
      "Dream Orb Jelly"
    ],
    "processing": "2 Fort Rat → Roast Fort Rat (Roaster); 4 Peanut Bat Wing Husk → Peanut Bat Husk Jelly (Mixer); 2 Dream Orb's Orb → Dream Orb Jelly (Mixer); Brewing: Add ingredients; Fire Stage 3; add an ingredient; Stir Left; Fire Stage 3",
    "effect": "Helps the eater keep a steady rhythm.",
    "unlock": "Directly known in the Encyclopedia."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = RECIPES;
}
