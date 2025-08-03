import { expect } from "chai";
import { ethers, upgrades } from "hardhat";

describe("MingToken", function () {
  it("Test contract", async function () {
    const ContractFactory = await ethers.getContractFactory("MingToken");

    const recipient = (await ethers.getSigners())[0].address;

    const instance = await upgrades.deployProxy(ContractFactory, [recipient]);
    await instance.waitForDeployment();

    expect(await instance.name()).to.equal("MingToken");
  });
});
