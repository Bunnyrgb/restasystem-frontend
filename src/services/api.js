import axios from 'axios';

// Toggle this to false if you are running the real Spring Boot Java backend!
const USE_DEMO_MOCK = false;

// Create standard Axios client configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Initialize mock localStorage database if not present
if (USE_DEMO_MOCK) {
  initMockDatabase();
}

function initMockDatabase() {
  const DB_VERSION = "v4_manager_chief_inr";
  if (localStorage.getItem('df_db_version') !== DB_VERSION) {
    localStorage.removeItem('df_users');
    localStorage.removeItem('df_tables');
    localStorage.removeItem('df_categories');
    localStorage.removeItem('df_items');
    localStorage.removeItem('df_reservations');
    localStorage.removeItem('df_orders');
    localStorage.removeItem('df_coupons');
    localStorage.removeItem('df_logs');
    localStorage.setItem('df_db_version', DB_VERSION);
  }

  if (!localStorage.getItem('df_users')) {
    localStorage.setItem('df_users', JSON.stringify([
      { id: 1, email: 'admin@dineflow.com', password: 'password', firstName: 'Admin', lastName: 'User', role: 'MANAGER', employeeId: 'EMP001', profileImage: 'https://api.dicebear.com/7.x/adventurer/svg?seed=admin' },
      { id: 2, email: 'staff@dineflow.com', password: 'password', firstName: 'Staff', lastName: 'Member', role: 'CHIEF', employeeId: 'EMP002', profileImage: 'https://api.dicebear.com/7.x/adventurer/svg?seed=staff' },
      { id: 3, email: 'customer@dineflow.com', password: 'password', firstName: 'Alice', lastName: 'Smith', role: 'CUSTOMER', phone: '1234567890', profileImage: 'https://api.dicebear.com/7.x/adventurer/svg?seed=customer' }
    ]));
  }
  if (!localStorage.getItem('df_tables')) {
    localStorage.setItem('df_tables', JSON.stringify([
      { id: 1, tableNumber: 'T-01', capacity: 2, location: 'INDOOR', status: 'AVAILABLE' },
      { id: 2, tableNumber: 'T-02', capacity: 2, location: 'INDOOR', status: 'AVAILABLE' },
      { id: 3, tableNumber: 'T-03', capacity: 4, location: 'INDOOR', status: 'AVAILABLE' },
      { id: 4, tableNumber: 'T-04', capacity: 4, location: 'OUTDOOR', status: 'AVAILABLE' },
      { id: 5, tableNumber: 'T-05', capacity: 6, location: 'OUTDOOR', status: 'AVAILABLE' },
      { id: 6, tableNumber: 'T-06', capacity: 8, location: 'ROOFTOP', status: 'AVAILABLE' },
      { id: 7, tableNumber: 'T-07', capacity: 4, location: 'BAR', status: 'AVAILABLE' }
    ]));
  }
  if (!localStorage.getItem('df_categories')) {
    localStorage.setItem('df_categories', JSON.stringify([
      { id: 1, name: 'Appetizers', description: 'Gourmet starters' },
      { id: 2, name: 'Main Course', description: 'Hearty entrees' },
      { id: 3, name: 'Desserts', description: 'Sweet delights' },
      { id: 4, name: 'Beverages', description: 'Refreshing drinks' }
    ]));
  }
  if (!localStorage.getItem('df_items')) {
    localStorage.setItem('df_items', JSON.stringify([
      { id: 1, name: 'Bruschetta Trio', price: 250.00, description: 'Toasted bread topped with fresh tomatoes, garlic, basil and olive oil.', categoryId: 1, categoryName: 'Appetizers', preparationTime: 10, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=600&q=80' },
      { id: 2, name: 'Paneer Tikka', price: 320.00, description: 'Spiced cottage cheese cubes marinated in yogurt and grilled in clay oven.', categoryId: 1, categoryName: 'Appetizers', preparationTime: 15, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80' },
      { id: 3, name: 'Crispy Calamari', price: 380.00, description: 'Lightly breaded squid rings served with a spicy marinara dip.', categoryId: 1, categoryName: 'Appetizers', preparationTime: 12, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80' },
      { id: 15, name: 'Samosa Chaat', price: 180.00, description: 'Crushed samosas topped with chickpeas, yogurt, sweet and green chutneys.', categoryId: 1, categoryName: 'Appetizers', preparationTime: 10, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80' },
      { id: 16, name: 'Veg Spring Rolls', price: 220.00, description: 'Crispy rolled wrappers filled with minced stir-fried vegetables.', categoryId: 1, categoryName: 'Appetizers', preparationTime: 12, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80' },
      { id: 22, name: 'Garlic Shrimp', price: 450.00, description: 'Sautéed prawns tossed in garlic olive oil and fresh parsley.', categoryId: 1, categoryName: 'Appetizers', preparationTime: 14, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80' },
      
      { id: 4, name: 'Butter Chicken', price: 450.00, description: 'Tender chicken simmered in rich tomato, butter, and cream sauce.', categoryId: 2, categoryName: 'Main Course', preparationTime: 20, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80' },
      { id: 5, name: 'Ribeye Steak', price: 890.00, description: 'Grilled 12oz ribeye served with roasted garlic butter and fries.', categoryId: 2, categoryName: 'Main Course', preparationTime: 20, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
      { id: 6, name: 'Salmon Glaze', price: 750.00, description: 'Pan-seared salmon fillet glazed with maple mustard sauce.', categoryId: 2, categoryName: 'Main Course', preparationTime: 18, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1485962398705-ef6a13c41e8f?auto=format&fit=crop&w=600&q=80' },
      { id: 17, name: 'Chicken Tikka Masala', price: 420.00, description: 'Roasted chicken chunks in a rich creamy spiced tomato gravy.', categoryId: 2, categoryName: 'Main Course', preparationTime: 18, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80' },
      { id: 18, name: 'Paneer Butter Masala', price: 380.00, description: 'Cottage cheese cubes simmered in butter and tomato cashew sauce.', categoryId: 2, categoryName: 'Main Course', preparationTime: 15, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80' },
      { id: 19, name: 'Fettuccine Alfredo', price: 420.00, description: 'Italian pasta tossed in creamy parmesan garlic butter sauce.', categoryId: 2, categoryName: 'Main Course', preparationTime: 15, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80' },
      { id: 20, name: 'Garlic Naan', price: 80.00, description: 'Clay oven flatbread brushed with fresh minced garlic and butter.', categoryId: 2, categoryName: 'Main Course', preparationTime: 8, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80' },
      { id: 23, name: 'Dal Makhani', price: 290.00, description: 'Slow cooked black lentils with fresh churned butter and cream.', categoryId: 2, categoryName: 'Main Course', preparationTime: 25, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80' },
      
      { id: 7, name: 'Tiramisu', price: 199.00, description: 'Classic Italian espresso-soaked cake with whipped mascarpone cream.', categoryId: 3, categoryName: 'Desserts', preparationTime: 5, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80' },
      { id: 8, name: 'Gulab Jamun', price: 120.00, description: 'Deep fried milk dumplings soaked in cardamom rose water syrup.', categoryId: 3, categoryName: 'Desserts', preparationTime: 6, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=600&q=80' },
      { id: 9, name: 'Chocolate Lava Cake', price: 220.00, description: 'Warm chocolate cake with liquid fudge center.', categoryId: 3, categoryName: 'Desserts', preparationTime: 10, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
      { id: 24, name: 'Mango Kulfi', price: 140.00, description: 'Traditional Indian creamy frozen dessert infused with mango pulp.', categoryId: 3, categoryName: 'Desserts', preparationTime: 6, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80' },
      
      { id: 10, name: 'Mango Lassi', price: 120.00, description: 'Creamy yogurt drink blended with sweet mango pulp and cardamom.', categoryId: 4, categoryName: 'Beverages', preparationTime: 4, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=600&q=80' },
      { id: 11, name: 'Masala Chai', price: 60.00, description: 'Spiced milk tea infused with ginger, cardamom, and cloves.', categoryId: 4, categoryName: 'Beverages', preparationTime: 4, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
      { id: 21, name: 'Fresh Lemonade', price: 120.00, description: 'Cold freshly squeezed lemon juice with simple syrup.', categoryId: 4, categoryName: 'Beverages', preparationTime: 3, isAvailable: true, imageUrl: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=600&q=80' }
    ]));
  }
  if (!localStorage.getItem('df_reservations')) {
    localStorage.setItem('df_reservations', JSON.stringify([]));
  }
  if (!localStorage.getItem('df_orders')) {
    localStorage.setItem('df_orders', JSON.stringify([]));
  }
  if (!localStorage.getItem('df_coupons')) {
    localStorage.setItem('df_coupons', JSON.stringify([
      { id: 1, code: 'WELCOME10', discountPercentage: 10, maxDiscount: 15, active: true },
      { id: 2, code: 'DF20', discountPercentage: 20, maxDiscount: 25, active: true }
    ]));
  }
  if (!localStorage.getItem('df_logs')) {
    localStorage.setItem('df_logs', JSON.stringify([
      { id: 1, user: 'admin@dineflow.com', action: 'DB_INIT', details: 'Pre-seeded database schemas and accounts initialized.', timestamp: new Date().toISOString() }
    ]));
  }
}

// Custom Mock Logic Router Interceptor
if (USE_DEMO_MOCK) {
  const getMockCurrentUser = () => {
    const email = localStorage.getItem('mockEmail') || 'customer@dineflow.com';
    const users = JSON.parse(localStorage.getItem('df_users'));
    return users.find(u => u.email === email) || users[2];
  };

  const addLog = (action, details) => {
    const user = getMockCurrentUser();
    const logs = JSON.parse(localStorage.getItem('df_logs')) || [];
    const newLog = {
      id: logs.length + 1,
      user: user.email,
      action: action,
      details: details,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('df_logs', JSON.stringify([newLog, ...logs]));
  };

  // Mock implementation overrides for Axios get/post/put/patch/delete
  api.get = async (url, config) => {
    await new Promise(r => setTimeout(r, 200)); // Network delay simulation

    if (url.includes('/menu/public/categories')) {
      return { data: JSON.parse(localStorage.getItem('df_categories')) };
    }
    if (url.includes('/menu/public/items')) {
      return { data: JSON.parse(localStorage.getItem('df_items')) };
    }
    if (url.includes('/customer/profile')) {
      return { data: getMockCurrentUser() };
    }
    if (url.includes('/customer/tables/available')) {
      const tables = JSON.parse(localStorage.getItem('df_tables'));
      return { data: tables.filter(t => t.status === 'AVAILABLE') };
    }
    if (url.includes('/customer/dashboard')) {
      const user = getMockCurrentUser();
      const reservations = JSON.parse(localStorage.getItem('df_reservations')) || [];
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const items = JSON.parse(localStorage.getItem('df_items')) || [];

      const upcoming = reservations.filter(r => r.customerEmail === user.email && r.status !== 'CANCELLED');
      const recentOrders = orders.filter(o => o.customerEmail === user.email);

      return {
        data: {
          loyaltyPoints: 120,
          upcomingReservations: upcoming,
          recentOrders: recentOrders,
          favoriteDishes: items.slice(0, 3)
        }
      };
    }
    if (url.includes('/staff/dashboard')) {
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      const reservations = JSON.parse(localStorage.getItem('df_reservations')) || [];
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];

      return {
        data: {
          todaysReservationsCount: reservations.length,
          availableTablesCount: tables.filter(t => t.status === 'AVAILABLE').length,
          activeOrdersCount: orders.filter(o => o.orderStatus !== 'COMPLETED' && o.orderStatus !== 'CANCELLED').length,
          pendingOrdersCount: orders.filter(o => o.orderStatus === 'PENDING').length,
          tableGrid: tables
        }
      };
    }
    if (url.includes('/staff/reservations')) {
      return { data: JSON.parse(localStorage.getItem('df_reservations')) };
    }
    if (url.includes('/staff/orders/kitchen')) {
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      return { data: orders.filter(o => o.orderStatus !== 'COMPLETED' && o.orderStatus !== 'CANCELLED') };
    }
    if (url.match(/\/customer\/orders\/\d+/)) {
      const id = Number(url.split('/').pop());
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const match = orders.find(o => o.id === id);
      return { data: match };
    }
    if (url.includes('/admin/dashboard')) {
      const users = JSON.parse(localStorage.getItem('df_users')) || [];
      const res = JSON.parse(localStorage.getItem('df_reservations')) || [];
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      const logs = JSON.parse(localStorage.getItem('df_logs')) || [];

      const totalRevenue = orders.filter(o => o.paymentStatus === 'PAID').reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2);

      return {
        data: {
          totalCustomers: users.filter(u => u.role === 'CUSTOMER').length,
          totalReservations: res.length,
          totalRevenue: totalRevenue,
          occupancyRate: (tables.filter(t => t.status !== 'AVAILABLE').length / tables.length) * 100 || 0,
          monthlyRevenue: [
            { name: 'May', revenue: 1200 },
            { name: 'June', revenue: 2500 },
            { name: 'July', revenue: parseFloat(totalRevenue) }
          ],
          mostOrderedDishes: [
            { name: 'Ribeye Steak', value: 24 },
            { name: 'Crispy Calamari', value: 18 },
            { name: 'Bruschetta Trio', value: 12 }
          ],
          recentActivity: logs.slice(0, 8)
        }
      };
    }
    if (url.includes('/admin/tables')) {
      return { data: JSON.parse(localStorage.getItem('df_tables')) };
    }
    if (url.includes('/admin/users')) {
      return { data: JSON.parse(localStorage.getItem('df_users')) };
    }
    if (url.includes('/admin/coupons')) {
      return { data: JSON.parse(localStorage.getItem('df_coupons')) };
    }
    if (url.includes('/admin/audit-logs')) {
      return { data: JSON.parse(localStorage.getItem('df_logs')) };
    }
    if (url.includes('/admin/orders')) {
      return { data: JSON.parse(localStorage.getItem('df_orders')) || [] };
    }
    if (url.includes('/admin/reports/')) {
      const csvContent = "Date,Total Bookings,Total Income\n2026-07-09,12,345.50\n2026-07-10,15,502.80";
      const blob = new Blob([csvContent], { type: 'text/csv' });
      return { data: blob, headers: { 'content-type': 'text/csv' } };
    }

    throw new Error("Local Mock API route not found: GET " + url);
  };

  api.post = async (url, data, config) => {
    await new Promise(r => setTimeout(r, 200));

    if (url.includes('/auth/login')) {
      const users = JSON.parse(localStorage.getItem('df_users'));
      const found = users.find(u => u.email === data.email && u.password === data.password);
      if (found) {
        localStorage.setItem('mockEmail', data.email);
        addLog('USER_LOGIN', `Logged in via IP 127.0.0.1.`);
        return {
          data: {
            accessToken: `mock_jwt_access_token_${found.role}`,
            refreshToken: `mock_jwt_refresh_token_${found.role}`,
            role: found.role,
            email: found.email,
            firstName: found.firstName,
            lastName: found.lastName
          }
        };
      }
      const err = new Error("Invalid username or password");
      err.response = { status: 400, data: { message: "Invalid credentials" } };
      throw err;
    }

    if (url.includes('/auth/logout')) {
      localStorage.removeItem('mockEmail');
      return { data: { success: true } };
    }

    if (url.includes('/auth/register')) {
      const users = JSON.parse(localStorage.getItem('df_users')) || [];
      if (users.find(u => u.email === data.email)) {
        const err = new Error("Email already registered");
        err.response = { status: 400, data: { message: "Email already exists" } };
        throw err;
      }
      const newUser = {
        id: users.length + 1,
        ...data,
        employeeId: data.role !== 'CUSTOMER' ? `EMP${100 + users.length}` : null,
        profileImage: `https://api.dicebear.com/7.x/adventurer/svg?seed=${data.firstName}`
      };
      users.push(newUser);
      localStorage.setItem('df_users', JSON.stringify(users));
      addLog('USER_REGISTER', `Created account for ${data.email} as ${data.role}.`);
      return { data: newUser };
    }

    if (url.includes('/customer/reservations')) {
      const user = getMockCurrentUser();
      const resList = JSON.parse(localStorage.getItem('df_reservations')) || [];
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      
      const assignedTable = tables.find(t => t.capacity >= data.guestCount && t.status === 'AVAILABLE') || tables[0];
      
      const newRes = {
        id: resList.length + 1,
        customerName: `${user.firstName} ${user.lastName}`,
        customerEmail: user.email,
        reservationDate: data.reservationDate,
        reservationTime: data.reservationTime,
        guestCount: data.guestCount,
        seatingPreference: data.seatingPreference,
        notes: data.notes,
        tableId: assignedTable.id,
        tableNumber: assignedTable.tableNumber,
        status: 'CONFIRMED',
        qrCodeToken: `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      };

      assignedTable.status = 'RESERVED';
      localStorage.setItem('df_tables', JSON.stringify(tables));

      resList.push(newRes);
      localStorage.setItem('df_reservations', JSON.stringify(resList));

      addLog('RESERVATION_CREATE', `Reserved Table ${assignedTable.tableNumber} for ${data.guestCount} guests.`);

      let orderId = null;
      if (data.preOrderItems && data.preOrderItems.length > 0) {
        const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
        const menu = JSON.parse(localStorage.getItem('df_items')) || [];
        
        let subtotal = 0;
        const items = data.preOrderItems.map(item => {
          const dish = menu.find(d => d.id === item.menuItemId);
          subtotal += dish.price * item.quantity;
          return {
            id: Math.floor(Math.random() * 1000),
            menuItemName: dish.name,
            price: dish.price,
            quantity: item.quantity
          };
        });

        let discount = 0;
        if (data.couponCode) {
          discount = subtotal * 0.15;
        }

        const newOrder = {
          id: orders.length + 1,
          reservationId: newRes.id,
          customerEmail: user.email,
          items: items,
          totalAmount: parseFloat((subtotal - discount).toFixed(2)),
          discountAmount: parseFloat(discount.toFixed(2)),
          couponCode: data.couponCode,
          orderStatus: 'PENDING',
          paymentStatus: 'UNPAID',
          createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
        };
        orders.push(newOrder);
        localStorage.setItem('df_orders', JSON.stringify(orders));
        orderId = newOrder.id;
      }

      return { data: { ...newRes, orderId: orderId } };
    }

    if (url.match(/\/customer\/orders\/\d+\/pay/)) {
      const id = Number(url.split('/')[3]);
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const match = orders.find(o => o.id === id);
      if (match) {
        match.paymentStatus = 'PAID';
        match.orderStatus = 'ACCEPTED';
        localStorage.setItem('df_orders', JSON.stringify(orders));
        addLog('PAYMENT_SETTLE', `Paid bill for Order #${id} via ${data.paymentMethod}.`);
        return { data: match };
      }
    }

    if (url.match(/\/customer\/orders\/\d+\/reorder/)) {
      const id = Number(url.split('/')[3]);
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const match = orders.find(o => o.id === id);
      if (match) {
        const newOrder = {
          ...match,
          id: orders.length + 1,
          orderStatus: 'PENDING',
          paymentStatus: 'UNPAID',
          createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
        };
        orders.push(newOrder);
        localStorage.setItem('df_orders', JSON.stringify(orders));
        addLog('ORDER_REORDER', `Placed re-order #${newOrder.id} from original #${id}.`);
        return { data: newOrder };
      }
    }

    if (url.includes('/auth/forgot-password')) {
      return { data: { message: "Reset code generated." } };
    }
    if (url.includes('/auth/reset-password')) {
      return { data: { message: "Password updated." } };
    }
    if (url.includes('/admin/tables')) {
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      const newT = { id: tables.length + 1, ...data };
      tables.push(newT);
      localStorage.setItem('df_tables', JSON.stringify(tables));
      addLog('TABLE_CREATE', `Added table ${data.tableNumber}.`);
      return { data: newT };
    }
    if (url.includes('/admin/categories')) {
      const cats = JSON.parse(localStorage.getItem('df_categories')) || [];
      const newC = { id: cats.length + 1, ...data };
      cats.push(newC);
      localStorage.setItem('df_categories', JSON.stringify(cats));
      return { data: newC };
    }
    if (url.includes('/admin/menu-items')) {
      const items = JSON.parse(localStorage.getItem('df_items')) || [];
      const newI = { id: items.length + 1, ...data, categoryName: 'Custom' };
      items.push(newI);
      localStorage.setItem('df_items', JSON.stringify(items));
      addLog('DISH_CREATE', `Added dish ${data.name}.`);
      return { data: newI };
    }
    if (url.includes('/admin/coupons')) {
      const coupons = JSON.parse(localStorage.getItem('df_coupons')) || [];
      const newC = { id: coupons.length + 1, ...data };
      coupons.push(newC);
      localStorage.setItem('df_coupons', JSON.stringify(coupons));
      return { data: newC };
    }

    throw new Error("Local Mock API route not found: POST " + url);
  };

  api.put = async (url, data, config) => {
    await new Promise(r => setTimeout(r, 200));

    if (url.includes('/customer/profile')) {
      const user = getMockCurrentUser();
      const users = JSON.parse(localStorage.getItem('df_users'));
      const match = users.find(u => u.email === user.email);
      if (match) {
        Object.assign(match, data);
        localStorage.setItem('df_users', JSON.stringify(users));
        addLog('USER_PROFILE_UPDATE', `Updated user personal details.`);
        return { data: match };
      }
    }
    if (url.match(/\/admin\/tables\/\d+/)) {
      const id = Number(url.split('/').pop());
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      const match = tables.find(t => t.id === id);
      if (match) {
        Object.assign(match, data);
        localStorage.setItem('df_tables', JSON.stringify(tables));
        return { data: match };
      }
    }
    if (url.match(/\/admin\/menu-items\/\d+/)) {
      const id = Number(url.split('/').pop());
      const items = JSON.parse(localStorage.getItem('df_items')) || [];
      const match = items.find(i => i.id === id);
      if (match) {
        Object.assign(match, data);
        localStorage.setItem('df_items', JSON.stringify(items));
        addLog('DISH_UPDATE', `Modified dish ${data.name}.`);
        return { data: match };
      }
    }

    throw new Error("Local Mock API route not found: PUT " + url);
  };

  api.patch = async (url, data, config) => {
    await new Promise(r => setTimeout(r, 200));

    if (url.match(/\/staff\/reservations\/\d+\/status/)) {
      const id = Number(url.split('/')[3]);
      const status = new URLSearchParams(url.split('?')[1]).get('status');
      const resList = JSON.parse(localStorage.getItem('df_reservations')) || [];
      const match = resList.find(r => r.id === id);
      if (match) {
        match.status = status;
        localStorage.setItem('df_reservations', JSON.stringify(resList));
        addLog('RESERVATION_STATUS', `Changed Booking #${id} status to ${status}.`);
        return { data: match };
      }
    }
    if (url.match(/\/staff\/reservations\/\d+\/assign-table/)) {
      const id = Number(url.split('/')[3]);
      const tableId = Number(new URLSearchParams(url.split('?')[1]).get('tableId'));
      const resList = JSON.parse(localStorage.getItem('df_reservations')) || [];
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];

      const match = resList.find(r => r.id === id);
      const table = tables.find(t => t.id === tableId);
      if (match && table) {
        match.tableId = table.id;
        match.tableNumber = table.tableNumber;
        table.status = 'RESERVED';

        localStorage.setItem('df_reservations', JSON.stringify(resList));
        localStorage.setItem('df_tables', JSON.stringify(tables));
        addLog('RESERVATION_ASSIGN', `Assigned Table ${table.tableNumber} to Booking #${id}.`);
        return { data: match };
      }
    }
    if (url.match(/\/staff\/tables\/\d+\/status/)) {
      const id = Number(url.split('/')[3]);
      const status = new URLSearchParams(url.split('?')[1]).get('status');
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      const match = tables.find(t => t.id === id);
      if (match) {
        match.status = status;
        localStorage.setItem('df_tables', JSON.stringify(tables));
        return { data: match };
      }
    }
    if (url.match(/\/staff\/orders\/\d+\/status/)) {
      const id = Number(url.split('/')[3]);
      const status = new URLSearchParams(url.split('?')[1]).get('status');
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const match = orders.find(o => o.id === id);
      if (match) {
        match.orderStatus = status;
        localStorage.setItem('df_orders', JSON.stringify(orders));
        addLog('ORDER_STATUS', `Advanced Order #${id} status to ${status}.`);
        return { data: match };
      }
    }
    if (url.match(/\/admin\/coupons\/\d+\/status/)) {
      const id = Number(url.split('/')[3]);
      const active = new URLSearchParams(url.split('?')[1]).get('active') === 'true';
      const coupons = JSON.parse(localStorage.getItem('df_coupons')) || [];
      const match = coupons.find(c => c.id === id);
      if (match) {
        match.active = active;
        localStorage.setItem('df_coupons', JSON.stringify(coupons));
        return { data: match };
      }
    }

    if (url.match(/\/admin\/orders\/\d+\/payment/)) {
      const id = Number(url.split('/')[3]);
      const status = new URLSearchParams(url.split('?')[1]).get('status');
      const orders = JSON.parse(localStorage.getItem('df_orders')) || [];
      const match = orders.find(o => o.id === id);
      if (match) {
        match.paymentStatus = status;
        localStorage.setItem('df_orders', JSON.stringify(orders));
        addLog('ORDER_PAYMENT', `Changed Order #${id} payment status to ${status}.`);
        return { data: match };
      }
    }

    throw new Error("Local Mock API route not found: PATCH " + url);
  };

  api.delete = async (url, config) => {
    await new Promise(r => setTimeout(r, 200));

    if (url.match(/\/admin\/categories\/\d+/)) {
      const id = Number(url.split('/').pop());
      const cats = JSON.parse(localStorage.getItem('df_categories')) || [];
      localStorage.setItem('df_categories', JSON.stringify(cats.filter(c => c.id !== id)));
      return { data: { success: true } };
    }
    if (url.match(/\/admin\/menu-items\/\d+/)) {
      const id = Number(url.split('/').pop());
      const items = JSON.parse(localStorage.getItem('df_items')) || [];
      localStorage.setItem('df_items', JSON.stringify(items.filter(i => i.id !== id)));
      return { data: { success: true } };
    }
    if (url.match(/\/admin\/tables\/\d+/)) {
      const id = Number(url.split('/').pop());
      const tables = JSON.parse(localStorage.getItem('df_tables')) || [];
      localStorage.setItem('df_tables', JSON.stringify(tables.filter(t => t.id !== id)));
      return { data: { success: true } };
    }
    if (url.match(/\/admin\/coupons\/\d+/)) {
      const id = Number(url.split('/').pop());
      const coupons = JSON.parse(localStorage.getItem('df_coupons')) || [];
      localStorage.setItem('df_coupons', JSON.stringify(coupons.filter(c => c.id !== id)));
      return { data: { success: true } };
    }

    throw new Error("Local Mock API route not found: DELETE " + url);
  };
}

// Request Interceptor: Attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Token Refresh on 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Skip refresh token flow if auth endpoints fail or it is not a 401
    if (
      !error.response ||
      error.response.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url.includes('/auth/login') ||
      originalRequest.url.includes('/auth/refresh') ||
      originalRequest.url.includes('/auth/register')
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      logoutUserAndRedirect();
      return Promise.reject(error);
    }

    try {
      const res = await axios.post('/api/auth/refresh', { refreshToken });
      
      const { accessToken, refreshToken: newRefreshToken } = res.data;
      
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', newRefreshToken);
      
      api.defaults.headers.common['Authorization'] = 'Bearer ' + accessToken;
      originalRequest.headers['Authorization'] = 'Bearer ' + accessToken;
      
      return api(originalRequest);
    } catch (refreshError) {
      logoutUserAndRedirect();
      return Promise.reject(refreshError);
    }
  }
);

function logoutUserAndRedirect() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  
  const publicRoutes = ['/login', '/register', '/'];
  const isPublicRoute = publicRoutes.includes(window.location.pathname);
  
  if (!isPublicRoute && window.location.pathname !== '/login') {
    window.location.href = '/login?expired=true';
  }
}

export default api;
