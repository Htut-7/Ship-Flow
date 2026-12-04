const ROUTES = {
  // AUTH ROUTES
  REGISTER: "/register",
  LOGIN: "/login",
  HOME: "/",

  // CUSTOMER ROUTES
  CUSTOMER: "/Customer",
  CREATE: "/Customer/Create",
  SHIPMENT: "/Customer/shipment",
  TRACK: "/Customer/track",
  HISTORY: "/Customer/history",
  RIDERAPPLICATION: "/Customer/application",

  // ADMIN ROUTES
  ADMIN: "/admin",
  CANCELLED: "/admin/cancelled",
  CONFIRMED: "/admin/confirmed",
  Delivered: "/admin/delivered",
  CUSTOMERS: "/admin/customers",
  CHECKRIDERS: "/admin/checkRiders",
  RIDERAPP: "/admin/riderApp",
  CUSTOMERACC: (id: string)=> `/admin/customers/${id}` ,

  // PROFILE ROUTES
  PROFILE: "/profile",
  EDIT: "/profile/edit",

  // RIDER ROUTES
  RIDER: "/rider",
  RIDERDELI: "/rider/Deliveries",
  RIDERPENDING: "/rider/Pending",
  RIDERTRANSIT: "/rider/Transit",
  RIDERCOMPLETE: "/rider/Complete",
};

export default ROUTES;
