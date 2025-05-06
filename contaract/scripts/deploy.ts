import { ethers } from "hardhat";

async function main() {
  const RunSession = await ethers.getContractFactory("RunSession");
  const runSession = await RunSession.deploy();

  await runSession.waitForDeployment();

  const address = await runSession.getAddress();
  console.log(`RunSession deployed to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}); 