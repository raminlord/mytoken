const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  let myToken;
  let owner;
  let addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    myToken = await MyToken.deploy();
    await myToken.waitForDeployment();
  });
  //console.log("Ethers version:", require("ethers/package.json").version);
  it("Should have the correct name and symbol", async function () {
    expect(await myToken.name()).to.equal("RaminToken");
    expect(await myToken.symbol()).to.equal("RAM");
  });

  it("Should assign the total supply to the owner", async function () {
    expect(await myToken.balanceOf(owner.address)).to.equal(1000000);
  });

  it("Should transfer tokens between accounts", async function () {
    await myToken.transfer(addr1.address, 100);

    expect(await myToken.balanceOf(addr1.address)).to.equal(100);
    expect(await myToken.balanceOf(owner.address)).to.equal(999900);
  });

  it("Should fail if sender doesn't have enough tokens", async function () {
    await expect(
      myToken.transfer(addr1.address, 1000001)
    ).to.be.revertedWith("Insufficient balance");
  });
});