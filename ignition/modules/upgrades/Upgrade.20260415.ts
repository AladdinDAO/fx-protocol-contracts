import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("Upgrade20260415", (m) => {
  // deploy PoolConfiguration implementation
  const PoolConfigurationImplementation = m.contract(
    "PoolConfiguration",
    [
      m.getParameter("FxUSDBasePoolProxy"),
      m.getParameter("AaveLendingPool"),
      m.getParameter("AaveBaseAsset"),
      m.getParameter("PoolManagerProxy"),
      m.getParameter("ShortPoolManagerProxy"),
    ],
    { id: "PoolConfigurationImplementation" }
  );

  // deploy AaveFundingPool implementation
  const AaveFundingPoolImplementation = m.contract(
    "AaveFundingPool",
    [m.getParameter("PoolManagerProxy"), m.getParameter("PoolConfigurationProxy")],
    { id: "AaveFundingPoolImplementation" }
  );

  // deploy ShortPool implementation
  const ShortPoolImplementation = m.contract(
    "ShortPool",
    [m.getParameter("ShortPoolManagerProxy"), m.getParameter("PoolConfigurationProxy")],
    { id: "ShortPoolImplementation" }
  );

  return {
    PoolConfigurationImplementation,
    AaveFundingPoolImplementation,
    ShortPoolImplementation,
  };
});
