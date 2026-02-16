export const mockUsers = [
  {
    email: "demo@homewash.com",
    password: "demo123",
    name: "John Doe",
    phone: "+91 98765 43210",
    avatar: "https://ui-avatars.com/api/?name=John+Doe&size=200",
    addresses: [
      {
        id: 1,
        label: "Home",
        line1: "123 Marine Drive",
        line2: "Kochi",
        city: "Kochi",
        state: "Kerala",
        pincode: "682001",
        isDefault: true
      }
    ],
    savedVehicles: [1, 5, 12],
    bookings: [
      {
        id: 1,
        vehicle: { brand: "BMW", model: "X5", category: "car" },
        package: "premium",
        date: "2024-01-15",
        time: "10:00 AM",
        status: "completed",
        price: 999
      },
      {
        id: 2,
        vehicle: { brand: "Royal Enfield", model: "Classic 350", category: "bike" },
        package: "standard",
        date: "2024-01-20",
        time: "2:00 PM",
        status: "scheduled",
        price: 299
      }
    ]
  }
];