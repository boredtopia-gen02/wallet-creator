import { ethers } from "ethers";

function main() {
  console.log("🔑 Private Key & Public Key Generator");
  console.log("═".repeat(50));

  // Generate random wallet
  const wallet = ethers.Wallet.createRandom();
  
  console.log("✅ New wallet generated successfully!");
  console.log();
  
  // Display wallet information
  console.log("📋 Wallet Information:");
  console.log("─".repeat(40));
  console.log("🔐 Private Key:", wallet.privateKey);
  console.log("📍 Public Key (Address):", wallet.address);
  console.log("🎯 Mnemonic Phrase:", wallet.mnemonic?.phrase);
  console.log();
}

// Handle errors gracefully
main();
