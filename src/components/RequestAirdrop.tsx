import { useConnection, useWallet } from "@solana/wallet-adapter-react";


export function RequestAirDrop() {
    const wallet = useWallet();
    const { connection } = useConnection();

    async function sendAirDropToUser() {
        const amount = document.getElementById("amount") as HTMLInputElement | null;
        if (!amount) {
            alert("Amount input not found");
            return;
        }
        await connection.requestAirdrop(wallet.publicKey!, Number(amount.value) * 1000000000)
    }

    return (
        <div>
            Hey {wallet.publicKey?.toBase58()}
            <input id="amount" type="text" placeholder="Amount" />
            <button onClick={sendAirDropToUser}>Send AirDrop</button>
        </div>
    )

}


