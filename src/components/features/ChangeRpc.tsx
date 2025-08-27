import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect } from "react";
const alchemy = import.meta.env.VITE_ALCHEMY_RPC_URL;
const devnet = import.meta.env.VITE_DEVNET_RPC_URL;

export function ChangeRpc({handleRpcChange}: {handleRpcChange: (newEndpoint: string) => void}) {
  const [position, setPosition] = React.useState("devnet");
  const RPC_URLS = [{
    label: "devnet",
    value: devnet,
  }, {
    label: "alchemy",
    value: alchemy,
  }]

  useEffect(()=>{
    const selectedRpc = RPC_URLS.find(rpc => rpc.label === position);
    if (selectedRpc) {
      handleRpcChange(selectedRpc.value);
      console.log("Selected RPC:", selectedRpc.value);
    }
  },[position,handleRpcChange,RPC_URLS])
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="text-white  px-8 py-6 bg-blue-500 font-bold border-none ">change RPC</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Choose RPC</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition} >
          <DropdownMenuRadioItem value="devnet">Devnet</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="alchemy">Alchemy</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
