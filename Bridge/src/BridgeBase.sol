// SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.13;

import { IERC20 } from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import { Ownable } from "@openzeppelin/contracts/access/Ownable.sol";

interface IWKrish is IERC20 {

   function mint(address _to,uint256 _amount) external;
   function burn(address _from, uint256 _amount) external;
}

contract BridgeBase is Ownable {

   uint256 public balance;
   address public tokenAddr;

   event Burn(address indexed burner,uint amount);
   mapping(address => uint ) public pendingBalance;

   constructor(address _tokenAddr) Ownable(msg.sender) {
      tokenAddr = _tokenAddr;
   }

   function withdraw(IWKrish _tokenAddr, uint256 amount) public {
      require(pendingBalance[msg.sender] >= amount );
      pendingBalance[msg.sender] -= amount;
      _tokenAddr.mint(msg.sender,amount);
   }

   function burn(IWKrish _tokenAddr, uint256 amount) public {
      require(address(_tokenAddr) == tokenAddr);
      _tokenAddr.burn(msg.sender, amount);
      emit Burn(msg.sender, amount);
   }

   function burnOnOtherSide(address userAccount , uint256 amount) public onlyOwner {
      pendingBalance[userAccount] += amount;
   } 
}