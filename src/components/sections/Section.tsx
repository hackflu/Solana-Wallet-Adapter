function section() {
    return (  
        <div className="p-4 rounded-lg  text-sm leading-relaxed text-blue-400 max-w-xl mx-auto border-2 border-blue-400">
        <p>
          <strong>Always verify the wallet address before sending SOL.</strong>
          <br />
          This dApp works only on the <strong>Solana Devnet</strong>. Funds on
          devnet have <em>no real value</em>.<br />
          You can request a <strong>free SOL airdrop</strong> for testing.
          <br />
          All transactions and logs are stored{" "}
          <strong>locally in your browser</strong>.<br />
          For privacy, clear your browser cache if needed.
        </p>
      </div>
    );
}

export default section;