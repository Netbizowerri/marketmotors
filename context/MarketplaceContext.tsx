import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Car, Order, UserRole, SellerStatus, OrderStatus, Notification } from '../types';
import { auth, db } from '../services/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, getDocs, addDoc, query, where, updateDoc, deleteDoc } from 'firebase/firestore';

// Mock Data (Fallback)
const MOCK_USERS: User[] = [
  { id: 'super-admin', name: 'NetBiz Admin', email: 'netbiz0925@gmail.com', role: UserRole.ADMIN },
  { id: 'u1', name: 'John Doe', email: 'john@test.com', role: UserRole.SELLER, sellerStatus: SellerStatus.VERIFIED, businessName: 'John\'s Auto Mart', phone: '08012340001', ninVerified: true },
  { id: 'u5', name: 'Jane Buyer', email: 'buyer@test.com', role: UserRole.BUYER },
  { id: 'u2', name: 'Sarah Smith', email: 'seller@test.com', role: UserRole.SELLER, sellerStatus: SellerStatus.VERIFIED, businessName: 'Lagos Motors Ltd', phone: '08012345678', ninVerified: true },
  { id: 'u3', name: 'Admin User', email: 'admin@test.com', role: UserRole.ADMIN },
];

const MOCK_CARS: Car[] = [
  {
    id: 'jd1', sellerId: 'u1', make: 'Toyota', model: 'Corolla', year: 2014, price: 5500000,
    description: 'Fuel efficient, clean fabric interior, foreign used.',
    images: ['https://i.ibb.co/Ld1yjyy1/Cars-6.jpg'],
    location: 'Lagos', shippingBaseFee: 45000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd2', sellerId: 'u1', make: 'Toyota', model: 'Camry', year: 2015, price: 7200000,
    description: 'Muscle type, alloy wheels, reverse camera, accident free.',
    images: ['https://i.ibb.co/wFFrR8Bb/Cars-7.jpg'],
    location: 'Lagos', shippingBaseFee: 50000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd3', sellerId: 'u1', make: 'Toyota', model: 'RAV4', year: 2016, price: 10500000,
    description: 'Compact SUV, AWD, leather seats, panoramic roof.',
    images: ['https://i.ibb.co/cKcJ7N5B/Cars-9.jpg'],
    location: 'Abuja', shippingBaseFee: 65000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd4', sellerId: 'u1', make: 'Toyota', model: 'Highlander', year: 2015, price: 12500000,
    description: 'Spacious family SUV, 3rd row seating, very clean.',
    images: ['https://i.ibb.co/nNdVPbsr/Cars-10.jpg'],
    location: 'Lagos', shippingBaseFee: 55000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd5', sellerId: 'u1', make: 'Toyota', model: 'Avalon', year: 2016, price: 9000000,
    description: 'Luxury sedan, leather interior, smooth V6 engine.',
    images: ['https://i.ibb.co/qYNfpG4Y/Cars-11.jpg'],
    location: 'Lagos', shippingBaseFee: 50000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd6', sellerId: 'u1', make: 'Toyota', model: 'Hilux', year: 2017, price: 18000000,
    description: 'Rugged pickup, 4x4, diesel engine, workhorse.',
    images: ['https://i.ibb.co/LdZXqPTV/Cars-12.jpg'],
    location: 'Abuja', shippingBaseFee: 70000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd7', sellerId: 'u1', make: 'Lexus', model: 'RX 350', year: 2015, price: 14500000,
    description: 'Luxury crossover, keyless entry, navigation system.',
    images: ['https://i.ibb.co/Ld5BmsWM/Cars-14.jpg'],
    location: 'Lagos', shippingBaseFee: 55000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd8', sellerId: 'u1', make: 'Lexus', model: 'ES 350', year: 2014, price: 8500000,
    description: 'Executive sedan, panoramic roof, low mileage.',
    images: ['https://i.ibb.co/mrhFpgM8/Cars-15.jpg'],
    location: 'Port Harcourt', shippingBaseFee: 60000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd9', sellerId: 'u1', make: 'Mercedes-Benz', model: 'ML 350', year: 2015, price: 16000000,
    description: 'German engineering, premium SUV, pristine condition.',
    images: ['https://i.ibb.co/FqgpQPy5/Cars-16.jpg'],
    location: 'Lagos', shippingBaseFee: 55000, createdAt: new Date().toISOString(), available: true,
  },
  {
    id: 'jd10', sellerId: 'u1', make: 'Honda', model: 'Accord', year: 2015, price: 6500000,
    description: 'Reliable sedan, tech package, eco mode.',
    images: ['https://i.ibb.co/vCXLLtHy/Cars-13.jpg'],
    location: 'Lagos', shippingBaseFee: 45000, createdAt: new Date().toISOString(), available: true,
  }
];

