import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPackage,
  FiTruck,
  FiDollarSign,
  FiPieChart,
  FiUser,
  FiMessageSquare,
  FiChevronDown,
  FiRefreshCw,
  FiSearch,
  FiPlus,
  FiBarChart2,
  FiShoppingBag,
  FiCreditCard,
  FiSettings,
  FiClock,
  FiHome,
  FiCalendar,
  FiFilter,
  FiDownload,
  FiPrinter,
  FiMail,
  FiHelpCircle,
  FiLogOut,
  FiStar,
} from "react-icons/fi";
import {
  RiExchangeDollarLine,
  RiShipLine,
  RiDashboardLine,
} from "react-icons/ri";
import {
  BsGraphUp,
  BsCashCoin,
  BsBoxSeam,
  BsThreeDotsVertical,
  BsGlobe2,
} from "react-icons/bs";
import { IoMdNotificationsOutline, IoMdAnalytics } from "react-icons/io";
import { BiSolidReport, BiCubeAlt, BiStore } from "react-icons/bi";
import {
  MdOutlineLocalShipping,
  MdOutlinePayments,
  MdOutlineSecurity,
} from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import { AiOutlineShoppingCart, AiOutlineTeam } from "react-icons/ai";
import { HiOutlineDocumentReport } from "react-icons/hi";
import "./Dashboard.css";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const [walletBalance, setWalletBalance] = useState(1250);
  const [showCashbackModal, setShowCashbackModal] = useState(false);
  const [orders, setOrders] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("week");
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarHover, setSidebarHover] = useState(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showShipmentModal, setShowShipmentModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeShipmentFilter, setActiveShipmentFilter] = useState("all");
  const [rechargeAmount, setRechargeAmount] = useState(1000);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [activeChart, setActiveChart] = useState("shipments");
  const [mapView, setMapView] = useState(false);
  const [ setSalesData] = useState([]);
  const [inventoryAlerts, setInventoryAlerts] = useState([]);
  const [ setCarrierPerformance] = useState([]);
  const [customerSegments, setCustomerSegments] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [topLocations, setTopLocations] = useState([]);
  const [ setApiCalls] = useState(0);

  // Sample data initialization
  useEffect(() => {
    // Simulate API calls
    const fetchData = async () => {
      setLoading(true);
      
      // Simulate multiple API calls
      const promises = [
        fetchOrders(),
        fetchShipments(),
        fetchNotifications(),
        fetchSalesData(),
        fetchInventoryAlerts(),
        fetchCarrierPerformance(),
        fetchCustomerSegments(),
        fetchRecentPayments(),
        fetchTopLocations()
      ];
      
      await Promise.all(promises);
      setLoading(false);
    };
    
    fetchData();
  }, []);

  const fetchOrders = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setOrders([
          {
            id: 1,
            customer: "John Doe",
            amount: 1250,
            status: "Delivered",
            date: "2023-06-15",
            items: [{ name: "Wireless Earbuds", qty: 1, price: 1250 }],
            shipping: {
              address: "123 Main St, Mumbai, Maharashtra 400001",
              carrier: "DTDC",
              tracking: "DTDC123456789",
              estimated: "2023-06-18",
              delivered: "2023-06-17",
            },
            payment: {
              method: "Credit Card",
              transaction: "TXN1001",
              status: "Completed",
            },
          },
          {
            id: 2,
            customer: "Jane Smith",
            amount: 850,
            status: "In Transit",
            date: "2023-06-16",
            items: [{ name: "Phone Case", qty: 2, price: 425 }],
            shipping: {
              address: "456 Park Ave, Delhi 110001",
              carrier: "Delhivery",
              tracking: "DEL123456789",
              estimated: "2023-06-20",
              delivered: null,
            },
            payment: {
              method: "UPI",
              transaction: "TXN1002",
              status: "Completed",
            },
          },
          {
            id: 3,
            customer: "Acme Corp",
            amount: 3200,
            status: "Processing",
            date: "2023-06-16",
            items: [{ name: "Smart Watch", qty: 1, price: 3200 }],
            shipping: {
              address: "789 Business Park, Bangalore 560001",
              carrier: "BlueDart",
              tracking: "BLUE123456",
              estimated: "2023-06-22",
              delivered: null,
            },
            payment: {
              method: "Net Banking",
              transaction: "TXN1003",
              status: "Pending",
            },
          },
          {
            id: 4,
            customer: "Global Ltd",
            amount: 1750,
            status: "Delivered",
            date: "2023-06-14",
            items: [{ name: "Bluetooth Speaker", qty: 1, price: 1750 }],
            shipping: {
              address: "321 Trade Center, Chennai 600001",
              carrier: "XpressBees",
              tracking: "XB12345678",
              estimated: "2023-06-17",
              delivered: "2023-06-16",
            },
            payment: {
              method: "COD",
              transaction: "TXN1004",
              status: "Processing",
            },
          },
          {
            id: 5,
            customer: "Tech Solutions",
            amount: 2100,
            status: "RTO",
            date: "2023-06-13",
            items: [{ name: "USB Cable", qty: 3, price: 700 }],
            shipping: {
              address: "654 Tech Park, Hyderabad 500001",
              carrier: "FedEx",
              tracking: "FEDEX12345",
              estimated: "2023-06-16",
              delivered: null,
              rtoReason: "Customer unavailable",
            },
            payment: {
              method: "Credit Card",
              transaction: "TXN1005",
              status: "Refunded",
            },
          },
          {
            id: 6,
            customer: "Retail Giant",
            amount: 4300,
            status: "Delivered",
            date: "2023-06-17",
            items: [
              { name: "Wireless Earbuds", qty: 2, price: 1250 },
              { name: "Phone Case", qty: 1, price: 425 },
              { name: "USB Cable", qty: 2, price: 700 },
            ],
            shipping: {
              address: "987 Mall Road, Kolkata 700001",
              carrier: "DTDC",
              tracking: "DTDC987654321",
              estimated: "2023-06-20",
              delivered: "2023-06-19",
            },
            payment: {
              method: "Credit Card",
              transaction: "TXN1006",
              status: "Completed",
            },
          },
          {
            id: 7,
            customer: "Fashion Hub",
            amount: 2900,
            status: "Dispatched",
            date: "2023-06-17",
            items: [{ name: "Smart Watch", qty: 1, price: 3200 }],
            shipping: {
              address: "159 Style Street, Pune 411001",
              carrier: "Amazon Shipping",
              tracking: "AMZ123456",
              estimated: "2023-06-21",
              delivered: null,
            },
            payment: {
              method: "UPI",
              transaction: "TXN1007",
              status: "Completed",
            },
          },
          {
            id: 8,
            customer: "Electro World",
            amount: 5100,
            status: "In Transit",
            date: "2023-06-16",
            items: [
              { name: "Bluetooth Speaker", qty: 2, price: 1750 },
              { name: "USB Cable", qty: 1, price: 700 },
            ],
            shipping: {
              address: "753 Gadget Lane, Ahmedabad 380001",
              carrier: "Delhivery",
              tracking: "DEL987654321",
              estimated: "2023-06-19",
              delivered: null,
            },
            payment: {
              method: "Net Banking",
              transaction: "TXN1008",
              status: "Completed",
            },
          },
          {
            id: 9,
            customer: "Mobile Hub",
            amount: 3200,
            status: "Processing",
            date: "2023-06-19",
            items: [{ name: "Smart Watch", qty: 1, price: 3200 }],
            shipping: {
              address: "456 Tech Park, Gurgaon 122001",
              carrier: "BlueDart",
              tracking: "BLUE654321",
              estimated: "2023-06-23",
              delivered: null,
            },
            payment: {
              method: "UPI",
              transaction: "TXN1009",
              status: "Pending",
            },
          },
          {
            id: 10,
            customer: "Gadget Store",
            amount: 1850,
            status: "Dispatched",
            date: "2023-06-18",
            items: [
              { name: "Wireless Earbuds", qty: 1, price: 1250 },
              { name: "Phone Case", qty: 1, price: 425 },
            ],
            shipping: {
              address: "789 Electronics Lane, Noida 201301",
              carrier: "XpressBees",
              tracking: "XB87654321",
              estimated: "2023-06-22",
              delivered: null,
            },
            payment: {
              method: "Credit Card",
              transaction: "TXN1010",
              status: "Completed",
            },
          },
          {
            id: 11,
            customer: "Tech Zone",
            amount: 4200,
            status: "In Transit",
            date: "2023-06-17",
            items: [
              { name: "Bluetooth Speaker", qty: 2, price: 1750 },
              { name: "USB Cable", qty: 1, price: 700 },
            ],
            shipping: {
              address: "321 Innovation Road, Hyderabad 500032",
              carrier: "Delhivery",
              tracking: "DEL56789123",
              estimated: "2023-06-21",
              delivered: null,
            },
            payment: {
              method: "Net Banking",
              transaction: "TXN1011",
              status: "Completed",
            },
          },
          {
            id: 12,
            customer: "Smart Solutions",
            amount: 2500,
            status: "Delivered",
            date: "2023-06-15",
            items: [
              { name: "Phone Case", qty: 2, price: 425 },
              { name: "USB Cable", qty: 2, price: 700 },
            ],
            shipping: {
              address: "654 Digital Street, Bangalore 560068",
              carrier: "DTDC",
              tracking: "DTDC56789123",
              estimated: "2023-06-18",
              delivered: "2023-06-17",
            },
            payment: {
              method: "UPI",
              transaction: "TXN1012",
              status: "Completed",
            },
          },
          {
            id: 13,
            customer: "Electronic World",
            amount: 3750,
            status: "Processing",
            date: "2023-06-19",
            items: [
              { name: "Smart Watch", qty: 1, price: 3200 },
              { name: "Phone Case", qty: 1, price: 425 },
            ],
            shipping: {
              address: "987 Tech Avenue, Mumbai 400076",
              carrier: "BlueDart",
              tracking: "BLUE987654",
              estimated: "2023-06-24",
              delivered: null,
            },
            payment: {
              method: "COD",
              transaction: "TXN1013",
              status: "Pending",
            },
          },
          {
            id: 14,
            customer: "Gizmo Store",
            amount: 1400,
            status: "Dispatched",
            date: "2023-06-18",
            items: [
              { name: "Phone Case", qty: 2, price: 425 },
              { name: "USB Cable", qty: 1, price: 700 },
            ],
            shipping: {
              address: "123 Gadget Lane, Pune 411028",
              carrier: "Amazon Shipping",
              tracking: "AMZ654321",
              estimated: "2023-06-22",
              delivered: null,
            },
            payment: {
              method: "Credit Card",
              transaction: "TXN1014",
              status: "Completed",
            },
          },
          {
            id: 15,
            customer: "Tech Paradise",
            amount: 4950,
            status: "In Transit",
            date: "2023-06-17",
            items: [
              { name: "Wireless Earbuds", qty: 2, price: 1250 },
              { name: "Bluetooth Speaker", qty: 1, price: 1750 },
            ],
            shipping: {
              address: "456 Innovation Road, Gurgaon 122002",
              carrier: "FedEx",
              tracking: "FEDEX56789",
              estimated: "2023-06-21",
              delivered: null,
            },
            payment: {
              method: "Net Banking",
              transaction: "TXN1015",
              status: "Completed",
            },
          },
          {
            id: 16,
            customer: "Digital Hub",
            amount: 3200,
            status: "Delivered",
            date: "2023-06-16",
            items: [{ name: "Smart Watch", qty: 1, price: 3200 }],
            shipping: {
              address: "789 Tech Street, Noida 201304",
              carrier: "XpressBees",
              tracking: "XB56789123",
              estimated: "2023-06-19",
              delivered: "2023-06-18",
            },
            payment: {
              method: "UPI",
              transaction: "TXN1016",
              status: "Completed",
            },
          },
          {
            id: 17,
            customer: "Gadget Galaxy",
            amount: 1950,
            status: "Processing",
            date: "2023-06-19",
            items: [
              { name: "Wireless Earbuds", qty: 1, price: 1250 },
              { name: "Phone Case", qty: 1, price: 425 },
            ],
            shipping: {
              address: "321 Electronics Lane, Hyderabad 500034",
              carrier: "Delhivery",
              tracking: "DEL34567891",
              estimated: "2023-06-23",
              delivered: null,
            },
            payment: {
              method: "COD",
              transaction: "TXN1017",
              status: "Pending",
            },
          },
          {
            id: 18,
            customer: "Tech Trendz",
            amount: 2800,
            status: "Dispatched",
            date: "2023-06-18",
            items: [
              { name: "Bluetooth Speaker", qty: 1, price: 1750 },
              { name: "USB Cable", qty: 1, price: 700 },
            ],
            shipping: {
              address: "654 Digital Avenue, Bangalore 560070",
              carrier: "DTDC",
              tracking: "DTDC34567891",
              estimated: "2023-06-22",
              delivered: null,
            },
            payment: {
              method: "Credit Card",
              transaction: "TXN1018",
              status: "Completed",
            },
          },
          {
            id: 19,
            customer: "Electro Mart",
            amount: 4250,
            status: "In Transit",
            date: "2023-06-17",
            items: [
              { name: "Smart Watch", qty: 1, price: 3200 },
              { name: "Phone Case", qty: 1, price: 425 },
            ],
            shipping: {
              address: "987 Tech Road, Mumbai 400078",
              carrier: "BlueDart",
              tracking: "BLUE345678",
              estimated: "2023-06-21",
              delivered: null,
            },
            payment: {
              method: "Net Banking",
              transaction: "TXN1019",
              status: "Completed",
            },
          },
          {
            id: 20,
            customer: "Gizmo Galaxy",
            amount: 1400,
            status: "Delivered",
            date: "2023-06-16",
            items: [
              { name: "Phone Case", qty: 2, price: 425 },
              { name: "USB Cable", qty: 1, price: 700 },
            ],
            shipping: {
              address: "123 Gadget Street, Pune 411030",
              carrier: "Amazon Shipping",
              tracking: "AMZ345678",
              estimated: "2023-06-19",
              delivered: "2023-06-18",
            },
            payment: {
              method: "UPI",
              transaction: "TXN1020",
              status: "Completed",
            },
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchShipments = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setShipments([
          {
            id: "SH1001",
            destination: "Mumbai",
            status: "Delivered",
            carrier: "DTDC",
            date: "2023-06-10",
            progress: 100,
            origin: "Delhi",
            weight: "1.2 kg",
            dimensions: "20x15x10 cm",
            currentLocation: "Delivered to customer",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-10 10:00",
                location: "Delhi",
              },
              {
                status: "Picked Up",
                date: "2023-06-10 15:30",
                location: "Delhi",
              },
              {
                status: "In Transit",
                date: "2023-06-11 08:00",
                location: "Jaipur",
              },
              {
                status: "Reached Hub",
                date: "2023-06-12 12:00",
                location: "Mumbai",
              },
              {
                status: "Out for Delivery",
                date: "2023-06-13 09:00",
                location: "Mumbai",
              },
              {
                status: "Delivered",
                date: "2023-06-13 14:30",
                location: "Mumbai",
              },
            ],
          },
          {
            id: "SH1002",
            destination: "Delhi",
            status: "In Transit",
            carrier: "Delhivery",
            date: "2023-06-12",
            progress: 65,
            origin: "Bangalore",
            weight: "0.8 kg",
            dimensions: "15x10x5 cm",
            currentLocation: "Nagpur Hub",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-12 14:00",
                location: "Bangalore",
              },
              {
                status: "Picked Up",
                date: "2023-06-12 18:30",
                location: "Bangalore",
              },
              {
                status: "In Transit",
                date: "2023-06-13 07:00",
                location: "Hyderabad",
              },
              {
                status: "Reached Hub",
                date: "2023-06-14 11:00",
                location: "Nagpur",
              },
              {
                status: "In Transit",
                date: "2023-06-15 08:00",
                location: "Nagpur",
              },
            ],
          },
          {
            id: "SH1003",
            destination: "Bangalore",
            status: "Processing",
            carrier: "BlueDart",
            date: "2023-06-13",
            progress: 30,
            origin: "Mumbai",
            weight: "2.5 kg",
            dimensions: "30x20x15 cm",
            currentLocation: "Mumbai Warehouse",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-13 09:00",
                location: "Mumbai",
              },
              {
                status: "Processing",
                date: "2023-06-13 12:00",
                location: "Mumbai",
              },
            ],
          },
          {
            id: "SH1004",
            destination: "Chennai",
            status: "Dispatched",
            carrier: "XpressBees",
            date: "2023-06-14",
            progress: 15,
            origin: "Delhi",
            weight: "1.8 kg",
            dimensions: "25x15x10 cm",
            currentLocation: "Delhi Sorting Center",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-14 11:00",
                location: "Delhi",
              },
              {
                status: "Picked Up",
                date: "2023-06-14 16:00",
                location: "Delhi",
              },
              {
                status: "Dispatched",
                date: "2023-06-15 09:00",
                location: "Delhi",
              },
            ],
          },
          {
            id: "SH1005",
            destination: "Kolkata",
            status: "Delivered",
            carrier: "DTDC",
            date: "2023-06-15",
            progress: 100,
            origin: "Chennai",
            weight: "3.2 kg",
            dimensions: "35x25x15 cm",
            currentLocation: "Delivered to customer",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-15 10:30",
                location: "Chennai",
              },
              {
                status: "Picked Up",
                date: "2023-06-15 14:00",
                location: "Chennai",
              },
              {
                status: "In Transit",
                date: "2023-06-16 07:00",
                location: "Vijayawada",
              },
              {
                status: "Reached Hub",
                date: "2023-06-17 12:00",
                location: "Kolkata",
              },
              {
                status: "Out for Delivery",
                date: "2023-06-18 09:30",
                location: "Kolkata",
              },
              {
                status: "Delivered",
                date: "2023-06-18 13:45",
                location: "Kolkata",
              },
            ],
          },
          {
            id: "SH1006",
            destination: "Hyderabad",
            status: "In Transit",
            carrier: "FedEx",
            date: "2023-06-16",
            progress: 45,
            origin: "Pune",
            weight: "1.5 kg",
            dimensions: "22x18x12 cm",
            currentLocation: "Bangalore Hub",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-16 13:00",
                location: "Pune",
              },
              { status: "Picked Up", date: "2023-06-16 17:30", location: "Pune" },
              {
                status: "In Transit",
                date: "2023-06-17 08:00",
                location: "Solapur",
              },
              {
                status: "Reached Hub",
                date: "2023-06-18 10:00",
                location: "Bangalore",
              },
            ],
          },
          {
            id: "SH1007",
            destination: "Pune",
            status: "Processing",
            carrier: "Amazon Shipping",
            date: "2023-06-17",
            progress: 20,
            origin: "Delhi",
            weight: "2.0 kg",
            dimensions: "28x20x12 cm",
            currentLocation: "Delhi Warehouse",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-17 09:30",
                location: "Delhi",
              },
              {
                status: "Processing",
                date: "2023-06-17 12:00",
                location: "Delhi",
              },
            ],
          },
          {
            id: "SH1008",
            destination: "Ahmedabad",
            status: "Dispatched",
            carrier: "Delhivery",
            date: "2023-06-18",
            progress: 25,
            origin: "Mumbai",
            weight: "1.7 kg",
            dimensions: "24x16x10 cm",
            currentLocation: "Mumbai Sorting Center",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-18 11:00",
                location: "Mumbai",
              },
              {
                status: "Picked Up",
                date: "2023-06-18 16:30",
                location: "Mumbai",
              },
              {
                status: "Dispatched",
                date: "2023-06-19 09:15",
                location: "Mumbai",
              },
            ],
          },
          {
            id: "SH1009",
            destination: "Jaipur",
            status: "In Transit",
            carrier: "DTDC",
            date: "2023-06-17",
            progress: 55,
            origin: "Delhi",
            weight: "2.3 kg",
            dimensions: "26x18x12 cm",
            currentLocation: "Gurgaon Hub",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-17 10:15",
                location: "Delhi",
              },
              {
                status: "Picked Up",
                date: "2023-06-17 15:45",
                location: "Delhi",
              },
              {
                status: "In Transit",
                date: "2023-06-18 08:30",
                location: "Gurgaon",
              },
              {
                status: "Reached Hub",
                date: "2023-06-19 11:20",
                location: "Gurgaon",
              },
            ],
          },
          {
            id: "SH1010",
            destination: "Lucknow",
            status: "Delivered",
            carrier: "XpressBees",
            date: "2023-06-16",
            progress: 100,
            origin: "Bangalore",
            weight: "1.9 kg",
            dimensions: "25x15x10 cm",
            currentLocation: "Delivered to customer",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-16 09:30",
                location: "Bangalore",
              },
              {
                status: "Picked Up",
                date: "2023-06-16 14:15",
                location: "Bangalore",
              },
              {
                status: "In Transit",
                date: "2023-06-17 07:45",
                location: "Hyderabad",
              },
              {
                status: "Reached Hub",
                date: "2023-06-18 12:30",
                location: "Lucknow",
              },
              {
                status: "Out for Delivery",
                date: "2023-06-19 09:45",
                location: "Lucknow",
              },
              {
                status: "Delivered",
                date: "2023-06-19 14:15",
                location: "Lucknow",
              },
            ],
          },
          {
            id: "SH1011",
            destination: "Chandigarh",
            status: "Processing",
            carrier: "BlueDart",
            date: "2023-06-19",
            progress: 15,
            origin: "Mumbai",
            weight: "2.1 kg",
            dimensions: "27x19x11 cm",
            currentLocation: "Mumbai Warehouse",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-19 10:45",
                location: "Mumbai",
              },
              {
                status: "Processing",
                date: "2023-06-19 13:30",
                location: "Mumbai",
              },
            ],
          },
          {
            id: "SH1012",
            destination: "Indore",
            status: "Dispatched",
            carrier: "FedEx",
            date: "2023-06-18",
            progress: 20,
            origin: "Delhi",
            weight: "1.6 kg",
            dimensions: "23x17x9 cm",
            currentLocation: "Delhi Sorting Center",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-18 11:30",
                location: "Delhi",
              },
              {
                status: "Picked Up",
                date: "2023-06-18 17:15",
                location: "Delhi",
              },
              {
                status: "Dispatched",
                date: "2023-06-19 10:00",
                location: "Delhi",
              },
            ],
          },
          {
            id: "SH1013",
            destination: "Bhopal",
            status: "In Transit",
            carrier: "Delhivery",
            date: "2023-06-17",
            progress: 60,
            origin: "Bangalore",
            weight: "2.4 kg",
            dimensions: "28x20x12 cm",
            currentLocation: "Nagpur Hub",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-17 11:15",
                location: "Bangalore",
              },
              {
                status: "Picked Up",
                date: "2023-06-17 16:45",
                location: "Bangalore",
              },
              {
                status: "In Transit",
                date: "2023-06-18 08:15",
                location: "Hyderabad",
              },
              {
                status: "Reached Hub",
                date: "2023-06-19 12:30",
                location: "Nagpur",
              },
            ],
          },
          {
            id: "SH1014",
            destination: "Patna",
            status: "Delivered",
            carrier: "DTDC",
            date: "2023-06-16",
            progress: 100,
            origin: "Kolkata",
            weight: "2.7 kg",
            dimensions: "30x22x14 cm",
            currentLocation: "Delivered to customer",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-16 10:00",
                location: "Kolkata",
              },
              {
                status: "Picked Up",
                date: "2023-06-16 14:30",
                location: "Kolkata",
              },
              {
                status: "In Transit",
                date: "2023-06-17 07:15",
                location: "Asansol",
              },
              {
                status: "Reached Hub",
                date: "2023-06-18 11:45",
                location: "Patna",
              },
              {
                status: "Out for Delivery",
                date: "2023-06-19 09:30",
                location: "Patna",
              },
              {
                status: "Delivered",
                date: "2023-06-19 13:45",
                location: "Patna",
              },
            ],
          },
          {
            id: "SH1015",
            destination: "Guwahati",
            status: "Processing",
            carrier: "Amazon Shipping",
            date: "2023-06-19",
            progress: 10,
            origin: "Delhi",
            weight: "2.2 kg",
            dimensions: "29x21x13 cm",
            currentLocation: "Delhi Warehouse",
            timeline: [
              {
                status: "Order Placed",
                date: "2023-06-19 09:15",
                location: "Delhi",
              },
              {
                status: "Processing",
                date: "2023-06-19 12:45",
                location: "Delhi",
              },
            ],
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchNotifications = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setNotifications([
          {
            id: 1,
            message: "New order #ORD-1005 received",
            time: "2 mins ago",
            read: false,
            icon: <FiShoppingBag />,
            type: "order",
          },
          {
            id: 2,
            message: "Shipment #SH1002 out for delivery",
            time: "1 hour ago",
            read: false,
            icon: <TbTruckDelivery />,
            type: "shipment",
          },
          {
            id: 3,
            message: "Payment of ₹8,750 received",
            time: "3 hours ago",
            read: true,
            icon: <MdOutlinePayments />,
            type: "payment",
          },
          {
            id: 4,
            message: "COD settlement processed",
            time: "Yesterday",
            read: true,
            icon: <FiCreditCard />,
            type: "payment",
          },
          {
            id: 5,
            message: "Inventory low for Wireless Earbuds",
            time: "2 days ago",
            read: true,
            icon: <BiCubeAlt />,
            type: "inventory",
          },
          {
            id: 6,
            message: "New customer registered: Jane Smith",
            time: "3 days ago",
            read: true,
            icon: <FiUser />,
            type: "customer",
          },
          {
            id: 7,
            message: "Shipment #SH1005 delivered successfully",
            time: "4 days ago",
            read: true,
            icon: <FiPackage />,
            type: "shipment",
          },
          {
            id: 8,
            message: "New review received for order #ORD-1003",
            time: "5 days ago",
            read: true,
            icon: <FiStar />,
            type: "review",
          },
          {
            id: 9,
            message: "Scheduled maintenance tonight at 2 AM",
            time: "1 week ago",
            read: true,
            icon: <FiSettings />,
            type: "system",
          },
          {
            id: 10,
            message: "New feature: Bulk order processing available",
            time: "1 week ago",
            read: true,
            icon: <FiPackage />,
            type: "feature",
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchSalesData = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setSalesData([
          { month: "Jan", revenue: 12500, orders: 42, avgOrder: 298 },
          { month: "Feb", revenue: 18700, orders: 58, avgOrder: 322 },
          { month: "Mar", revenue: 14200, orders: 47, avgOrder: 302 },
          { month: "Apr", revenue: 21000, orders: 68, avgOrder: 309 },
          { month: "May", revenue: 19800, orders: 64, avgOrder: 309 },
          { month: "Jun", revenue: 23400, orders: 78, avgOrder: 300 },
          { month: "Jul", revenue: 26500, orders: 85, avgOrder: 312 },
          { month: "Aug", revenue: 24100, orders: 79, avgOrder: 305 },
          { month: "Sep", revenue: 28900, orders: 92, avgOrder: 314 },
          { month: "Oct", revenue: 31200, orders: 102, avgOrder: 306 },
          { month: "Nov", revenue: 28700, orders: 94, avgOrder: 305 },
          { month: "Dec", revenue: 35400, orders: 118, avgOrder: 300 },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchInventoryAlerts = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setInventoryAlerts([
          {
            id: 1,
            product: "Wireless Earbuds",
            sku: "SKU1001",
            stock: 8,
            threshold: 10,
            status: "critical",
          },
          {
            id: 2,
            product: "Smart Watch",
            sku: "SKU1002",
            stock: 12,
            threshold: 15,
            status: "warning",
          },
          {
            id: 3,
            product: "Power Bank",
            sku: "SKU1006",
            stock: 5,
            threshold: 10,
            status: "critical",
          },
          {
            id: 4,
            product: "Bluetooth Headphones",
            sku: "SKU1007",
            stock: 18,
            threshold: 20,
            status: "warning",
          },
          {
            id: 5,
            product: "Fitness Band",
            sku: "SKU1008",
            stock: 3,
            threshold: 5,
            status: "critical",
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchCarrierPerformance = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setCarrierPerformance([
          {
            id: 1,
            name: "Delhivery",
            shipments: 142,
            delivered: 132,
            delayRate: "7%",
            damageRate: "1.2%",
            rating: 4.2,
            logo: "https://via.placeholder.com/40",
          },
          {
            id: 2,
            name: "DTDC",
            shipments: 98,
            delivered: 89,
            delayRate: "9%",
            damageRate: "1.5%",
            rating: 3.9,
            logo: "https://via.placeholder.com/40",
          },
          {
            id: 3,
            name: "BlueDart",
            shipments: 76,
            delivered: 72,
            delayRate: "5%",
            damageRate: "0.8%",
            rating: 4.5,
            logo: "https://via.placeholder.com/40",
          },
          {
            id: 4,
            name: "XpressBees",
            shipments: 65,
            delivered: 60,
            delayRate: "8%",
            damageRate: "1.3%",
            rating: 4.0,
            logo: "https://via.placeholder.com/40",
          },
          {
            id: 5,
            name: "FedEx",
            shipments: 45,
            delivered: 43,
            delayRate: "4%",
            damageRate: "0.5%",
            rating: 4.3,
            logo: "https://via.placeholder.com/40",
          },
          {
            id: 6,
            name: "Amazon Shipping",
            shipments: 38,
            delivered: 36,
            delayRate: "5%",
            damageRate: "0.7%",
            rating: 4.4,
            logo: "https://via.placeholder.com/40",
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchCustomerSegments = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setCustomerSegments([
          {
            id: 1,
            segment: "Frequent Buyers",
            customers: 42,
            revenue: "₹1,25,000",
            avgOrder: "₹2,980",
          },
          {
            id: 2,
            segment: "High Value",
            customers: 18,
            revenue: "₹98,000",
            avgOrder: "₹5,450",
          },
          {
            id: 3,
            segment: "New Customers",
            customers: 35,
            revenue: "₹75,000",
            avgOrder: "₹2,140",
          },
          {
            id: 4,
            segment: "At Risk",
            customers: 12,
            revenue: "₹28,000",
            avgOrder: "₹2,330",
          },
          {
            id: 5,
            segment: "Loyal",
            customers: 56,
            revenue: "₹1,68,000",
            avgOrder: "₹3,000",
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchRecentPayments = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setRecentPayments([
          {
            id: 1,
            orderId: "ORD-1020",
            amount: "₹1,400",
            method: "UPI",
            status: "Completed",
            date: "2023-06-19",
          },
          {
            id: 2,
            orderId: "ORD-1019",
            amount: "₹4,250",
            method: "Credit Card",
            status: "Completed",
            date: "2023-06-19",
          },
          {
            id: 3,
            orderId: "ORD-1018",
            amount: "₹2,800",
            method: "Net Banking",
            status: "Completed",
            date: "2023-06-18",
          },
          {
            id: 4,
            orderId: "ORD-1017",
            amount: "₹1,950",
            method: "COD",
            status: "Pending",
            date: "2023-06-18",
          },
          {
            id: 5,
            orderId: "ORD-1016",
            amount: "₹3,200",
            method: "UPI",
            status: "Completed",
            date: "2023-06-17",
          },
          {
            id: 6,
            orderId: "ORD-1015",
            amount: "₹4,950",
            method: "Credit Card",
            status: "Completed",
            date: "2023-06-17",
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const fetchTopLocations = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        setTopLocations([
          {
            id: 1,
            city: "Mumbai",
            orders: 142,
            revenue: "₹4,25,000",
            avgOrder: "₹2,990",
          },
          {
            id: 2,
            city: "Delhi",
            orders: 128,
            revenue: "₹3,85,000",
            avgOrder: "₹3,010",
          },
          {
            id: 3,
            city: "Bangalore",
            orders: 98,
            revenue: "₹2,95,000",
            avgOrder: "₹3,010",
          },
          {
            id: 4,
            city: "Hyderabad",
            orders: 75,
            revenue: "₹2,25,000",
            avgOrder: "₹3,000",
          },
          {
            id: 5,
            city: "Chennai",
            orders: 68,
            revenue: "₹2,05,000",
            avgOrder: "₹3,010",
          },
          {
            id: 6,
            city: "Pune",
            orders: 62,
            revenue: "₹1,85,000",
            avgOrder: "₹2,980",
          },
        ]);
        setApiCalls(prev => prev + 1);
        resolve();
      }, 800);
    });
  };

  const navItems = [
    { name: "Overview", icon: <RiDashboardLine /> },
    { name: "Orders", icon: <FiPackage /> },
    { name: "Shipments", icon: <FiTruck /> },
    { name: "Payments", icon: <RiExchangeDollarLine /> },
    { name: "Inventory", icon: <BsBoxSeam /> },
    { name: "Customers", icon: <AiOutlineTeam /> },
    { name: "Reports", icon: <HiOutlineDocumentReport /> },
    { name: "Analytics", icon: <IoMdAnalytics /> },
    { name: "Settings", icon: <FiSettings /> },
  ];

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  // Enhanced data for charts
  const shipmentData = {
    week: [
      { day: "Mon", value: 35 },
      { day: "Tue", value: 42 },
      { day: "Wed", value: 28 },
      { day: "Thu", value: 51 },
      { day: "Fri", value: 38 },
      { day: "Sat", value: 22 },
      { day: "Sun", value: 15 },
    ],
    month: [
      { day: "Week 1", value: 120 },
      { day: "Week 2", value: 185 },
      { day: "Week 3", value: 210 },
      { day: "Week 4", value: 175 },
    ],
  };

  const revenueData = {
    year: [
      { month: "Jan", value: 12500 },
      { month: "Feb", value: 18700 },
      { month: "Mar", value: 14200 },
      { month: "Apr", value: 21000 },
      { month: "May", value: 19800 },
      { month: "Jun", value: 23400 },
      { month: "Jul", value: 26500 },
      { month: "Aug", value: 24100 },
      { month: "Sep", value: 28900 },
      { month: "Oct", value: 31200 },
      { month: "Nov", value: 28700 },
      { month: "Dec", value: 35400 },
    ],
    quarter: [
      { month: "Q1", value: 45400 },
      { month: "Q2", value: 64200 },
      { month: "Q3", value: 79600 },
      { month: "Q4", value: 95300 },
    ],
  };

  const performanceMetrics = [
    {
      id: 1,
      name: "On-Time Delivery",
      value: "89%",
      change: "+3%",
      status: "positive",
      icon: <FiClock />,
    },
    {
      id: 2,
      name: "Delayed Shipments",
      value: "7%",
      change: "-2%",
      status: "negative",
      icon: <MdOutlineLocalShipping />,
    },
    {
      id: 3,
      name: "RTO Rate",
      value: "4%",
      change: "-1%",
      status: "positive",
      icon: <RiShipLine />,
    },
    {
      id: 4,
      name: "NDR Raised",
      value: "12%",
      change: "0%",
      status: "neutral",
      icon: <FiMessageSquare />,
    },
    {
      id: 5,
      name: "First Attempt Delivery",
      value: "78%",
      change: "+5%",
      status: "positive",
      icon: <TbTruckDelivery />,
    },
    {
      id: 6,
      name: "Customer Rating",
      value: "4.5/5",
      change: "+0.2",
      status: "positive",
      icon: <FiUser />,
    },
    {
      id: 7,
      name: "Order Accuracy",
      value: "98%",
      change: "+1%",
      status: "positive",
      icon: <FiPackage />,
    },
    {
      id: 8,
      name: "Avg. Delivery Time",
      value: "2.8 days",
      change: "-0.3",
      status: "positive",
      icon: <FiClock />,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Order Created",
      reference: "#ORD-1020",
      time: "2 mins ago",
      icon: <FiShoppingBag />,
    },
    {
      id: 2,
      action: "Shipment Dispatched",
      reference: "#SH1008",
      time: "1 hour ago",
      icon: <FiTruck />,
    },
    {
      id: 3,
      action: "Payment Received",
      reference: "₹4,250",
      time: "3 hours ago",
      icon: <FiDollarSign />,
    },
    {
      id: 4,
      action: "COD Settled",
      reference: "₹12,450",
      time: "Yesterday",
      icon: <FiCreditCard />,
    },
    {
      id: 5,
      action: "New User Registered",
      reference: "Jane Smith",
      time: "2 days ago",
      icon: <FiUser />,
    },
    {
      id: 6,
      action: "Inventory Updated",
      reference: "Wireless Earbuds",
      time: "3 days ago",
      icon: <BiCubeAlt />,
    },
    {
      id: 7,
      action: "Report Generated",
      reference: "Monthly Sales",
      time: "4 days ago",
      icon: <BiSolidReport />,
    },
    {
      id: 8,
      action: "Customer Review",
      reference: "4.5 Stars",
      time: "5 days ago",
      icon: <FiStar />,
    },
  ];

  const topProducts = [
    {
      id: 1,
      name: "Wireless Earbuds",
      orders: 142,
      revenue: "₹45,200",
      stock: 8,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      name: "Smart Watch",
      orders: 98,
      revenue: "₹38,700",
      stock: 12,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      orders: 76,
      revenue: "₹22,800",
      stock: 42,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 4,
      name: "Phone Case",
      orders: 210,
      revenue: "₹18,900",
      stock: 87,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 5,
      name: "USB Cable",
      orders: 185,
      revenue: "₹14,800",
      stock: 120,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 6,
      name: "Power Bank",
      orders: 92,
      revenue: "₹13,800",
      stock: 5,
      image: "https://via.placeholder.com/40",
    },
  ];

  const carriers = [
    {
      id: 1,
      name: "Delhivery",
      shipments: 142,
      delivered: 132,
      delayRate: "7%",
      rating: 4.2,
      logo: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      name: "DTDC",
      shipments: 98,
      delivered: 89,
      delayRate: "9%",
      rating: 3.9,
      logo: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      name: "BlueDart",
      shipments: 76,
      delivered: 72,
      delayRate: "5%",
      rating: 4.5,
      logo: "https://via.placeholder.com/40",
    },
    {
      id: 4,
      name: "XpressBees",
      shipments: 65,
      delivered: 60,
      delayRate: "8%",
      rating: 4.0,
      logo: "https://via.placeholder.com/40",
    },
    {
      id: 5,
      name: "FedEx",
      shipments: 45,
      delivered: 43,
      delayRate: "4%",
      rating: 4.3,
      logo: "https://via.placeholder.com/40",
    },
    {
      id: 6,
      name: "Amazon Shipping",
      shipments: 38,
      delivered: 36,
      delayRate: "5%",
      rating: 4.4,
      logo: "https://via.placeholder.com/40",
    },
  ];

  const customers = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "9876543210",
      orders: 12,
      value: "₹15,200",
      joinDate: "2022-01-15",
      avatar: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "8765432109",
      orders: 8,
      value: "₹9,800",
      joinDate: "2022-03-22",
      avatar: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      name: "Acme Corp",
      email: "contact@acme.com",
      phone: "7654321098",
      orders: 23,
      value: "₹42,500",
      joinDate: "2021-11-05",
      avatar: "https://via.placeholder.com/40",
    },
    {
      id: 4,
      name: "Global Ltd",
      email: "info@global.com",
      phone: "6543210987",
      orders: 15,
      value: "₹28,700",
      joinDate: "2022-02-18",
      avatar: "https://via.placeholder.com/40",
    },
    {
      id: 5,
      name: "Tech Solutions",
      email: "support@tech.com",
      phone: "5432109876",
      orders: 7,
      value: "₹12,300",
      joinDate: "2022-05-30",
      avatar: "https://via.placeholder.com/40",
    },
    {
      id: 6,
      name: "Retail Giant",
      email: "orders@retail.com",
      phone: "4321098765",
      orders: 32,
      value: "₹68,500",
      joinDate: "2021-09-12",
      avatar: "https://via.placeholder.com/40",
    },
    {
      id: 7,
      name: "Fashion Hub",
      email: "info@fashionhub.com",
      phone: "3210987654",
      orders: 18,
      value: "₹29,700",
      joinDate: "2022-04-05",
      avatar: "https://via.placeholder.com/40",
    },
  ];

  const paymentMethods = [
    {
      id: 1,
      name: "Credit Card",
      transactions: 142,
      amount: "₹45,200",
      fee: "₹1,356",
      icon: <FiCreditCard />,
    },
    {
      id: 2,
      name: "UPI",
      transactions: 98,
      amount: "₹38,700",
      fee: "₹774",
      icon: <BsCashCoin />,
    },
    {
      id: 3,
      name: "Net Banking",
      transactions: 76,
      amount: "₹22,800",
      fee: "₹684",
      icon: <FiDollarSign />,
    },
    {
      id: 4,
      name: "COD",
      transactions: 65,
      amount: "₹18,900",
      fee: "₹945",
      icon: <MdOutlinePayments />,
    },
    {
      id: 5,
      name: "Wallet",
      transactions: 45,
      amount: "₹14,800",
      fee: "₹296",
      icon: <FiCreditCard />,
    },
    {
      id: 6,
      name: "Debit Card",
      transactions: 38,
      amount: "₹12,300",
      fee: "₹369",
      icon: <FiCreditCard />,
    },
  ];

  const inventoryItems = [
    {
      id: 1,
      name: "Wireless Earbuds",
      sku: "SKU1001",
      stock: 8,
      price: "₹1,250",
      value: "₹10,000",
      lowStock: true,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 2,
      name: "Smart Watch",
      sku: "SKU1002",
      stock: 12,
      price: "₹3,200",
      value: "₹38,400",
      lowStock: true,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      sku: "SKU1003",
      stock: 42,
      price: "₹1,750",
      value: "₹73,500",
      lowStock: false,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 4,
      name: "Phone Case",
      sku: "SKU1004",
      stock: 87,
      price: "₹425",
      value: "₹36,975",
      lowStock: false,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 5,
      name: "USB Cable",
      sku: "SKU1005",
      stock: 120,
      price: "₹700",
      value: "₹84,000",
      lowStock: false,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 6,
      name: "Power Bank",
      sku: "SKU1006",
      stock: 5,
      price: "₹1,500",
      value: "₹7,500",
      lowStock: true,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 7,
      name: "Bluetooth Headphones",
      sku: "SKU1007",
      stock: 18,
      price: "₹2,200",
      value: "₹39,600",
      lowStock: true,
      image: "https://via.placeholder.com/40",
    },
    {
      id: 8,
      name: "Fitness Band",
      sku: "SKU1008",
      stock: 3,
      price: "₹1,800",
      value: "₹5,400",
      lowStock: true,
      image: "https://via.placeholder.com/40",
    },
  ];

  const closeModal = () => {
    setShowCashbackModal(false);
  };

  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 800);
  };

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toString().includes(searchQuery) ||
      order.status.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "delivered" && order.status === "Delivered") ||
      (activeFilter === "processing" && order.status === "Processing") ||
      (activeFilter === "in-transit" && order.status === "In Transit") ||
      (activeFilter === "rto" && order.status === "RTO");

    return matchesSearch && matchesFilter;
  });

  // const filteredShipments = shipments.filter((shipment) => {
  //   const matchesSearch =
  //     shipment.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     shipment.status.toLowerCase().includes(searchQuery.toLowerCase());

  //   const matchesFilter =
  //     activeShipmentFilter === "all" ||
  //     (activeShipmentFilter === "delivered" &&
  //       shipment.status === "Delivered") ||
  //     (activeShipmentFilter === "processing" &&
  //       shipment.status === "Processing") ||
  //     (activeShipmentFilter === "in-transit" &&
  //       shipment.status === "In Transit") ||
  //     (activeShipmentFilter === "dispatched" &&
  //       shipment.status === "Dispatched");

  //   return matchesSearch && matchesFilter;
  // });

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  // const viewShipmentDetails = (shipment) => {
  //   setSelectedShipment(shipment);
  //   setShowShipmentModal(true);
  // };

  const handleRecharge = () => {
    setWalletBalance(walletBalance + rechargeAmount);
    setShowRechargeModal(false);
    setRechargeAmount(1000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const cardHoverVariants = {
    hover: {
      y: -5,
      boxShadow: "0 10px 25px rgba(74, 107, 255, 0.3)",
      borderColor: "rgba(74, 107, 255, 0.5)",
    },
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Orders":
        return (
          <div className="data-table-container">
            <div className="table-header">
              <h3>Recent Orders</h3>
              <div className="table-controls">
                <div className="search-box">
                  <FiSearch />
                  <input
                    type="text"
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="filter-tabs">
                  <button
                    className={`filter-tab ${
                      activeFilter === "all" ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter("all")}
                  >
                    All
                  </button>
                  <button
                    className={`filter-tab ${
                      activeFilter === "delivered" ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter("delivered")}
                  >
                    Delivered
                  </button>
                  <button
                    className={`filter-tab ${
                      activeFilter === "processing" ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter("processing")}
                  >
                    Processing
                  </button>
                  <button
                    className={`filter-tab ${
                      activeFilter === "in-transit" ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter("in-transit")}
                  >
                    In Transit
                  </button>
                  <button
                    className={`filter-tab ${
                      activeFilter === "rto" ? "active" : ""
                    }`}
                    onClick={() => setActiveFilter("rto")}
                  >
                    RTO
                  </button>
                </div>
                <div className="table-actions">
                  <button className="export-btn">
                    <FiDownload /> Export
                  </button>
                  <button className="refresh-btn" onClick={refreshData}>
                    <FiRefreshCw className={loading ? "spin" : ""} />
                  </button>
                </div>
              </div>
            </div>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="loading-cell">
                        <div className="loading-spinner"></div>
                        Loading orders...
                      </td>
                    </tr>
                  ) : filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-results">
                        No orders found matching your search
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-avatar">
                              {order.customer.charAt(0)}
                            </div>
                            {order.customer}
                          </div>
                        </td>
                        <td>₹{order.amount.toLocaleString()}</td>
                        <td>
                          <span
                            className={`status-badge ${order.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>{order.date}</td>
                        <td>
                          <button
                            className="action-link view"
                            onClick={() => viewOrderDetails(order)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <div className="table-summary">
                Showing {filteredOrders.length} of {orders.length} orders
              </div>
              <div className="pagination">
                <button className="page-btn disabled">Previous</button>
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn">3</button>
                <button className="page-btn">Next</button>
              </div>
            </div>
          </div>
        );
      // case "Shipments":
      //   return (
      //     <div className="data-table-container">
      //       <div className="table-header">
      //         <h3>Shipment Tracking</h3>
      //         <div className="table-controls">
      //           <div className="search-box">
      //             <FiSearch />
      //             <input
      //               type="text"
      //               placeholder="Search shipments..."
      //               value={searchQuery}
      //               onChange={(e) => setSearchQuery(e.target.value)}
      //             />
      //           </div>
      //           <div className="filter-tabs">
      //             <button
      //               className={`filter-tab ${
      //                 activeShipmentFilter === "all" ? "active" : ""
      //               }`}
      //               onClick={() => setActiveShipmentFilter("all")}
      //             >
      //               All
      //             </button>
      //             <button
      //               className={`filter-tab ${
      //                 activeShipmentFilter === "delivered" ? "active" : ""
      //               }`}
      //               onClick={() => setActiveShipmentFilter("delivered")}
      //             >
      //               Delivered
      //             </button>
      //             <button
      //               className={`filter-tab ${
      //                 activeShipmentFilter === "processing" ? "active" : ""
      //               }`}
      //               onClick={() => setActiveShipmentFilter("processing")}
      //             >
      //               Processing
      //             </button>
      //             <button
      //               className={`filter-tab ${
      //                 activeShipmentFilter === "in-transit" ? "active" : ""
      //               }`}
      //               onClick={() => setActiveShipmentFilter("in-transit")}
      //             >
      //               In Transit
      //             </button>
      //             <button
      //               className={`filter-tab ${
      //                 activeShipmentFilter === "dispatched" ? "active" : ""
      //               }`}
      //               onClick={() => setActiveShipmentFilter("dispatched")}
      //             >
      //               Dispatched
      //             </button>
      //           </div>
      //           <div className="table-actions">
      //             <button className="export-btn">
      //               <FiDownload /> Export
      //             </button>
      //             <button className="refresh-btn" onClick={refreshData}>
      //               <FiRefreshCw className={loading ? "spin" : ""} />
      //             </button>
      //             <button
      //               className={`view-toggle ${mapView ? "active" : ""}`}
      //               onClick={() => setMapView(!mapView)}
      //             >
      //               <BsGlobe2 /> {mapView ? "Table View" : "Map View"}
      //             </button>
      //           </div>
      //         </div>
      //       </div>

      //       {mapView ? (
      //         <div className="map-view">
      //           <div className="map-placeholder">
      //             <div className="map-marker">
      //               <div className="marker-pulse"></div>
      //               <div className="marker-icon">
      //                 <FiTruck />
      //               </div>
      //             </div>
      //             <p>Interactive shipment map view would be displayed here</p>
      //           </div>
      //           <div className="map-legend">
      //             <div className="legend-item">
      //               <div className="legend-color delivered"></div>
      //               <span>Delivered</span>
      //             </div>
      //             <div className="legend-item">
      //               <div className="legend-color transit"></div>
      //               <span>In Transit</span>
      //             </div>
      //             <div className="legend-item">
      //               <div className="legend-color processing"></div>
      //               <span>Processing</span>
      //             </div>
      //           </div>
      //         </div>
      //       ) : (
      //         <>
      //           <div className="data-table">
      //             <table>
      //               <thead>
      //                 <tr>
      //                   <th>Shipment ID</th>
      //                   <th>Destination</th>
      //                   <th>Status</th>
      //                   <th>Progress</th>
      //                   <th>Carrier</th>
      //                   <th>Date</th>
      //                   <th>Action</th>
      //                 </tr>
      //               </thead>
      //               <tbody>
      //                 {loading ? (
      //                   <tr>
      //                     <td colSpan="7" className="loading-cell">
      //                       <div className="loading-spinner"></div>
      //                       Loading shipments...
      //                     </td>
      //                   </tr>
      //                 ) : filteredShipments.length === 0 ? (
      //                   <tr>
      //                     <td colSpan="7" className="no-results">
      //                       No shipments found matching your search
      //                     </td>
      //                   </tr>
      //                 ) : (
      //                   filteredShipments.map((shipment) => (
      //                     <tr key={shipment.id}>
      //                       <td>{shipment.id}</td>
      //                       <td>{shipment.destination}</td>
      //                       <td>
      //                         <span
      //                           className={`status-badge ${shipment.status
      //                             .toLowerCase()
      //                             .replace(" ", "-")}`}
      //                         >
      //                           {shipment.status}
      //                         </span>
      //                       </td>
      //                       <td>
      //                         <div className="progress-container">
      //                           <div
      //                             className="progress-bar"
      //                             style={{ width: `${shipment.progress}%` }}
      //                           ></div>
      //                           <span>{shipment.progress}%</span>
      //                         </div>
      //                       </td>
      //                       <td>{shipment.carrier}</td>
      //                       <td>{shipment.date}</td>
      //                       <td>
      //                         <button
      //                           className="action-link track"
      //                           onClick={() => viewShipmentDetails(shipment)}
      //                         >
      //                           Track
      //                         </button>
      //                       </td>
      //                     </tr>
      //                   ))
      //                 )}
      //               </tbody>
      //             </table>
      //           </div>
      //           <div className="table-footer">
      //             <div className="table-summary">
      //               Showing {filteredShipments.length} of {shipments.length}{" "}
      //               shipments
      //             </div>
      //             <div className="pagination">
      //               <button className="page-btn disabled">Previous</button>
      //               <button className="page-btn active">1</button>
      //               <button className="page-btn">2</button>
      //               <button className="page-btn">Next</button>
      //             </div>
      //           </div>
      //         </>
      //       )}
      //     </div>
      //   );
      // case "Payments":
      //   return (
      //     <div className="data-table-container">
      //       <div className="table-header">
      //         <h3>Payment History</h3>
      //         <div className="table-actions">
      //           <button className="export-btn">
      //             <FiDownload /> Export
      //           </button>
      //           <button className="refresh-btn" onClick={refreshData}>
      //             <FiRefreshCw className={loading ? "spin" : ""} />
      //           </button>
      //         </div>
      //       </div>
      //       <div className="data-table">
      //         <table>
      //           <thead>
      //             <tr>
      //               <th>Payment ID</th>
      //               <th>Order ID</th>
      //               <th>Customer</th>
      //               <th>Amount</th>
      //               <th>Method</th>
      //               <th>Status</th>
      //               <th>Date</th>
      //             </tr>
      //           </thead>
      //           <tbody>
      //             {recentPayments.map((payment) => (
      //               <tr key={payment.id}>
      //                 <td>#PAY{1000 + payment.id}</td>
      //                 <td>{payment.orderId}</td>
      //                 <td>
      //                   {orders.find(o => o.id === parseInt(payment.orderId.split('-')[1]))?.customer || "N/A"}
      //                 </td>
      //                 <td>{payment.amount}</td>
      //                 <td>{payment.method}</td>
      //                 <td>
      //                   <span className={`status-badge ${payment.status.toLowerCase()}`}>
      //                     {payment.status}
      //                   </span>
      //                 </td>
      //                 <td>{payment.date}</td>
      //               </tr>
      //             ))}
      //           </tbody>
      //         </table>
      //       </div>
      //       <div className="payment-methods">
      //         <h4>Payment Methods</h4>
      //         <div className="methods-grid">
      //           {paymentMethods.map((method) => (
      //             <div key={method.id} className="method-card">
      //               <div className="method-icon">{method.icon}</div>
      //               <div className="method-info">
      //                 <h5>{method.name}</h5>
      //                 <p>{method.transactions} transactions</p>
      //               </div>
      //               <div className="method-stats">
      //                 <span className="amount">{method.amount}</span>
      //                 <span className="fee">Fee: {method.fee}</span>
      //               </div>
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      //     </div>
      //   );
      // case "Inventory":
      //   return (
      //     <div className="data-table-container">
      //       <div className="table-header">
      //         <h3>Inventory Management</h3>
      //         <div className="table-controls">
      //           <div className="search-box">
      //             <FiSearch />
      //             <input
      //               type="text"
      //               placeholder="Search inventory..."
      //               value={searchQuery}
      //               onChange={(e) => setSearchQuery(e.target.value)}
      //             />
      //           </div>
      //           <div className="table-actions">
      //             <button className="export-btn">
      //               <FiDownload /> Export
      //             </button>
      //             <button className="refresh-btn" onClick={refreshData}>
      //               <FiRefreshCw className={loading ? "spin" : ""} />
      //             </button>
      //           </div>
      //         </div>
      //       </div>
      //       <div className="data-table">
      //         <table>
      //           <thead>
      //             <tr>
      //               <th>Product</th>
      //               <th>SKU</th>
      //               <th>Stock</th>
      //               <th>Price</th>
      //               <th>Value</th>
      //               <th>Status</th>
      //               <th>Action</th>
      //             </tr>
      //           </thead>
      //           <tbody>
      //             {inventoryItems.map((item) => (
      //               <tr key={item.id}>
      //                 <td>
      //                   <div className="product-cell">
      //                     <img
      //                       src={item.image}
      //                       alt={item.name}
      //                       className="product-image"
      //                     />
      //                     {item.name}
      //                   </div>
      //                 </td>
      //                 <td>{item.sku}</td>
      //                 <td>{item.stock}</td>
      //                 <td>{item.price}</td>
      //                 <td>{item.value}</td>
      //                 <td>
      //                   {item.lowStock ? (
      //                     <span className="status-badge warning">
      //                       Low Stock
      //                     </span>
      //                   ) : (
      //                     <span className="status-badge success">In Stock</span>
      //                   )}
      //                 </td>
      //                 <td>
      //                   <button className="action-link view">Manage</button>
      //                 </td>
      //               </tr>
      //             ))}
      //           </tbody>
      //         </table>
      //       </div>
      //       <div className="inventory-summary">
      //         <div className="summary-card">
      //           <h4>Total Products</h4>
      //           <h3>{inventoryItems.length}</h3>
      //         </div>
      //         <div className="summary-card">
      //           <h4>Low Stock Items</h4>
      //           <h3>{inventoryItems.filter((item) => item.lowStock).length}</h3>
      //         </div>
      //         <div className="summary-card">
      //           <h4>Total Inventory Value</h4>
      //           <h3>₹3,30,775</h3>
      //         </div>
      //       </div>
      //       <div className="inventory-alerts">
      //         <h4>Inventory Alerts</h4>
      //         <div className="alerts-grid">
      //           {inventoryAlerts.map((alert) => (
      //             <div key={alert.id} className={`alert-card ${alert.status}`}>
      //               <div className="alert-icon">
      //                 <BiCubeAlt />
      //               </div>
      //               <div className="alert-content">
      //                 <h5>{alert.product}</h5>
      //                 <p>Stock: {alert.stock} (Threshold: {alert.threshold})</p>
      //               </div>
      //               <button className="alert-action">Reorder</button>
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      //     </div>
      //   );
      // case "Customers":
      //   return (
      //     <div className="data-table-container">
      //       <div className="table-header">
      //         <h3>Customer Management</h3>
      //         <div className="table-controls">
      //           <div className="search-box">
      //             <FiSearch />
      //             <input
      //               type="text"
      //               placeholder="Search customers..."
      //               value={searchQuery}
      //               onChange={(e) => setSearchQuery(e.target.value)}
      //             />
      //           </div>
      //           <div className="table-actions">
      //             <button className="export-btn">
      //               <FiDownload /> Export
      //             </button>
      //             <button className="refresh-btn" onClick={refreshData}>
      //               <FiRefreshCw className={loading ? "spin" : ""} />
      //             </button>
      //           </div>
      //         </div>
      //       </div>
      //       <div className="data-table">
      //         <table>
      //           <thead>
      //             <tr>
      //               <th>Customer</th>
      //               <th>Contact</th>
      //               <th>Orders</th>
      //               <th>Value</th>
      //               <th>Member Since</th>
      //               <th>Action</th>
      //             </tr>
      //           </thead>
      //           <tbody>
      //             {customers.map((customer) => (
      //               <tr key={customer.id}>
      //                 <td>
      //                   <div className="customer-cell">
      //                     <img
      //                       src={customer.avatar}
      //                       alt={customer.name}
      //                       className="customer-avatar"
      //                     />
      //                     <div>
      //                       <div className="customer-name">{customer.name}</div>
      //                       <div className="customer-email">
      //                         {customer.email}
      //                       </div>
      //                     </div>
      //                   </div>
      //                 </td>
      //                 <td>{customer.phone}</td>
      //                 <td>{customer.orders}</td>
      //                 <td>{customer.value}</td>
      //                 <td>{customer.joinDate}</td>
      //                 <td>
      //                   <button className="action-link view">View</button>
      //                 </td>
      //               </tr>
      //             ))}
      //           </tbody>
      //         </table>
      //       </div>
      //       <div className="customer-stats">
      //         <div className="stats-card">
      //           <h4>Total Customers</h4>
      //           <h3>{customers.length}</h3>
      //         </div>
      //         <div className="stats-card">
      //           <h4>New This Month</h4>
      //           <h3>12</h3>
      //         </div>
      //         <div className="stats-card">
      //           <h4>Repeat Customers</h4>
      //           <h3>85%</h3>
      //         </div>
      //       </div>
      //       <div className="customer-segments">
      //         <h4>Customer Segments</h4>
      //         <div className="segments-grid">
      //           {customerSegments.map((segment) => (
      //             <div key={segment.id} className="segment-card">
      //               <h5>{segment.segment}</h5>
      //               <div className="segment-metric">
      //                 <span>Customers</span>
      //                 <strong>{segment.customers}</strong>
      //               </div>
      //               <div className="segment-metric">
      //                 <span>Revenue</span>
      //                 <strong>{segment.revenue}</strong>
      //               </div>
      //               <div className="segment-metric">
      //                 <span>Avg. Order</span>
      //                 <strong>{segment.avgOrder}</strong>
      //               </div>
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      //     </div>
      //   );
      // case "Reports":
      //   return (
      //     <div className="reports-container">
      //       <div className="reports-header">
      //         <h3>Reports & Analytics</h3>
      //         <div className="report-controls">
      //           <div className="date-range">
      //             <FiCalendar />
      //             <span>Last 30 Days</span>
      //             <FiChevronDown />
      //           </div>
      //           <button className="export-btn">
      //             <FiDownload /> Export
      //           </button>
      //           <button className="print-btn">
      //             <FiPrinter /> Print
      //           </button>
      //         </div>
      //       </div>
      //       <div className="reports-grid">
      //         <div className="report-card">
      //           <h4>Sales Report</h4>
      //           <div className="chart-placeholder"></div>
      //           <div className="report-summary">
      //             <div className="summary-item">
      //               <span>Total Revenue</span>
      //               <strong>₹2,34,000</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Total Orders</span>
      //               <strong>78</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Avg. Order Value</span>
      //               <strong>₹3,000</strong>
      //             </div>
      //           </div>
      //         </div>
      //         <div className="report-card">
      //           <h4>Order Fulfillment</h4>
      //           <div className="chart-placeholder"></div>
      //           <div className="report-summary">
      //             <div className="summary-item">
      //               <span>On-Time Delivery</span>
      //               <strong>89%</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Delayed Shipments</span>
      //               <strong>7%</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>RTO Rate</span>
      //               <strong>4%</strong>
      //             </div>
      //           </div>
      //         </div>
      //         <div className="report-card">
      //           <h4>Customer Acquisition</h4>
      //           <div className="chart-placeholder"></div>
      //           <div className="report-summary">
      //             <div className="summary-item">
      //               <span>New Customers</span>
      //               <strong>35</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Repeat Customers</span>
      //               <strong>85%</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Avg. Retention</span>
      //               <strong>4.2 months</strong>
      //             </div>
      //           </div>
      //         </div>
      //         <div className="report-card">
      //           <h4>Inventory Turnover</h4>
      //           <div className="chart-placeholder"></div>
      //           <div className="report-summary">
      //             <div className="summary-item">
      //               <span>Turnover Rate</span>
      //               <strong>3.2x</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Days to Sell</span>
      //               <strong>28 days</strong>
      //             </div>
      //             <div className="summary-item">
      //               <span>Stock Coverage</span>
      //               <strong>45 days</strong>
      //             </div>
      //           </div>
      //         </div>
      //       </div>
      //       <div className="report-actions">
      //         <button className="action-btn">
      //           <HiOutlineDocumentReport /> Generate Custom Report
      //         </button>
      //       </div>
      //     </div>
      //   );
      // case "Analytics":
      //   return (
      //     <div className="analytics-container">
      //       <div className="analytics-header">
      //         <h3>Business Analytics</h3>
      //         <div className="analytics-tabs">
      //           <button
      //             className={`analytics-tab ${
      //               activeChart === "shipments" ? "active" : ""
      //             }`}
      //             onClick={() => setActiveChart("shipments")}
      //           >
      //             Shipments
      //           </button>
      //           <button
      //             className={`analytics-tab ${
      //               activeChart === "revenue" ? "active" : ""
      //             }`}
      //             onClick={() => setActiveChart("revenue")}
      //           >
      //             Revenue
      //           </button>
      //           <button
      //             className={`analytics-tab ${
      //               activeChart === "customers" ? "active" : ""
      //             }`}
      //             onClick={() => setActiveChart("customers")}
      //           >
      //             Customers
      //           </button>
      //           <button
      //             className={`analytics-tab ${
      //               activeChart === "products" ? "active" : ""
      //             }`}
      //             onClick={() => setActiveChart("products")}
      //           >
      //             Products
      //           </button>
      //         </div>
      //       </div>
      //       <div className="analytics-content">
      //         {activeChart === "shipments" && (
      //           <div className="analytics-chart">
      //             <h4>Shipment Analytics</h4>
      //             <div className="chart-placeholder large"></div>
      //             <div className="chart-legend">
      //               <div className="legend-item">
      //                 <div className="legend-color primary"></div>
      //                 <span>Delivered</span>
      //               </div>
      //               <div className="legend-item">
      //                 <div className="legend-color warning"></div>
      //                 <span>In Transit</span>
      //               </div>
      //               <div className="legend-item">
      //                 <div className="legend-color danger"></div>
      //                 <span>RTO</span>
      //               </div>
      //             </div>
      //           </div>
      //         )}
      //         {activeChart === "revenue" && (
      //           <div className="analytics-chart">
      //             <h4>Revenue Analytics</h4>
      //             <div className="chart-placeholder large"></div>
      //             <div className="chart-legend">
      //               <div className="legend-item">
      //                 <div className="legend-color primary"></div>
      //                 <span>Online Payments</span>
      //               </div>
      //               <div className="legend-item">
      //                 <div className="legend-color success"></div>
      //                 <span>COD</span>
      //               </div>
      //             </div>
      //           </div>
      //         )}
      //         {activeChart === "customers" && (
      //           <div className="analytics-chart">
      //             <h4>Customer Analytics</h4>
      //             <div className="chart-placeholder large"></div>
      //             <div className="chart-legend">
      //               <div className="legend-item">
      //                 <div className="legend-color primary"></div>
      //                 <span>New Customers</span>
      //               </div>
      //               <div className="legend-item">
      //                 <div className="legend-color info"></div>
      //                 <span>Repeat Customers</span>
      //               </div>
      //             </div>
      //           </div>
      //         )}
      //         {activeChart === "products" && (
      //           <div className="analytics-chart">
      //             <h4>Product Analytics</h4>
      //             <div className="chart-placeholder large"></div>
      //             <div className="chart-legend">
      //               {topProducts.map((product, index) => (
      //                 <div key={index} className="legend-item">
      //                   <div
      //                     className={`legend-color color-${index + 1}`}
      //                   ></div>
      //                   <span>{product.name}</span>
      //                 </div>
      //               ))}
      //             </div>
      //           </div>
      //         )}
      //       </div>
      //       <div className="analytics-metrics">
      //         <div className="metric-card">
      //           <h5>Conversion Rate</h5>
      //           <h3>
      //             3.2% <span className="positive">↑ 0.5%</span>
      //           </h3>
      //         </div>
      //         <div className="metric-card">
      //           <h5>Avg. Order Value</h5>
      //           <h3>
      //             ₹1,250 <span className="positive">↑ ₹75</span>
      //           </h3>
      //         </div>
      //         <div className="metric-card">
      //           <h5>Customer Lifetime Value</h5>
      //           <h3>
      //             ₹8,750 <span className="positive">↑ ₹1,200</span>
      //           </h3>
      //         </div>
      //         <div className="metric-card">
      //           <h5>Cart Abandonment Rate</h5>
      //           <h3>
      //             68% <span className="negative">↑ 2%</span>
      //           </h3>
      //         </div>
      //       </div>
      //       <div className="top-locations">
      //         <h4>Top Locations</h4>
      //         <div className="locations-grid">
      //           {topLocations.map((location) => (
      //             <div key={location.id} className="location-card">
      //               <h5>{location.city}</h5>
      //               <div className="location-metric">
      //                 <span>Orders</span>
      //                 <strong>{location.orders}</strong>
      //               </div>
      //               <div className="location-metric">
      //                 <span>Revenue</span>
      //                 <strong>{location.revenue}</strong>
      //               </div>
      //               <div className="location-metric">
      //                 <span>Avg. Order</span>
      //                 <strong>{location.avgOrder}</strong>
      //               </div>
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      //     </div>
      //   );
      // case "Settings":
      //   return (
      //     <div className="settings-container">
      //       <div className="settings-header">
      //         <h3>System Settings</h3>
      //         <div className="settings-tabs">
      //           <button className="settings-tab active">General</button>
      //           <button className="settings-tab">Shipping</button>
      //           <button className="settings-tab">Payments</button>
      //           <button className="settings-tab">Notifications</button>
      //           <button className="settings-tab">Security</button>
      //         </div>
      //       </div>
      //       <div className="settings-content">
      //         <div className="settings-section">
      //           <h4>General Settings</h4>
      //           <div className="setting-item">
      //             <label>Business Name</label>
      //             <input type="text" value="ShipPro Logistics" />
      //           </div>
      //           <div className="setting-item">
      //             <label>Business Email</label>
      //             <input type="email" value="contact@shippro.com" />
      //           </div>
      //           <div className="setting-item">
      //             <label>Business Phone</label>
      //             <input type="tel" value="+91 9876543210" />
      //           </div>
      //           <div className="setting-item">
      //             <label>Business Address</label>
      //             <textarea>
      //               123 Business Park, Mumbai, Maharashtra 400001
      //             </textarea>
      //           </div>
      //         </div>
      //         <div className="settings-section">
      //           <h4>Appearance</h4>
      //           <div className="setting-item">
      //             <label>Theme</label>
      //             <div className="theme-toggle">
      //               <button
      //                 className={`theme-option ${darkMode ? "" : "active"}`}
      //                 onClick={() => setDarkMode(false)}
      //               >
      //                 Light
      //               </button>
      //               <button
      //                 className={`theme-option ${darkMode ? "active" : ""}`}
      //                 onClick={() => setDarkMode(true)}
      //               >
      //                 Dark
      //               </button>
      //             </div>
      //           </div>
      //           <div className="setting-item">
      //             <label>Primary Color</label>
      //             <div className="color-picker">
      //               <div
      //                 className="color-option active"
      //                 style={{ backgroundColor: "#4a6bff" }}
      //               ></div>
      //               <div
      //                 className="color-option"
      //                 style={{ backgroundColor: "#ff7e5f" }}
      //               ></div>
      //               <div
      //                 className="color-option"
      //                 style={{ backgroundColor: "#4caf50" }}
      //               ></div>
      //               <div
      //                 className="color-option"
      //                 style={{ backgroundColor: "#00bcd4" }}
      //               ></div>
      //             </div>
      //           </div>
      //         </div>
      //         <div className="settings-section">
      //           <h4>System Preferences</h4>
      //           <div className="setting-item toggle">
      //             <div>
      //               <label>Enable Notifications</label>
      //               <p>Receive system notifications</p>
      //             </div>
      //             <label className="switch">
      //               <input type="checkbox" checked />
      //               <span className="slider"></span>
      //             </label>
      //           </div>
      //           <div className="setting-item toggle">
      //             <div>
      //               <label>Enable Analytics</label>
      //               <p>Collect and analyze business data</p>
      //             </div>
      //             <label className="switch">
      //               <input type="checkbox" checked />
      //               <span className="slider"></span>
      //             </label>
      //           </div>
      //           <div className="setting-item toggle">
      //             <div>
      //               <label>Enable Backup</label>
      //               <p>Automatically backup data weekly</p>
      //             </div>
      //             <label className="switch">
      //               <input type="checkbox" checked />
      //               <span className="slider"></span>
      //             </label>
      //           </div>
      //         </div>
      //         <div className="settings-actions">
      //           <button className="save-btn">Save Changes</button>
      //           <button className="reset-btn">Reset to Default</button>
      //         </div>
      //       </div>
      //     </div>
      //   );
      default:
        return (
          <>
            {/* Summary Cards */}
            <motion.div
              className="summary-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <div className="card-icon-container">
                  <FiPackage className="card-icon" />
                </div>
                <h3>Today's Orders</h3>
                <div className="card-badge primary">
                  <FiPlus />
                </div>
              </div>
              <div className="card-body">
                <h2>24</h2>
                <div className="progress-indicator positive">
                  <BsGraphUp /> +12%
                </div>
              </div>
              <div className="card-footer">
                <span>Yesterday: 19 orders</span>
              </div>
            </motion.div>

            <motion.div
              className="summary-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <div className="card-icon-container">
                  <FiTruck className="card-icon" />
                </div>
                <h3>Active Shipments</h3>
                <div className="card-badge success">
                  <TbTruckDelivery />
                </div>
              </div>
              <div className="card-body">
                <h2>142</h2>
                <div className="progress-indicator neutral">
                  <BsGraphUp /> +2%
                </div>
              </div>
              <div className="card-footer">
                <span>28 in transit</span>
              </div>
            </motion.div>

            <motion.div
              className="summary-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <div className="card-icon-container">
                  <FiDollarSign className="card-icon" />
                </div>
                <h3>Today's Revenue</h3>
                <div className="card-badge warning">
                  <FiBarChart2 />
                </div>
              </div>
              <div className="card-body">
                <h2>₹8,750</h2>
                <div className="progress-indicator positive">
                  <BsGraphUp /> +18%
                </div>
              </div>
              <div className="card-footer">
                <span>Avg. order: ₹365</span>
              </div>
            </motion.div>

            <motion.div
              className="summary-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <div className="card-icon-container">
                  <BsBoxSeam className="card-icon" />
                </div>
                <h3>Inventory</h3>
                <div className="card-badge danger">
                  <BiCubeAlt />
                </div>
              </div>
              <div className="card-body">
                <h2>78</h2>
                <div className="progress-indicator negative">
                  <BsGraphUp /> -5%
                </div>
              </div>
              <div className="card-footer">
                <span>12 low stock items</span>
              </div>
            </motion.div>

            {/* Shipment Chart */}
            <motion.div
              className="chart-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Shipment Trend</h3>
                <select
                  className="time-selector"
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
              <div className="chart-container">
                <div className="bar-chart">
                  {(shipmentData[timeRange] || []).map((item, index) => (
                    <div key={index} className="bar-container">
                      <motion.div
                        className="bar"
                        initial={{ height: 0 }}
                        animate={{
                          height: `${
                            (item.value / (timeRange === "week" ? 60 : 250)) *
                            100
                          }%`,
                        }}
                        transition={{ delay: index * 0.1, duration: 0.8 }}
                      />
                      <span>{item.day}</span>
                    </div>
                  ))}
                </div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <div className="legend-color primary"></div>
                    <span>Shipments</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Revenue Chart */}
            <motion.div
              className="chart-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Revenue Growth</h3>
                <select
                  className="time-selector"
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                >
                  <option value="year">Last 12 Months</option>
                  <option value="quarter">By Quarter</option>
                </select>
              </div>
              <div className="chart-container">
                <div className="line-chart">
                  {(revenueData[timeRange] || []).map((item, index) => (
                    <div key={index} className="data-point">
                      <motion.div
                        className="point"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.15 }}
                      />
                      <motion.div
                        className="point-connector"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{
                          delay: index * 0.15 + 0.3,
                          duration: 0.5,
                        }}
                      />
                      <span>{item.month}</span>
                    </div>
                  ))}
                </div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <div className="legend-color primary"></div>
                    <span>Revenue (₹)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Performance Metrics */}
            <motion.div
              className="performance-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Performance Metrics</h3>
                <div className="performance-badge excellent">94% Success</div>
              </div>
              <div className="metrics-grid">
                {(performanceMetrics || []).map((metric) => (
                  <motion.div
                    key={metric.id}
                    className="metric"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`metric-icon ${metric.status}`}>
                      {metric.icon}
                    </div>
                    <div className="metric-info">
                      <h4>{metric.name}</h4>
                      <p>
                        {metric.value}
                        <span className={metric.status}>{metric.change}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activities */}
            <motion.div
              className="activities-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Recent Activities</h3>
                <button className="view-all">View All</button>
              </div>
              <div className="activities-list">
                {(recentActivities || []).map((activity) => (
                  <motion.div
                    key={activity.id}
                    className="activity-item"
                    whileHover={{ backgroundColor: "rgba(74, 107, 255, 0.05)" }}
                  >
                    <div className="activity-icon">{activity.icon}</div>
                    <div className="activity-details">
                      <p>{activity.action}</p>
                      <span>{activity.reference}</span>
                    </div>
                    <div className="activity-time">{activity.time}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Top Products */}
            <motion.div
              className="products-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Top Selling Products</h3>
                <button className="view-all">View All</button>
              </div>
              <div className="products-list">
                {(topProducts || []).map((product) => (
                  <motion.div
                    key={product.id}
                    className="product-item"
                    whileHover={{ backgroundColor: "rgba(74, 107, 255, 0.05)" }}
                  >
                    <div className="product-rank">{product.id}</div>
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <div className="product-stats">
                        <span>{product.orders} orders</span>
                        <span>{product.revenue}</span>
                        <span>{product.stock} in stock</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Carrier Performance */}
            <motion.div
              className="carrier-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Carrier Performance</h3>
                <button className="view-all">View All</button>
              </div>
              <div className="carrier-list">
                {(carriers || []).map((carrier) => (
                  <div key={carrier.id} className="carrier-item">
                    <div className="carrier-info">
                      <img
                        src={carrier.logo}
                        alt={carrier.name}
                        className="carrier-logo"
                      />
                      <div className="carrier-name">{carrier.name}</div>
                    </div>
                    <div className="carrier-stats">
                      <div className="stat">
                        <span>Shipments</span>
                        <strong>{carrier.shipments}</strong>
                      </div>
                      <div className="stat">
                        <span>Delivered</span>
                        <strong>{carrier.delivered}</strong>
                      </div>
                      <div className="stat">
                        <span>Rating</span>
                        <strong>{carrier.rating}/5</strong>
                      </div>
                    </div>
                    <div className="carrier-progress">
                      <div
                        className="progress-bar"
                        style={{
                          width: `${100 - parseInt(carrier.delayRate)}%`,
                        }}
                      ></div>
                    </div>
                    <div className="carrier-delay">
                      Delay Rate: {carrier.delayRate}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              className="actions-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>Quick Actions</h3>
              </div>
              <div className="action-buttons">
                <motion.button
                  className="action-btn primary"
                  whileHover={{
                    backgroundColor: "rgba(74, 107, 255, 0.2)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiPackage /> New Order
                </motion.button>
                <motion.button
                  className="action-btn success"
                  whileHover={{
                    backgroundColor: "rgba(76, 175, 80, 0.2)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiTruck /> Create Shipment
                </motion.button>
                <motion.button
                  className="action-btn info"
                  whileHover={{
                    backgroundColor: "rgba(0, 188, 212, 0.2)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiUser /> Add Customer
                </motion.button>
                <motion.button
                  className="action-btn warning"
                  whileHover={{
                    backgroundColor: "rgba(255, 152, 0, 0.2)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <BiSolidReport /> Generate Report
                </motion.button>
                <motion.button
                  className="action-btn dark"
                  whileHover={{
                    backgroundColor: "rgba(33, 33, 33, 0.2)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiSettings /> Settings
                </motion.button>
              </div>
            </motion.div>

            {/* COD Status */}
            <motion.div
              className="status-card"
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-header">
                <h3>COD Status</h3>
                <div className="status-badge">Active</div>
              </div>
              <div className="status-content">
                <div className="status-item">
                  <span>Pending Clearance</span>
                  <h4>₹12,450</h4>
                </div>
                <div className="status-item">
                  <span>Avg. Duration</span>
                  <h4>3.2 days</h4>
                </div>
                <div className="status-item">
                  <span>Funds Available</span>
                  <h4>₹6,820</h4>
                </div>
              </div>
              <div className="status-footer">
                <motion.button
                  className="view-details"
                  whileHover={{ opacity: 0.8 }}
                >
                  View Settlement Report →
                </motion.button>
              </div>
            </motion.div>
          </>
        );
    }
  };

  return (
    <div className={`premium-dashboard ${darkMode ? "dark" : "light"}`}>
      {/* Glow Effect Background */}
      <motion.div
        className="glow-effect-1"
        animate={{
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className="glow-effect-2"
        animate={{
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Order Details Modal */}
      <AnimatePresence>
        {showOrderModal && selectedOrder && (
          <motion.div
            className="premium-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="modal-header">
                <h2>Order Details - #{selectedOrder.id}</h2>
                <motion.button
                  onClick={() => setShowOrderModal(false)}
                  className="close-btn"
                  whileHover={{ rotate: 90 }}
                >
                  ×
                </motion.button>
              </div>
              <div className="modal-body">
                <div className="order-details">
                  <div className="detail-section">
                    <h4>Customer Information</h4>
                    <div className="detail-row">
                      <span>Name:</span>
                      <strong>{selectedOrder.customer}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Order Date:</span>
                      <strong>{selectedOrder.date}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Order Status:</span>
                      <strong
                        className={`status-${selectedOrder.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {selectedOrder.status}
                      </strong>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Order Items</h4>
                    <div className="order-items">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="order-item">
                          <div className="item-name">{item.name}</div>
                          <div className="item-qty">Qty: {item.qty}</div>
                          <div className="item-price">
                            ₹{item.price.toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="order-total">
                      <span>Total:</span>
                      <strong>₹{selectedOrder.amount.toLocaleString()}</strong>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Shipping Information</h4>
                    <div className="detail-row">
                      <span>Carrier:</span>
                      <strong>{selectedOrder.shipping.carrier}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Tracking Number:</span>
                      <strong>{selectedOrder.shipping.tracking}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Estimated Delivery:</span>
                      <strong>{selectedOrder.shipping.estimated}</strong>
                    </div>
                    {selectedOrder.shipping.delivered && (
                      <div className="detail-row">
                        <span>Delivered On:</span>
                        <strong>{selectedOrder.shipping.delivered}</strong>
                      </div>
                    )}
                    <div className="detail-row">
                      <span>Shipping Address:</span>
                      <strong>{selectedOrder.shipping.address}</strong>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Payment Information</h4>
                    <div className="detail-row">
                      <span>Payment Method:</span>
                      <strong>{selectedOrder.payment.method}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Transaction ID:</span>
                      <strong>{selectedOrder.payment.transaction}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Payment Status:</span>
                      <strong
                        className={`status-${selectedOrder.payment.status.toLowerCase()}`}
                      >
                        {selectedOrder.payment.status}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <motion.button
                  className="print-btn"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 6px 30px rgba(0, 0, 0, 0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiPrinter /> Print Invoice
                </motion.button>
                <motion.button
                  className="close-btn"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 6px 30px rgba(0, 0, 0, 0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowOrderModal(false)}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shipment Tracking Modal */}
      <AnimatePresence>
        {showShipmentModal && selectedShipment && (
          <motion.div
            className="premium-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="modal-header">
                <h2>Shipment Tracking - {selectedShipment.id}</h2>
                <motion.button
                  onClick={() => setShowShipmentModal(false)}
                  className="close-btn"
                  whileHover={{ rotate: 90 }}
                >
                  ×
                </motion.button>
              </div>
              <div className="modal-body">
                <div className="shipment-details">
                  <div className="detail-section">
                    <h4>Shipment Information</h4>
                    <div className="detail-row">
                      <span>Status:</span>
                      <strong
                        className={`status-${selectedShipment.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {selectedShipment.status}
                      </strong>
                    </div>
                    <div className="detail-row">
                      <span>Origin:</span>
                      <strong>{selectedShipment.origin}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Destination:</span>
                      <strong>{selectedShipment.destination}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Carrier:</span>
                      <strong>{selectedShipment.carrier}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Weight:</span>
                      <strong>{selectedShipment.weight}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Dimensions:</span>
                      <strong>{selectedShipment.dimensions}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Current Location:</span>
                      <strong>{selectedShipment.currentLocation}</strong>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Tracking Timeline</h4>
                    <div className="timeline">
                      {selectedShipment.timeline.map((event, index) => (
                        <div key={index} className="timeline-event">
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <div className="timeline-status">
                              {event.status}
                            </div>
                            <div className="timeline-date">{event.date}</div>
                            <div className="timeline-location">
                              {event.location}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <motion.button
                  className="print-btn"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 6px 30px rgba(0, 0, 0, 0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiPrinter /> Print Details
                </motion.button>
                <motion.button
                  className="close-btn"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 6px 30px rgba(0, 0, 0, 0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowShipmentModal(false)}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recharge Wallet Modal */}
      <AnimatePresence>
        {showRechargeModal && (
          <motion.div
            className="premium-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="modal-header">
                <h2>Recharge Wallet</h2>
                <motion.button
                  onClick={() => setShowRechargeModal(false)}
                  className="close-btn"
                  whileHover={{ rotate: 90 }}
                >
                  ×
                </motion.button>
              </div>
              <div className="modal-body">
                <div className="recharge-amount">
                  <label>Amount (₹)</label>
                  <input
                    type="number"
                    value={rechargeAmount}
                    onChange={(e) =>
                      setRechargeAmount(parseInt(e.target.value) || 0)
                    }
                    min="100"
                    step="100"
                  />
                </div>
                <div className="quick-amounts">
                  <button onClick={() => setRechargeAmount(500)}>₹500</button>
                  <button onClick={() => setRechargeAmount(1000)}>
                    ₹1,000
                  </button>
                  <button onClick={() => setRechargeAmount(2000)}>
                    ₹2,000
                  </button>
                  <button onClick={() => setRechargeAmount(5000)}>
                    ₹5,000
                  </button>
                </div>
                <div className="payment-methods">
                  <h4>Payment Method</h4>
                  <div className="method-options">
                    <label>
                      <input type="radio" name="paymentMethod" defaultChecked />
                      <div className="method-card">
                        <FiCreditCard /> Credit/Debit Card
                      </div>
                    </label>
                    <label>
                      <input type="radio" name="paymentMethod" />
                      <div className="method-card">
                        <BsCashCoin /> UPI
                      </div>
                    </label>
                    <label>
                      <input type="radio" name="paymentMethod" />
                      <div className="method-card">
                        <FiDollarSign /> Net Banking
                      </div>
                    </label>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <motion.button
                  className="recharge-btn"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 6px 30px rgba(74, 107, 255, 0.4)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRecharge}
                >
                  Recharge ₹{rechargeAmount.toLocaleString()}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cashback Modal */}
      <AnimatePresence>
        {showCashbackModal && (
          <motion.div
            className="premium-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="modal-header">
                <h2>🚀 Exclusive 100% Cashback Offer!</h2>
                <motion.button
                  onClick={closeModal}
                  className="close-btn"
                  whileHover={{ rotate: 90 }}
                >
                  ×
                </motion.button>
              </div>
              <div className="modal-body">
                <div className="steps">
                  <motion.div className="step" whileHover={{ scale: 1.05 }}>
                    <div className="step-number">1</div>
                    <p>Add New Order</p>
                  </motion.div>
                  <div className="step-arrow">→</div>
                  <motion.div className="step" whileHover={{ scale: 1.05 }}>
                    <div className="step-number">2</div>
                    <p>Recharge Wallet</p>
                  </motion.div>
                </div>
                <div className="progress-ring">
                  <svg width="120" height="120">
                    <motion.circle
                      className="progress-ring-circle"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 125.6 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <span>50% claimed</span>
                </div>
              </div>
              <div className="modal-footer">
                <motion.button
                  className="glow-btn"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 6px 30px rgba(74, 107, 255, 0.6)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Claim Your Cashback Now
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="dashboard-layout">
        {/* Premium Sidebar */}
        <motion.div
          className="premium-sidebar"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="sidebar-toggle"
            onClick={() => setShowSidebar(!showSidebar)}
          >
            {showSidebar ? "◀" : "▶"}
          </div>

          {showSidebar && (
            <>
              <div className="logo-container">
                <div className="logo-glow"></div>
                <h2>
                  Ship<span>Pro</span>
                </h2>
                <p>Analytics Suite</p>
              </div>

              <nav>
                <ul>
                  {navItems.map((item, index) => (
                    <motion.li
                      key={index}
                      className={`${activeTab === item.name ? "active" : ""} ${
                        sidebarHover === index ? "hovered" : ""
                      }`}
                      onClick={() => setActiveTab(item.name)}
                      onMouseEnter={() => setSidebarHover(index)}
                      onMouseLeave={() => setSidebarHover(null)}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <span className="nav-icon">{item.icon}</span>
                      <span>{item.name}</span>
                      {activeTab === item.name && (
                        <motion.div
                          className="active-indicator"
                          layoutId="activeIndicator"
                        />
                      )}
                      <motion.div
                        className="hover-indicator"
                        initial={{ width: 0 }}
                        animate={{
                          width: sidebarHover === index ? "100%" : 0,
                          opacity: sidebarHover === index ? 1 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div className="wallet-card" whileHover={{ y: -5 }}>
                <div className="wallet-glow"></div>
                <h3>Wallet Balance</h3>
                <h2>₹{walletBalance.toLocaleString()}</h2>
                <p>+12% from last week</p>
                <motion.button
                  className="recharge-btn"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowRechargeModal(true)}
                >
                  <FiDollarSign /> Recharge Now
                </motion.button>
              </motion.div>
            </>
          )}
        </motion.div>

        {/* Main Content */}
        <div className="main-content">
          <header className="premium-header">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {activeTab} Dashboard
            </motion.h1>
            <div className="header-right">
              <motion.div
                className="date-badge"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <FiCalendar /> {today}
              </motion.div>

              <div
                className="notification-bell"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <IoMdNotificationsOutline />
                {notifications.filter((n) => !n.read).length > 0 && (
                  <span className="notification-badge">
                    {notifications.filter((n) => !n.read).length}
                  </span>
                )}
                {showNotifications && (
                  <div className="notification-dropdown">
                    <div className="notification-header">
                      <h4>Notifications</h4>
                      <button className="mark-all-read" onClick={markAllAsRead}>
                        Mark all as read
                      </button>
                    </div>
                    <div className="notification-list">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`notification-item ${
                            notification.read ? "read" : ""
                          }`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div
                            className={`notification-icon ${notification.type}`}
                          >
                            {notification.icon}
                          </div>
                          <div className="notification-content">
                            <p>{notification.message}</p>
                            <span>{notification.time}</span>
                          </div>
                          {!notification.read && (
                            <div className="unread-indicator"></div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="notification-footer">
                      <button className="view-all-notifications">
                        View All Notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <motion.div
                className="user-profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className="avatar">
                  <span>A</span>
                  <div className="status-indicator"></div>
                </div>
                {showSidebar && (
                  <div className="user-info">
                    <span className="username">Admin</span>
                    <span className="role">Super Admin</span>
                  </div>
                )}
                <FiChevronDown
                  className={`dropdown-arrow ${userMenuOpen ? "open" : ""}`}
                />

                {userMenuOpen && (
                  <div className="user-menu">
                    <div className="menu-item">
                      <FiUser /> Profile
                    </div>
                    <div className="menu-item">
                      <FiSettings /> Settings
                    </div>
                    <div className="menu-item">
                      <FiMail /> Messages
                    </div>
                    <div className="menu-item">
                      <FiHelpCircle /> Help
                    </div>
                    <div className="menu-divider"></div>
                    <div className="menu-item">
                      <FiLogOut /> Logout
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </header>

          {/* Dashboard Widgets */}
          <motion.div
            className="widgets-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;