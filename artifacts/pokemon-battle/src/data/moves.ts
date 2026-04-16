import type { Move } from "./types";

export const MOVES: Record<string, Move> = {
  "10000000voltthunderbolt": {
    "id": "10000000voltthunderbolt",
    "name": "10,000,000 Volt Thunderbolt",
    "type": "Electric",
    "category": "Special",
    "power": 195,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "10,000,000 Volt Thunderbolt",
    "highCritRatio": true
  },
  "absorb": {
    "id": "absorb",
    "name": "Absorb",
    "type": "Grass",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Absorb",
    "healPercent": 50
  },
  "accelerock": {
    "id": "accelerock",
    "name": "Accelerock",
    "type": "Rock",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Accelerock",
    "priority": 1
  },
  "acid": {
    "id": "acid",
    "name": "Acid",
    "type": "Poison",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Acid",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "acidarmor": {
    "id": "acidarmor",
    "name": "Acid Armor",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Acid Armor",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 2
      }
    ]
  },
  "aciddownpour": {
    "id": "aciddownpour",
    "name": "Acid Downpour",
    "type": "Poison",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Acid Downpour"
  },
  "acidspray": {
    "id": "acidspray",
    "name": "Acid Spray",
    "type": "Poison",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Acid Spray",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -2
      }
    ]
  },
  "acrobatics": {
    "id": "acrobatics",
    "name": "Acrobatics",
    "type": "Flying",
    "category": "Physical",
    "power": 55,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Acrobatics"
  },
  "acupressure": {
    "id": "acupressure",
    "name": "Acupressure",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Acupressure"
  },
  "aerialace": {
    "id": "aerialace",
    "name": "Aerial Ace",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Aerial Ace"
  },
  "aeroblast": {
    "id": "aeroblast",
    "name": "Aeroblast",
    "type": "Flying",
    "category": "Special",
    "power": 100,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Aeroblast",
    "highCritRatio": true
  },
  "afteryou": {
    "id": "afteryou",
    "name": "After You",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "After You"
  },
  "agility": {
    "id": "agility",
    "name": "Agility",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Agility",
    "statChanges": [
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "aircutter": {
    "id": "aircutter",
    "name": "Air Cutter",
    "type": "Flying",
    "category": "Special",
    "power": 60,
    "accuracy": 95,
    "pp": 25,
    "maxPp": 25,
    "description": "Air Cutter",
    "highCritRatio": true
  },
  "airslash": {
    "id": "airslash",
    "name": "Air Slash",
    "type": "Flying",
    "category": "Special",
    "power": 75,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Air Slash"
  },
  "alloutpummeling": {
    "id": "alloutpummeling",
    "name": "All-Out Pummeling",
    "type": "Fighting",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "All-Out Pummeling"
  },
  "alluringvoice": {
    "id": "alluringvoice",
    "name": "Alluring Voice",
    "type": "Fairy",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Alluring Voice"
  },
  "allyswitch": {
    "id": "allyswitch",
    "name": "Ally Switch",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Ally Switch",
    "priority": 2
  },
  "amnesia": {
    "id": "amnesia",
    "name": "Amnesia",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Amnesia",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": 2
      }
    ]
  },
  "anchorshot": {
    "id": "anchorshot",
    "name": "Anchor Shot",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Anchor Shot"
  },
  "ancientpower": {
    "id": "ancientpower",
    "name": "Ancient Power",
    "type": "Rock",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Ancient Power"
  },
  "appleacid": {
    "id": "appleacid",
    "name": "Apple Acid",
    "type": "Grass",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Apple Acid",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "aquacutter": {
    "id": "aquacutter",
    "name": "Aqua Cutter",
    "type": "Water",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Aqua Cutter",
    "highCritRatio": true
  },
  "aquajet": {
    "id": "aquajet",
    "name": "Aqua Jet",
    "type": "Water",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Aqua Jet",
    "priority": 1
  },
  "aquaring": {
    "id": "aquaring",
    "name": "Aqua Ring",
    "type": "Water",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Aqua Ring"
  },
  "aquastep": {
    "id": "aquastep",
    "name": "Aqua Step",
    "type": "Water",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Aqua Step"
  },
  "aquatail": {
    "id": "aquatail",
    "name": "Aqua Tail",
    "type": "Water",
    "category": "Physical",
    "power": 90,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Aqua Tail"
  },
  "armthrust": {
    "id": "armthrust",
    "name": "Arm Thrust",
    "type": "Fighting",
    "category": "Physical",
    "power": 15,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Arm Thrust",
    "multiHit": [
      2,
      5
    ]
  },
  "armorcannon": {
    "id": "armorcannon",
    "name": "Armor Cannon",
    "type": "Fire",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Armor Cannon",
    "selfStatChanges": [
      {
        "stat": "defense",
        "stages": -1
      },
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "aromatherapy": {
    "id": "aromatherapy",
    "name": "Aromatherapy",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Aromatherapy"
  },
  "aromaticmist": {
    "id": "aromaticmist",
    "name": "Aromatic Mist",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Aromatic Mist",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": 1
      }
    ]
  },
  "assist": {
    "id": "assist",
    "name": "Assist",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Assist"
  },
  "assurance": {
    "id": "assurance",
    "name": "Assurance",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Assurance"
  },
  "astonish": {
    "id": "astonish",
    "name": "Astonish",
    "type": "Ghost",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Astonish"
  },
  "astralbarrage": {
    "id": "astralbarrage",
    "name": "Astral Barrage",
    "type": "Ghost",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Astral Barrage"
  },
  "attackorder": {
    "id": "attackorder",
    "name": "Attack Order",
    "type": "Bug",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Attack Order",
    "highCritRatio": true
  },
  "attract": {
    "id": "attract",
    "name": "Attract",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Attract"
  },
  "aurasphere": {
    "id": "aurasphere",
    "name": "Aura Sphere",
    "type": "Fighting",
    "category": "Special",
    "power": 80,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Aura Sphere"
  },
  "aurawheel": {
    "id": "aurawheel",
    "name": "Aura Wheel",
    "type": "Electric",
    "category": "Physical",
    "power": 110,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Aura Wheel"
  },
  "aurorabeam": {
    "id": "aurorabeam",
    "name": "Aurora Beam",
    "type": "Ice",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Aurora Beam",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "auroraveil": {
    "id": "auroraveil",
    "name": "Aurora Veil",
    "type": "Ice",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Aurora Veil"
  },
  "autotomize": {
    "id": "autotomize",
    "name": "Autotomize",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Autotomize",
    "statChanges": [
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "avalanche": {
    "id": "avalanche",
    "name": "Avalanche",
    "type": "Ice",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Avalanche",
    "priority": -4
  },
  "axekick": {
    "id": "axekick",
    "name": "Axe Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Axe Kick"
  },
  "babydolleyes": {
    "id": "babydolleyes",
    "name": "Baby-Doll Eyes",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Baby-Doll Eyes",
    "priority": 1,
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "banefulbunker": {
    "id": "banefulbunker",
    "name": "Baneful Bunker",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Baneful Bunker",
    "priority": 4
  },
  "barbbarrage": {
    "id": "barbbarrage",
    "name": "Barb Barrage",
    "type": "Poison",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Barb Barrage",
    "effect": "poison",
    "effectChance": 50
  },
  "barrage": {
    "id": "barrage",
    "name": "Barrage",
    "type": "Normal",
    "category": "Physical",
    "power": 15,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Barrage",
    "multiHit": [
      2,
      5
    ]
  },
  "barrier": {
    "id": "barrier",
    "name": "Barrier",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Barrier",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 2
      }
    ]
  },
  "batonpass": {
    "id": "batonpass",
    "name": "Baton Pass",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Baton Pass"
  },
  "beakblast": {
    "id": "beakblast",
    "name": "Beak Blast",
    "type": "Flying",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Beak Blast",
    "priority": -3
  },
  "beatup": {
    "id": "beatup",
    "name": "Beat Up",
    "type": "Dark",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Beat Up"
  },
  "behemothbash": {
    "id": "behemothbash",
    "name": "Behemoth Bash",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Behemoth Bash"
  },
  "behemothblade": {
    "id": "behemothblade",
    "name": "Behemoth Blade",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Behemoth Blade"
  },
  "belch": {
    "id": "belch",
    "name": "Belch",
    "type": "Poison",
    "category": "Special",
    "power": 120,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Belch"
  },
  "bellydrum": {
    "id": "bellydrum",
    "name": "Belly Drum",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Belly Drum"
  },
  "bestow": {
    "id": "bestow",
    "name": "Bestow",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Bestow"
  },
  "bide": {
    "id": "bide",
    "name": "Bide",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Bide",
    "priority": 1
  },
  "bind": {
    "id": "bind",
    "name": "Bind",
    "type": "Normal",
    "category": "Physical",
    "power": 15,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Bind"
  },
  "bite": {
    "id": "bite",
    "name": "Bite",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Bite"
  },
  "bitterblade": {
    "id": "bitterblade",
    "name": "Bitter Blade",
    "type": "Fire",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Bitter Blade",
    "healPercent": 50
  },
  "bittermalice": {
    "id": "bittermalice",
    "name": "Bitter Malice",
    "type": "Ghost",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Bitter Malice",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "blackholeeclipse": {
    "id": "blackholeeclipse",
    "name": "Black Hole Eclipse",
    "type": "Dark",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Black Hole Eclipse"
  },
  "blastburn": {
    "id": "blastburn",
    "name": "Blast Burn",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Blast Burn"
  },
  "blazekick": {
    "id": "blazekick",
    "name": "Blaze Kick",
    "type": "Fire",
    "category": "Physical",
    "power": 85,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Blaze Kick",
    "effect": "burn",
    "effectChance": 10,
    "highCritRatio": true
  },
  "blazingtorque": {
    "id": "blazingtorque",
    "name": "Blazing Torque",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Blazing Torque",
    "effect": "burn",
    "effectChance": 30
  },
  "bleakwindstorm": {
    "id": "bleakwindstorm",
    "name": "Bleakwind Storm",
    "type": "Flying",
    "category": "Special",
    "power": 100,
    "accuracy": 80,
    "pp": 10,
    "maxPp": 10,
    "description": "Bleakwind Storm",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "blizzard": {
    "id": "blizzard",
    "name": "Blizzard",
    "type": "Ice",
    "category": "Special",
    "power": 110,
    "accuracy": 70,
    "pp": 5,
    "maxPp": 5,
    "description": "Blizzard",
    "effect": "freeze",
    "effectChance": 10
  },
  "block": {
    "id": "block",
    "name": "Block",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Block"
  },
  "bloodmoon": {
    "id": "bloodmoon",
    "name": "Blood Moon",
    "type": "Normal",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Blood Moon"
  },
  "bloomdoom": {
    "id": "bloomdoom",
    "name": "Bloom Doom",
    "type": "Grass",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Bloom Doom"
  },
  "blueflare": {
    "id": "blueflare",
    "name": "Blue Flare",
    "type": "Fire",
    "category": "Special",
    "power": 130,
    "accuracy": 85,
    "pp": 5,
    "maxPp": 5,
    "description": "Blue Flare",
    "effect": "burn",
    "effectChance": 20
  },
  "bodypress": {
    "id": "bodypress",
    "name": "Body Press",
    "type": "Fighting",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Body Press"
  },
  "bodyslam": {
    "id": "bodyslam",
    "name": "Body Slam",
    "type": "Normal",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Body Slam",
    "effect": "paralysis",
    "effectChance": 30
  },
  "boltbeak": {
    "id": "boltbeak",
    "name": "Bolt Beak",
    "type": "Electric",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Bolt Beak"
  },
  "boltstrike": {
    "id": "boltstrike",
    "name": "Bolt Strike",
    "type": "Electric",
    "category": "Physical",
    "power": 130,
    "accuracy": 85,
    "pp": 5,
    "maxPp": 5,
    "description": "Bolt Strike",
    "effect": "paralysis",
    "effectChance": 20
  },
  "boneclub": {
    "id": "boneclub",
    "name": "Bone Club",
    "type": "Ground",
    "category": "Physical",
    "power": 65,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Bone Club"
  },
  "bonerush": {
    "id": "bonerush",
    "name": "Bone Rush",
    "type": "Ground",
    "category": "Physical",
    "power": 25,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Bone Rush",
    "multiHit": [
      2,
      5
    ]
  },
  "bonemerang": {
    "id": "bonemerang",
    "name": "Bonemerang",
    "type": "Ground",
    "category": "Physical",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Bonemerang",
    "multiHit": [
      2,
      2
    ]
  },
  "boomburst": {
    "id": "boomburst",
    "name": "Boomburst",
    "type": "Normal",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Boomburst"
  },
  "bounce": {
    "id": "bounce",
    "name": "Bounce",
    "type": "Flying",
    "category": "Physical",
    "power": 85,
    "accuracy": 85,
    "pp": 5,
    "maxPp": 5,
    "description": "Bounce",
    "effect": "paralysis",
    "effectChance": 30
  },
  "branchpoke": {
    "id": "branchpoke",
    "name": "Branch Poke",
    "type": "Grass",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Branch Poke"
  },
  "bravebird": {
    "id": "bravebird",
    "name": "Brave Bird",
    "type": "Flying",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Brave Bird",
    "recoilPercent": 33
  },
  "breakingswipe": {
    "id": "breakingswipe",
    "name": "Breaking Swipe",
    "type": "Dragon",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Breaking Swipe",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "breakneckblitz": {
    "id": "breakneckblitz",
    "name": "Breakneck Blitz",
    "type": "Normal",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Breakneck Blitz"
  },
  "brickbreak": {
    "id": "brickbreak",
    "name": "Brick Break",
    "type": "Fighting",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Brick Break"
  },
  "brine": {
    "id": "brine",
    "name": "Brine",
    "type": "Water",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Brine"
  },
  "brutalswing": {
    "id": "brutalswing",
    "name": "Brutal Swing",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Brutal Swing"
  },
  "bubble": {
    "id": "bubble",
    "name": "Bubble",
    "type": "Water",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Bubble",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "bubblebeam": {
    "id": "bubblebeam",
    "name": "Bubble Beam",
    "type": "Water",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Bubble Beam",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "bugbite": {
    "id": "bugbite",
    "name": "Bug Bite",
    "type": "Bug",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Bug Bite"
  },
  "bugbuzz": {
    "id": "bugbuzz",
    "name": "Bug Buzz",
    "type": "Bug",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Bug Buzz",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "bulkup": {
    "id": "bulkup",
    "name": "Bulk Up",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Bulk Up",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "defense",
        "stages": 1
      }
    ]
  },
  "bulldoze": {
    "id": "bulldoze",
    "name": "Bulldoze",
    "type": "Ground",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Bulldoze",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "bulletpunch": {
    "id": "bulletpunch",
    "name": "Bullet Punch",
    "type": "Steel",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Bullet Punch",
    "priority": 1
  },
  "bulletseed": {
    "id": "bulletseed",
    "name": "Bullet Seed",
    "type": "Grass",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Bullet Seed",
    "multiHit": [
      2,
      5
    ]
  },
  "burnup": {
    "id": "burnup",
    "name": "Burn Up",
    "type": "Fire",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Burn Up"
  },
  "burningbulwark": {
    "id": "burningbulwark",
    "name": "Burning Bulwark",
    "type": "Fire",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Burning Bulwark",
    "priority": 4
  },
  "burningjealousy": {
    "id": "burningjealousy",
    "name": "Burning Jealousy",
    "type": "Fire",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Burning Jealousy"
  },
  "calmmind": {
    "id": "calmmind",
    "name": "Calm Mind",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Calm Mind",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": 1
      },
      {
        "stat": "specialDefense",
        "stages": 1
      }
    ]
  },
  "camouflage": {
    "id": "camouflage",
    "name": "Camouflage",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Camouflage"
  },
  "captivate": {
    "id": "captivate",
    "name": "Captivate",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Captivate",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "catastropika": {
    "id": "catastropika",
    "name": "Catastropika",
    "type": "Electric",
    "category": "Physical",
    "power": 210,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Catastropika"
  },
  "ceaselessedge": {
    "id": "ceaselessedge",
    "name": "Ceaseless Edge",
    "type": "Dark",
    "category": "Physical",
    "power": 65,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Ceaseless Edge"
  },
  "celebrate": {
    "id": "celebrate",
    "name": "Celebrate",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Celebrate"
  },
  "charge": {
    "id": "charge",
    "name": "Charge",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Charge",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": 1
      }
    ]
  },
  "chargebeam": {
    "id": "chargebeam",
    "name": "Charge Beam",
    "type": "Electric",
    "category": "Special",
    "power": 50,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Charge Beam"
  },
  "charm": {
    "id": "charm",
    "name": "Charm",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Charm",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -2
      }
    ]
  },
  "chatter": {
    "id": "chatter",
    "name": "Chatter",
    "type": "Flying",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Chatter"
  },
  "chillingwater": {
    "id": "chillingwater",
    "name": "Chilling Water",
    "type": "Water",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Chilling Water",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "chillyreception": {
    "id": "chillyreception",
    "name": "Chilly Reception",
    "type": "Ice",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Chilly Reception"
  },
  "chipaway": {
    "id": "chipaway",
    "name": "Chip Away",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Chip Away"
  },
  "chloroblast": {
    "id": "chloroblast",
    "name": "Chloroblast",
    "type": "Grass",
    "category": "Special",
    "power": 150,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Chloroblast"
  },
  "circlethrow": {
    "id": "circlethrow",
    "name": "Circle Throw",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Circle Throw",
    "priority": -6
  },
  "clamp": {
    "id": "clamp",
    "name": "Clamp",
    "type": "Water",
    "category": "Physical",
    "power": 35,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Clamp"
  },
  "clangingscales": {
    "id": "clangingscales",
    "name": "Clanging Scales",
    "type": "Dragon",
    "category": "Special",
    "power": 110,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Clanging Scales"
  },
  "clangoroussoul": {
    "id": "clangoroussoul",
    "name": "Clangorous Soul",
    "type": "Dragon",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Clangorous Soul",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "defense",
        "stages": 1
      },
      {
        "stat": "specialAttack",
        "stages": 1
      },
      {
        "stat": "specialDefense",
        "stages": 1
      },
      {
        "stat": "speed",
        "stages": 1
      }
    ]
  },
  "clangoroussoulblaze": {
    "id": "clangoroussoulblaze",
    "name": "Clangorous Soulblaze",
    "type": "Dragon",
    "category": "Special",
    "power": 185,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Clangorous Soulblaze"
  },
  "clearsmog": {
    "id": "clearsmog",
    "name": "Clear Smog",
    "type": "Poison",
    "category": "Special",
    "power": 50,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Clear Smog"
  },
  "closecombat": {
    "id": "closecombat",
    "name": "Close Combat",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Close Combat",
    "selfStatChanges": [
      {
        "stat": "defense",
        "stages": -1
      },
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "coaching": {
    "id": "coaching",
    "name": "Coaching",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Coaching",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "defense",
        "stages": 1
      }
    ]
  },
  "coil": {
    "id": "coil",
    "name": "Coil",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Coil",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "defense",
        "stages": 1
      },
      {
        "stat": "accuracy",
        "stages": 1
      }
    ]
  },
  "collisioncourse": {
    "id": "collisioncourse",
    "name": "Collision Course",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Collision Course"
  },
  "combattorque": {
    "id": "combattorque",
    "name": "Combat Torque",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Combat Torque",
    "effect": "paralysis",
    "effectChance": 30
  },
  "cometpunch": {
    "id": "cometpunch",
    "name": "Comet Punch",
    "type": "Normal",
    "category": "Physical",
    "power": 18,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Comet Punch",
    "multiHit": [
      2,
      5
    ]
  },
  "comeuppance": {
    "id": "comeuppance",
    "name": "Comeuppance",
    "type": "Dark",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Comeuppance"
  },
  "confide": {
    "id": "confide",
    "name": "Confide",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Confide",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "confuseray": {
    "id": "confuseray",
    "name": "Confuse Ray",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Confuse Ray"
  },
  "confusion": {
    "id": "confusion",
    "name": "Confusion",
    "type": "Psychic",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Confusion"
  },
  "constrict": {
    "id": "constrict",
    "name": "Constrict",
    "type": "Normal",
    "category": "Physical",
    "power": 10,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Constrict",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "continentalcrush": {
    "id": "continentalcrush",
    "name": "Continental Crush",
    "type": "Rock",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Continental Crush"
  },
  "conversion": {
    "id": "conversion",
    "name": "Conversion",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Conversion"
  },
  "conversion2": {
    "id": "conversion2",
    "name": "Conversion 2",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Conversion 2"
  },
  "copycat": {
    "id": "copycat",
    "name": "Copycat",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Copycat"
  },
  "coreenforcer": {
    "id": "coreenforcer",
    "name": "Core Enforcer",
    "type": "Dragon",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Core Enforcer"
  },
  "corkscrewcrash": {
    "id": "corkscrewcrash",
    "name": "Corkscrew Crash",
    "type": "Steel",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Corkscrew Crash"
  },
  "corrosivegas": {
    "id": "corrosivegas",
    "name": "Corrosive Gas",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Corrosive Gas"
  },
  "cosmicpower": {
    "id": "cosmicpower",
    "name": "Cosmic Power",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Cosmic Power",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 1
      },
      {
        "stat": "specialDefense",
        "stages": 1
      }
    ]
  },
  "cottonguard": {
    "id": "cottonguard",
    "name": "Cotton Guard",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Cotton Guard",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 3
      }
    ]
  },
  "cottonspore": {
    "id": "cottonspore",
    "name": "Cotton Spore",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Cotton Spore",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -2
      }
    ]
  },
  "counter": {
    "id": "counter",
    "name": "Counter",
    "type": "Fighting",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Counter",
    "priority": -5
  },
  "courtchange": {
    "id": "courtchange",
    "name": "Court Change",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Court Change"
  },
  "covet": {
    "id": "covet",
    "name": "Covet",
    "type": "Normal",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Covet"
  },
  "crabhammer": {
    "id": "crabhammer",
    "name": "Crabhammer",
    "type": "Water",
    "category": "Physical",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Crabhammer",
    "highCritRatio": true
  },
  "craftyshield": {
    "id": "craftyshield",
    "name": "Crafty Shield",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Crafty Shield",
    "priority": 3
  },
  "crosschop": {
    "id": "crosschop",
    "name": "Cross Chop",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 80,
    "pp": 5,
    "maxPp": 5,
    "description": "Cross Chop",
    "highCritRatio": true
  },
  "crosspoison": {
    "id": "crosspoison",
    "name": "Cross Poison",
    "type": "Poison",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Cross Poison",
    "effect": "poison",
    "effectChance": 10,
    "highCritRatio": true
  },
  "crunch": {
    "id": "crunch",
    "name": "Crunch",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Crunch",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "crushclaw": {
    "id": "crushclaw",
    "name": "Crush Claw",
    "type": "Normal",
    "category": "Physical",
    "power": 75,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Crush Claw",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "crushgrip": {
    "id": "crushgrip",
    "name": "Crush Grip",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Crush Grip"
  },
  "curse": {
    "id": "curse",
    "name": "Curse",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Curse"
  },
  "cut": {
    "id": "cut",
    "name": "Cut",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": 95,
    "pp": 30,
    "maxPp": 30,
    "description": "Cut"
  },
  "darkpulse": {
    "id": "darkpulse",
    "name": "Dark Pulse",
    "type": "Dark",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Dark Pulse"
  },
  "darkvoid": {
    "id": "darkvoid",
    "name": "Dark Void",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 50,
    "pp": 10,
    "maxPp": 10,
    "description": "Dark Void",
    "effect": "sleep",
    "effectChance": 100
  },
  "darkestlariat": {
    "id": "darkestlariat",
    "name": "Darkest Lariat",
    "type": "Dark",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Darkest Lariat"
  },
  "dazzlinggleam": {
    "id": "dazzlinggleam",
    "name": "Dazzling Gleam",
    "type": "Fairy",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dazzling Gleam"
  },
  "decorate": {
    "id": "decorate",
    "name": "Decorate",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Decorate",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 2
      },
      {
        "stat": "specialAttack",
        "stages": 2
      }
    ]
  },
  "defendorder": {
    "id": "defendorder",
    "name": "Defend Order",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Defend Order",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 1
      },
      {
        "stat": "specialDefense",
        "stages": 1
      }
    ]
  },
  "defensecurl": {
    "id": "defensecurl",
    "name": "Defense Curl",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Defense Curl",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 1
      }
    ]
  },
  "defog": {
    "id": "defog",
    "name": "Defog",
    "type": "Flying",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Defog"
  },
  "destinybond": {
    "id": "destinybond",
    "name": "Destiny Bond",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Destiny Bond"
  },
  "detect": {
    "id": "detect",
    "name": "Detect",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Detect",
    "priority": 4
  },
  "devastatingdrake": {
    "id": "devastatingdrake",
    "name": "Devastating Drake",
    "type": "Dragon",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Devastating Drake"
  },
  "diamondstorm": {
    "id": "diamondstorm",
    "name": "Diamond Storm",
    "type": "Rock",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Diamond Storm",
    "selfStatChanges": [
      {
        "stat": "defense",
        "stages": 2
      }
    ]
  },
  "dig": {
    "id": "dig",
    "name": "Dig",
    "type": "Ground",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dig"
  },
  "direclaw": {
    "id": "direclaw",
    "name": "Dire Claw",
    "type": "Poison",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Dire Claw"
  },
  "disable": {
    "id": "disable",
    "name": "Disable",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Disable"
  },
  "disarmingvoice": {
    "id": "disarmingvoice",
    "name": "Disarming Voice",
    "type": "Fairy",
    "category": "Special",
    "power": 40,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Disarming Voice"
  },
  "discharge": {
    "id": "discharge",
    "name": "Discharge",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Discharge",
    "effect": "paralysis",
    "effectChance": 30
  },
  "dive": {
    "id": "dive",
    "name": "Dive",
    "type": "Water",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dive"
  },
  "dizzypunch": {
    "id": "dizzypunch",
    "name": "Dizzy Punch",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dizzy Punch"
  },
  "doodle": {
    "id": "doodle",
    "name": "Doodle",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Doodle"
  },
  "doomdesire": {
    "id": "doomdesire",
    "name": "Doom Desire",
    "type": "Steel",
    "category": "Special",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Doom Desire"
  },
  "doublehit": {
    "id": "doublehit",
    "name": "Double Hit",
    "type": "Normal",
    "category": "Physical",
    "power": 35,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Double Hit",
    "multiHit": [
      2,
      2
    ]
  },
  "doubleironbash": {
    "id": "doubleironbash",
    "name": "Double Iron Bash",
    "type": "Steel",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Double Iron Bash",
    "multiHit": [
      2,
      2
    ]
  },
  "doublekick": {
    "id": "doublekick",
    "name": "Double Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Double Kick",
    "multiHit": [
      2,
      2
    ]
  },
  "doubleshock": {
    "id": "doubleshock",
    "name": "Double Shock",
    "type": "Electric",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Double Shock"
  },
  "doubleslap": {
    "id": "doubleslap",
    "name": "Double Slap",
    "type": "Normal",
    "category": "Physical",
    "power": 15,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Double Slap",
    "multiHit": [
      2,
      5
    ]
  },
  "doubleteam": {
    "id": "doubleteam",
    "name": "Double Team",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Double Team",
    "statChanges": [
      {
        "stat": "evasion",
        "stages": 1
      }
    ]
  },
  "doubleedge": {
    "id": "doubleedge",
    "name": "Double-Edge",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Double-Edge",
    "recoilPercent": 33
  },
  "dracometeor": {
    "id": "dracometeor",
    "name": "Draco Meteor",
    "type": "Dragon",
    "category": "Special",
    "power": 130,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Draco Meteor",
    "selfStatChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "dragonascent": {
    "id": "dragonascent",
    "name": "Dragon Ascent",
    "type": "Flying",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Dragon Ascent",
    "selfStatChanges": [
      {
        "stat": "defense",
        "stages": -1
      },
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "dragonbreath": {
    "id": "dragonbreath",
    "name": "Dragon Breath",
    "type": "Dragon",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Dragon Breath",
    "effect": "paralysis",
    "effectChance": 30
  },
  "dragoncheer": {
    "id": "dragoncheer",
    "name": "Dragon Cheer",
    "type": "Dragon",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Dragon Cheer"
  },
  "dragonclaw": {
    "id": "dragonclaw",
    "name": "Dragon Claw",
    "type": "Dragon",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Dragon Claw"
  },
  "dragondance": {
    "id": "dragondance",
    "name": "Dragon Dance",
    "type": "Dragon",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Dragon Dance",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "speed",
        "stages": 1
      }
    ]
  },
  "dragondarts": {
    "id": "dragondarts",
    "name": "Dragon Darts",
    "type": "Dragon",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dragon Darts",
    "multiHit": [
      2,
      2
    ]
  },
  "dragonenergy": {
    "id": "dragonenergy",
    "name": "Dragon Energy",
    "type": "Dragon",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Dragon Energy"
  },
  "dragonhammer": {
    "id": "dragonhammer",
    "name": "Dragon Hammer",
    "type": "Dragon",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Dragon Hammer"
  },
  "dragonpulse": {
    "id": "dragonpulse",
    "name": "Dragon Pulse",
    "type": "Dragon",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dragon Pulse"
  },
  "dragonrage": {
    "id": "dragonrage",
    "name": "Dragon Rage",
    "type": "Dragon",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Dragon Rage"
  },
  "dragonrush": {
    "id": "dragonrush",
    "name": "Dragon Rush",
    "type": "Dragon",
    "category": "Physical",
    "power": 100,
    "accuracy": 75,
    "pp": 10,
    "maxPp": 10,
    "description": "Dragon Rush"
  },
  "dragontail": {
    "id": "dragontail",
    "name": "Dragon Tail",
    "type": "Dragon",
    "category": "Physical",
    "power": 60,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Dragon Tail",
    "priority": -6
  },
  "drainpunch": {
    "id": "drainpunch",
    "name": "Drain Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Drain Punch",
    "healPercent": 50
  },
  "drainingkiss": {
    "id": "drainingkiss",
    "name": "Draining Kiss",
    "type": "Fairy",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Draining Kiss",
    "healPercent": 75
  },
  "dreameater": {
    "id": "dreameater",
    "name": "Dream Eater",
    "type": "Psychic",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Dream Eater",
    "healPercent": 50
  },
  "drillpeck": {
    "id": "drillpeck",
    "name": "Drill Peck",
    "type": "Flying",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Drill Peck"
  },
  "drillrun": {
    "id": "drillrun",
    "name": "Drill Run",
    "type": "Ground",
    "category": "Physical",
    "power": 80,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Drill Run",
    "highCritRatio": true
  },
  "drumbeating": {
    "id": "drumbeating",
    "name": "Drum Beating",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Drum Beating",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "dualchop": {
    "id": "dualchop",
    "name": "Dual Chop",
    "type": "Dragon",
    "category": "Physical",
    "power": 40,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Dual Chop",
    "multiHit": [
      2,
      2
    ]
  },
  "dualwingbeat": {
    "id": "dualwingbeat",
    "name": "Dual Wingbeat",
    "type": "Flying",
    "category": "Physical",
    "power": 40,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Dual Wingbeat",
    "multiHit": [
      2,
      2
    ]
  },
  "dynamaxcannon": {
    "id": "dynamaxcannon",
    "name": "Dynamax Cannon",
    "type": "Dragon",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Dynamax Cannon"
  },
  "dynamicpunch": {
    "id": "dynamicpunch",
    "name": "Dynamic Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 50,
    "pp": 5,
    "maxPp": 5,
    "description": "Dynamic Punch"
  },
  "earthpower": {
    "id": "earthpower",
    "name": "Earth Power",
    "type": "Ground",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Earth Power",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "earthquake": {
    "id": "earthquake",
    "name": "Earthquake",
    "type": "Ground",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Earthquake"
  },
  "echoedvoice": {
    "id": "echoedvoice",
    "name": "Echoed Voice",
    "type": "Normal",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Echoed Voice"
  },
  "eerieimpulse": {
    "id": "eerieimpulse",
    "name": "Eerie Impulse",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Eerie Impulse",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "eeriespell": {
    "id": "eeriespell",
    "name": "Eerie Spell",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Eerie Spell"
  },
  "eggbomb": {
    "id": "eggbomb",
    "name": "Egg Bomb",
    "type": "Normal",
    "category": "Physical",
    "power": 100,
    "accuracy": 75,
    "pp": 10,
    "maxPp": 10,
    "description": "Egg Bomb"
  },
  "electricterrain": {
    "id": "electricterrain",
    "name": "Electric Terrain",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Electric Terrain"
  },
  "electrify": {
    "id": "electrify",
    "name": "Electrify",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Electrify"
  },
  "electroball": {
    "id": "electroball",
    "name": "Electro Ball",
    "type": "Electric",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Electro Ball"
  },
  "electrodrift": {
    "id": "electrodrift",
    "name": "Electro Drift",
    "type": "Electric",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Electro Drift"
  },
  "electroshot": {
    "id": "electroshot",
    "name": "Electro Shot",
    "type": "Electric",
    "category": "Special",
    "power": 130,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Electro Shot"
  },
  "electroweb": {
    "id": "electroweb",
    "name": "Electroweb",
    "type": "Electric",
    "category": "Special",
    "power": 55,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Electroweb",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "embargo": {
    "id": "embargo",
    "name": "Embargo",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Embargo"
  },
  "ember": {
    "id": "ember",
    "name": "Ember",
    "type": "Fire",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Ember",
    "effect": "burn",
    "effectChance": 10
  },
  "encore": {
    "id": "encore",
    "name": "Encore",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Encore"
  },
  "endeavor": {
    "id": "endeavor",
    "name": "Endeavor",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Endeavor"
  },
  "endure": {
    "id": "endure",
    "name": "Endure",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Endure",
    "priority": 4
  },
  "energyball": {
    "id": "energyball",
    "name": "Energy Ball",
    "type": "Grass",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Energy Ball",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "entrainment": {
    "id": "entrainment",
    "name": "Entrainment",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Entrainment"
  },
  "eruption": {
    "id": "eruption",
    "name": "Eruption",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Eruption"
  },
  "esperwing": {
    "id": "esperwing",
    "name": "Esper Wing",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Esper Wing",
    "highCritRatio": true
  },
  "eternabeam": {
    "id": "eternabeam",
    "name": "Eternabeam",
    "type": "Dragon",
    "category": "Special",
    "power": 160,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Eternabeam"
  },
  "expandingforce": {
    "id": "expandingforce",
    "name": "Expanding Force",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Expanding Force"
  },
  "explosion": {
    "id": "explosion",
    "name": "Explosion",
    "type": "Normal",
    "category": "Physical",
    "power": 250,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Explosion"
  },
  "extrasensory": {
    "id": "extrasensory",
    "name": "Extrasensory",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Extrasensory"
  },
  "extremeevoboost": {
    "id": "extremeevoboost",
    "name": "Extreme Evoboost",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Extreme Evoboost",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 2
      },
      {
        "stat": "defense",
        "stages": 2
      },
      {
        "stat": "specialAttack",
        "stages": 2
      },
      {
        "stat": "specialDefense",
        "stages": 2
      },
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "extremespeed": {
    "id": "extremespeed",
    "name": "Extreme Speed",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Extreme Speed",
    "priority": 2
  },
  "facade": {
    "id": "facade",
    "name": "Facade",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Facade"
  },
  "fairylock": {
    "id": "fairylock",
    "name": "Fairy Lock",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Fairy Lock"
  },
  "fairywind": {
    "id": "fairywind",
    "name": "Fairy Wind",
    "type": "Fairy",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Fairy Wind"
  },
  "fakeout": {
    "id": "fakeout",
    "name": "Fake Out",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Fake Out",
    "priority": 3
  },
  "faketears": {
    "id": "faketears",
    "name": "Fake Tears",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Fake Tears",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -2
      }
    ]
  },
  "falsesurrender": {
    "id": "falsesurrender",
    "name": "False Surrender",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "False Surrender"
  },
  "falseswipe": {
    "id": "falseswipe",
    "name": "False Swipe",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "False Swipe"
  },
  "featherdance": {
    "id": "featherdance",
    "name": "Feather Dance",
    "type": "Flying",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Feather Dance",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -2
      }
    ]
  },
  "feint": {
    "id": "feint",
    "name": "Feint",
    "type": "Normal",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Feint",
    "priority": 2
  },
  "feintattack": {
    "id": "feintattack",
    "name": "Feint Attack",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Feint Attack"
  },
  "fellstinger": {
    "id": "fellstinger",
    "name": "Fell Stinger",
    "type": "Bug",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Fell Stinger"
  },
  "ficklebeam": {
    "id": "ficklebeam",
    "name": "Fickle Beam",
    "type": "Dragon",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Fickle Beam"
  },
  "fierydance": {
    "id": "fierydance",
    "name": "Fiery Dance",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Fiery Dance"
  },
  "fierywrath": {
    "id": "fierywrath",
    "name": "Fiery Wrath",
    "type": "Dark",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Fiery Wrath"
  },
  "filletaway": {
    "id": "filletaway",
    "name": "Fillet Away",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Fillet Away",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 2
      },
      {
        "stat": "specialAttack",
        "stages": 2
      },
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "finalgambit": {
    "id": "finalgambit",
    "name": "Final Gambit",
    "type": "Fighting",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Final Gambit"
  },
  "fireblast": {
    "id": "fireblast",
    "name": "Fire Blast",
    "type": "Fire",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 5,
    "maxPp": 5,
    "description": "Fire Blast",
    "effect": "burn",
    "effectChance": 10
  },
  "firefang": {
    "id": "firefang",
    "name": "Fire Fang",
    "type": "Fire",
    "category": "Physical",
    "power": 65,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Fire Fang",
    "effect": "burn",
    "effectChance": 10
  },
  "firelash": {
    "id": "firelash",
    "name": "Fire Lash",
    "type": "Fire",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Fire Lash",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "firepledge": {
    "id": "firepledge",
    "name": "Fire Pledge",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Fire Pledge"
  },
  "firepunch": {
    "id": "firepunch",
    "name": "Fire Punch",
    "type": "Fire",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Fire Punch",
    "effect": "burn",
    "effectChance": 10
  },
  "firespin": {
    "id": "firespin",
    "name": "Fire Spin",
    "type": "Fire",
    "category": "Special",
    "power": 35,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Fire Spin"
  },
  "firstimpression": {
    "id": "firstimpression",
    "name": "First Impression",
    "type": "Bug",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "First Impression",
    "priority": 2
  },
  "fishiousrend": {
    "id": "fishiousrend",
    "name": "Fishious Rend",
    "type": "Water",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Fishious Rend"
  },
  "fissure": {
    "id": "fissure",
    "name": "Fissure",
    "type": "Ground",
    "category": "Physical",
    "power": null,
    "accuracy": 30,
    "pp": 5,
    "maxPp": 5,
    "description": "Fissure"
  },
  "flail": {
    "id": "flail",
    "name": "Flail",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Flail"
  },
  "flameburst": {
    "id": "flameburst",
    "name": "Flame Burst",
    "type": "Fire",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Flame Burst"
  },
  "flamecharge": {
    "id": "flamecharge",
    "name": "Flame Charge",
    "type": "Fire",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Flame Charge"
  },
  "flamewheel": {
    "id": "flamewheel",
    "name": "Flame Wheel",
    "type": "Fire",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Flame Wheel",
    "effect": "burn",
    "effectChance": 10
  },
  "flamethrower": {
    "id": "flamethrower",
    "name": "Flamethrower",
    "type": "Fire",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Flamethrower",
    "effect": "burn",
    "effectChance": 10
  },
  "flareblitz": {
    "id": "flareblitz",
    "name": "Flare Blitz",
    "type": "Fire",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Flare Blitz",
    "effect": "burn",
    "effectChance": 10,
    "recoilPercent": 33
  },
  "flash": {
    "id": "flash",
    "name": "Flash",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Flash",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "flashcannon": {
    "id": "flashcannon",
    "name": "Flash Cannon",
    "type": "Steel",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Flash Cannon",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "flatter": {
    "id": "flatter",
    "name": "Flatter",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Flatter",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": 1
      }
    ]
  },
  "fleurcannon": {
    "id": "fleurcannon",
    "name": "Fleur Cannon",
    "type": "Fairy",
    "category": "Special",
    "power": 130,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Fleur Cannon",
    "selfStatChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "fling": {
    "id": "fling",
    "name": "Fling",
    "type": "Dark",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Fling"
  },
  "flipturn": {
    "id": "flipturn",
    "name": "Flip Turn",
    "type": "Water",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Flip Turn"
  },
  "floralhealing": {
    "id": "floralhealing",
    "name": "Floral Healing",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Floral Healing"
  },
  "flowershield": {
    "id": "flowershield",
    "name": "Flower Shield",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Flower Shield"
  },
  "flowertrick": {
    "id": "flowertrick",
    "name": "Flower Trick",
    "type": "Grass",
    "category": "Physical",
    "power": 70,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Flower Trick",
    "alwaysCrits": true
  },
  "fly": {
    "id": "fly",
    "name": "Fly",
    "type": "Flying",
    "category": "Physical",
    "power": 90,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Fly"
  },
  "flyingpress": {
    "id": "flyingpress",
    "name": "Flying Press",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Flying Press"
  },
  "focusblast": {
    "id": "focusblast",
    "name": "Focus Blast",
    "type": "Fighting",
    "category": "Special",
    "power": 120,
    "accuracy": 70,
    "pp": 5,
    "maxPp": 5,
    "description": "Focus Blast",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "focusenergy": {
    "id": "focusenergy",
    "name": "Focus Energy",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Focus Energy"
  },
  "focuspunch": {
    "id": "focuspunch",
    "name": "Focus Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 150,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Focus Punch",
    "priority": -3
  },
  "followme": {
    "id": "followme",
    "name": "Follow Me",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Follow Me",
    "priority": 2
  },
  "forcepalm": {
    "id": "forcepalm",
    "name": "Force Palm",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Force Palm",
    "effect": "paralysis",
    "effectChance": 30
  },
  "foresight": {
    "id": "foresight",
    "name": "Foresight",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Foresight"
  },
  "forestscurse": {
    "id": "forestscurse",
    "name": "Forest's Curse",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Forest's Curse"
  },
  "foulplay": {
    "id": "foulplay",
    "name": "Foul Play",
    "type": "Dark",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Foul Play"
  },
  "freezeshock": {
    "id": "freezeshock",
    "name": "Freeze Shock",
    "type": "Ice",
    "category": "Physical",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Freeze Shock",
    "effect": "paralysis",
    "effectChance": 30
  },
  "freezedry": {
    "id": "freezedry",
    "name": "Freeze-Dry",
    "type": "Ice",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Freeze-Dry",
    "effect": "freeze",
    "effectChance": 10
  },
  "freezingglare": {
    "id": "freezingglare",
    "name": "Freezing Glare",
    "type": "Psychic",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Freezing Glare",
    "effect": "freeze",
    "effectChance": 10
  },
  "frenzyplant": {
    "id": "frenzyplant",
    "name": "Frenzy Plant",
    "type": "Grass",
    "category": "Special",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Frenzy Plant"
  },
  "frostbreath": {
    "id": "frostbreath",
    "name": "Frost Breath",
    "type": "Ice",
    "category": "Special",
    "power": 60,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Frost Breath",
    "alwaysCrits": true
  },
  "frustration": {
    "id": "frustration",
    "name": "Frustration",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Frustration"
  },
  "furyattack": {
    "id": "furyattack",
    "name": "Fury Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 15,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Fury Attack",
    "multiHit": [
      2,
      5
    ]
  },
  "furycutter": {
    "id": "furycutter",
    "name": "Fury Cutter",
    "type": "Bug",
    "category": "Physical",
    "power": 40,
    "accuracy": 95,
    "pp": 20,
    "maxPp": 20,
    "description": "Fury Cutter"
  },
  "furyswipes": {
    "id": "furyswipes",
    "name": "Fury Swipes",
    "type": "Normal",
    "category": "Physical",
    "power": 18,
    "accuracy": 80,
    "pp": 15,
    "maxPp": 15,
    "description": "Fury Swipes",
    "multiHit": [
      2,
      5
    ]
  },
  "fusionbolt": {
    "id": "fusionbolt",
    "name": "Fusion Bolt",
    "type": "Electric",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Fusion Bolt"
  },
  "fusionflare": {
    "id": "fusionflare",
    "name": "Fusion Flare",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Fusion Flare"
  },
  "futuresight": {
    "id": "futuresight",
    "name": "Future Sight",
    "type": "Psychic",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Future Sight"
  },
  "gmaxbefuddle": {
    "id": "gmaxbefuddle",
    "name": "G-Max Befuddle",
    "type": "Bug",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Befuddle"
  },
  "gmaxcannonade": {
    "id": "gmaxcannonade",
    "name": "G-Max Cannonade",
    "type": "Water",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Cannonade"
  },
  "gmaxcentiferno": {
    "id": "gmaxcentiferno",
    "name": "G-Max Centiferno",
    "type": "Fire",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Centiferno"
  },
  "gmaxchistrike": {
    "id": "gmaxchistrike",
    "name": "G-Max Chi Strike",
    "type": "Fighting",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Chi Strike"
  },
  "gmaxcuddle": {
    "id": "gmaxcuddle",
    "name": "G-Max Cuddle",
    "type": "Normal",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Cuddle"
  },
  "gmaxdepletion": {
    "id": "gmaxdepletion",
    "name": "G-Max Depletion",
    "type": "Dragon",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Depletion"
  },
  "gmaxdrumsolo": {
    "id": "gmaxdrumsolo",
    "name": "G-Max Drum Solo",
    "type": "Grass",
    "category": "Physical",
    "power": 160,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Drum Solo"
  },
  "gmaxfinale": {
    "id": "gmaxfinale",
    "name": "G-Max Finale",
    "type": "Fairy",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Finale"
  },
  "gmaxfireball": {
    "id": "gmaxfireball",
    "name": "G-Max Fireball",
    "type": "Fire",
    "category": "Physical",
    "power": 160,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Fireball"
  },
  "gmaxfoamburst": {
    "id": "gmaxfoamburst",
    "name": "G-Max Foam Burst",
    "type": "Water",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Foam Burst"
  },
  "gmaxgoldrush": {
    "id": "gmaxgoldrush",
    "name": "G-Max Gold Rush",
    "type": "Normal",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Gold Rush"
  },
  "gmaxgravitas": {
    "id": "gmaxgravitas",
    "name": "G-Max Gravitas",
    "type": "Psychic",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Gravitas"
  },
  "gmaxhydrosnipe": {
    "id": "gmaxhydrosnipe",
    "name": "G-Max Hydrosnipe",
    "type": "Water",
    "category": "Physical",
    "power": 160,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Hydrosnipe"
  },
  "gmaxmalodor": {
    "id": "gmaxmalodor",
    "name": "G-Max Malodor",
    "type": "Poison",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Malodor"
  },
  "gmaxmeltdown": {
    "id": "gmaxmeltdown",
    "name": "G-Max Meltdown",
    "type": "Steel",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Meltdown"
  },
  "gmaxoneblow": {
    "id": "gmaxoneblow",
    "name": "G-Max One Blow",
    "type": "Dark",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max One Blow"
  },
  "gmaxrapidflow": {
    "id": "gmaxrapidflow",
    "name": "G-Max Rapid Flow",
    "type": "Water",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Rapid Flow"
  },
  "gmaxreplenish": {
    "id": "gmaxreplenish",
    "name": "G-Max Replenish",
    "type": "Normal",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Replenish"
  },
  "gmaxresonance": {
    "id": "gmaxresonance",
    "name": "G-Max Resonance",
    "type": "Ice",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Resonance"
  },
  "gmaxsandblast": {
    "id": "gmaxsandblast",
    "name": "G-Max Sandblast",
    "type": "Ground",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Sandblast"
  },
  "gmaxsmite": {
    "id": "gmaxsmite",
    "name": "G-Max Smite",
    "type": "Fairy",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Smite"
  },
  "gmaxsnooze": {
    "id": "gmaxsnooze",
    "name": "G-Max Snooze",
    "type": "Dark",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Snooze"
  },
  "gmaxsteelsurge": {
    "id": "gmaxsteelsurge",
    "name": "G-Max Steelsurge",
    "type": "Steel",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Steelsurge"
  },
  "gmaxstonesurge": {
    "id": "gmaxstonesurge",
    "name": "G-Max Stonesurge",
    "type": "Water",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "G-Max Stonesurge"
  },
  "gmaxstunshock": {
    "id": "gmaxstunshock",
    "name": "G-Max Stun Shock",
    "type": "Electric",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Stun Shock"
  },
  "gmaxsweetness": {
    "id": "gmaxsweetness",
    "name": "G-Max Sweetness",
    "type": "Grass",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Sweetness"
  },
  "gmaxtartness": {
    "id": "gmaxtartness",
    "name": "G-Max Tartness",
    "type": "Grass",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Tartness"
  },
  "gmaxterror": {
    "id": "gmaxterror",
    "name": "G-Max Terror",
    "type": "Ghost",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Terror"
  },
  "gmaxvinelash": {
    "id": "gmaxvinelash",
    "name": "G-Max Vine Lash",
    "type": "Grass",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Vine Lash"
  },
  "gmaxvolcalith": {
    "id": "gmaxvolcalith",
    "name": "G-Max Volcalith",
    "type": "Rock",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Volcalith"
  },
  "gmaxvoltcrash": {
    "id": "gmaxvoltcrash",
    "name": "G-Max Volt Crash",
    "type": "Electric",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Volt Crash"
  },
  "gmaxwildfire": {
    "id": "gmaxwildfire",
    "name": "G-Max Wildfire",
    "type": "Fire",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Wildfire"
  },
  "gmaxwindrage": {
    "id": "gmaxwindrage",
    "name": "G-Max Wind Rage",
    "type": "Flying",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "G-Max Wind Rage"
  },
  "gastroacid": {
    "id": "gastroacid",
    "name": "Gastro Acid",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Gastro Acid"
  },
  "geargrind": {
    "id": "geargrind",
    "name": "Gear Grind",
    "type": "Steel",
    "category": "Physical",
    "power": 50,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Gear Grind",
    "multiHit": [
      2,
      2
    ]
  },
  "gearup": {
    "id": "gearup",
    "name": "Gear Up",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Gear Up"
  },
  "genesissupernova": {
    "id": "genesissupernova",
    "name": "Genesis Supernova",
    "type": "Psychic",
    "category": "Special",
    "power": 185,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Genesis Supernova"
  },
  "geomancy": {
    "id": "geomancy",
    "name": "Geomancy",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Geomancy",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": 2
      },
      {
        "stat": "specialDefense",
        "stages": 2
      },
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "gigadrain": {
    "id": "gigadrain",
    "name": "Giga Drain",
    "type": "Grass",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Giga Drain",
    "healPercent": 50
  },
  "gigaimpact": {
    "id": "gigaimpact",
    "name": "Giga Impact",
    "type": "Normal",
    "category": "Physical",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Giga Impact"
  },
  "gigatonhammer": {
    "id": "gigatonhammer",
    "name": "Gigaton Hammer",
    "type": "Steel",
    "category": "Physical",
    "power": 160,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Gigaton Hammer"
  },
  "gigavolthavoc": {
    "id": "gigavolthavoc",
    "name": "Gigavolt Havoc",
    "type": "Electric",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Gigavolt Havoc"
  },
  "glaciallance": {
    "id": "glaciallance",
    "name": "Glacial Lance",
    "type": "Ice",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Glacial Lance"
  },
  "glaciate": {
    "id": "glaciate",
    "name": "Glaciate",
    "type": "Ice",
    "category": "Special",
    "power": 65,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Glaciate",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "glaiverush": {
    "id": "glaiverush",
    "name": "Glaive Rush",
    "type": "Dragon",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Glaive Rush"
  },
  "glare": {
    "id": "glare",
    "name": "Glare",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Glare",
    "effect": "paralysis",
    "effectChance": 100
  },
  "grassknot": {
    "id": "grassknot",
    "name": "Grass Knot",
    "type": "Grass",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Grass Knot"
  },
  "grasspledge": {
    "id": "grasspledge",
    "name": "Grass Pledge",
    "type": "Grass",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Grass Pledge"
  },
  "grasswhistle": {
    "id": "grasswhistle",
    "name": "Grass Whistle",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 55,
    "pp": 15,
    "maxPp": 15,
    "description": "Grass Whistle",
    "effect": "sleep",
    "effectChance": 100
  },
  "grassyglide": {
    "id": "grassyglide",
    "name": "Grassy Glide",
    "type": "Grass",
    "category": "Physical",
    "power": 55,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Grassy Glide"
  },
  "grassyterrain": {
    "id": "grassyterrain",
    "name": "Grassy Terrain",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Grassy Terrain"
  },
  "gravapple": {
    "id": "gravapple",
    "name": "Grav Apple",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Grav Apple",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "gravity": {
    "id": "gravity",
    "name": "Gravity",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Gravity"
  },
  "growl": {
    "id": "growl",
    "name": "Growl",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Growl",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "growth": {
    "id": "growth",
    "name": "Growth",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Growth",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "specialAttack",
        "stages": 1
      }
    ]
  },
  "grudge": {
    "id": "grudge",
    "name": "Grudge",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Grudge"
  },
  "guardsplit": {
    "id": "guardsplit",
    "name": "Guard Split",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Guard Split"
  },
  "guardswap": {
    "id": "guardswap",
    "name": "Guard Swap",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Guard Swap"
  },
  "guardianofalola": {
    "id": "guardianofalola",
    "name": "Guardian of Alola",
    "type": "Fairy",
    "category": "Special",
    "power": null,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Guardian of Alola"
  },
  "guillotine": {
    "id": "guillotine",
    "name": "Guillotine",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 30,
    "pp": 5,
    "maxPp": 5,
    "description": "Guillotine"
  },
  "gunkshot": {
    "id": "gunkshot",
    "name": "Gunk Shot",
    "type": "Poison",
    "category": "Physical",
    "power": 120,
    "accuracy": 80,
    "pp": 5,
    "maxPp": 5,
    "description": "Gunk Shot",
    "effect": "poison",
    "effectChance": 30
  },
  "gust": {
    "id": "gust",
    "name": "Gust",
    "type": "Flying",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Gust"
  },
  "gyroball": {
    "id": "gyroball",
    "name": "Gyro Ball",
    "type": "Steel",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Gyro Ball"
  },
  "hail": {
    "id": "hail",
    "name": "Hail",
    "type": "Ice",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Hail"
  },
  "hammerarm": {
    "id": "hammerarm",
    "name": "Hammer Arm",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Hammer Arm",
    "selfStatChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "happyhour": {
    "id": "happyhour",
    "name": "Happy Hour",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Happy Hour"
  },
  "hardpress": {
    "id": "hardpress",
    "name": "Hard Press",
    "type": "Steel",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Hard Press"
  },
  "harden": {
    "id": "harden",
    "name": "Harden",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Harden",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 1
      }
    ]
  },
  "haze": {
    "id": "haze",
    "name": "Haze",
    "type": "Ice",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Haze"
  },
  "headcharge": {
    "id": "headcharge",
    "name": "Head Charge",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Head Charge",
    "recoilPercent": 25
  },
  "headsmash": {
    "id": "headsmash",
    "name": "Head Smash",
    "type": "Rock",
    "category": "Physical",
    "power": 150,
    "accuracy": 80,
    "pp": 5,
    "maxPp": 5,
    "description": "Head Smash",
    "recoilPercent": 50
  },
  "headbutt": {
    "id": "headbutt",
    "name": "Headbutt",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Headbutt"
  },
  "headlongrush": {
    "id": "headlongrush",
    "name": "Headlong Rush",
    "type": "Ground",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Headlong Rush",
    "selfStatChanges": [
      {
        "stat": "defense",
        "stages": -1
      },
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "healbell": {
    "id": "healbell",
    "name": "Heal Bell",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Heal Bell"
  },
  "healblock": {
    "id": "healblock",
    "name": "Heal Block",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Heal Block"
  },
  "healorder": {
    "id": "healorder",
    "name": "Heal Order",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Heal Order"
  },
  "healpulse": {
    "id": "healpulse",
    "name": "Heal Pulse",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Heal Pulse"
  },
  "healingwish": {
    "id": "healingwish",
    "name": "Healing Wish",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Healing Wish"
  },
  "heartstamp": {
    "id": "heartstamp",
    "name": "Heart Stamp",
    "type": "Psychic",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Heart Stamp"
  },
  "heartswap": {
    "id": "heartswap",
    "name": "Heart Swap",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Heart Swap"
  },
  "heatcrash": {
    "id": "heatcrash",
    "name": "Heat Crash",
    "type": "Fire",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Heat Crash"
  },
  "heatwave": {
    "id": "heatwave",
    "name": "Heat Wave",
    "type": "Fire",
    "category": "Special",
    "power": 95,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Heat Wave",
    "effect": "burn",
    "effectChance": 10
  },
  "heavyslam": {
    "id": "heavyslam",
    "name": "Heavy Slam",
    "type": "Steel",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Heavy Slam"
  },
  "helpinghand": {
    "id": "helpinghand",
    "name": "Helping Hand",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Helping Hand",
    "priority": 5
  },
  "hex": {
    "id": "hex",
    "name": "Hex",
    "type": "Ghost",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Hex"
  },
  "hiddenpower": {
    "id": "hiddenpower",
    "name": "Hidden Power",
    "type": "Normal",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power"
  },
  "hiddenpowerbug": {
    "id": "hiddenpowerbug",
    "name": "Hidden Power Bug",
    "type": "Bug",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Bug"
  },
  "hiddenpowerdark": {
    "id": "hiddenpowerdark",
    "name": "Hidden Power Dark",
    "type": "Dark",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Dark"
  },
  "hiddenpowerdragon": {
    "id": "hiddenpowerdragon",
    "name": "Hidden Power Dragon",
    "type": "Dragon",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Dragon"
  },
  "hiddenpowerelectric": {
    "id": "hiddenpowerelectric",
    "name": "Hidden Power Electric",
    "type": "Electric",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Electric"
  },
  "hiddenpowerfighting": {
    "id": "hiddenpowerfighting",
    "name": "Hidden Power Fighting",
    "type": "Fighting",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Fighting"
  },
  "hiddenpowerfire": {
    "id": "hiddenpowerfire",
    "name": "Hidden Power Fire",
    "type": "Fire",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Fire"
  },
  "hiddenpowerflying": {
    "id": "hiddenpowerflying",
    "name": "Hidden Power Flying",
    "type": "Flying",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Flying"
  },
  "hiddenpowerghost": {
    "id": "hiddenpowerghost",
    "name": "Hidden Power Ghost",
    "type": "Ghost",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Ghost"
  },
  "hiddenpowergrass": {
    "id": "hiddenpowergrass",
    "name": "Hidden Power Grass",
    "type": "Grass",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Grass"
  },
  "hiddenpowerground": {
    "id": "hiddenpowerground",
    "name": "Hidden Power Ground",
    "type": "Ground",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Ground"
  },
  "hiddenpowerice": {
    "id": "hiddenpowerice",
    "name": "Hidden Power Ice",
    "type": "Ice",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Ice"
  },
  "hiddenpowerpoison": {
    "id": "hiddenpowerpoison",
    "name": "Hidden Power Poison",
    "type": "Poison",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Poison"
  },
  "hiddenpowerpsychic": {
    "id": "hiddenpowerpsychic",
    "name": "Hidden Power Psychic",
    "type": "Psychic",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Psychic"
  },
  "hiddenpowerrock": {
    "id": "hiddenpowerrock",
    "name": "Hidden Power Rock",
    "type": "Rock",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Rock"
  },
  "hiddenpowersteel": {
    "id": "hiddenpowersteel",
    "name": "Hidden Power Steel",
    "type": "Steel",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Steel"
  },
  "hiddenpowerwater": {
    "id": "hiddenpowerwater",
    "name": "Hidden Power Water",
    "type": "Water",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hidden Power Water"
  },
  "highhorsepower": {
    "id": "highhorsepower",
    "name": "High Horsepower",
    "type": "Ground",
    "category": "Physical",
    "power": 95,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "High Horsepower"
  },
  "highjumpkick": {
    "id": "highjumpkick",
    "name": "High Jump Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 130,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "High Jump Kick"
  },
  "holdback": {
    "id": "holdback",
    "name": "Hold Back",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Hold Back"
  },
  "holdhands": {
    "id": "holdhands",
    "name": "Hold Hands",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Hold Hands"
  },
  "honeclaws": {
    "id": "honeclaws",
    "name": "Hone Claws",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Hone Claws",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "accuracy",
        "stages": 1
      }
    ]
  },
  "hornattack": {
    "id": "hornattack",
    "name": "Horn Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Horn Attack"
  },
  "horndrill": {
    "id": "horndrill",
    "name": "Horn Drill",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 30,
    "pp": 5,
    "maxPp": 5,
    "description": "Horn Drill"
  },
  "hornleech": {
    "id": "hornleech",
    "name": "Horn Leech",
    "type": "Grass",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Horn Leech",
    "healPercent": 50
  },
  "howl": {
    "id": "howl",
    "name": "Howl",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Howl",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      }
    ]
  },
  "hurricane": {
    "id": "hurricane",
    "name": "Hurricane",
    "type": "Flying",
    "category": "Special",
    "power": 110,
    "accuracy": 70,
    "pp": 10,
    "maxPp": 10,
    "description": "Hurricane"
  },
  "hydrocannon": {
    "id": "hydrocannon",
    "name": "Hydro Cannon",
    "type": "Water",
    "category": "Special",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Hydro Cannon"
  },
  "hydropump": {
    "id": "hydropump",
    "name": "Hydro Pump",
    "type": "Water",
    "category": "Special",
    "power": 110,
    "accuracy": 80,
    "pp": 5,
    "maxPp": 5,
    "description": "Hydro Pump"
  },
  "hydrosteam": {
    "id": "hydrosteam",
    "name": "Hydro Steam",
    "type": "Water",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Hydro Steam"
  },
  "hydrovortex": {
    "id": "hydrovortex",
    "name": "Hydro Vortex",
    "type": "Water",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Hydro Vortex"
  },
  "hyperbeam": {
    "id": "hyperbeam",
    "name": "Hyper Beam",
    "type": "Normal",
    "category": "Special",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Hyper Beam"
  },
  "hyperdrill": {
    "id": "hyperdrill",
    "name": "Hyper Drill",
    "type": "Normal",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Hyper Drill"
  },
  "hyperfang": {
    "id": "hyperfang",
    "name": "Hyper Fang",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Hyper Fang"
  },
  "hypervoice": {
    "id": "hypervoice",
    "name": "Hyper Voice",
    "type": "Normal",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Hyper Voice"
  },
  "hyperspacefury": {
    "id": "hyperspacefury",
    "name": "Hyperspace Fury",
    "type": "Dark",
    "category": "Physical",
    "power": 100,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Hyperspace Fury",
    "selfStatChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "hyperspacehole": {
    "id": "hyperspacehole",
    "name": "Hyperspace Hole",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Hyperspace Hole"
  },
  "hypnosis": {
    "id": "hypnosis",
    "name": "Hypnosis",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": 60,
    "pp": 20,
    "maxPp": 20,
    "description": "Hypnosis",
    "effect": "sleep",
    "effectChance": 100
  },
  "iceball": {
    "id": "iceball",
    "name": "Ice Ball",
    "type": "Ice",
    "category": "Physical",
    "power": 30,
    "accuracy": 90,
    "pp": 20,
    "maxPp": 20,
    "description": "Ice Ball"
  },
  "icebeam": {
    "id": "icebeam",
    "name": "Ice Beam",
    "type": "Ice",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Ice Beam",
    "effect": "freeze",
    "effectChance": 10
  },
  "iceburn": {
    "id": "iceburn",
    "name": "Ice Burn",
    "type": "Ice",
    "category": "Special",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Ice Burn",
    "effect": "burn",
    "effectChance": 30
  },
  "icefang": {
    "id": "icefang",
    "name": "Ice Fang",
    "type": "Ice",
    "category": "Physical",
    "power": 65,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Ice Fang",
    "effect": "freeze",
    "effectChance": 10
  },
  "icehammer": {
    "id": "icehammer",
    "name": "Ice Hammer",
    "type": "Ice",
    "category": "Physical",
    "power": 100,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Ice Hammer",
    "selfStatChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "icepunch": {
    "id": "icepunch",
    "name": "Ice Punch",
    "type": "Ice",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Ice Punch",
    "effect": "freeze",
    "effectChance": 10
  },
  "iceshard": {
    "id": "iceshard",
    "name": "Ice Shard",
    "type": "Ice",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Ice Shard",
    "priority": 1
  },
  "icespinner": {
    "id": "icespinner",
    "name": "Ice Spinner",
    "type": "Ice",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Ice Spinner"
  },
  "iciclecrash": {
    "id": "iciclecrash",
    "name": "Icicle Crash",
    "type": "Ice",
    "category": "Physical",
    "power": 85,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Icicle Crash"
  },
  "iciclespear": {
    "id": "iciclespear",
    "name": "Icicle Spear",
    "type": "Ice",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Icicle Spear",
    "multiHit": [
      2,
      5
    ]
  },
  "icywind": {
    "id": "icywind",
    "name": "Icy Wind",
    "type": "Ice",
    "category": "Special",
    "power": 55,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Icy Wind",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "imprison": {
    "id": "imprison",
    "name": "Imprison",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Imprison"
  },
  "incinerate": {
    "id": "incinerate",
    "name": "Incinerate",
    "type": "Fire",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Incinerate"
  },
  "infernalparade": {
    "id": "infernalparade",
    "name": "Infernal Parade",
    "type": "Ghost",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Infernal Parade",
    "effect": "burn",
    "effectChance": 30
  },
  "inferno": {
    "id": "inferno",
    "name": "Inferno",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 50,
    "pp": 5,
    "maxPp": 5,
    "description": "Inferno",
    "effect": "burn",
    "effectChance": 100
  },
  "infernooverdrive": {
    "id": "infernooverdrive",
    "name": "Inferno Overdrive",
    "type": "Fire",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Inferno Overdrive"
  },
  "infestation": {
    "id": "infestation",
    "name": "Infestation",
    "type": "Bug",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Infestation"
  },
  "ingrain": {
    "id": "ingrain",
    "name": "Ingrain",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Ingrain"
  },
  "instruct": {
    "id": "instruct",
    "name": "Instruct",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Instruct"
  },
  "iondeluge": {
    "id": "iondeluge",
    "name": "Ion Deluge",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 25,
    "maxPp": 25,
    "description": "Ion Deluge",
    "priority": 1
  },
  "irondefense": {
    "id": "irondefense",
    "name": "Iron Defense",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Iron Defense",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 2
      }
    ]
  },
  "ironhead": {
    "id": "ironhead",
    "name": "Iron Head",
    "type": "Steel",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Iron Head"
  },
  "irontail": {
    "id": "irontail",
    "name": "Iron Tail",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 75,
    "pp": 15,
    "maxPp": 15,
    "description": "Iron Tail",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "ivycudgel": {
    "id": "ivycudgel",
    "name": "Ivy Cudgel",
    "type": "Grass",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Ivy Cudgel",
    "highCritRatio": true
  },
  "jawlock": {
    "id": "jawlock",
    "name": "Jaw Lock",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Jaw Lock"
  },
  "jetpunch": {
    "id": "jetpunch",
    "name": "Jet Punch",
    "type": "Water",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Jet Punch",
    "priority": 1
  },
  "judgment": {
    "id": "judgment",
    "name": "Judgment",
    "type": "Normal",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Judgment"
  },
  "jumpkick": {
    "id": "jumpkick",
    "name": "Jump Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Jump Kick"
  },
  "junglehealing": {
    "id": "junglehealing",
    "name": "Jungle Healing",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Jungle Healing"
  },
  "karatechop": {
    "id": "karatechop",
    "name": "Karate Chop",
    "type": "Fighting",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Karate Chop",
    "highCritRatio": true
  },
  "kinesis": {
    "id": "kinesis",
    "name": "Kinesis",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": 80,
    "pp": 15,
    "maxPp": 15,
    "description": "Kinesis",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "kingsshield": {
    "id": "kingsshield",
    "name": "King's Shield",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "King's Shield",
    "priority": 4
  },
  "knockoff": {
    "id": "knockoff",
    "name": "Knock Off",
    "type": "Dark",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Knock Off"
  },
  "kowtowcleave": {
    "id": "kowtowcleave",
    "name": "Kowtow Cleave",
    "type": "Dark",
    "category": "Physical",
    "power": 85,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Kowtow Cleave"
  },
  "landswrath": {
    "id": "landswrath",
    "name": "Land's Wrath",
    "type": "Ground",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Land's Wrath"
  },
  "laserfocus": {
    "id": "laserfocus",
    "name": "Laser Focus",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Laser Focus"
  },
  "lashout": {
    "id": "lashout",
    "name": "Lash Out",
    "type": "Dark",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Lash Out"
  },
  "lastresort": {
    "id": "lastresort",
    "name": "Last Resort",
    "type": "Normal",
    "category": "Physical",
    "power": 140,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Last Resort"
  },
  "lastrespects": {
    "id": "lastrespects",
    "name": "Last Respects",
    "type": "Ghost",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Last Respects"
  },
  "lavaplume": {
    "id": "lavaplume",
    "name": "Lava Plume",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Lava Plume",
    "effect": "burn",
    "effectChance": 30
  },
  "leafblade": {
    "id": "leafblade",
    "name": "Leaf Blade",
    "type": "Grass",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Leaf Blade",
    "highCritRatio": true
  },
  "leafstorm": {
    "id": "leafstorm",
    "name": "Leaf Storm",
    "type": "Grass",
    "category": "Special",
    "power": 130,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Leaf Storm",
    "selfStatChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "leaftornado": {
    "id": "leaftornado",
    "name": "Leaf Tornado",
    "type": "Grass",
    "category": "Special",
    "power": 65,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Leaf Tornado",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "leafage": {
    "id": "leafage",
    "name": "Leafage",
    "type": "Grass",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Leafage"
  },
  "leechlife": {
    "id": "leechlife",
    "name": "Leech Life",
    "type": "Bug",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Leech Life",
    "healPercent": 50
  },
  "leechseed": {
    "id": "leechseed",
    "name": "Leech Seed",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Leech Seed"
  },
  "leer": {
    "id": "leer",
    "name": "Leer",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Leer",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "letssnuggleforever": {
    "id": "letssnuggleforever",
    "name": "Let's Snuggle Forever",
    "type": "Fairy",
    "category": "Physical",
    "power": 190,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Let's Snuggle Forever"
  },
  "lick": {
    "id": "lick",
    "name": "Lick",
    "type": "Ghost",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Lick",
    "effect": "paralysis",
    "effectChance": 30
  },
  "lifedew": {
    "id": "lifedew",
    "name": "Life Dew",
    "type": "Water",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Life Dew"
  },
  "lightofruin": {
    "id": "lightofruin",
    "name": "Light of Ruin",
    "type": "Fairy",
    "category": "Special",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Light of Ruin",
    "recoilPercent": 50
  },
  "lightscreen": {
    "id": "lightscreen",
    "name": "Light Screen",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Light Screen"
  },
  "lightthatburnsthesky": {
    "id": "lightthatburnsthesky",
    "name": "Light That Burns the Sky",
    "type": "Psychic",
    "category": "Special",
    "power": 200,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Light That Burns the Sky"
  },
  "liquidation": {
    "id": "liquidation",
    "name": "Liquidation",
    "type": "Water",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Liquidation",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "lockon": {
    "id": "lockon",
    "name": "Lock-On",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Lock-On"
  },
  "lovelykiss": {
    "id": "lovelykiss",
    "name": "Lovely Kiss",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 75,
    "pp": 10,
    "maxPp": 10,
    "description": "Lovely Kiss",
    "effect": "sleep",
    "effectChance": 100
  },
  "lowkick": {
    "id": "lowkick",
    "name": "Low Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Low Kick"
  },
  "lowsweep": {
    "id": "lowsweep",
    "name": "Low Sweep",
    "type": "Fighting",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Low Sweep",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "luckychant": {
    "id": "luckychant",
    "name": "Lucky Chant",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Lucky Chant"
  },
  "luminacrash": {
    "id": "luminacrash",
    "name": "Lumina Crash",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Lumina Crash",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -2
      }
    ]
  },
  "lunarblessing": {
    "id": "lunarblessing",
    "name": "Lunar Blessing",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Lunar Blessing"
  },
  "lunardance": {
    "id": "lunardance",
    "name": "Lunar Dance",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Lunar Dance"
  },
  "lunge": {
    "id": "lunge",
    "name": "Lunge",
    "type": "Bug",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Lunge",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "lusterpurge": {
    "id": "lusterpurge",
    "name": "Luster Purge",
    "type": "Psychic",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Luster Purge",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "machpunch": {
    "id": "machpunch",
    "name": "Mach Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Mach Punch",
    "priority": 1
  },
  "magiccoat": {
    "id": "magiccoat",
    "name": "Magic Coat",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Magic Coat",
    "priority": 4
  },
  "magicpowder": {
    "id": "magicpowder",
    "name": "Magic Powder",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Magic Powder"
  },
  "magicroom": {
    "id": "magicroom",
    "name": "Magic Room",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Magic Room"
  },
  "magicalleaf": {
    "id": "magicalleaf",
    "name": "Magical Leaf",
    "type": "Grass",
    "category": "Special",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Magical Leaf"
  },
  "magicaltorque": {
    "id": "magicaltorque",
    "name": "Magical Torque",
    "type": "Fairy",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Magical Torque"
  },
  "magmastorm": {
    "id": "magmastorm",
    "name": "Magma Storm",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 75,
    "pp": 5,
    "maxPp": 5,
    "description": "Magma Storm"
  },
  "magnetbomb": {
    "id": "magnetbomb",
    "name": "Magnet Bomb",
    "type": "Steel",
    "category": "Physical",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Magnet Bomb"
  },
  "magnetrise": {
    "id": "magnetrise",
    "name": "Magnet Rise",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Magnet Rise"
  },
  "magneticflux": {
    "id": "magneticflux",
    "name": "Magnetic Flux",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Magnetic Flux"
  },
  "magnitude": {
    "id": "magnitude",
    "name": "Magnitude",
    "type": "Ground",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Magnitude"
  },
  "makeitrain": {
    "id": "makeitrain",
    "name": "Make It Rain",
    "type": "Steel",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Make It Rain",
    "selfStatChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "maliciousmoonsault": {
    "id": "maliciousmoonsault",
    "name": "Malicious Moonsault",
    "type": "Dark",
    "category": "Physical",
    "power": 180,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Malicious Moonsault"
  },
  "malignantchain": {
    "id": "malignantchain",
    "name": "Malignant Chain",
    "type": "Poison",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Malignant Chain",
    "effect": "badly_poisoned",
    "effectChance": 50
  },
  "matblock": {
    "id": "matblock",
    "name": "Mat Block",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Mat Block"
  },
  "matchagotcha": {
    "id": "matchagotcha",
    "name": "Matcha Gotcha",
    "type": "Grass",
    "category": "Special",
    "power": 80,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Matcha Gotcha",
    "effect": "burn",
    "effectChance": 20,
    "healPercent": 50
  },
  "maxairstream": {
    "id": "maxairstream",
    "name": "Max Airstream",
    "type": "Flying",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Airstream"
  },
  "maxdarkness": {
    "id": "maxdarkness",
    "name": "Max Darkness",
    "type": "Dark",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Darkness"
  },
  "maxflare": {
    "id": "maxflare",
    "name": "Max Flare",
    "type": "Fire",
    "category": "Physical",
    "power": 100,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Flare"
  },
  "maxflutterby": {
    "id": "maxflutterby",
    "name": "Max Flutterby",
    "type": "Bug",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Flutterby"
  },
  "maxgeyser": {
    "id": "maxgeyser",
    "name": "Max Geyser",
    "type": "Water",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Geyser"
  },
  "maxguard": {
    "id": "maxguard",
    "name": "Max Guard",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Guard",
    "priority": 4
  },
  "maxhailstorm": {
    "id": "maxhailstorm",
    "name": "Max Hailstorm",
    "type": "Ice",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Hailstorm"
  },
  "maxknuckle": {
    "id": "maxknuckle",
    "name": "Max Knuckle",
    "type": "Fighting",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Knuckle"
  },
  "maxlightning": {
    "id": "maxlightning",
    "name": "Max Lightning",
    "type": "Electric",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Lightning"
  },
  "maxmindstorm": {
    "id": "maxmindstorm",
    "name": "Max Mindstorm",
    "type": "Psychic",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Mindstorm"
  },
  "maxooze": {
    "id": "maxooze",
    "name": "Max Ooze",
    "type": "Poison",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Ooze"
  },
  "maxovergrowth": {
    "id": "maxovergrowth",
    "name": "Max Overgrowth",
    "type": "Grass",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Overgrowth"
  },
  "maxphantasm": {
    "id": "maxphantasm",
    "name": "Max Phantasm",
    "type": "Ghost",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Phantasm"
  },
  "maxquake": {
    "id": "maxquake",
    "name": "Max Quake",
    "type": "Ground",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Quake"
  },
  "maxrockfall": {
    "id": "maxrockfall",
    "name": "Max Rockfall",
    "type": "Rock",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Rockfall"
  },
  "maxstarfall": {
    "id": "maxstarfall",
    "name": "Max Starfall",
    "type": "Fairy",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Starfall"
  },
  "maxsteelspike": {
    "id": "maxsteelspike",
    "name": "Max Steelspike",
    "type": "Steel",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Steelspike"
  },
  "maxstrike": {
    "id": "maxstrike",
    "name": "Max Strike",
    "type": "Normal",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Strike"
  },
  "maxwyrmwind": {
    "id": "maxwyrmwind",
    "name": "Max Wyrmwind",
    "type": "Dragon",
    "category": "Physical",
    "power": 10,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Max Wyrmwind"
  },
  "mefirst": {
    "id": "mefirst",
    "name": "Me First",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Me First"
  },
  "meanlook": {
    "id": "meanlook",
    "name": "Mean Look",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Mean Look"
  },
  "meditate": {
    "id": "meditate",
    "name": "Meditate",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Meditate",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      }
    ]
  },
  "megadrain": {
    "id": "megadrain",
    "name": "Mega Drain",
    "type": "Grass",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Mega Drain",
    "healPercent": 50
  },
  "megakick": {
    "id": "megakick",
    "name": "Mega Kick",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 75,
    "pp": 5,
    "maxPp": 5,
    "description": "Mega Kick"
  },
  "megapunch": {
    "id": "megapunch",
    "name": "Mega Punch",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Mega Punch"
  },
  "megahorn": {
    "id": "megahorn",
    "name": "Megahorn",
    "type": "Bug",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Megahorn"
  },
  "memento": {
    "id": "memento",
    "name": "Memento",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Memento",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -2
      },
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "menacingmoonrazemaelstrom": {
    "id": "menacingmoonrazemaelstrom",
    "name": "Menacing Moonraze Maelstrom",
    "type": "Ghost",
    "category": "Special",
    "power": 200,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Menacing Moonraze Maelstrom"
  },
  "metalburst": {
    "id": "metalburst",
    "name": "Metal Burst",
    "type": "Steel",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Metal Burst"
  },
  "metalclaw": {
    "id": "metalclaw",
    "name": "Metal Claw",
    "type": "Steel",
    "category": "Physical",
    "power": 50,
    "accuracy": 95,
    "pp": 35,
    "maxPp": 35,
    "description": "Metal Claw"
  },
  "metalsound": {
    "id": "metalsound",
    "name": "Metal Sound",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": 85,
    "pp": 40,
    "maxPp": 40,
    "description": "Metal Sound",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -2
      }
    ]
  },
  "meteorassault": {
    "id": "meteorassault",
    "name": "Meteor Assault",
    "type": "Fighting",
    "category": "Physical",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Meteor Assault"
  },
  "meteorbeam": {
    "id": "meteorbeam",
    "name": "Meteor Beam",
    "type": "Rock",
    "category": "Special",
    "power": 120,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Meteor Beam"
  },
  "meteormash": {
    "id": "meteormash",
    "name": "Meteor Mash",
    "type": "Steel",
    "category": "Physical",
    "power": 90,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Meteor Mash"
  },
  "metronome": {
    "id": "metronome",
    "name": "Metronome",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Metronome"
  },
  "mightycleave": {
    "id": "mightycleave",
    "name": "Mighty Cleave",
    "type": "Rock",
    "category": "Physical",
    "power": 95,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Mighty Cleave"
  },
  "milkdrink": {
    "id": "milkdrink",
    "name": "Milk Drink",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Milk Drink"
  },
  "mimic": {
    "id": "mimic",
    "name": "Mimic",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Mimic"
  },
  "mindblown": {
    "id": "mindblown",
    "name": "Mind Blown",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Mind Blown"
  },
  "mindreader": {
    "id": "mindreader",
    "name": "Mind Reader",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Mind Reader"
  },
  "minimize": {
    "id": "minimize",
    "name": "Minimize",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Minimize",
    "statChanges": [
      {
        "stat": "evasion",
        "stages": 2
      }
    ]
  },
  "miracleeye": {
    "id": "miracleeye",
    "name": "Miracle Eye",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Miracle Eye"
  },
  "mirrorcoat": {
    "id": "mirrorcoat",
    "name": "Mirror Coat",
    "type": "Psychic",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Mirror Coat",
    "priority": -5
  },
  "mirrormove": {
    "id": "mirrormove",
    "name": "Mirror Move",
    "type": "Flying",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Mirror Move"
  },
  "mirrorshot": {
    "id": "mirrorshot",
    "name": "Mirror Shot",
    "type": "Steel",
    "category": "Special",
    "power": 65,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Mirror Shot",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "mist": {
    "id": "mist",
    "name": "Mist",
    "type": "Ice",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Mist"
  },
  "mistball": {
    "id": "mistball",
    "name": "Mist Ball",
    "type": "Psychic",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Mist Ball",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "mistyexplosion": {
    "id": "mistyexplosion",
    "name": "Misty Explosion",
    "type": "Fairy",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Misty Explosion"
  },
  "mistyterrain": {
    "id": "mistyterrain",
    "name": "Misty Terrain",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Misty Terrain"
  },
  "moonblast": {
    "id": "moonblast",
    "name": "Moonblast",
    "type": "Fairy",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Moonblast",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "moongeistbeam": {
    "id": "moongeistbeam",
    "name": "Moongeist Beam",
    "type": "Ghost",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Moongeist Beam"
  },
  "moonlight": {
    "id": "moonlight",
    "name": "Moonlight",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Moonlight"
  },
  "morningsun": {
    "id": "morningsun",
    "name": "Morning Sun",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Morning Sun"
  },
  "mortalspin": {
    "id": "mortalspin",
    "name": "Mortal Spin",
    "type": "Poison",
    "category": "Physical",
    "power": 30,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Mortal Spin",
    "effect": "poison",
    "effectChance": 100
  },
  "mountaingale": {
    "id": "mountaingale",
    "name": "Mountain Gale",
    "type": "Ice",
    "category": "Physical",
    "power": 100,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Mountain Gale"
  },
  "mudbomb": {
    "id": "mudbomb",
    "name": "Mud Bomb",
    "type": "Ground",
    "category": "Special",
    "power": 65,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Mud Bomb",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "mudshot": {
    "id": "mudshot",
    "name": "Mud Shot",
    "type": "Ground",
    "category": "Special",
    "power": 55,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Mud Shot",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "mudsport": {
    "id": "mudsport",
    "name": "Mud Sport",
    "type": "Ground",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Mud Sport"
  },
  "mudslap": {
    "id": "mudslap",
    "name": "Mud-Slap",
    "type": "Ground",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Mud-Slap",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "muddywater": {
    "id": "muddywater",
    "name": "Muddy Water",
    "type": "Water",
    "category": "Special",
    "power": 90,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Muddy Water",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "multiattack": {
    "id": "multiattack",
    "name": "Multi-Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Multi-Attack"
  },
  "mysticalfire": {
    "id": "mysticalfire",
    "name": "Mystical Fire",
    "type": "Fire",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Mystical Fire",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "mysticalpower": {
    "id": "mysticalpower",
    "name": "Mystical Power",
    "type": "Psychic",
    "category": "Special",
    "power": 70,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Mystical Power"
  },
  "nastyplot": {
    "id": "nastyplot",
    "name": "Nasty Plot",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Nasty Plot",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": 2
      }
    ]
  },
  "naturalgift": {
    "id": "naturalgift",
    "name": "Natural Gift",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Natural Gift"
  },
  "naturepower": {
    "id": "naturepower",
    "name": "Nature Power",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Nature Power"
  },
  "naturesmadness": {
    "id": "naturesmadness",
    "name": "Nature's Madness",
    "type": "Fairy",
    "category": "Special",
    "power": null,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Nature's Madness"
  },
  "needlearm": {
    "id": "needlearm",
    "name": "Needle Arm",
    "type": "Grass",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Needle Arm"
  },
  "neverendingnightmare": {
    "id": "neverendingnightmare",
    "name": "Never-Ending Nightmare",
    "type": "Ghost",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Never-Ending Nightmare"
  },
  "nightdaze": {
    "id": "nightdaze",
    "name": "Night Daze",
    "type": "Dark",
    "category": "Special",
    "power": 85,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Night Daze",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "nightshade": {
    "id": "nightshade",
    "name": "Night Shade",
    "type": "Ghost",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Night Shade"
  },
  "nightslash": {
    "id": "nightslash",
    "name": "Night Slash",
    "type": "Dark",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Night Slash",
    "highCritRatio": true
  },
  "nightmare": {
    "id": "nightmare",
    "name": "Nightmare",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Nightmare"
  },
  "nihillight": {
    "id": "nihillight",
    "name": "Nihil Light",
    "type": "Dragon",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Nihil Light"
  },
  "noretreat": {
    "id": "noretreat",
    "name": "No Retreat",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "No Retreat",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "defense",
        "stages": 1
      },
      {
        "stat": "specialAttack",
        "stages": 1
      },
      {
        "stat": "specialDefense",
        "stages": 1
      },
      {
        "stat": "speed",
        "stages": 1
      }
    ]
  },
  "nobleroar": {
    "id": "nobleroar",
    "name": "Noble Roar",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Noble Roar",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      },
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "noxioustorque": {
    "id": "noxioustorque",
    "name": "Noxious Torque",
    "type": "Poison",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Noxious Torque",
    "effect": "poison",
    "effectChance": 30
  },
  "nuzzle": {
    "id": "nuzzle",
    "name": "Nuzzle",
    "type": "Electric",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Nuzzle",
    "effect": "paralysis",
    "effectChance": 100
  },
  "oblivionwing": {
    "id": "oblivionwing",
    "name": "Oblivion Wing",
    "type": "Flying",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Oblivion Wing",
    "healPercent": 75
  },
  "obstruct": {
    "id": "obstruct",
    "name": "Obstruct",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Obstruct",
    "priority": 4
  },
  "oceanicoperetta": {
    "id": "oceanicoperetta",
    "name": "Oceanic Operetta",
    "type": "Water",
    "category": "Special",
    "power": 195,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Oceanic Operetta"
  },
  "octazooka": {
    "id": "octazooka",
    "name": "Octazooka",
    "type": "Water",
    "category": "Special",
    "power": 65,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Octazooka",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "octolock": {
    "id": "octolock",
    "name": "Octolock",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Octolock"
  },
  "odorsleuth": {
    "id": "odorsleuth",
    "name": "Odor Sleuth",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Odor Sleuth"
  },
  "ominouswind": {
    "id": "ominouswind",
    "name": "Ominous Wind",
    "type": "Ghost",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Ominous Wind"
  },
  "orderup": {
    "id": "orderup",
    "name": "Order Up",
    "type": "Dragon",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Order Up"
  },
  "originpulse": {
    "id": "originpulse",
    "name": "Origin Pulse",
    "type": "Water",
    "category": "Special",
    "power": 110,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Origin Pulse"
  },
  "outrage": {
    "id": "outrage",
    "name": "Outrage",
    "type": "Dragon",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Outrage"
  },
  "overdrive": {
    "id": "overdrive",
    "name": "Overdrive",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Overdrive"
  },
  "overheat": {
    "id": "overheat",
    "name": "Overheat",
    "type": "Fire",
    "category": "Special",
    "power": 130,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Overheat",
    "selfStatChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "painsplit": {
    "id": "painsplit",
    "name": "Pain Split",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Pain Split"
  },
  "paraboliccharge": {
    "id": "paraboliccharge",
    "name": "Parabolic Charge",
    "type": "Electric",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Parabolic Charge",
    "healPercent": 50
  },
  "partingshot": {
    "id": "partingshot",
    "name": "Parting Shot",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Parting Shot"
  },
  "payday": {
    "id": "payday",
    "name": "Pay Day",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Pay Day"
  },
  "payback": {
    "id": "payback",
    "name": "Payback",
    "type": "Dark",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Payback"
  },
  "peck": {
    "id": "peck",
    "name": "Peck",
    "type": "Flying",
    "category": "Physical",
    "power": 35,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Peck"
  },
  "perishsong": {
    "id": "perishsong",
    "name": "Perish Song",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Perish Song"
  },
  "petalblizzard": {
    "id": "petalblizzard",
    "name": "Petal Blizzard",
    "type": "Grass",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Petal Blizzard"
  },
  "petaldance": {
    "id": "petaldance",
    "name": "Petal Dance",
    "type": "Grass",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Petal Dance"
  },
  "phantomforce": {
    "id": "phantomforce",
    "name": "Phantom Force",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Phantom Force"
  },
  "photongeyser": {
    "id": "photongeyser",
    "name": "Photon Geyser",
    "type": "Psychic",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Photon Geyser"
  },
  "pinmissile": {
    "id": "pinmissile",
    "name": "Pin Missile",
    "type": "Bug",
    "category": "Physical",
    "power": 25,
    "accuracy": 95,
    "pp": 20,
    "maxPp": 20,
    "description": "Pin Missile",
    "multiHit": [
      2,
      5
    ]
  },
  "plasmafists": {
    "id": "plasmafists",
    "name": "Plasma Fists",
    "type": "Electric",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Plasma Fists"
  },
  "playnice": {
    "id": "playnice",
    "name": "Play Nice",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Play Nice",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "playrough": {
    "id": "playrough",
    "name": "Play Rough",
    "type": "Fairy",
    "category": "Physical",
    "power": 90,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Play Rough",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "pluck": {
    "id": "pluck",
    "name": "Pluck",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Pluck"
  },
  "poisonfang": {
    "id": "poisonfang",
    "name": "Poison Fang",
    "type": "Poison",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Poison Fang",
    "effect": "badly_poisoned",
    "effectChance": 50
  },
  "poisongas": {
    "id": "poisongas",
    "name": "Poison Gas",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 90,
    "pp": 40,
    "maxPp": 40,
    "description": "Poison Gas",
    "effect": "poison",
    "effectChance": 100
  },
  "poisonjab": {
    "id": "poisonjab",
    "name": "Poison Jab",
    "type": "Poison",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Poison Jab",
    "effect": "poison",
    "effectChance": 30
  },
  "poisonpowder": {
    "id": "poisonpowder",
    "name": "Poison Powder",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 75,
    "pp": 35,
    "maxPp": 35,
    "description": "Poison Powder",
    "effect": "poison",
    "effectChance": 100
  },
  "poisonsting": {
    "id": "poisonsting",
    "name": "Poison Sting",
    "type": "Poison",
    "category": "Physical",
    "power": 15,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Poison Sting",
    "effect": "poison",
    "effectChance": 30
  },
  "poisontail": {
    "id": "poisontail",
    "name": "Poison Tail",
    "type": "Poison",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Poison Tail",
    "effect": "poison",
    "effectChance": 10,
    "highCritRatio": true
  },
  "pollenpuff": {
    "id": "pollenpuff",
    "name": "Pollen Puff",
    "type": "Bug",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Pollen Puff"
  },
  "poltergeist": {
    "id": "poltergeist",
    "name": "Poltergeist",
    "type": "Ghost",
    "category": "Physical",
    "power": 110,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Poltergeist"
  },
  "populationbomb": {
    "id": "populationbomb",
    "name": "Population Bomb",
    "type": "Normal",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Population Bomb",
    "multiHit": [
      10,
      10
    ]
  },
  "pounce": {
    "id": "pounce",
    "name": "Pounce",
    "type": "Bug",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Pounce",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "pound": {
    "id": "pound",
    "name": "Pound",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Pound"
  },
  "powder": {
    "id": "powder",
    "name": "Powder",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Powder",
    "priority": 1
  },
  "powdersnow": {
    "id": "powdersnow",
    "name": "Powder Snow",
    "type": "Ice",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Powder Snow",
    "effect": "freeze",
    "effectChance": 10
  },
  "powergem": {
    "id": "powergem",
    "name": "Power Gem",
    "type": "Rock",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Power Gem"
  },
  "powershift": {
    "id": "powershift",
    "name": "Power Shift",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Power Shift"
  },
  "powersplit": {
    "id": "powersplit",
    "name": "Power Split",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Power Split"
  },
  "powerswap": {
    "id": "powerswap",
    "name": "Power Swap",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Power Swap"
  },
  "powertrick": {
    "id": "powertrick",
    "name": "Power Trick",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Power Trick"
  },
  "powertrip": {
    "id": "powertrip",
    "name": "Power Trip",
    "type": "Dark",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Power Trip"
  },
  "powerwhip": {
    "id": "powerwhip",
    "name": "Power Whip",
    "type": "Grass",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Power Whip"
  },
  "poweruppunch": {
    "id": "poweruppunch",
    "name": "Power-Up Punch",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Power-Up Punch"
  },
  "precipiceblades": {
    "id": "precipiceblades",
    "name": "Precipice Blades",
    "type": "Ground",
    "category": "Physical",
    "power": 120,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Precipice Blades"
  },
  "present": {
    "id": "present",
    "name": "Present",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Present"
  },
  "prismaticlaser": {
    "id": "prismaticlaser",
    "name": "Prismatic Laser",
    "type": "Psychic",
    "category": "Special",
    "power": 160,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Prismatic Laser"
  },
  "protect": {
    "id": "protect",
    "name": "Protect",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Protect",
    "priority": 4
  },
  "psybeam": {
    "id": "psybeam",
    "name": "Psybeam",
    "type": "Psychic",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Psybeam"
  },
  "psyblade": {
    "id": "psyblade",
    "name": "Psyblade",
    "type": "Psychic",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Psyblade"
  },
  "psychup": {
    "id": "psychup",
    "name": "Psych Up",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Psych Up"
  },
  "psychic": {
    "id": "psychic",
    "name": "Psychic",
    "type": "Psychic",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Psychic",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "psychicfangs": {
    "id": "psychicfangs",
    "name": "Psychic Fangs",
    "type": "Psychic",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Psychic Fangs"
  },
  "psychicnoise": {
    "id": "psychicnoise",
    "name": "Psychic Noise",
    "type": "Psychic",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Psychic Noise"
  },
  "psychicterrain": {
    "id": "psychicterrain",
    "name": "Psychic Terrain",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Psychic Terrain"
  },
  "psychoboost": {
    "id": "psychoboost",
    "name": "Psycho Boost",
    "type": "Psychic",
    "category": "Special",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Psycho Boost",
    "selfStatChanges": [
      {
        "stat": "specialAttack",
        "stages": -2
      }
    ]
  },
  "psychocut": {
    "id": "psychocut",
    "name": "Psycho Cut",
    "type": "Psychic",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Psycho Cut",
    "highCritRatio": true
  },
  "psychoshift": {
    "id": "psychoshift",
    "name": "Psycho Shift",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Psycho Shift"
  },
  "psyshieldbash": {
    "id": "psyshieldbash",
    "name": "Psyshield Bash",
    "type": "Psychic",
    "category": "Physical",
    "power": 70,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Psyshield Bash"
  },
  "psyshock": {
    "id": "psyshock",
    "name": "Psyshock",
    "type": "Psychic",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Psyshock"
  },
  "psystrike": {
    "id": "psystrike",
    "name": "Psystrike",
    "type": "Psychic",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Psystrike"
  },
  "psywave": {
    "id": "psywave",
    "name": "Psywave",
    "type": "Psychic",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Psywave"
  },
  "pulverizingpancake": {
    "id": "pulverizingpancake",
    "name": "Pulverizing Pancake",
    "type": "Normal",
    "category": "Physical",
    "power": 210,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Pulverizing Pancake"
  },
  "punishment": {
    "id": "punishment",
    "name": "Punishment",
    "type": "Dark",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Punishment"
  },
  "purify": {
    "id": "purify",
    "name": "Purify",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Purify"
  },
  "pursuit": {
    "id": "pursuit",
    "name": "Pursuit",
    "type": "Dark",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Pursuit"
  },
  "pyroball": {
    "id": "pyroball",
    "name": "Pyro Ball",
    "type": "Fire",
    "category": "Physical",
    "power": 120,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Pyro Ball",
    "effect": "burn",
    "effectChance": 10
  },
  "quash": {
    "id": "quash",
    "name": "Quash",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Quash"
  },
  "quickattack": {
    "id": "quickattack",
    "name": "Quick Attack",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Quick Attack",
    "priority": 1
  },
  "quickguard": {
    "id": "quickguard",
    "name": "Quick Guard",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Quick Guard",
    "priority": 3
  },
  "quiverdance": {
    "id": "quiverdance",
    "name": "Quiver Dance",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Quiver Dance",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": 1
      },
      {
        "stat": "specialDefense",
        "stages": 1
      },
      {
        "stat": "speed",
        "stages": 1
      }
    ]
  },
  "rage": {
    "id": "rage",
    "name": "Rage",
    "type": "Normal",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Rage"
  },
  "ragefist": {
    "id": "ragefist",
    "name": "Rage Fist",
    "type": "Ghost",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Rage Fist"
  },
  "ragepowder": {
    "id": "ragepowder",
    "name": "Rage Powder",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Rage Powder",
    "priority": 2
  },
  "ragingbull": {
    "id": "ragingbull",
    "name": "Raging Bull",
    "type": "Normal",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Raging Bull"
  },
  "ragingfury": {
    "id": "ragingfury",
    "name": "Raging Fury",
    "type": "Fire",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Raging Fury"
  },
  "raindance": {
    "id": "raindance",
    "name": "Rain Dance",
    "type": "Water",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Rain Dance"
  },
  "rapidspin": {
    "id": "rapidspin",
    "name": "Rapid Spin",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 40,
    "maxPp": 40,
    "description": "Rapid Spin"
  },
  "razorleaf": {
    "id": "razorleaf",
    "name": "Razor Leaf",
    "type": "Grass",
    "category": "Physical",
    "power": 55,
    "accuracy": 95,
    "pp": 25,
    "maxPp": 25,
    "description": "Razor Leaf",
    "highCritRatio": true
  },
  "razorshell": {
    "id": "razorshell",
    "name": "Razor Shell",
    "type": "Water",
    "category": "Physical",
    "power": 75,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Razor Shell",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "razorwind": {
    "id": "razorwind",
    "name": "Razor Wind",
    "type": "Normal",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Razor Wind",
    "highCritRatio": true
  },
  "recover": {
    "id": "recover",
    "name": "Recover",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Recover"
  },
  "recycle": {
    "id": "recycle",
    "name": "Recycle",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Recycle"
  },
  "reflect": {
    "id": "reflect",
    "name": "Reflect",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Reflect"
  },
  "reflecttype": {
    "id": "reflecttype",
    "name": "Reflect Type",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Reflect Type"
  },
  "refresh": {
    "id": "refresh",
    "name": "Refresh",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Refresh"
  },
  "relicsong": {
    "id": "relicsong",
    "name": "Relic Song",
    "type": "Normal",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Relic Song",
    "effect": "sleep",
    "effectChance": 10
  },
  "rest": {
    "id": "rest",
    "name": "Rest",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Rest"
  },
  "retaliate": {
    "id": "retaliate",
    "name": "Retaliate",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Retaliate"
  },
  "return": {
    "id": "return",
    "name": "Return",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Return"
  },
  "revelationdance": {
    "id": "revelationdance",
    "name": "Revelation Dance",
    "type": "Normal",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Revelation Dance"
  },
  "revenge": {
    "id": "revenge",
    "name": "Revenge",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Revenge",
    "priority": -4
  },
  "reversal": {
    "id": "reversal",
    "name": "Reversal",
    "type": "Fighting",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Reversal"
  },
  "revivalblessing": {
    "id": "revivalblessing",
    "name": "Revival Blessing",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Revival Blessing"
  },
  "risingvoltage": {
    "id": "risingvoltage",
    "name": "Rising Voltage",
    "type": "Electric",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Rising Voltage"
  },
  "roar": {
    "id": "roar",
    "name": "Roar",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Roar",
    "priority": -6
  },
  "roaroftime": {
    "id": "roaroftime",
    "name": "Roar of Time",
    "type": "Dragon",
    "category": "Special",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Roar of Time"
  },
  "rockblast": {
    "id": "rockblast",
    "name": "Rock Blast",
    "type": "Rock",
    "category": "Physical",
    "power": 25,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Rock Blast",
    "multiHit": [
      2,
      5
    ]
  },
  "rockclimb": {
    "id": "rockclimb",
    "name": "Rock Climb",
    "type": "Normal",
    "category": "Physical",
    "power": 90,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Rock Climb"
  },
  "rockpolish": {
    "id": "rockpolish",
    "name": "Rock Polish",
    "type": "Rock",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Rock Polish",
    "statChanges": [
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "rockslide": {
    "id": "rockslide",
    "name": "Rock Slide",
    "type": "Rock",
    "category": "Physical",
    "power": 75,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Rock Slide"
  },
  "rocksmash": {
    "id": "rocksmash",
    "name": "Rock Smash",
    "type": "Fighting",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Rock Smash",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "rockthrow": {
    "id": "rockthrow",
    "name": "Rock Throw",
    "type": "Rock",
    "category": "Physical",
    "power": 50,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Rock Throw"
  },
  "rocktomb": {
    "id": "rocktomb",
    "name": "Rock Tomb",
    "type": "Rock",
    "category": "Physical",
    "power": 60,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Rock Tomb",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "rockwrecker": {
    "id": "rockwrecker",
    "name": "Rock Wrecker",
    "type": "Rock",
    "category": "Physical",
    "power": 150,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Rock Wrecker"
  },
  "roleplay": {
    "id": "roleplay",
    "name": "Role Play",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Role Play"
  },
  "rollingkick": {
    "id": "rollingkick",
    "name": "Rolling Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Rolling Kick"
  },
  "rollout": {
    "id": "rollout",
    "name": "Rollout",
    "type": "Rock",
    "category": "Physical",
    "power": 30,
    "accuracy": 90,
    "pp": 20,
    "maxPp": 20,
    "description": "Rollout"
  },
  "roost": {
    "id": "roost",
    "name": "Roost",
    "type": "Flying",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Roost"
  },
  "rototiller": {
    "id": "rototiller",
    "name": "Rototiller",
    "type": "Ground",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Rototiller"
  },
  "round": {
    "id": "round",
    "name": "Round",
    "type": "Normal",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Round"
  },
  "ruination": {
    "id": "ruination",
    "name": "Ruination",
    "type": "Dark",
    "category": "Special",
    "power": null,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Ruination"
  },
  "sacredfire": {
    "id": "sacredfire",
    "name": "Sacred Fire",
    "type": "Fire",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Sacred Fire",
    "effect": "burn",
    "effectChance": 50
  },
  "sacredsword": {
    "id": "sacredsword",
    "name": "Sacred Sword",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Sacred Sword"
  },
  "safeguard": {
    "id": "safeguard",
    "name": "Safeguard",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 25,
    "maxPp": 25,
    "description": "Safeguard"
  },
  "saltcure": {
    "id": "saltcure",
    "name": "Salt Cure",
    "type": "Rock",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Salt Cure"
  },
  "sandattack": {
    "id": "sandattack",
    "name": "Sand Attack",
    "type": "Ground",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Sand Attack",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "sandtomb": {
    "id": "sandtomb",
    "name": "Sand Tomb",
    "type": "Ground",
    "category": "Physical",
    "power": 35,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Sand Tomb"
  },
  "sandsearstorm": {
    "id": "sandsearstorm",
    "name": "Sandsear Storm",
    "type": "Ground",
    "category": "Special",
    "power": 100,
    "accuracy": 80,
    "pp": 10,
    "maxPp": 10,
    "description": "Sandsear Storm",
    "effect": "burn",
    "effectChance": 20
  },
  "sandstorm": {
    "id": "sandstorm",
    "name": "Sandstorm",
    "type": "Rock",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Sandstorm"
  },
  "savagespinout": {
    "id": "savagespinout",
    "name": "Savage Spin-Out",
    "type": "Bug",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Savage Spin-Out"
  },
  "scald": {
    "id": "scald",
    "name": "Scald",
    "type": "Water",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Scald",
    "effect": "burn",
    "effectChance": 30
  },
  "scaleshot": {
    "id": "scaleshot",
    "name": "Scale Shot",
    "type": "Dragon",
    "category": "Physical",
    "power": 25,
    "accuracy": 90,
    "pp": 20,
    "maxPp": 20,
    "description": "Scale Shot",
    "multiHit": [
      2,
      5
    ]
  },
  "scaryface": {
    "id": "scaryface",
    "name": "Scary Face",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Scary Face",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -2
      }
    ]
  },
  "scorchingsands": {
    "id": "scorchingsands",
    "name": "Scorching Sands",
    "type": "Ground",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Scorching Sands",
    "effect": "burn",
    "effectChance": 30
  },
  "scratch": {
    "id": "scratch",
    "name": "Scratch",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Scratch"
  },
  "screech": {
    "id": "screech",
    "name": "Screech",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 85,
    "pp": 40,
    "maxPp": 40,
    "description": "Screech",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -2
      }
    ]
  },
  "searingshot": {
    "id": "searingshot",
    "name": "Searing Shot",
    "type": "Fire",
    "category": "Special",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Searing Shot",
    "effect": "burn",
    "effectChance": 30
  },
  "searingsunrazesmash": {
    "id": "searingsunrazesmash",
    "name": "Searing Sunraze Smash",
    "type": "Steel",
    "category": "Physical",
    "power": 200,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Searing Sunraze Smash"
  },
  "secretpower": {
    "id": "secretpower",
    "name": "Secret Power",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Secret Power",
    "effect": "paralysis",
    "effectChance": 30
  },
  "secretsword": {
    "id": "secretsword",
    "name": "Secret Sword",
    "type": "Fighting",
    "category": "Special",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Secret Sword"
  },
  "seedbomb": {
    "id": "seedbomb",
    "name": "Seed Bomb",
    "type": "Grass",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Seed Bomb"
  },
  "seedflare": {
    "id": "seedflare",
    "name": "Seed Flare",
    "type": "Grass",
    "category": "Special",
    "power": 120,
    "accuracy": 85,
    "pp": 5,
    "maxPp": 5,
    "description": "Seed Flare",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -2
      }
    ]
  },
  "seismictoss": {
    "id": "seismictoss",
    "name": "Seismic Toss",
    "type": "Fighting",
    "category": "Physical",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Seismic Toss"
  },
  "selfdestruct": {
    "id": "selfdestruct",
    "name": "Self-Destruct",
    "type": "Normal",
    "category": "Physical",
    "power": 200,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Self-Destruct"
  },
  "shadowball": {
    "id": "shadowball",
    "name": "Shadow Ball",
    "type": "Ghost",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Shadow Ball",
    "statChanges": [
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "shadowbone": {
    "id": "shadowbone",
    "name": "Shadow Bone",
    "type": "Ghost",
    "category": "Physical",
    "power": 85,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Shadow Bone",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "shadowclaw": {
    "id": "shadowclaw",
    "name": "Shadow Claw",
    "type": "Ghost",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Shadow Claw",
    "highCritRatio": true
  },
  "shadowforce": {
    "id": "shadowforce",
    "name": "Shadow Force",
    "type": "Ghost",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Shadow Force"
  },
  "shadowpunch": {
    "id": "shadowpunch",
    "name": "Shadow Punch",
    "type": "Ghost",
    "category": "Physical",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Shadow Punch"
  },
  "shadowsneak": {
    "id": "shadowsneak",
    "name": "Shadow Sneak",
    "type": "Ghost",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Shadow Sneak",
    "priority": 1
  },
  "sharpen": {
    "id": "sharpen",
    "name": "Sharpen",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Sharpen",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      }
    ]
  },
  "shatteredpsyche": {
    "id": "shatteredpsyche",
    "name": "Shattered Psyche",
    "type": "Psychic",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Shattered Psyche"
  },
  "shedtail": {
    "id": "shedtail",
    "name": "Shed Tail",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Shed Tail"
  },
  "sheercold": {
    "id": "sheercold",
    "name": "Sheer Cold",
    "type": "Ice",
    "category": "Special",
    "power": null,
    "accuracy": 30,
    "pp": 5,
    "maxPp": 5,
    "description": "Sheer Cold"
  },
  "shellsidearm": {
    "id": "shellsidearm",
    "name": "Shell Side Arm",
    "type": "Poison",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Shell Side Arm",
    "effect": "poison",
    "effectChance": 20
  },
  "shellsmash": {
    "id": "shellsmash",
    "name": "Shell Smash",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Shell Smash",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      },
      {
        "stat": "specialDefense",
        "stages": -1
      },
      {
        "stat": "attack",
        "stages": 2
      },
      {
        "stat": "specialAttack",
        "stages": 2
      },
      {
        "stat": "speed",
        "stages": 2
      }
    ]
  },
  "shelltrap": {
    "id": "shelltrap",
    "name": "Shell Trap",
    "type": "Fire",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Shell Trap",
    "priority": -3
  },
  "shelter": {
    "id": "shelter",
    "name": "Shelter",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Shelter",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 2
      }
    ]
  },
  "shiftgear": {
    "id": "shiftgear",
    "name": "Shift Gear",
    "type": "Steel",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Shift Gear",
    "statChanges": [
      {
        "stat": "speed",
        "stages": 2
      },
      {
        "stat": "attack",
        "stages": 1
      }
    ]
  },
  "shockwave": {
    "id": "shockwave",
    "name": "Shock Wave",
    "type": "Electric",
    "category": "Special",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Shock Wave"
  },
  "shoreup": {
    "id": "shoreup",
    "name": "Shore Up",
    "type": "Ground",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Shore Up"
  },
  "signalbeam": {
    "id": "signalbeam",
    "name": "Signal Beam",
    "type": "Bug",
    "category": "Special",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Signal Beam"
  },
  "silktrap": {
    "id": "silktrap",
    "name": "Silk Trap",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Silk Trap",
    "priority": 4
  },
  "silverwind": {
    "id": "silverwind",
    "name": "Silver Wind",
    "type": "Bug",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Silver Wind"
  },
  "simplebeam": {
    "id": "simplebeam",
    "name": "Simple Beam",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Simple Beam"
  },
  "sing": {
    "id": "sing",
    "name": "Sing",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 55,
    "pp": 15,
    "maxPp": 15,
    "description": "Sing",
    "effect": "sleep",
    "effectChance": 100
  },
  "sinisterarrowraid": {
    "id": "sinisterarrowraid",
    "name": "Sinister Arrow Raid",
    "type": "Ghost",
    "category": "Physical",
    "power": 180,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Sinister Arrow Raid"
  },
  "sketch": {
    "id": "sketch",
    "name": "Sketch",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Sketch"
  },
  "skillswap": {
    "id": "skillswap",
    "name": "Skill Swap",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Skill Swap"
  },
  "skittersmack": {
    "id": "skittersmack",
    "name": "Skitter Smack",
    "type": "Bug",
    "category": "Physical",
    "power": 70,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Skitter Smack",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "skullbash": {
    "id": "skullbash",
    "name": "Skull Bash",
    "type": "Normal",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Skull Bash"
  },
  "skyattack": {
    "id": "skyattack",
    "name": "Sky Attack",
    "type": "Flying",
    "category": "Physical",
    "power": 140,
    "accuracy": 90,
    "pp": 5,
    "maxPp": 5,
    "description": "Sky Attack",
    "highCritRatio": true
  },
  "skydrop": {
    "id": "skydrop",
    "name": "Sky Drop",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Sky Drop"
  },
  "skyuppercut": {
    "id": "skyuppercut",
    "name": "Sky Uppercut",
    "type": "Fighting",
    "category": "Physical",
    "power": 85,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Sky Uppercut"
  },
  "slackoff": {
    "id": "slackoff",
    "name": "Slack Off",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Slack Off"
  },
  "slam": {
    "id": "slam",
    "name": "Slam",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 75,
    "pp": 20,
    "maxPp": 20,
    "description": "Slam"
  },
  "slash": {
    "id": "slash",
    "name": "Slash",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Slash",
    "highCritRatio": true
  },
  "sleeppowder": {
    "id": "sleeppowder",
    "name": "Sleep Powder",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 75,
    "pp": 15,
    "maxPp": 15,
    "description": "Sleep Powder",
    "effect": "sleep",
    "effectChance": 100
  },
  "sleeptalk": {
    "id": "sleeptalk",
    "name": "Sleep Talk",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Sleep Talk"
  },
  "sludge": {
    "id": "sludge",
    "name": "Sludge",
    "type": "Poison",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Sludge",
    "effect": "poison",
    "effectChance": 30
  },
  "sludgebomb": {
    "id": "sludgebomb",
    "name": "Sludge Bomb",
    "type": "Poison",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Sludge Bomb",
    "effect": "poison",
    "effectChance": 30
  },
  "sludgewave": {
    "id": "sludgewave",
    "name": "Sludge Wave",
    "type": "Poison",
    "category": "Special",
    "power": 95,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Sludge Wave",
    "effect": "poison",
    "effectChance": 10
  },
  "smackdown": {
    "id": "smackdown",
    "name": "Smack Down",
    "type": "Rock",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Smack Down"
  },
  "smartstrike": {
    "id": "smartstrike",
    "name": "Smart Strike",
    "type": "Steel",
    "category": "Physical",
    "power": 70,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Smart Strike"
  },
  "smellingsalts": {
    "id": "smellingsalts",
    "name": "Smelling Salts",
    "type": "Normal",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Smelling Salts"
  },
  "smog": {
    "id": "smog",
    "name": "Smog",
    "type": "Poison",
    "category": "Special",
    "power": 30,
    "accuracy": 70,
    "pp": 20,
    "maxPp": 20,
    "description": "Smog",
    "effect": "poison",
    "effectChance": 40
  },
  "smokescreen": {
    "id": "smokescreen",
    "name": "Smokescreen",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Smokescreen",
    "statChanges": [
      {
        "stat": "accuracy",
        "stages": -1
      }
    ]
  },
  "snaptrap": {
    "id": "snaptrap",
    "name": "Snap Trap",
    "type": "Grass",
    "category": "Physical",
    "power": 35,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Snap Trap"
  },
  "snarl": {
    "id": "snarl",
    "name": "Snarl",
    "type": "Dark",
    "category": "Special",
    "power": 55,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Snarl",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "snatch": {
    "id": "snatch",
    "name": "Snatch",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Snatch",
    "priority": 4
  },
  "snipeshot": {
    "id": "snipeshot",
    "name": "Snipe Shot",
    "type": "Water",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Snipe Shot",
    "highCritRatio": true
  },
  "snore": {
    "id": "snore",
    "name": "Snore",
    "type": "Normal",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Snore"
  },
  "snowscape": {
    "id": "snowscape",
    "name": "Snowscape",
    "type": "Ice",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Snowscape"
  },
  "soak": {
    "id": "soak",
    "name": "Soak",
    "type": "Water",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Soak"
  },
  "softboiled": {
    "id": "softboiled",
    "name": "Soft-Boiled",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Soft-Boiled"
  },
  "solarbeam": {
    "id": "solarbeam",
    "name": "Solar Beam",
    "type": "Grass",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Solar Beam"
  },
  "solarblade": {
    "id": "solarblade",
    "name": "Solar Blade",
    "type": "Grass",
    "category": "Physical",
    "power": 125,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Solar Blade"
  },
  "sonicboom": {
    "id": "sonicboom",
    "name": "Sonic Boom",
    "type": "Normal",
    "category": "Special",
    "power": null,
    "accuracy": 90,
    "pp": 20,
    "maxPp": 20,
    "description": "Sonic Boom"
  },
  "soulstealing7starstrike": {
    "id": "soulstealing7starstrike",
    "name": "Soul-Stealing 7-Star Strike",
    "type": "Ghost",
    "category": "Physical",
    "power": 195,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Soul-Stealing 7-Star Strike"
  },
  "spacialrend": {
    "id": "spacialrend",
    "name": "Spacial Rend",
    "type": "Dragon",
    "category": "Special",
    "power": 100,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Spacial Rend",
    "highCritRatio": true
  },
  "spark": {
    "id": "spark",
    "name": "Spark",
    "type": "Electric",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Spark",
    "effect": "paralysis",
    "effectChance": 30
  },
  "sparklingaria": {
    "id": "sparklingaria",
    "name": "Sparkling Aria",
    "type": "Water",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Sparkling Aria"
  },
  "spectralthief": {
    "id": "spectralthief",
    "name": "Spectral Thief",
    "type": "Ghost",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Spectral Thief"
  },
  "speedswap": {
    "id": "speedswap",
    "name": "Speed Swap",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Speed Swap"
  },
  "spicyextract": {
    "id": "spicyextract",
    "name": "Spicy Extract",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Spicy Extract",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 2
      },
      {
        "stat": "defense",
        "stages": -2
      }
    ]
  },
  "spiderweb": {
    "id": "spiderweb",
    "name": "Spider Web",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Spider Web"
  },
  "spikecannon": {
    "id": "spikecannon",
    "name": "Spike Cannon",
    "type": "Normal",
    "category": "Physical",
    "power": 20,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Spike Cannon",
    "multiHit": [
      2,
      5
    ]
  },
  "spikes": {
    "id": "spikes",
    "name": "Spikes",
    "type": "Ground",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Spikes"
  },
  "spikyshield": {
    "id": "spikyshield",
    "name": "Spiky Shield",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Spiky Shield",
    "priority": 4
  },
  "spinout": {
    "id": "spinout",
    "name": "Spin Out",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Spin Out",
    "selfStatChanges": [
      {
        "stat": "speed",
        "stages": -2
      }
    ]
  },
  "spiritbreak": {
    "id": "spiritbreak",
    "name": "Spirit Break",
    "type": "Fairy",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Spirit Break",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "spiritshackle": {
    "id": "spiritshackle",
    "name": "Spirit Shackle",
    "type": "Ghost",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Spirit Shackle"
  },
  "spitup": {
    "id": "spitup",
    "name": "Spit Up",
    "type": "Normal",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Spit Up"
  },
  "spite": {
    "id": "spite",
    "name": "Spite",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Spite"
  },
  "splash": {
    "id": "splash",
    "name": "Splash",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Splash"
  },
  "splinteredstormshards": {
    "id": "splinteredstormshards",
    "name": "Splintered Stormshards",
    "type": "Rock",
    "category": "Physical",
    "power": 190,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Splintered Stormshards"
  },
  "spore": {
    "id": "spore",
    "name": "Spore",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Spore",
    "effect": "sleep",
    "effectChance": 100
  },
  "spotlight": {
    "id": "spotlight",
    "name": "Spotlight",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Spotlight",
    "priority": 3
  },
  "springtidestorm": {
    "id": "springtidestorm",
    "name": "Springtide Storm",
    "type": "Fairy",
    "category": "Special",
    "power": 100,
    "accuracy": 80,
    "pp": 5,
    "maxPp": 5,
    "description": "Springtide Storm",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "stealthrock": {
    "id": "stealthrock",
    "name": "Stealth Rock",
    "type": "Rock",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Stealth Rock"
  },
  "steameruption": {
    "id": "steameruption",
    "name": "Steam Eruption",
    "type": "Water",
    "category": "Special",
    "power": 110,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Steam Eruption",
    "effect": "burn",
    "effectChance": 30
  },
  "steamroller": {
    "id": "steamroller",
    "name": "Steamroller",
    "type": "Bug",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Steamroller"
  },
  "steelbeam": {
    "id": "steelbeam",
    "name": "Steel Beam",
    "type": "Steel",
    "category": "Special",
    "power": 140,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "Steel Beam"
  },
  "steelroller": {
    "id": "steelroller",
    "name": "Steel Roller",
    "type": "Steel",
    "category": "Physical",
    "power": 130,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Steel Roller"
  },
  "steelwing": {
    "id": "steelwing",
    "name": "Steel Wing",
    "type": "Steel",
    "category": "Physical",
    "power": 70,
    "accuracy": 90,
    "pp": 25,
    "maxPp": 25,
    "description": "Steel Wing"
  },
  "stickyweb": {
    "id": "stickyweb",
    "name": "Sticky Web",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Sticky Web"
  },
  "stockpile": {
    "id": "stockpile",
    "name": "Stockpile",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Stockpile"
  },
  "stokedsparksurfer": {
    "id": "stokedsparksurfer",
    "name": "Stoked Sparksurfer",
    "type": "Electric",
    "category": "Special",
    "power": 175,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Stoked Sparksurfer",
    "effect": "paralysis",
    "effectChance": 100
  },
  "stomp": {
    "id": "stomp",
    "name": "Stomp",
    "type": "Normal",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Stomp"
  },
  "stompingtantrum": {
    "id": "stompingtantrum",
    "name": "Stomping Tantrum",
    "type": "Ground",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Stomping Tantrum"
  },
  "stoneaxe": {
    "id": "stoneaxe",
    "name": "Stone Axe",
    "type": "Rock",
    "category": "Physical",
    "power": 65,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Stone Axe"
  },
  "stoneedge": {
    "id": "stoneedge",
    "name": "Stone Edge",
    "type": "Rock",
    "category": "Physical",
    "power": 100,
    "accuracy": 80,
    "pp": 5,
    "maxPp": 5,
    "description": "Stone Edge",
    "highCritRatio": true
  },
  "storedpower": {
    "id": "storedpower",
    "name": "Stored Power",
    "type": "Psychic",
    "category": "Special",
    "power": 20,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Stored Power"
  },
  "stormthrow": {
    "id": "stormthrow",
    "name": "Storm Throw",
    "type": "Fighting",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Storm Throw",
    "alwaysCrits": true
  },
  "strangesteam": {
    "id": "strangesteam",
    "name": "Strange Steam",
    "type": "Fairy",
    "category": "Special",
    "power": 90,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Strange Steam"
  },
  "strength": {
    "id": "strength",
    "name": "Strength",
    "type": "Normal",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Strength"
  },
  "strengthsap": {
    "id": "strengthsap",
    "name": "Strength Sap",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Strength Sap"
  },
  "stringshot": {
    "id": "stringshot",
    "name": "String Shot",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": 95,
    "pp": 40,
    "maxPp": 40,
    "description": "String Shot",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -2
      }
    ]
  },
  "struggle": {
    "id": "struggle",
    "name": "Struggle",
    "type": "Normal",
    "category": "Physical",
    "power": 50,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Struggle"
  },
  "strugglebug": {
    "id": "strugglebug",
    "name": "Struggle Bug",
    "type": "Bug",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Struggle Bug",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "stuffcheeks": {
    "id": "stuffcheeks",
    "name": "Stuff Cheeks",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Stuff Cheeks"
  },
  "stunspore": {
    "id": "stunspore",
    "name": "Stun Spore",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 75,
    "pp": 30,
    "maxPp": 30,
    "description": "Stun Spore",
    "effect": "paralysis",
    "effectChance": 100
  },
  "submission": {
    "id": "submission",
    "name": "Submission",
    "type": "Fighting",
    "category": "Physical",
    "power": 80,
    "accuracy": 80,
    "pp": 20,
    "maxPp": 20,
    "description": "Submission",
    "recoilPercent": 25
  },
  "substitute": {
    "id": "substitute",
    "name": "Substitute",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Substitute"
  },
  "subzeroslammer": {
    "id": "subzeroslammer",
    "name": "Subzero Slammer",
    "type": "Ice",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Subzero Slammer"
  },
  "suckerpunch": {
    "id": "suckerpunch",
    "name": "Sucker Punch",
    "type": "Dark",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Sucker Punch",
    "priority": 1
  },
  "sunnyday": {
    "id": "sunnyday",
    "name": "Sunny Day",
    "type": "Fire",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Sunny Day"
  },
  "sunsteelstrike": {
    "id": "sunsteelstrike",
    "name": "Sunsteel Strike",
    "type": "Steel",
    "category": "Physical",
    "power": 100,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Sunsteel Strike"
  },
  "superfang": {
    "id": "superfang",
    "name": "Super Fang",
    "type": "Normal",
    "category": "Physical",
    "power": null,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Super Fang"
  },
  "supercellslam": {
    "id": "supercellslam",
    "name": "Supercell Slam",
    "type": "Electric",
    "category": "Physical",
    "power": 100,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Supercell Slam"
  },
  "superpower": {
    "id": "superpower",
    "name": "Superpower",
    "type": "Fighting",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Superpower",
    "selfStatChanges": [
      {
        "stat": "attack",
        "stages": -1
      },
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "supersonic": {
    "id": "supersonic",
    "name": "Supersonic",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 55,
    "pp": 20,
    "maxPp": 20,
    "description": "Supersonic"
  },
  "supersonicskystrike": {
    "id": "supersonicskystrike",
    "name": "Supersonic Skystrike",
    "type": "Flying",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Supersonic Skystrike"
  },
  "surf": {
    "id": "surf",
    "name": "Surf",
    "type": "Water",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Surf"
  },
  "surgingstrikes": {
    "id": "surgingstrikes",
    "name": "Surging Strikes",
    "type": "Water",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Surging Strikes",
    "alwaysCrits": true,
    "multiHit": [
      3,
      3
    ]
  },
  "swagger": {
    "id": "swagger",
    "name": "Swagger",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Swagger",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 2
      }
    ]
  },
  "swallow": {
    "id": "swallow",
    "name": "Swallow",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Swallow"
  },
  "sweetkiss": {
    "id": "sweetkiss",
    "name": "Sweet Kiss",
    "type": "Fairy",
    "category": "Status",
    "power": null,
    "accuracy": 75,
    "pp": 10,
    "maxPp": 10,
    "description": "Sweet Kiss"
  },
  "sweetscent": {
    "id": "sweetscent",
    "name": "Sweet Scent",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Sweet Scent",
    "statChanges": [
      {
        "stat": "evasion",
        "stages": -2
      }
    ]
  },
  "swift": {
    "id": "swift",
    "name": "Swift",
    "type": "Normal",
    "category": "Special",
    "power": 60,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Swift"
  },
  "switcheroo": {
    "id": "switcheroo",
    "name": "Switcheroo",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Switcheroo"
  },
  "swordsdance": {
    "id": "swordsdance",
    "name": "Swords Dance",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Swords Dance",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 2
      }
    ]
  },
  "synchronoise": {
    "id": "synchronoise",
    "name": "Synchronoise",
    "type": "Psychic",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Synchronoise"
  },
  "synthesis": {
    "id": "synthesis",
    "name": "Synthesis",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Synthesis"
  },
  "syrupbomb": {
    "id": "syrupbomb",
    "name": "Syrup Bomb",
    "type": "Grass",
    "category": "Special",
    "power": 60,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Syrup Bomb"
  },
  "tachyoncutter": {
    "id": "tachyoncutter",
    "name": "Tachyon Cutter",
    "type": "Steel",
    "category": "Special",
    "power": 50,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Tachyon Cutter",
    "multiHit": [
      2,
      2
    ]
  },
  "tackle": {
    "id": "tackle",
    "name": "Tackle",
    "type": "Normal",
    "category": "Physical",
    "power": 40,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Tackle"
  },
  "tailglow": {
    "id": "tailglow",
    "name": "Tail Glow",
    "type": "Bug",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Tail Glow",
    "statChanges": [
      {
        "stat": "specialAttack",
        "stages": 3
      }
    ]
  },
  "tailslap": {
    "id": "tailslap",
    "name": "Tail Slap",
    "type": "Normal",
    "category": "Physical",
    "power": 25,
    "accuracy": 85,
    "pp": 10,
    "maxPp": 10,
    "description": "Tail Slap",
    "multiHit": [
      2,
      5
    ]
  },
  "tailwhip": {
    "id": "tailwhip",
    "name": "Tail Whip",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Tail Whip",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "tailwind": {
    "id": "tailwind",
    "name": "Tailwind",
    "type": "Flying",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Tailwind"
  },
  "takedown": {
    "id": "takedown",
    "name": "Take Down",
    "type": "Normal",
    "category": "Physical",
    "power": 90,
    "accuracy": 85,
    "pp": 20,
    "maxPp": 20,
    "description": "Take Down",
    "recoilPercent": 25
  },
  "takeheart": {
    "id": "takeheart",
    "name": "Take Heart",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Take Heart"
  },
  "tarshot": {
    "id": "tarshot",
    "name": "Tar Shot",
    "type": "Rock",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Tar Shot",
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "taunt": {
    "id": "taunt",
    "name": "Taunt",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Taunt"
  },
  "tearfullook": {
    "id": "tearfullook",
    "name": "Tearful Look",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Tearful Look",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      },
      {
        "stat": "specialAttack",
        "stages": -1
      }
    ]
  },
  "teatime": {
    "id": "teatime",
    "name": "Teatime",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Teatime"
  },
  "technoblast": {
    "id": "technoblast",
    "name": "Techno Blast",
    "type": "Normal",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Techno Blast"
  },
  "tectonicrage": {
    "id": "tectonicrage",
    "name": "Tectonic Rage",
    "type": "Ground",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Tectonic Rage"
  },
  "teeterdance": {
    "id": "teeterdance",
    "name": "Teeter Dance",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Teeter Dance"
  },
  "telekinesis": {
    "id": "telekinesis",
    "name": "Telekinesis",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Telekinesis"
  },
  "teleport": {
    "id": "teleport",
    "name": "Teleport",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Teleport",
    "priority": -6
  },
  "temperflare": {
    "id": "temperflare",
    "name": "Temper Flare",
    "type": "Fire",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Temper Flare"
  },
  "terablast": {
    "id": "terablast",
    "name": "Tera Blast",
    "type": "Normal",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Tera Blast"
  },
  "terastarstorm": {
    "id": "terastarstorm",
    "name": "Tera Starstorm",
    "type": "Normal",
    "category": "Special",
    "power": 120,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "With the power of its crystals, the user bombards the target. Terapagos changes this move when Terastallized."
  },
  "terrainpulse": {
    "id": "terrainpulse",
    "name": "Terrain Pulse",
    "type": "Normal",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Terrain Pulse"
  },
  "thief": {
    "id": "thief",
    "name": "Thief",
    "type": "Dark",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Thief"
  },
  "thousandarrows": {
    "id": "thousandarrows",
    "name": "Thousand Arrows",
    "type": "Ground",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Thousand Arrows"
  },
  "thousandwaves": {
    "id": "thousandwaves",
    "name": "Thousand Waves",
    "type": "Ground",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Thousand Waves"
  },
  "thrash": {
    "id": "thrash",
    "name": "Thrash",
    "type": "Normal",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Thrash"
  },
  "throatchop": {
    "id": "throatchop",
    "name": "Throat Chop",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Throat Chop"
  },
  "thunder": {
    "id": "thunder",
    "name": "Thunder",
    "type": "Electric",
    "category": "Special",
    "power": 110,
    "accuracy": 70,
    "pp": 10,
    "maxPp": 10,
    "description": "Thunder",
    "effect": "paralysis",
    "effectChance": 30
  },
  "thundercage": {
    "id": "thundercage",
    "name": "Thunder Cage",
    "type": "Electric",
    "category": "Special",
    "power": 80,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Thunder Cage"
  },
  "thunderfang": {
    "id": "thunderfang",
    "name": "Thunder Fang",
    "type": "Electric",
    "category": "Physical",
    "power": 65,
    "accuracy": 95,
    "pp": 15,
    "maxPp": 15,
    "description": "Thunder Fang",
    "effect": "paralysis",
    "effectChance": 10
  },
  "thunderpunch": {
    "id": "thunderpunch",
    "name": "Thunder Punch",
    "type": "Electric",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Thunder Punch",
    "effect": "paralysis",
    "effectChance": 10
  },
  "thundershock": {
    "id": "thundershock",
    "name": "Thunder Shock",
    "type": "Electric",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Thunder Shock",
    "effect": "paralysis",
    "effectChance": 10
  },
  "thunderwave": {
    "id": "thunderwave",
    "name": "Thunder Wave",
    "type": "Electric",
    "category": "Status",
    "power": null,
    "accuracy": 90,
    "pp": 20,
    "maxPp": 20,
    "description": "Thunder Wave",
    "effect": "paralysis",
    "effectChance": 100
  },
  "thunderbolt": {
    "id": "thunderbolt",
    "name": "Thunderbolt",
    "type": "Electric",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Thunderbolt",
    "effect": "paralysis",
    "effectChance": 10
  },
  "thunderclap": {
    "id": "thunderclap",
    "name": "Thunderclap",
    "type": "Electric",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Thunderclap",
    "priority": 1
  },
  "thunderouskick": {
    "id": "thunderouskick",
    "name": "Thunderous Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Thunderous Kick",
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "tickle": {
    "id": "tickle",
    "name": "Tickle",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Tickle",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      },
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "tidyup": {
    "id": "tidyup",
    "name": "Tidy Up",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Tidy Up"
  },
  "topsyturvy": {
    "id": "topsyturvy",
    "name": "Topsy-Turvy",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Topsy-Turvy"
  },
  "torchsong": {
    "id": "torchsong",
    "name": "Torch Song",
    "type": "Fire",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Torch Song"
  },
  "torment": {
    "id": "torment",
    "name": "Torment",
    "type": "Dark",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Torment"
  },
  "toxic": {
    "id": "toxic",
    "name": "Toxic",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Toxic",
    "effect": "badly_poisoned",
    "effectChance": 100
  },
  "toxicspikes": {
    "id": "toxicspikes",
    "name": "Toxic Spikes",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Toxic Spikes"
  },
  "toxicthread": {
    "id": "toxicthread",
    "name": "Toxic Thread",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Toxic Thread",
    "effect": "poison",
    "effectChance": 100,
    "statChanges": [
      {
        "stat": "speed",
        "stages": -1
      }
    ]
  },
  "trailblaze": {
    "id": "trailblaze",
    "name": "Trailblaze",
    "type": "Grass",
    "category": "Physical",
    "power": 50,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Trailblaze"
  },
  "transform": {
    "id": "transform",
    "name": "Transform",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Transform"
  },
  "triattack": {
    "id": "triattack",
    "name": "Tri Attack",
    "type": "Normal",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Tri Attack"
  },
  "trick": {
    "id": "trick",
    "name": "Trick",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Trick"
  },
  "trickroom": {
    "id": "trickroom",
    "name": "Trick Room",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Trick Room",
    "priority": -7
  },
  "trickortreat": {
    "id": "trickortreat",
    "name": "Trick-or-Treat",
    "type": "Ghost",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Trick-or-Treat"
  },
  "triplearrows": {
    "id": "triplearrows",
    "name": "Triple Arrows",
    "type": "Fighting",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Triple Arrows",
    "highCritRatio": true,
    "statChanges": [
      {
        "stat": "defense",
        "stages": -1
      }
    ]
  },
  "tripleaxel": {
    "id": "tripleaxel",
    "name": "Triple Axel",
    "type": "Ice",
    "category": "Physical",
    "power": 20,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Triple Axel",
    "multiHit": [
      3,
      3
    ]
  },
  "tripledive": {
    "id": "tripledive",
    "name": "Triple Dive",
    "type": "Water",
    "category": "Physical",
    "power": 30,
    "accuracy": 95,
    "pp": 10,
    "maxPp": 10,
    "description": "Triple Dive",
    "multiHit": [
      3,
      3
    ]
  },
  "triplekick": {
    "id": "triplekick",
    "name": "Triple Kick",
    "type": "Fighting",
    "category": "Physical",
    "power": 10,
    "accuracy": 90,
    "pp": 10,
    "maxPp": 10,
    "description": "Triple Kick",
    "multiHit": [
      3,
      3
    ]
  },
  "tropkick": {
    "id": "tropkick",
    "name": "Trop Kick",
    "type": "Grass",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Trop Kick",
    "statChanges": [
      {
        "stat": "attack",
        "stages": -1
      }
    ]
  },
  "trumpcard": {
    "id": "trumpcard",
    "name": "Trump Card",
    "type": "Normal",
    "category": "Special",
    "power": null,
    "accuracy": null,
    "pp": 5,
    "maxPp": 5,
    "description": "Trump Card"
  },
  "twinbeam": {
    "id": "twinbeam",
    "name": "Twin Beam",
    "type": "Psychic",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Twin Beam",
    "multiHit": [
      2,
      2
    ]
  },
  "twineedle": {
    "id": "twineedle",
    "name": "Twineedle",
    "type": "Bug",
    "category": "Physical",
    "power": 25,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Twineedle",
    "effect": "poison",
    "effectChance": 20,
    "multiHit": [
      2,
      2
    ]
  },
  "twinkletackle": {
    "id": "twinkletackle",
    "name": "Twinkle Tackle",
    "type": "Fairy",
    "category": "Physical",
    "power": 1,
    "accuracy": null,
    "pp": 1,
    "maxPp": 1,
    "description": "Twinkle Tackle"
  },
  "twister": {
    "id": "twister",
    "name": "Twister",
    "type": "Dragon",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Twister"
  },
  "uturn": {
    "id": "uturn",
    "name": "U-turn",
    "type": "Bug",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "U-turn"
  },
  "upperhand": {
    "id": "upperhand",
    "name": "Upper Hand",
    "type": "Fighting",
    "category": "Physical",
    "power": 65,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Upper Hand",
    "priority": 3
  },
  "uproar": {
    "id": "uproar",
    "name": "Uproar",
    "type": "Normal",
    "category": "Special",
    "power": 90,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Uproar"
  },
  "vcreate": {
    "id": "vcreate",
    "name": "V-create",
    "type": "Fire",
    "category": "Physical",
    "power": 180,
    "accuracy": 95,
    "pp": 5,
    "maxPp": 5,
    "description": "V-create",
    "selfStatChanges": [
      {
        "stat": "speed",
        "stages": -1
      },
      {
        "stat": "defense",
        "stages": -1
      },
      {
        "stat": "specialDefense",
        "stages": -1
      }
    ]
  },
  "vacuumwave": {
    "id": "vacuumwave",
    "name": "Vacuum Wave",
    "type": "Fighting",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Vacuum Wave",
    "priority": 1
  },
  "venomdrench": {
    "id": "venomdrench",
    "name": "Venom Drench",
    "type": "Poison",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Venom Drench"
  },
  "venoshock": {
    "id": "venoshock",
    "name": "Venoshock",
    "type": "Poison",
    "category": "Special",
    "power": 65,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Venoshock"
  },
  "victorydance": {
    "id": "victorydance",
    "name": "Victory Dance",
    "type": "Fighting",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Victory Dance",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "defense",
        "stages": 1
      },
      {
        "stat": "speed",
        "stages": 1
      }
    ]
  },
  "vinewhip": {
    "id": "vinewhip",
    "name": "Vine Whip",
    "type": "Grass",
    "category": "Physical",
    "power": 45,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Vine Whip"
  },
  "visegrip": {
    "id": "visegrip",
    "name": "Vise Grip",
    "type": "Normal",
    "category": "Physical",
    "power": 55,
    "accuracy": 100,
    "pp": 30,
    "maxPp": 30,
    "description": "Vise Grip"
  },
  "vitalthrow": {
    "id": "vitalthrow",
    "name": "Vital Throw",
    "type": "Fighting",
    "category": "Physical",
    "power": 70,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Vital Throw",
    "priority": -1
  },
  "voltswitch": {
    "id": "voltswitch",
    "name": "Volt Switch",
    "type": "Electric",
    "category": "Special",
    "power": 70,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Volt Switch"
  },
  "volttackle": {
    "id": "volttackle",
    "name": "Volt Tackle",
    "type": "Electric",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Volt Tackle",
    "effect": "paralysis",
    "effectChance": 10,
    "recoilPercent": 33
  },
  "wakeupslap": {
    "id": "wakeupslap",
    "name": "Wake-Up Slap",
    "type": "Fighting",
    "category": "Physical",
    "power": 70,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Wake-Up Slap"
  },
  "watergun": {
    "id": "watergun",
    "name": "Water Gun",
    "type": "Water",
    "category": "Special",
    "power": 40,
    "accuracy": 100,
    "pp": 25,
    "maxPp": 25,
    "description": "Water Gun"
  },
  "waterpledge": {
    "id": "waterpledge",
    "name": "Water Pledge",
    "type": "Water",
    "category": "Special",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Water Pledge"
  },
  "waterpulse": {
    "id": "waterpulse",
    "name": "Water Pulse",
    "type": "Water",
    "category": "Special",
    "power": 60,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Water Pulse"
  },
  "watershuriken": {
    "id": "watershuriken",
    "name": "Water Shuriken",
    "type": "Water",
    "category": "Special",
    "power": 15,
    "accuracy": 100,
    "pp": 20,
    "maxPp": 20,
    "description": "Water Shuriken",
    "priority": 1,
    "multiHit": [
      2,
      5
    ]
  },
  "watersport": {
    "id": "watersport",
    "name": "Water Sport",
    "type": "Water",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 15,
    "maxPp": 15,
    "description": "Water Sport"
  },
  "waterspout": {
    "id": "waterspout",
    "name": "Water Spout",
    "type": "Water",
    "category": "Special",
    "power": 150,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Water Spout"
  },
  "waterfall": {
    "id": "waterfall",
    "name": "Waterfall",
    "type": "Water",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Waterfall"
  },
  "wavecrash": {
    "id": "wavecrash",
    "name": "Wave Crash",
    "type": "Water",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Wave Crash",
    "recoilPercent": 33
  },
  "weatherball": {
    "id": "weatherball",
    "name": "Weather Ball",
    "type": "Normal",
    "category": "Special",
    "power": 50,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Weather Ball"
  },
  "whirlpool": {
    "id": "whirlpool",
    "name": "Whirlpool",
    "type": "Water",
    "category": "Special",
    "power": 35,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Whirlpool"
  },
  "whirlwind": {
    "id": "whirlwind",
    "name": "Whirlwind",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 20,
    "maxPp": 20,
    "description": "Whirlwind",
    "priority": -6
  },
  "wickedblow": {
    "id": "wickedblow",
    "name": "Wicked Blow",
    "type": "Dark",
    "category": "Physical",
    "power": 75,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Wicked Blow",
    "alwaysCrits": true
  },
  "wickedtorque": {
    "id": "wickedtorque",
    "name": "Wicked Torque",
    "type": "Dark",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Wicked Torque",
    "effect": "sleep",
    "effectChance": 10
  },
  "wideguard": {
    "id": "wideguard",
    "name": "Wide Guard",
    "type": "Rock",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Wide Guard",
    "priority": 3
  },
  "wildcharge": {
    "id": "wildcharge",
    "name": "Wild Charge",
    "type": "Electric",
    "category": "Physical",
    "power": 90,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Wild Charge",
    "recoilPercent": 25
  },
  "wildboltstorm": {
    "id": "wildboltstorm",
    "name": "Wildbolt Storm",
    "type": "Electric",
    "category": "Special",
    "power": 100,
    "accuracy": 80,
    "pp": 10,
    "maxPp": 10,
    "description": "Wildbolt Storm",
    "effect": "paralysis",
    "effectChance": 20
  },
  "willowisp": {
    "id": "willowisp",
    "name": "Will-O-Wisp",
    "type": "Fire",
    "category": "Status",
    "power": null,
    "accuracy": 85,
    "pp": 15,
    "maxPp": 15,
    "description": "Will-O-Wisp",
    "effect": "burn",
    "effectChance": 100
  },
  "wingattack": {
    "id": "wingattack",
    "name": "Wing Attack",
    "type": "Flying",
    "category": "Physical",
    "power": 60,
    "accuracy": 100,
    "pp": 35,
    "maxPp": 35,
    "description": "Wing Attack"
  },
  "wish": {
    "id": "wish",
    "name": "Wish",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Wish"
  },
  "withdraw": {
    "id": "withdraw",
    "name": "Withdraw",
    "type": "Water",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 40,
    "maxPp": 40,
    "description": "Withdraw",
    "statChanges": [
      {
        "stat": "defense",
        "stages": 1
      }
    ]
  },
  "wonderroom": {
    "id": "wonderroom",
    "name": "Wonder Room",
    "type": "Psychic",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Wonder Room"
  },
  "woodhammer": {
    "id": "woodhammer",
    "name": "Wood Hammer",
    "type": "Grass",
    "category": "Physical",
    "power": 120,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "Wood Hammer",
    "recoilPercent": 33
  },
  "workup": {
    "id": "workup",
    "name": "Work Up",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 30,
    "maxPp": 30,
    "description": "Work Up",
    "statChanges": [
      {
        "stat": "attack",
        "stages": 1
      },
      {
        "stat": "specialAttack",
        "stages": 1
      }
    ]
  },
  "worryseed": {
    "id": "worryseed",
    "name": "Worry Seed",
    "type": "Grass",
    "category": "Status",
    "power": null,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Worry Seed"
  },
  "wrap": {
    "id": "wrap",
    "name": "Wrap",
    "type": "Normal",
    "category": "Physical",
    "power": 15,
    "accuracy": 90,
    "pp": 20,
    "maxPp": 20,
    "description": "Wrap"
  },
  "wringout": {
    "id": "wringout",
    "name": "Wring Out",
    "type": "Normal",
    "category": "Special",
    "power": null,
    "accuracy": 100,
    "pp": 5,
    "maxPp": 5,
    "description": "Wring Out"
  },
  "xscissor": {
    "id": "xscissor",
    "name": "X-Scissor",
    "type": "Bug",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 15,
    "maxPp": 15,
    "description": "X-Scissor"
  },
  "yawn": {
    "id": "yawn",
    "name": "Yawn",
    "type": "Normal",
    "category": "Status",
    "power": null,
    "accuracy": null,
    "pp": 10,
    "maxPp": 10,
    "description": "Yawn"
  },
  "zapcannon": {
    "id": "zapcannon",
    "name": "Zap Cannon",
    "type": "Electric",
    "category": "Special",
    "power": 120,
    "accuracy": 50,
    "pp": 5,
    "maxPp": 5,
    "description": "Zap Cannon",
    "effect": "paralysis",
    "effectChance": 100
  },
  "zenheadbutt": {
    "id": "zenheadbutt",
    "name": "Zen Headbutt",
    "type": "Psychic",
    "category": "Physical",
    "power": 80,
    "accuracy": 90,
    "pp": 15,
    "maxPp": 15,
    "description": "Zen Headbutt"
  },
  "zingzap": {
    "id": "zingzap",
    "name": "Zing Zap",
    "type": "Electric",
    "category": "Physical",
    "power": 80,
    "accuracy": 100,
    "pp": 10,
    "maxPp": 10,
    "description": "Zing Zap"
  }
};
