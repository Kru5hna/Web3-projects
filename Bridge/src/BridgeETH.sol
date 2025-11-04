// SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.13;

import { Ownable } from "@openzeppelin/contracts/access/Ownable.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import { IERC20 } from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract BridgeETH is Ownable {

   uint256 public balance;
   address public tokenAddress;

   event Deposit(address indexed depositer, uint amount);
   mapping(address => uint ) public pendingBalance;

   constructor(address _tokenAddress ) Ownable(msg.sender) {
      tokenAddress = _tokenAddress;
   }

   function deposit( IERC20 _tokenAddress, uint256 amount) public {
      require(address(_tokenAddress) == tokenAddress);
      require(_tokenAddress.allowance(msg.sender,address(this)) >= amount);
      require(_tokenAddress.transferFrom(msg.sender,address(this),amount));
      emit Deposit(msg.sender, amount);
   }
   function withdraw(IERC20 _tokenAddress, uint256 amount) public {
      require(pendingBalance[msg.sender] >= amount);
      pendingBalance[msg.sender] -= amount;
      _tokenAddress.transfer(msg.sender,amount);
   }

   function burnOnOtherSide(address userAccount, uint256 _amount) public {
      pendingBalance[userAccount] += _amount;

   }
}