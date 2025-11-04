import {expect, test} from "bun:test";
import { LiteSVM } from "litesvm";
import {Keypair,PublicKey, SystemProgram, Transaction, TransactionInstruction} from "@solana/web3.js";

test("CPI works as expected", async() => {

   let svm = new LiteSVM();

   let cpiContract = PublicKey.unique();
   let doubleContract = PublicKey.unique();

   svm.addProgramFromFile(cpiContract,"./cpi.so");
   svm.addProgramFromFile(doubleContract, "./double.so");

   let dataAcc = new Keypair();
   let userAcc = new Keypair();

   svm.airdrop(userAcc.publicKey, BigInt(1000_000_000));

   createDataOnChain(svm, dataAcc, userAcc, doubleContract);

  function doubleIt() {
    let ix = new TransactionInstruction({
      keys: [
         {pubkey: dataAcc.publicKey, isSigner:true, isWritable:true},
         {pubkey: doubleContract, isSigner: false, isWritable: false},
      ],
      programId : cpiContract,
      data: Buffer.from(""),
   });

   let recentBlockhash = svm.latestBlockhash();
   let txn = new Transaction();
   txn.recentBlockhash = recentBlockhash;

   txn.feePayer = userAcc.publicKey;
	txn.add(ix);
	txn.sign(userAcc, dataAcc);
	 svm.sendTransaction(txn);
   // console.log(JSON.stringify(res));
	svm.expireBlockhash();

  }
  doubleIt();
  doubleIt();
  doubleIt();
  doubleIt();

   const dataAccData = svm.getAccount(dataAcc.publicKey);
   expect(dataAccData?.data[0]).toBe(8);
   expect(dataAccData?.data[1]).toBe(0);
   expect(dataAccData?.data[2]).toBe(0);
   expect(dataAccData?.data[3]).toBe(0);


})

function createDataOnChain(svm: LiteSVM, dataAcc: Keypair,payer: Keypair,contractPubkey: PublicKey) {
   const blockhash = svm.latestBlockhash();
	// console.log( "--->",dataAccount.publicKey.toBase58());
	// console.log( "--->",payer.publicKey.toBase58());
	const ixs = [
		SystemProgram.createAccount({
			fromPubkey: payer.publicKey,
			newAccountPubkey: dataAcc.publicKey, 
			lamports: Number(svm.minimumBalanceForRentExemption(BigInt(4))),
         space: 4,
         programId: contractPubkey
		}),
	];


	const tx = new Transaction();
	tx.recentBlockhash = blockhash;
	tx.feePayer = payer.publicKey;
	tx.add(...ixs);
	tx.sign(payer,dataAcc);
	svm.sendTransaction(tx);

}