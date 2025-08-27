import PaySolana from "@/components/sections/PaySolana";
import Section  from "@/components/sections/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {Logs} from "./Logs";
import { useState } from "react";
function TwoTab() {
  const [activeTab, setActiveTab] = useState("paySolana");

    return ( 
        <>
        <Tabs defaultValue="paySolana" className="w-full mt-4" onValueChange={setActiveTab}>
            <div className="tablist">
                <TabsList className="bg-[#242424] border-1">
                  <TabsTrigger
                    value="paySolana"
                    className="data-[state=active]:text-black text-white "
                  >
                    Pay Solana
                  </TabsTrigger>
                  <TabsTrigger
                    value="logs"
                    className="data-[state=active]:text-black text-white"
                  >
                    Logs
                  </TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="paySolana">
              <p className="text-gray-400">
                Use this section to send SOL to any Solana address instantly.
              </p>
              <PaySolana />
              <Section />
            </TabsContent>
            <TabsContent value="logs">
              <Logs activeTab={activeTab}/>
            </TabsContent>
          </Tabs></>
     );
}

export default TwoTab;