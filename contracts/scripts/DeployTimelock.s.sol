// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import { Script } from "forge-std/Script.sol";
import { console } from "forge-std/console.sol";

import { TimelockController } from "@openzeppelin/contracts-v4/governance/TimelockController.sol";

contract DeployTimelock is Script {
  function run() public {
    uint256 privateKey = vm.envUint("PRIVATE_KEY_MAINNET");
    address deployer = vm.addr(privateKey);
    console.log("deployer", deployer);

    vm.startBroadcast(deployer);
    address[] memory proposers = new address[](1);
    proposers[0] = 0x26B2ec4E02ebe2F54583af25b647b1D619e67BbF;
    address[] memory executors = new address[](1);
    executors[0] = 0x26B2ec4E02ebe2F54583af25b647b1D619e67BbF;
    TimelockController timelock = new TimelockController(3 days, proposers, executors, deployer);
    vm.stopBroadcast();

    console.log("TimelockController", address(timelock));
  }
}
