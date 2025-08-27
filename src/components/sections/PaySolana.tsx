import SendSol from "../features/SendSol";
import Airdrop from "../features/Airdrop";
function paySolana() {
  return (
    <div className="flex flex-col space-y-4 mt-4">
      <SendSol/>
      <Airdrop />
    </div>
  );
}

export default paySolana;
