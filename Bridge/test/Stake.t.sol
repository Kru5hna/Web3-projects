// SPDX-License-Identifier: Unlicense

pragma solidity ^0.8.13;

import "forge-std/Test.sol";
import "src/Stake.sol";

contract StakeTest is Test {
   Stake c;
   function setUp() public {
      c = new Stake();
   }

   function testStake() public {
      uint value = 10 ether;
      vm.deal(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4,value);
      vm.prank(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4);

      c.stake{value : value}(value);
      assert(c.totalStaked() == value);

   }

   function testUnStake() public {
      uint value = 11 ether;
      vm.deal(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4, value);
      vm.prank(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4);

      assert(address(0x5B38Da6a701c568545dCfcB03FcB875f56beddC4).balance == value);
      c.stake{value:value} (value);
      assert(c.totalStaked() == value/2);
   }
}