interface MarketplaceContextType {
  currentUser: User | null;
  users: User[];
  cars: Car[];
  orders: Order[];
  notifications: Notification[];
  loading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  addCar: (car: Omit<Car, 'id' | 'createdAt' | 'sellerId' | 'available'> & { sellerId?: string }) => Promise<void>;
  deleteCar: (carId: string) => Promise<void>;
  createOrder: (carId: string, deliveryState: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus, extra?: { tracking?: string }) => Promise<void>;
  verifySeller: (sellerId: string) => Promise<void>;
  sendNotification: (userId: string, message: string) => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider = ({ children }: React.PropsWithChildren<{}>) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  // --- FIREBASE OR MOCK INIT ---
  useEffect(() => {
    if (auth) {
      // Real Firebase Mode
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          // SUPERUSER CHECK: Always force Admin role for this email
          const isSuperUser = firebaseUser.email === 'netbiz0925@gmail.com';

          // Fetch full user profile
          const userDoc = await getDoc(doc(db!, 'users', firebaseUser.uid));
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setCurrentUser({ 
                id: userDoc.id, 
                ...userData,
                role: isSuperUser ? UserRole.ADMIN : userData.role 
            } as User);
          } else {
            // Fallback if user is auth'd but no doc
            setCurrentUser({ 
               id: firebaseUser.uid, 
               email: firebaseUser.email!, 
               name: firebaseUser.displayName || 'User',
               role: isSuperUser ? UserRole.ADMIN : UserRole.BUYER // Default safely
            } as User);
          }
        } else {
          setCurrentUser(null);
        }
        // Load initial data
        fetchRealData();
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // Mock Mode
      console.log("Running in Mock Mode");
      setLoading(false);
    }
  }, []);

  const fetchRealData = async () => {
    if (!db) return;
    try {
      // Fetch Cars
      const carsSnap = await getDocs(collection(db, 'cars'));
      const carsList = carsSnap.docs.map(d => ({ id: d.id, ...d.data() } as Car));
      setCars(carsList);

      // Fetch Users
      const usersSnap = await getDocs(collection(db, 'users'));
      const usersList = usersSnap.docs.map(d => ({ id: d.id, ...d.data() } as User));
      setUsers(usersList);

      // Fetch Orders
      const ordersSnap = await getDocs(collection(db, 'orders'));
      const ordersList = ordersSnap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
      setOrders(ordersList);

    } catch (e) {
      console.error("Error fetching data", e);
    }
  };

  // --- AUTH ACTIONS ---

  const login = async (email: string, password?: string) => {
    if (auth && password) {
      await signInWithEmailAndPassword(auth, email, password);
    } else {
      // Mock Login
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        setCurrentUser(user);
      } else {
        throw new Error("User not found in mock database");
      }
    }
  };

  const register = async (data: any) => {
    if (auth && db) {
      const { email, password, name, role, phone, businessName } = data;
      
      // SUPERUSER LOGIC: Force Admin if specific email
      const finalRole = email === 'netbiz0925@gmail.com' ? UserRole.ADMIN : role;

      const res = await createUserWithEmailAndPassword(auth, email, password);
      const newUser: User = {
        id: res.user.uid,
        email,
        name,
        role: finalRole,
        phone,
        ...(finalRole === UserRole.SELLER && {
           sellerStatus: SellerStatus.PENDING,
           businessName,
           ninVerified: false
        })
      };
      await setDoc(doc(db, 'users', res.user.uid), newUser);
      setCurrentUser(newUser);
      // Refresh users list
      setUsers(prev => [...prev, newUser]);
    } else {
      alert("Registration requires Firebase configuration. (Or mock registration not implemented fully)");
    }
  };

  const logout = async () => {
    if (auth) {
      await signOut(auth);
    } else {
      setCurrentUser(null);
    }
  };

  // --- DATA ACTIONS ---

  const addCar = async (carData: Omit<Car, 'id' | 'createdAt' | 'sellerId' | 'available'> & { sellerId?: string }) => {
    if (!currentUser) return;
    
    const newCar = {
      ...carData,
      sellerId: carData.sellerId || currentUser.id, // Use provided sellerId or default to current user
      createdAt: new Date().toISOString(),
      available: true
    };

    if (db) {
      const docRef = await addDoc(collection(db, 'cars'), newCar);
      const savedCar = { ...newCar, id: docRef.id } as Car;
      setCars(prev => [...prev, savedCar]);
    } else {
      // Mock
      const savedCar = { ...newCar, id: `c${Date.now()}` } as Car;
      setCars(prev => [...prev, savedCar]);
    }
  };

  const deleteCar = async (carId: string) => {
    if (!currentUser) return;
    if (db) {
      await deleteDoc(doc(db, 'cars', carId));
      setCars(prev => prev.filter(c => c.id !== carId));
    } else {
      setCars(prev => prev.filter(c => c.id !== carId));
    }
  };

  const createOrder = async (carId: string, deliveryState: string) => {
    if (!currentUser) throw new Error("Must be logged in");
    const car = cars.find(c => c.id === carId);
    if (!car) throw new Error("Car not found");

    const PRODUCT_MARKUP = 1000;
    const SHIPPING_MARKUP = 500;
    const amountProduct = car.price + PRODUCT_MARKUP;
    const amountShipping = car.shippingBaseFee + SHIPPING_MARKUP;
    const totalAmount = amountProduct + amountShipping;

    const newOrder: any = { 
      carId,
      buyerId: currentUser.id,
      sellerId: car.sellerId,
      amountProduct,
      amountShipping,
      totalAmount,
      deliveryState,
      status: OrderStatus.PENDING_PAYMENT,
      createdAt: new Date().toISOString()
    };

    if (db) {
      const docRef = await addDoc(collection(db, 'orders'), newOrder);
      const savedOrder = { ...newOrder, id: docRef.id } as Order;
      setOrders(prev => [...prev, savedOrder]);
    } else {
      const savedOrder = { ...newOrder, id: `o${Date.now()}` } as Order;
      setOrders(prev => [...prev, savedOrder]);
    }
    
    sendNotification(car.sellerId, `New Order for ${car.make} ${car.model}!`);
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus, extra?: { tracking?: string }) => {
     if (db) {
         const orderRef = doc(db, 'orders', orderId);
         await updateDoc(orderRef, { status, ...extra });
         setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, ...extra } : o));
     } else {
         setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, ...extra } : o));
     }
  };

  const verifySeller = async (sellerId: string) => {
      if (db) {
          await updateDoc(doc(db, 'users', sellerId), { sellerStatus: SellerStatus.VERIFIED, ninVerified: true });
          setUsers(prev => prev.map(u => u.id === sellerId ? { ...u, sellerStatus: SellerStatus.VERIFIED, ninVerified: true } : u));
      } else {
          setUsers(prev => prev.map(u => u.id === sellerId ? { ...u, sellerStatus: SellerStatus.VERIFIED, ninVerified: true } : u));
      }
  };

  const sendNotification = (userId: string, message: string) => {
      const newNotif: Notification = {
          id: `n${Date.now()}`,
          userId,
          message,
          read: false,
          timestamp: new Date().toISOString()
      };
      setNotifications(prev => [newNotif, ...prev]);
  };

  return (
    <MarketplaceContext.Provider value={{
      currentUser,
      users,
      cars,
      orders,
      notifications,
      loading,
      login,
      register,
      logout,
      addCar,
      deleteCar,
      createOrder,
      updateOrderStatus,
      verifySeller,
      sendNotification
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};