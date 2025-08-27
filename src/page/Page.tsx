import Container from "@/components/shared/Container";
import TwoTab from "@/components/sections/Tabs";
import WalletButton from "@/components/features/WalletProviderLayout";
function Page() {
  return (
    <>
      <Container className="bg-[#242424] text-white p-8 flex flex-col md:items-center justify-center h-screen">
        <div className="md:border-2 md:rounded-xl md:h-[90vh] h-screen lg:w-[30vw] w-auto p-3  border-gray-300 md:overflow-scroll md:scrollbar-hide">
          <h1 className="scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0">
            Instant SOL Airdrop & Transfers
          </h1>
          <WalletButton children={<TwoTab/>}/>
        </div>
      </Container>
    </>
  );
}

export default Page;
