'use client';

import { AuthModal } from '@/components/auth/auth-modal';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { useAuth } from '@/components/providers/auth';
import { useCart } from '@/components/providers/cart';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';
import {
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingCart,
  User,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>(
    'login',
  );
  const [wishlistCount] = useState(1);

  const { user, logout, loading } = useAuth();
  const { itemCount } = useCart();
  const { navigation } = siteConfig;

  const handleLoginClick = () => {
    setAuthModalTab('login');
    setShowAuthModal(true);
  };

  const handleRegisterClick = () => {
    setAuthModalTab('register');
    setShowAuthModal(true);
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-0">
          {/* Logo */}
          <div className="mr-6 flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <img src={navigation.logo.image} alt="" />
              </div>
              <span className="hidden font-bold sm:inline-block">
                {navigation.logo.text}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {navigation.mainMenu.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right side actions */}
          <div className="flex flex-1 items-center justify-end space-x-2">
            {/* Search */}
            {/* <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-4 w-4" />
              <span className="sr-only">Search</span>
            </Button> */}

            {/* Wishlist */}
            {/* <Button
              variant="ghost"
              size="icon"
              className="relative hidden sm:flex"
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs"
                >
                  {wishlistCount}
                </Badge>
              )}
              <span className="sr-only">Wishlist</span>
            </Button> */}

            {/* Shopping Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setShowCartDrawer(true)}
            >
              <ShoppingCart className="h-4 w-4" />
              {itemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs"
                >
                  {itemCount}
                </Badge>
              )}
              <span className="sr-only">Shopping cart</span>
            </Button>

            {/* User Account */}
            {loading ? (
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex"
                disabled
              >
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
              </Button>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hidden sm:flex"
                  >
                    <User className="h-4 w-4" />
                    <span className="sr-only">Account menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Package className="mr-2 h-4 w-4" />
                    <span>Orders</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex"
                onClick={handleLoginClick}
              >
                Sign In
              </Button>
            )}

            {/* CTA Button */}
            {user ? (
              <Button asChild className="hidden md:flex">
                <Link href={navigation.actionButton.href}>
                  {navigation.actionButton.text}
                </Link>
              </Button>
            ) : (
              <Button className="hidden md:flex" onClick={handleRegisterClick}>
                Get Started
              </Button>
            )}

            {/* Mobile menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    {navigation.logo.text}
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col space-y-4 px-4">
                  {navigation.mainMenu.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-2 text-sm font-medium transition-colors hover:text-foreground text-muted-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="mt-6 border-t pt-6">
                    <div className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start">
                        <Search className="mr-2 h-4 w-4" />
                        Search
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => {
                          setShowCartDrawer(true);
                          setIsOpen(false);
                        }}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Cart ({itemCount})
                      </Button>
                      {user ? (
                        <>
                          <Button
                            variant="ghost"
                            className="w-full justify-start"
                          >
                            <User className="mr-2 h-4 w-4" />
                            {user.name}
                          </Button>
                          <Button
                            variant="ghost"
                            className="w-full justify-start"
                          >
                            <Package className="mr-2 h-4 w-4" />
                            Orders
                          </Button>
                          <Button
                            variant="ghost"
                            className="w-full justify-start"
                            onClick={() => {
                              handleLogout();
                              setIsOpen(false);
                            }}
                          >
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            variant="ghost"
                            className="w-full justify-start"
                            onClick={() => {
                              handleLoginClick();
                              setIsOpen(false);
                            }}
                          >
                            <User className="mr-2 h-4 w-4" />
                            Sign In
                          </Button>
                          <Button
                            className="w-full"
                            onClick={() => {
                              handleRegisterClick();
                              setIsOpen(false);
                            }}
                          >
                            Get Started
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab={authModalTab}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={showCartDrawer}
        onClose={() => setShowCartDrawer(false)}
      />
    </>
  );
}
