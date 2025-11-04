// SPDX-License-Identifier: Unlicense

pragma solidity ^0.8.13;

contract Stake {
   uint256 public totalStaked;
   mapping(address => uint256) public balanceStaked;
   constructor() {

   }

   function stake(uint amt) public payable {
      require(amt > 0);
      require(msg.value == amt);

      totalStaked += amt;
      balanceStaked[msg.sender] += amt;

   }

   function unStake(uint amt) public payable {
      require(amt <= balanceStaked[msg.sender]);
      totalStaked -= amt/2;
      balanceStaked[msg.sender] -= amt/2;
      payable(msg.sender).transfer(amt/2);
   }
}