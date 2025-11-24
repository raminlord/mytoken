// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;
contract MyToken {
    string public name="RaminToken";
    string public symbol="RAM";
    uint256 public totalSupply=1000000;
    mapping(address => uint256) public balanceOf;
    constructor(){
        balanceOf[msg.sender]=totalSupply;
    }
    function transfer(address to, uint256 value) public {
        require(balanceOf[msg.sender] >= value , "Insufficient balance");
        balanceOf[msg.sender] -= value;
        balanceOf[to] += value;
    }
}   