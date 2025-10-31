use anchor_lang::prelude::*;

declare_id!("FfJNXFmwxYfz5nZ1o6qwzTrZXsE3GvyYkiDDy8cSqyGx");

#[program]
pub mod smart_contract {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
