"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  Workflow,
  ChevronRight,
} from "lucide-react";

import Logo from "@/components/store/Logo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";

// ──────────────────────────────────────────────
// Navigation
// ──────────────────────────────────────────────

const navLinks = [
  { label: "Workflows", href: "/#workflows" },
  { label: "FAQ", href: "/faq" },
  { label: "Contacto", href: "/contacto" },
];

// ──────────────────────────────────────────────
// Cart Sheet (Desktop)
// ──────────────────────────────────────────────

function CartSheetContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <SheetHeader>
        <SheetTitle className="text-white flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-purple-400" />
          Carrinho
        </SheetTitle>
      </SheetHeader>
      <div className="flex-1 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-7 h-7 text-purple-400" />
          </div>
          <p className="text-zinc-400 text-sm">O teu carrinho está vazio</p>
          <p className="text-zinc-600 text-xs mt-1">
            Explora os nossos workflows digitais
          </p>
          <Button
            onClick={onClose}
            variant="outline"
            className="mt-4 glass hover:bg-white/[0.06] text-white"
          >
            Explorar Workflows
          </Button>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Mobile Drawer
// ──────────────────────────────────────────────

function MobileNavDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();

  const handleLinkClick = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle className="text-white flex items-center gap-3">
            <Logo size="sm" />
          </DrawerTitle>
        </DrawerHeader>
        <div className="px-4 pb-6 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleLinkClick(link.href)}
              className="flex items-center justify-between w-full py-3.5 px-4 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all min-h-[44px]"
            >
              <span className="font-medium text-sm">{link.label}</span>
              <ChevronRight className="w-4 h-4 text-zinc-600" />
            </button>
          ))}
          <Separator className="my-3 bg-white/[0.06]" />
          <button
            onClick={() => handleLinkClick("/#workflows")}
            className="flex items-center justify-between w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-purple-600/20 to-cyan-600/20 text-white hover:from-purple-600/30 hover:to-cyan-600/30 transition-all min-h-[44px]"
          >
            <span className="font-medium text-sm flex items-center gap-2">
              <Workflow className="w-4 h-4 text-purple-400" />
              Ver Workflows
            </span>
            <ChevronRight className="w-4 h-4 text-zinc-600" />
          </button>
        </div>
        <DrawerFooter className="border-t border-white/[0.06] pt-4">
          <div className="text-center text-zinc-600 text-xs">
            Atlas Core &copy; 2025
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

// ──────────────────────────────────────────────
// Header Component
// ──────────────────────────────────────────────

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo size="sm" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/[0.04] min-h-[44px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Desktop Cart */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative text-zinc-400 hover:text-white hover:bg-white/[0.06] min-w-[44px] min-h-[44px]"
                >
                  <ShoppingCart className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-[#0a0a0b] border-white/[0.06] w-[400px] sm:w-[440px]">
                <CartSheetContent onClose={() => {}} />
              </SheetContent>
            </Sheet>

            {/* CTA Button Desktop */}
            <Button
              asChild
              className="hidden md:flex bg-gradient-to-r from-neon-purple to-neon-cyan hover:from-neon-purple/90 hover:to-neon-cyan/90 text-white font-semibold px-5 py-2 text-sm rounded-xl shadow-lg shadow-neon-purple/20 min-h-[44px]"
            >
              <Link href="/#workflows">
                <Workflow className="w-4 h-4 mr-2" />
                Workflows
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-zinc-400 hover:text-white hover:bg-white/[0.06] min-w-[44px] min-h-[44px]"
              aria-label="Abrir menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Nav Drawer */}
      <MobileNavDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
