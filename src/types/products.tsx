export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  images: string[];
  description?: string;
  tags?: string[];
  status?: string;
  subscription?: {
    [key: string]: number | undefined;
  };
  youtube?: string;
  subscriptionsCount?: number;
  category?: string;
  systems?: string[];
  href?: string;
};

export const products = [
  {
    id: "1",
    name: "division",
    price: 6.99,
    image:
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368878610278125679/image.png?ex=6819d30d&is=6818818d&hm=2630103943daa211031bc35c1fa7e44708b4dcfce8deca0c2e4e2e1aa82724dd&",
    description: "This is a test product for development.",
    subscriptionsCount: 4,
    tags: ["undetected", "external", "windows"],
    images: [
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368878610278125679/image.png?ex=6819d30d&is=6818818d&hm=2630103943daa211031bc35c1fa7e44708b4dcfce8deca0c2e4e2e1aa82724dd&",
      "https://cdn.discordapp.com/attachments/1356548216082141305/1362820891205173500/image.png?ex=68198a1c&is=6818389c&hm=335a4c419fc687ec482047aca04bfc742ca4bd69dad0e0f712c062d7bff9badf&",
      "https://cdn.discordapp.com/attachments/1315931312825307186/1329162990402142270/Divinternal.png?ex=6819b33f&is=681861bf&hm=e81828b951d341cb70c1d2369af6b801ef989c8093187341fa86bb610cc78c29&",
    ],
    category: "Rust",
    systems: ["win10", "win11", "amd", "intel"],
    subscription: {
      "3 Days": 11.99,
      "7 Days": 24.99,
      "30 days": 49.99,
      "Life Time": 299.99,
    },
    youtube: "lnoEkeF9N4Y",
  },
  {
    id: "2",
    name: "Matrix",
    price: 9.99,
    images: [
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368878610278125679/image.png?ex=6819d30d&is=6818818d&hm=2630103943daa211031bc35c1fa7e44708b4dcfce8deca0c2e4e2e1aa82724dd&",
    ],
    image:
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368891841633845329/Rust-Internal.png?ex=6819df5f&is=68188ddf&hm=4f6494d86417f29424087782db82bbc8f26f194a3a5883c55119789fe464b2be&",
    description: "This is a test product for development.",
    subscriptionsCount: 6,
    tags: ["undetected", "internal", "windows"],
    category: "Rust",
    systems: ["win10", "win11", "amd", "intel"],
    subscription: {
      "1 Month": 9.99,
      "3 Months": 24.99,
      "6 Months": 44.99,
      "1 Year": 79.99,
    },
  },
  {
    id: "3",
    name: "Disconnect",
    price: 6.99,
    images: [
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368878610278125679/image.png?ex=6819d30d&is=6818818d&hm=2630103943daa211031bc35c1fa7e44708b4dcfce8deca0c2e4e2e1aa82724dd&",
    ],
    image:
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368892380857634816/Rust-External.png?ex=6819dfe0&is=68188e60&hm=7b65ea18f77e9a9f4913c665ca20ee2441ad782ae12ab1a79fbbf1ffa6e5813b&",
    description: "This is a test product for development.",
    tags: ["updating", "internal", "windows"],
    category: "Rust",
    systems: ["win10", "win11", "amd", "intel"],
    subscription: {
      "1 Month": 6.99,
      "3 Months": 17.99,
      "6 Months": 32.99,
      "1 Year": 59.99,
    },
  },
  {
    id: "4",
    name: "Exception Spoofer",
    price: 3.99,
    images: [
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368878610278125679/image.png?ex=6819d30d&is=6818818d&hm=2630103943daa211031bc35c1fa7e44708b4dcfce8deca0c2e4e2e1aa82724dd&",
    ],
    image:
      "https://cdn.discordapp.com/attachments/1198711641789964410/1368898419904479373/3BA620FB-1C4B-446E-B3C6-915A1AFFFDD6.png?ex=6819e580&is=68189400&hm=9f3e5e90638a1bbf42a037b6665eac7d7a44673fe150f278c64b4daf2862bc5a&",
    description: "This is a test product for development.",
    tags: ["undetected", "internal", "windows"],
    category: "Spoofer",
    systems: ["win10", "win11", "amd", "intel"],
    subscription: {
      "1 Month": 3.99,
      "3 Months": 9.99,
      "6 Months": 17.99,
      "1 Year": 29.99,
    },
  },
];
