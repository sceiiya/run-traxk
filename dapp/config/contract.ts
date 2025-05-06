export const CONTRACT_ADDRESS = "0x98d93D62936f58f184d5Bc3295f86FA34Fe1F313"; // Replace with your deployed contract address

export const CONTRACT_ABI = [
  {
    "inputs": [
      {
        "internalType": "int256",
        "name": "latitude",
        "type": "int256"
      },
      {
        "internalType": "int256",
        "name": "longitude",
        "type": "int256"
      }
    ],
    "name": "startSession",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "endSession",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getActiveSession",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "nonce",
        "type": "uint256"
      },
      {
        "internalType": "int256",
        "name": "startLatitude",
        "type": "int256"
      },
      {
        "internalType": "int256",
        "name": "startLongitude",
        "type": "int256"
      },
      {
        "internalType": "uint256",
        "name": "startTimestamp",
        "type": "uint256"
      },
      {
        "internalType": "bool",
        "name": "isActive",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getSessionHistory",
    "outputs": [
      {
        "internalType": "uint256[]",
        "name": "nonces",
        "type": "uint256[]"
      },
      {
        "internalType": "int256[]",
        "name": "startLatitudes",
        "type": "int256[]"
      },
      {
        "internalType": "int256[]",
        "name": "startLongitudes",
        "type": "int256[]"
      },
      {
        "internalType": "uint256[]",
        "name": "startTimestamps",
        "type": "uint256[]"
      },
      {
        "internalType": "uint256[]",
        "name": "endTimestamps",
        "type": "uint256[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const; 