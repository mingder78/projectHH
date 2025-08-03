import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@openzeppelin/hardhat-upgrades";
import "dotenv/config";

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.27",
    settings: {
      optimizer: {
        enabled: true,
      },
    },
  },
  networks: {
    hardhat: {
      chainId: 1337,
    },
    sepolia: {
      chainId: 11155111, // Sepolia chain ID
      url: process.env.SEPOLIA_RPC_URL, // or `https://1rpc.io/sepolia`, // Replace with your Sepolia RPC URL
      accounts: [process.env.PRIVATE_KEY!], // Replace with your private key
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 20000, // Set a timeout for tests 
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY!, // Replace with your Etherscan API key
    customChains: [
      {
        network: "sepolia",
        chainId: 11155111,
        urls: {
          apiURL: "https://api.etherscan.io/v2/api",
          browserURL: "https://sepolia.etherscan.io"
        }
      },
    ],
  },
  sourcify: {
    enabled: true
  }
};

export default config;
