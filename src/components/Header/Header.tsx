// "use client";

// import { AppBar, Toolbar, IconButton } from "@mui/material";
// import { Menu, ShoppingCart } from "lucide-react";
// import Image from "next/image";

// export default function Header() {
//   return (
//     <section className="bg-yellow-400">
//       <Toolbar className="flex justify-between">

//         {/* Logo */}
//         <div className="text-2xl font-bold text-green-900">
//           <Image
//             src="/Images/206008.jpg"
//             alt="hero"
//             width={200}
//             height={200}

//             className="object-cover w-20"
//           />
//         </div>

//         {/* Nav */}
//         <div className="hidden md:flex gap-8 font-medium text-green-900">
//           <a href="#">Home</a>
//           <a href="#">Products</a>
//           <a href="#">About</a>
//           <a href="#">Contact</a>
//         </div>

//         {/* Icons */}
//         <div className="flex gap-4">
//           <ShoppingCart />
//           <IconButton className="md:hidden">
//             <Menu />
//           </IconButton>
//         </div>

//       </Toolbar>
//     </section>
//   );
// }
"use client";

import { useState } from "react";
import { Toolbar, IconButton, Dialog, DialogContent, Button } from "@mui/material";
import { ShoppingCart, User } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [activePage, setActivePage] = useState("Home");
  const [userOpen, setUserOpen] = useState(false);

  const navItems = ["Home", "Products", "About", "Contact"];

  return (
    <>
      <section className="bg-yellow-400">
        <Toolbar className="flex justify-between items-center">

          {/* Logo */}
          <a href="#" onClick={() => setActivePage("Home")} className="text-2xl font-bold text-green-900">
            <Image
              src="/Images/206008.jpg"
              alt="hero"
              width={200}
              height={200}
              className="object-cover w-20"
            />
          </a>

          {/* Nav (VISIBLE in header always) */}
          <div className="flex gap-6 font-medium text-green-900 items-center">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setActivePage(item)}
                className={`transition-all duration-200 ${
                  activePage === item
                    ? "font-semibold"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-3">
            <ShoppingCart />

            <IconButton onClick={() => setUserOpen(true)}>
              <User />
            </IconButton>
          </div>

        </Toolbar>
      </section>

      {/* User Popup */}
      <Dialog open={userOpen} onClose={() => setUserOpen(false)} fullWidth>
        <DialogContent className="flex flex-col bg-yellow-100 gap-4 items-center">

          <Button variant="contained">Login</Button>
          <Button variant="outlined">Register</Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
