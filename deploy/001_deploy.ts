import {readFileSync} from "node:fs";
import path from "node:path";
import {createClient} from "genlayer-js";
import {testnetBradbury} from "genlayer-js/chains";
import {TransactionStatus} from "genlayer-js/types";
export default async function main(){
  const client=createClient({chain:testnetBradbury});
  const code=new Uint8Array(readFileSync(path.resolve(process.cwd(),"contracts/consensus_lens.py")));
  const tx=await client.deployContract({code,args:[]});
  const receipt=await client.waitForTransactionReceipt({hash:tx,status:TransactionStatus.FINALIZED,retries:200,interval:5000});
  console.log("deployment tx",tx);
  console.log("receipt",JSON.stringify(receipt,(_,v)=>typeof v==="bigint"?v.toString():v,2));
}
