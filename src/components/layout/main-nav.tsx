'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import {
  Home,
  LayoutDashboard,
  Sparkles,
  User,
  Wrench,
  Sigma,
  MessageCircle,
  Shield,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function MainNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path || (path !== '/' && pathname.startsWith(path));

  return (
    <>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <Sigma className="size-8 text-primary" />
          <h1 className="text-2xl font-semibold text-foreground group-data-[collapsible=icon]:hidden">
            Campus Connect
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/') && pathname === '/'}
              tooltip="Events"
            >
              <Link href="/">
                <Home />
                <span>Events</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard')}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/community')}
              tooltip="Community"
            >
              <Link href="/community">
                <MessageCircle />
                <span>Community</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarGroup>
             <SidebarGroupLabel>Admin</SidebarGroupLabel>
             <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={isActive('/admin/dashboard')}
                  tooltip="Admin Dashboard"
                >
                  <Link href="/admin/dashboard">
                    <Shield />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={isActive('/admin/summarize')}
                  tooltip="AI Tools"
                >
                  <Link href="/admin/summarize">
                    <Sparkles />
                    <span>AI Tools</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Separator className="mb-4" />
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://picsum.photos/100" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-medium text-foreground">
              User Name
            </span>
            <span className="text-xs text-muted-foreground">
              user@email.com
            </span>
          </div>
        </div>
      </SidebarFooter>
    </>
  );
}
