import pad from "./assets/home/pad.png";
import chair from "./assets/home/chair.png";
import gamingMonitor from "./assets/home/gaming-monitor.png";
import keyboard from "./assets/home/keyboard.png";
import {
  FaCamera,
  FaClock,
  FaDesktop,
  FaGamepad,
  FaHeadphones,
  FaPhone,
} from "react-icons/fa";
import month1 from "./assets/home/month1.png";
import month2 from "./assets/home/month2.png";
import month3 from "./assets/home/month3.png";
import month4 from "./assets/home/month4.png";

import product1 from "./assets/home/product1.png";
import product2 from "./assets/home/product2.png";
import product3 from "./assets/home/product3.png";
import product4 from "./assets/home/product4.png";
import product5 from "./assets/home/product5.png";
import product6 from "./assets/home/product6.png";
import product7 from "./assets/home/product7.png";
import product8 from "./assets/home/product8.png";


export const flashSales = [
  {
    discount: 40,
    img: pad,
    name: "HAVIT HV-G92 Gamepad",
    initialPrice: 160,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 12,
  },
  {
    discount: 35,
    img: keyboard,
    name: "AK-900 Wired Keyboard",
    initialPrice: 1160,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 75,
  },
  {
    discount: 30,
    img: gamingMonitor,
    name: "IPS LCD Gaming Monitor",
    initialPrice: 450,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 99,
  },
  {
    discount: 25,
    img: chair,
    name: "S-Series Comfort Chair ",
    initialPrice: 400,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 88,
  },
  {
    discount: 40,
    img: pad,
    name: "HAVIT HV-G92 Gamepad",
    initialPrice: 160,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 88,
  },
  {
    discount: 35,
    img: keyboard,
    name: "AK-900 Wired Keyboard",
    initialPrice: 1160,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 75,
  },
  {
    discount: 30,
    img: gamingMonitor,
    name: "IPS LCD Gaming Monitor",
    initialPrice: 450,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 99,
  },
  {
    discount: 25,
    img: chair,
    name: "S-Series Comfort Chair ",
    initialPrice: 400,
    slashedPrice: function () {
      return this.initialPrice * (1 - this.discount / 100);
    },
    rating: 88,
  },
];

export const browseCategory = [
  {
    category: "phones",
    icon: <FaPhone className="rotate-90" />,
  },
  {
    category: "computers",
    icon: <FaDesktop />,
  },
  {
    category: "fragrances",
    icon: <FaClock />,
  },
  {
    category: "beauty",
    icon: <FaCamera />,
  },
  {
    category: "headphones",
    icon: <FaHeadphones />,
  },
  {
    category: "gaming",
    icon: <FaGamepad />,
  },
];

export const thisMonth = [
  {
    discount: 10,
    img: month1,
    name: "The north coat",
    initialPrice: 360,
    slashedPrice: function () {
      if (this.discount) {
        return this.initialPrice * (1 - this.discount / 100);
      }
    },
    rating: 90,
  },
  {
    discount: 30,
    img: month2,
    name: "Gucci duffle bag",
    initialPrice: 1180,
    slashedPrice: function () {
      if (this.discount) {
        return this.initialPrice * (1 - this.discount / 100);
      }
    },
    rating: 64,
  },
  {
    discount: 5,
    img: month3,
    name: "RGB liquid CPU Cooler",
    initialPrice: 170,
    slashedPrice: function () {
      if (this.discount) {
        return this.initialPrice * (1 - this.discount / 100);
      }
    },
    rating: 95,
  },
  {
    img: month4,
    name: "Small BookSelf ",
    initialPrice: 400,
    slashedPrice: function () {
      if (!this.discount) {
        return null;
      } else {
        return this.initialPrice * (1 - this.discount / 100);
      }
    },
    rating: 88,
  },
];

export const products = [
  {
    img: product1,
    name: "Breed Dry Dog Food",
    initialPrice: 160,
    rating: 12,
  },
  {
    img: product2,
    name: "CANON EOS DSLR Camera",
    initialPrice: 1160,
    rating: 75,
  },
  {
    img: product3,
    name: "ASUS FHD Gaming Laptop",
    initialPrice: 450,
    rating: 99,
  },
  {
    img: product4,
    name: "S-Series Comfort Chair ",
    initialPrice: 400,
    rating: 88,
  },
  {
    img: product5,
    name: "Curology Product Set",
    initialPrice: 160,
    rating: 12,
  },
  {
    img: product6,
    name: "Kids Electric Car",
    initialPrice: 1160,
    rating: 75,
  },
  {
    img: product7,
    name: "GP11 Shooter USB Gamepad",
    initialPrice: 450,
    rating: 99,
  },
  {
    img: product8,
    name: "Quilted Satin Jacket",
    initialPrice: 400,
    rating: 88,
  },
];
