const resdata = [
  {
    info: {
      id: "1",
      name: "A2B - Adyar Ananda Bhavan",
      cloudinaryImageId: "https://picsum.photos/300/200?random=1",
      locality: "T Nagar",
      areaName: "Chennai",
      costForTwo: "₹300 for two",
      cuisines: ["South Indian", "Sweets", "Veg"],
      avgRating: 4.5,
      totalRatingsString: "25K+ ratings",
      veg: true,
      sla: {
        deliveryTime: 25,
        slaString: "25 mins",
      },
    },
  },

  {
    info: {
      id: "2",
      name: "KFC",
      cloudinaryImageId: "https://picsum.photos/300/200?random=2",
      locality: "Velachery",
      areaName: "Chennai",
      costForTwo: "₹500 for two",
      cuisines: ["Burger", "Fast Food", "Chicken"],
      avgRating: 4.2,
      totalRatingsString: "50K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 30,
        slaString: "30 mins",
      },
    },
  },

  {
    info: {
      id: "3",
      name: "Domino's Pizza",
      cloudinaryImageId: "https://picsum.photos/300/200?random=3",
      locality: "Anna Nagar",
      areaName: "Chennai",
      costForTwo: "₹400 for two",
      cuisines: ["Pizza", "Italian"],
      avgRating: 4.3,
      totalRatingsString: "40K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 28,
        slaString: "28 mins",
      },
    },
  },

  {
    info: {
      id: "4",
      name: "McDonald's",
      cloudinaryImageId: "https://picsum.photos/300/200?random=4",
      locality: "Tambaram",
      areaName: "Chennai",
      costForTwo: "₹450 for two",
      cuisines: ["Burgers", "Fast Food"],
      avgRating: 4.1,
      totalRatingsString: "60K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 22,
        slaString: "22 mins",
      },
    },
  },

  {
    info: {
      id: "5",
      name: "Subway",
      cloudinaryImageId: "https://picsum.photos/300/200?random=5",
      locality: "OMR",
      areaName: "Chennai",
      costForTwo: "₹350 for two",
      cuisines: ["Healthy Food", "Salads", "Sandwich"],
      avgRating: 4.4,
      totalRatingsString: "18K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 20,
        slaString: "20 mins",
      },
    },
  },

  {
    info: {
      id: "6",
      name: "Burger King",
      cloudinaryImageId: "https://picsum.photos/300/200?random=6",
      locality: "Perungudi",
      areaName: "Chennai",
      costForTwo: "₹400 for two",
      cuisines: ["Burgers", "American"],
      avgRating: 4.0,
      totalRatingsString: "22K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 24,
        slaString: "24 mins",
      },
    },
  },

  {
    info: {
      id: "7",
      name: "Pizza Hut",
      cloudinaryImageId: "https://picsum.photos/300/200?random=7",
      locality: "Chromepet",
      areaName: "Chennai",
      costForTwo: "₹600 for two",
      cuisines: ["Pizza", "Italian"],
      avgRating: 4.1,
      totalRatingsString: "30K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 32,
        slaString: "32 mins",
      },
    },
  },

  {
    info: {
      id: "8",
      name: "SS Hyderabad Biryani",
      cloudinaryImageId: "https://picsum.photos/300/200?random=8",
      locality: "Medavakkam",
      areaName: "Chennai",
      costForTwo: "₹550 for two",
      cuisines: ["Biryani", "Hyderabadi"],
      avgRating: 4.6,
      totalRatingsString: "75K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 35,
        slaString: "35 mins",
      },
    },
  },

  {
    info: {
      id: "9",
      name: "Behrouz Biryani",
      cloudinaryImageId: "https://picsum.photos/300/200?random=9",
      locality: "Adyar",
      areaName: "Chennai",
      costForTwo: "₹700 for two",
      cuisines: ["Biryani", "Mughlai"],
      avgRating: 4.5,
      totalRatingsString: "48K+ ratings",
      veg: false,
      sla: {
        deliveryTime: 38,
        slaString: "38 mins",
      },
    },
  },

  {
    info: {
      id: "10",
      name: "Starbucks",
      cloudinaryImageId: "https://picsum.photos/300/200?random=10",
      locality: "Nungambakkam",
      areaName: "Chennai",
      costForTwo: "₹800 for two",
      cuisines: ["Coffee", "Beverages", "Desserts"],
      avgRating: 4.7,
      totalRatingsString: "12K+ ratings",
      veg: true,
      sla: {
        deliveryTime: 18,
        slaString: "18 mins",
      },
    },
  },

  // Continue similarly till 50...

  ...Array.from({ length: 40 }, (_, index) => ({
    info: {
      id: `${index + 11}`,
      name: `Restaurant ${index + 11}`,
      cloudinaryImageId: `https://picsum.photos/300/200?random=${
        index + 11
      }`,
      locality: "Main Road",
      areaName: "Chennai",
      costForTwo: `₹${300 + index * 10} for two`,
      cuisines: [
        "Indian",
        "Chinese",
        "Fast Food",
      ],
      avgRating: (4 + Math.random()).toFixed(1),
      totalRatingsString: `${5 + index}K+ ratings`,
      veg: index % 2 === 0,
      sla: {
        deliveryTime: 20 + (index % 15),
        slaString: `${20 + (index % 15)} mins`,
      },
    },
  })),
];

export default resdata;