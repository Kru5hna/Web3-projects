use solana_program::{
    account_info::{self, next_account_info, AccountInfo},
    entrypoint::{ ProgramResult}, entrypoint,
    instruction::{AccountMeta, Instruction},
    program::invoke_signed,
    pubkey::Pubkey,
};

entrypoint!(process_instruction);

pub fn process_instruction(
    publicKey: &Pubkey,          // program id (not used here)
    accounts: &[AccountInfo],    // list of accounts passed from client
    instruction_data: &[u8],     // custom instruction data (not used here)
) -> ProgramResult {
    let mut iter = accounts.iter();

    // accounts[0] = data account (holds your number)
    let data_account = next_account_info(&mut iter)?;

    // accounts[1] = program we want to call (double program)
    let double_contract_address = next_account_info(&mut iter)?;

    // Construct an instruction that calls into double_contract
    let instruction = Instruction {
        program_id: *double_contract_address.key, // target program’s id
        accounts: vec![
            AccountMeta {
                is_signer: true,       
                is_writable: true,     
                pubkey: *data_account.key,
            }
        ],
        data: vec![], // no extra data, assume double program doesn’t need params
    };

    // Invoke the double program
    invoke(&instruction, &[
        data_account.clone(),          // the account being modified
        double_contract_address.clone() // program itself (must be passed in too)
    ])?;

    Ok(())
}

pub fn invoke(instruction: &Instruction, account_infos: &[AccountInfo]) -> ProgramResult {
    invoke_signed(instruction, account_infos, &[]) // CPI happens here
}
