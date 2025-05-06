const hre = require("hardhat");

async function main() {
  console.log("Deploying Bebe contract...");

  // Get the contract factory
  const Bebe = await hre.ethers.getContractFactory("Bebe");
  
  // Deploy the contract with name and symbol parameters
  console.log("Starting deployment...");
  // const nft = await Bebe.deploy("Base Demo NFT", "BDEMO");
  
  // Wait for deployment to complete
  // await nft.deployed();

  console.log(`Bebe deployed to: ${nft.address}`);
  console.log("Save this address for minting!");
  console.log(`Verify contract: npx hardhat verify --network base-sepolia ${nft.address} "Base Demo NFT" "BDEMO"`);
}

// Execute the deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });