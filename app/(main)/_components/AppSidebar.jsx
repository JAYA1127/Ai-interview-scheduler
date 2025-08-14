"use client"
import React from 'react' // React is needed for JSX
import Link from 'next/link' //Added for <Link> used in SidebarMenuButton
import Image from 'next/image' // For rendering logo image
import { Plus } from 'lucide-react' //For the "+" icon inside Create New Interview button
//Importing custom Button component
import { Button } from "@/components/ui/button"
//Importing custom Sidebar components from your UI library
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

//Importing the list of sidebar options (icon + path + name)
import { SideBarOptions } from "@/services/Constants"
import { usePathname } from 'next/navigation'

export function AppSidebar() {

  const path=usePathname();
  console.log(path);

  return (
    <Sidebar>
      <SidebarHeader className='flex flex-col gap-3 items-center mt-0'>
        <Image
          src={'/logo.png'}
          alt="logo"
          width={200}
          height={100}
          className="w-[120px]"
        />
        <Button className='w-full mt-0'>
          <Plus /> Create New Interview
        </Button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {
              SideBarOptions.map((option, index) => (
                <SidebarMenuItem key={index} className='p-1'>
                  <SidebarMenuButton asChild className={`p-5 ${path==option.path && 'bg-blue-100'}`}>
                    <Link href={option.path}>
                      <option.icon className={` ${path == option.path && 'text-primary'}`} />
                      <span className={`text-[16px] ${path == option.path && 'text-primary'}`}>{option.name}</span>

                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))
            }
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}

