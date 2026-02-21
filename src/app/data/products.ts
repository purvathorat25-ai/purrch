import lunaImg from "figma:asset/8e1e1749217fc639d24486d1327db36985dc7090.png";
import redwoodImg from "figma:asset/89807c59fd41eeb20ba68eca4208eec1ce9b4215.png";
import birdhouseImg from "figma:asset/dd3060c535fe8e7fe6023bf1003eda040c5dc47a.png";
import petalImg from "figma:asset/ef66727d0064b1a67f7bcb554c1436580fd3fbe8.png";
import saguaroImg from "figma:asset/4becd92e083a1008eda43e3f1df445935ef35b76.png";
import enchantedImg from "figma:asset/e5eba2c4851953834ec5a1152f97117a2e25f431.png";
import brontoImg from "figma:asset/71596001707b69c5bafa2563c2afa069af976165.png";
import bonsaiImg from "figma:asset/1cb4772f5a834c653a0f31e610102bee12c7d1b0.png";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: "house" | "tree";
  image: string;
  description: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Luna Crescent",
    price: 189,
    category: "house",
    image: lunaImg,
    description:
      "A celestial wall-mounted perch sculpted like a crescent moon. Dreamy, elegant, and perfect for stargazing cats.",
    features: [
      "Sound-dampening felt",
      "Memory foam cushion",
      "Machine washable cover",
    ],
  },
  {
    id: "2",
    name: "The Redwood",
    price: 349,
    category: "tree",
    image: redwoodImg,
    description:
      "A towering nature-inspired cat tree with plush forest-green platforms and hidden cave hideouts for adventurous climbers.",
    features: [
      "Solid oak wood",
      "Replaceable sisal pads",
      "Weighted base for stability",
    ],
  },
  {
    id: "3",
    name: "The Birdhouse",
    price: 229,
    category: "house",
    image: birdhouseImg,
    description:
      "A charming botanical cat house with a vine-wrapped climbing post and lush greenery accents. Nature meets comfort.",
    features: [
      "Compact design",
      "Ultra-soft lining",
      "Non-slip bottom",
    ],
  },
  {
    id: "4",
    name: "Petal Tower",
    price: 299,
    category: "tree",
    image: petalImg,
    description:
      "A whimsical flower-themed cat tree with plush blossom platforms and a cozy mushroom hideaway at the base.",
    features: [
      "Space-saving",
      "Modular components",
      "Heavy-duty wall anchors",
    ],
  },
  {
    id: "5",
    name: "The Saguaro",
    price: 269,
    category: "tree",
    image: saguaroImg,
    description:
      "A desert-inspired cactus cat tower with dual cozy hideouts and soft sunlit perches. Southwest charm for modern homes.",
    features: [
      "Dual entry",
      "Scratch-resistant finish",
      "Modern aesthetic",
    ],
  },
  {
    id: "6",
    name: "The Enchanted Oak",
    price: 449,
    category: "tree",
    image: enchantedImg,
    description:
      "A fairy-tale tree house carved from a grand oak trunk with mossy canopy shelves and a cozy hollow hideaway.",
    features: [
      "Hand-sculpted trunk",
      "Faux moss canopy",
      "Multi-level platforms",
    ],
  },
  {
    id: "7",
    name: "The Bronto",
    price: 329,
    category: "house",
    image: brontoImg,
    description:
      "A playful dinosaur-shaped lounger that doubles as a statement piece. Your cat rides in prehistoric style.",
    features: [
      "Plush green upholstery",
      "Ergonomic seating",
      "Conversation starter",
    ],
  },
  {
    id: "8",
    name: "The Bonsai",
    price: 389,
    category: "tree",
    image: bonsaiImg,
    description:
      "A sculptural bonsai-inspired cat tree with cloud-soft platforms branching from a natural birchwood trunk.",
    features: [
      "Birch plywood frame",
      "Integrated sisal scratcher",
      "Six plush cloud perches",
    ],
  },
];